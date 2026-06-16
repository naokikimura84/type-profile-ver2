create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  slug text unique,
  display_name text,
  mbti_type text,
  bio text,
  avatar_url text,
  is_public boolean not null default false,
  age_band text,
  occupation_category text,
  occupation_text text,
  interests text[] not null default '{}',
  enneagram_base smallint,
  enneagram_wing text,
  instinct text,
  tritype text,
  socionics text,
  psychosophy text,
  personal_color text,
  face_type text,
  skeletal_type text,
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_slug_format check (
    slug is null or slug ~ '^[a-z0-9][a-z0-9_-]{2,29}$'
  ),
  constraint profiles_mbti_type_check check (
    mbti_type is null or mbti_type in (
      'INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP',
      'ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP'
    )
  ),
  constraint profiles_age_band_check check (
    age_band is null or age_band in (
      '10s','20s','30s','40s','50s','60plus','no_answer'
    )
  ),
  constraint profiles_occupation_category_check check (
    occupation_category is null or occupation_category in (
      '学生','エンジニア','クリエイティブ','ビジネス','医療','教育',
      'サービス','公務','主婦主夫','その他','未回答'
    )
  ),
  constraint profiles_enneagram_base_check check (
    enneagram_base is null or enneagram_base between 1 and 9
  ),
  constraint profiles_onboarding_completed_check check (
    onboarding_completed = false
    or (
      slug is not null
      and display_name is not null
      and length(trim(display_name)) > 0
      and mbti_type is not null
    )
  )
);

create table if not exists public.profile_meta (
  id uuid primary key references public.profiles(id) on delete cascade,
  gender text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profile_meta_gender_check check (
    gender is null or gender in ('male','female','other','no_answer')
  )
);

create index if not exists profiles_mbti_type_idx on public.profiles (mbti_type);
create index if not exists profiles_enneagram_base_idx on public.profiles (enneagram_base);
create index if not exists profiles_age_band_idx on public.profiles (age_band);
create index if not exists profiles_occupation_category_idx on public.profiles (occupation_category);
create index if not exists profiles_is_public_idx on public.profiles (is_public);
create unique index if not exists profiles_slug_unique_idx
  on public.profiles (slug)
  where slug is not null;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_profile_meta_updated_at on public.profile_meta;
create trigger set_profile_meta_updated_at
before update on public.profile_meta
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(new.raw_user_meta_data ->> 'name', ''))
  on conflict (id) do nothing;

  insert into public.profile_meta (id)
  values (new.id)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.profile_meta enable row level security;

drop policy if exists "profiles are readable when public or owned" on public.profiles;
create policy "profiles are readable when public or owned"
on public.profiles
for select
using (is_public = true or auth.uid() = id);

drop policy if exists "profiles are insertable by owner" on public.profiles;
create policy "profiles are insertable by owner"
on public.profiles
for insert
with check (auth.uid() = id);

drop policy if exists "profiles are updatable by owner" on public.profiles;
create policy "profiles are updatable by owner"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "profiles are deletable by owner" on public.profiles;
create policy "profiles are deletable by owner"
on public.profiles
for delete
using (auth.uid() = id);

drop policy if exists "profile meta is readable by owner" on public.profile_meta;
create policy "profile meta is readable by owner"
on public.profile_meta
for select
using (auth.uid() = id);

drop policy if exists "profile meta is insertable by owner" on public.profile_meta;
create policy "profile meta is insertable by owner"
on public.profile_meta
for insert
with check (auth.uid() = id);

drop policy if exists "profile meta is updatable by owner" on public.profile_meta;
create policy "profile meta is updatable by owner"
on public.profile_meta
for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "profile meta is deletable by owner" on public.profile_meta;
create policy "profile meta is deletable by owner"
on public.profile_meta
for delete
using (auth.uid() = id);
