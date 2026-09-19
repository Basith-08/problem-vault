-- ProblemVault initial schema. Apply with `supabase db push` or the Supabase CLI.
create extension if not exists pgcrypto;

create type public.problem_visibility as enum ('PRIVATE', 'PUBLIC');

create table public.profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    display_name text,
    avatar_url text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.problems (
    id uuid primary key default gen_random_uuid (),
    owner_id uuid not null references public.profiles (id) on delete cascade,
    title text not null check (
        char_length(trim(title)) between 1 and 180
    ),
    slug text not null unique check (
        slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
    ),
    problem text not null check (
        char_length(trim(problem)) > 0
    ),
    context text,
    root_cause text,
    investigation text,
    solution text not null check (
        char_length(trim(solution)) > 0
    ),
    visibility public.problem_visibility not null default 'PRIVATE',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table public.tags (
    id uuid primary key default gen_random_uuid (),
    name text not null check (
        char_length(trim(name)) between 1 and 40
    ),
    normalized_name text not null unique check (
        normalized_name = lower(trim(normalized_name))
    ),
    created_at timestamptz not null default now()
);

create table public.problem_tags (
    problem_id uuid not null references public.problems (id) on delete cascade,
    tag_id uuid not null references public.tags (id) on delete cascade,
    primary key (problem_id, tag_id)
);

create index problems_owner_id_idx on public.problems (owner_id);

create index problems_visibility_idx on public.problems (visibility);

create index problems_updated_at_idx on public.problems (updated_at desc);

create index problems_slug_idx on public.problems (slug);

create index problem_tags_problem_id_idx on public.problem_tags (problem_id);

create index problem_tags_tag_id_idx on public.problem_tags (tag_id);

create index tags_normalized_name_idx on public.tags (normalized_name);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger problems_set_updated_at
before update on public.problems
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;

alter table public.problems enable row level security;

alter table public.tags enable row level security;

alter table public.problem_tags enable row level security;

create policy "profiles are visible to their owner" on public.profiles for
select to authenticated using (
        id = (
            select auth.uid ()
        )
    );

create policy "owners can update their profile" on public.profiles for
update to authenticated using (
    id = (
        select auth.uid ()
    )
)
with
    check (
        id = (
            select auth.uid ()
        )
    );

create policy "owners and public problems are readable" on public.problems for
select using (
        owner_id = (
            select auth.uid ()
        )
        or visibility = 'PUBLIC'
    );

create policy "users can create their own problems" on public.problems for
insert
    to authenticated
with
    check (
        owner_id = (
            select auth.uid ()
        )
    );

create policy "owners can update their problems" on public.problems for
update to authenticated using (
    owner_id = (
        select auth.uid ()
    )
)
with
    check (
        owner_id = (
            select auth.uid ()
        )
    );

create policy "owners can delete their problems" on public.problems for delete to authenticated using (
    owner_id = (
        select auth.uid ()
    )
);

-- Tags are a shared vocabulary: anyone signed in may add a missing tag, but
-- existing vocabulary cannot be rewritten or deleted by a client.
create policy "authenticated users can read tags" on public.tags for
select to authenticated using (true);

create policy "public problem tags are readable anonymously" on public.tags for
select to anon using (
        exists (
            select 1
            from public.problem_tags pt
                join public.problems p on p.id = pt.problem_id
            where
                pt.tag_id = tags.id
                and p.visibility = 'PUBLIC'
        )
    );

create policy "authenticated users can add tags" on public.tags for
insert
    to authenticated
with
    check (true);

create policy "owners can read their relations and public relations are readable" on public.problem_tags for
select using (
        exists (
            select 1
            from public.problems p
            where
                p.id = problem_tags.problem_id
                and (
                    p.owner_id = (
                        select auth.uid ()
                    )
                    or p.visibility = 'PUBLIC'
                )
        )
    );

create policy "owners can attach tags" on public.problem_tags for
insert
    to authenticated
with
    check (
        exists (
            select 1
            from public.problems p
            where
                p.id = problem_tags.problem_id
                and p.owner_id = (
                    select auth.uid ()
                )
        )
    );

create policy "owners can detach tags" on public.problem_tags for delete to authenticated using (
    exists (
        select 1
        from public.problems p
        where
            p.id = problem_tags.problem_id
            and p.owner_id = (
                select auth.uid ()
            )
    )
);