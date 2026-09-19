-- Development seed. It is safe to run after the migration.
insert into
    public.tags (name, normalized_name)
values ('PostgreSQL', 'postgresql'),
    ('Backend', 'backend'),
    ('Production', 'production'),
    ('Docker', 'docker') on conflict (normalized_name) do nothing;

-- If at least one local auth user exists, add a representative public entry.
-- No fake credentials or auth identity is created here.
do $$
declare
  demo_owner uuid;
  demo_problem uuid;
begin
  select id into demo_owner from auth.users order by created_at limit 1;
  if demo_owner is not null then
    insert into public.problems (owner_id, title, slug, problem, context, root_cause, investigation, solution, visibility)
    values (
      demo_owner,
      'PostgreSQL Connection Timeout in Production',
      'postgresql-connection-timeout-in-production',
      'Application requests intermittently timed out while opening a PostgreSQL connection in production.',
      'The issue appeared after a traffic increase on a containerized backend.',
      'The connection pool was too large for the database instance and clients were not released quickly enough.',
      'Compared pool metrics with database connection limits, then reproduced the timeout under a controlled load test.',
      'Reduced the pool size, added an explicit connection timeout, and released connections in a finally block. Added an alert for pool saturation.',
      'PUBLIC'
    )
    on conflict (slug) do update set updated_at = now()
    returning id into demo_problem;

    insert into public.problem_tags (problem_id, tag_id)
    select demo_problem, id from public.tags where normalized_name in ('postgresql', 'backend', 'production')
    on conflict do nothing;
  end if;
end;
$$;