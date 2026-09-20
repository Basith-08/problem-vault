-- Keep a problem and its tags in one database transaction.
create or replace function public.save_problem_with_tags(
    p_problem_id uuid,
    p_owner_id uuid,
    p_title text,
    p_problem text,
    p_context text,
    p_root_cause text,
    p_investigation text,
    p_solution text,
    p_visibility public.problem_visibility,
    p_slug text,
    p_tags text[]
)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
    saved_problem public.problems;
    tag_name text;
    normalized_tag text;
    saved_tag_id uuid;
begin
    if p_problem_id is null then
        insert into public.problems (
            owner_id,
            title,
            slug,
            problem,
            context,
            root_cause,
            investigation,
            solution,
            visibility
        )
        values (
            p_owner_id,
            p_title,
            p_slug,
            p_problem,
            p_context,
            p_root_cause,
            p_investigation,
            p_solution,
            p_visibility
        )
        returning * into saved_problem;
    else
        update public.problems
        set
            title = p_title,
            problem = p_problem,
            context = p_context,
            root_cause = p_root_cause,
            investigation = p_investigation,
            solution = p_solution,
            visibility = p_visibility
        where id = p_problem_id
          and owner_id = p_owner_id
        returning * into saved_problem;

        if not found then
            raise exception 'Problem not found' using errcode = 'P0002';
        end if;
    end if;

    delete from public.problem_tags
    where problem_id = saved_problem.id;

    foreach tag_name in array coalesce(p_tags, array[]::text[]) loop
        normalized_tag := lower(regexp_replace(trim(tag_name), '\s+', '-', 'g'));
        if normalized_tag = '' then
            continue;
        end if;

        insert into public.tags (name, normalized_name)
        values (normalized_tag, normalized_tag)
        on conflict (normalized_name) do nothing;

        select id into saved_tag_id
        from public.tags
        where normalized_name = normalized_tag;

        insert into public.problem_tags (problem_id, tag_id)
        values (saved_problem.id, saved_tag_id)
        on conflict (problem_id, tag_id) do nothing;
    end loop;

    return jsonb_build_object(
        'problem', to_jsonb(saved_problem),
        'tags', coalesce(
            (
                select jsonb_agg(to_jsonb(t) order by t.normalized_name)
                from public.problem_tags pt
                join public.tags t on t.id = pt.tag_id
                where pt.problem_id = saved_problem.id
            ),
            '[]'::jsonb
        )
    );
end;
$$;

revoke all on function public.save_problem_with_tags(
    uuid, uuid, text, text, text, text, text, text,
    public.problem_visibility, text, text[]
) from public;

grant execute on function public.save_problem_with_tags(
    uuid, uuid, text, text, text, text, text, text,
    public.problem_visibility, text, text[]
) to authenticated;
