begin;

create schema if not exists gtt_private;
revoke all on schema gtt_private from public, anon, authenticated;

create table if not exists gtt_private.master_caution_rooms (
    id uuid primary key default pg_catalog.gen_random_uuid(),
    host_digest bytea not null,
    state jsonb not null,
    revision integer not null default 0,
    expires_at timestamptz not null default (now() + interval '12 hours')
);

alter table gtt_private.master_caution_rooms enable row level security;
revoke all on table gtt_private.master_caution_rooms from public, anon, authenticated;

create or replace function public.gtt_master_caution_room(
    p_action text,
    p_room uuid default null,
    p_host uuid default null,
    p_revision integer default null,
    p_state jsonb default null
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    room gtt_private.master_caution_rooms%rowtype;
    scenario_index integer;
    scenario_count integer;
begin
    if p_action = 'create' or p_action = 'write' then
        if p_host is null or p_state is null
            or pg_catalog.octet_length(p_state::text) > 4000
            or pg_catalog.jsonb_typeof(p_state->'order') is distinct from 'array'
            or pg_catalog.jsonb_typeof(p_state->'active') is distinct from 'boolean'
            or pg_catalog.jsonb_typeof(p_state->'index') is distinct from 'number'
            or coalesce(p_state->>'index', '') !~ '^(-1|[0-9]{1,2})$'
        then
            return pg_catalog.jsonb_build_object('error', 'invalid');
        end if;
        scenario_count := pg_catalog.jsonb_array_length(p_state->'order');
        scenario_index := (p_state->>'index')::integer;
        if scenario_count not in (0, 89)
            or (scenario_count = 0 and (scenario_index <> -1 or (p_state->>'active')::boolean))
            or (scenario_count = 89 and (scenario_index < 0 or scenario_index >= 89))
            or exists (
                select from pg_catalog.jsonb_array_elements(p_state->'order') as x(value)
                where pg_catalog.jsonb_typeof(x.value) <> 'number'
                    or x.value::text !~ '^([0-9]|[1-7][0-9]|8[0-8])$'
            )
            or (select count(distinct value) from pg_catalog.jsonb_array_elements(p_state->'order')) <> scenario_count
        then
            return pg_catalog.jsonb_build_object('error', 'invalid');
        end if;
    end if;

    if p_action = 'create' then
        perform pg_catalog.pg_advisory_xact_lock(580349201);
        delete from gtt_private.master_caution_rooms where expires_at <= now();
        if (select count(*) from gtt_private.master_caution_rooms) >= 100 then
            return pg_catalog.jsonb_build_object('error', 'capacity');
        end if;
        insert into gtt_private.master_caution_rooms (host_digest, state)
        values (pg_catalog.sha256(pg_catalog.uuid_send(p_host)), p_state)
        returning * into room;
    elsif p_action = 'read' then
        select * into room from gtt_private.master_caution_rooms
        where id = p_room and expires_at > now();
    elsif p_action in ('reset', 'recall') then
        -- An invite permits changing the active flag for the current revision only.
        update gtt_private.master_caution_rooms
        set state = pg_catalog.jsonb_set(state, '{active}', pg_catalog.to_jsonb(p_action = 'recall')),
            revision = revision + 1
        where id = p_room and expires_at > now()
            and revision = p_revision
            and (state->>'index')::integer >= 0
        returning * into room;
    elsif p_action = 'write' then
        update gtt_private.master_caution_rooms
        set state = p_state, revision = revision + 1
        where id = p_room and expires_at > now()
            and host_digest = pg_catalog.sha256(pg_catalog.uuid_send(p_host))
            and revision = p_revision
        returning * into room;
    else
        return pg_catalog.jsonb_build_object('error', 'invalid');
    end if;

    if not found then
        return pg_catalog.jsonb_build_object('error', 'unavailable');
    end if;
    return pg_catalog.jsonb_build_object('id', room.id, 'revision', room.revision, 'state', room.state);
end;
$$;

revoke all on function public.gtt_master_caution_room(text, uuid, uuid, integer, jsonb) from public, anon, authenticated;
grant execute on function public.gtt_master_caution_room(text, uuid, uuid, integer, jsonb) to anon, authenticated;

commit;
