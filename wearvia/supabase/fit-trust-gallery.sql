-- ============================================================
-- NebedaHub: the full measurement set, the "ID verified" badge and the
-- Style ideas gallery
--
-- 1. THE FULL MEASUREMENT SET
--
-- The eight main measurements keep their own columns (chest, waist,
-- shoulder, sleeve, trouser_length, neck, hip, garment_length). The 22
-- extra ones (head, under bust, armhole, thigh, inside leg, full length,
-- height …) are kept together here, in inches, as
--   { "head": 22.5, "thigh": 24, "inseam": 31 }
--
-- Who can read and change them is unchanged: the same row rules as the
-- rest of measurement_profiles (the customer, and their tailor's team).
--
-- 2. "ID VERIFIED" BADGE: the approved tailors who sent NebedaHub their
--    ID and proof of address. Only their ids go out — never the files.
--
-- 3. STYLE IDEAS: the portfolio photos of every approved tailor in one
--    feed, newest first, with just the public details of the tailor.
--
-- Run it in Supabase → SQL Editor BEFORE merging the app update.
-- Safe to run more than once. Nothing that's already saved changes.
-- ============================================================

alter table public.measurement_profiles
  add column if not exists extra_measurements jsonb;

-- Only a set of numbers, above 0 and up to 120 inches
create or replace function public.wv_check_extra_measurements(p jsonb)
returns boolean
language sql
immutable
set search_path to 'public'
as $$
  select p is null
      or (jsonb_typeof(p) = 'object'
          and not exists (
            select 1 from jsonb_each(p) e
            where e.key !~ '^[a-z_]{2,30}$'
               or jsonb_typeof(e.value) <> 'number'
               or (e.value)::numeric <= 0
               or (e.value)::numeric > 120))
$$;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'measurement_profiles_extra_check_wv') then
    alter table public.measurement_profiles
      add constraint measurement_profiles_extra_check_wv
      check (public.wv_check_extra_measurements(extra_measurements));
  end if;
end $$;


-- ---------------------------------------------------------------------
-- 2. "ID verified" badge
-- ---------------------------------------------------------------------
create or replace function public.wearvia_verified_tailor_ids()
returns setof uuid
language sql stable security definer set search_path = public as $$
  select d.id from public.designers d
  where d.admin_status = 'approved'
    and d.verification_id_path is not null
    and d.verification_address_path is not null
$$;
revoke execute on function public.wearvia_verified_tailor_ids() from public;
grant execute on function public.wearvia_verified_tailor_ids() to anon, authenticated;


-- ---------------------------------------------------------------------
-- 3. Style ideas: every approved tailor's portfolio, newest first
-- ---------------------------------------------------------------------
create or replace function public.wearvia_style_gallery(
  p_speciality text default null,
  p_country text default null,
  p_limit integer default 30,
  p_offset integer default 0)
returns table (
  id uuid, image_url text, title text, outfit_category text, created_at timestamptz,
  designer_id uuid, slug text, business_name text, profile_image_url text,
  city text, country_code text, speciality_tags text[], custom_orders boolean,
  rating numeric, review_count integer, verified boolean, total_count bigint)
language sql stable security definer set search_path = public as $$
  select p.id::uuid, p.image_url::text, coalesce(nullif(p.title::text, ''), p.caption::text), p.outfit_category::text, p.created_at::timestamptz,
         d.id::uuid, d.slug::text, d.business_name::text, d.profile_image_url::text,
         d.city::text, d.country_code::text, coalesce(d.speciality_tags, '{}')::text[], coalesce(d.custom_orders, true)::boolean,
         (case when d.review_count > 0 then d.rating end)::numeric, coalesce(d.review_count, 0)::integer,
         (d.verification_id_path is not null and d.verification_address_path is not null),
         count(*) over ()
  from public.designer_portfolio_items p
  join public.designers d on d.id = p.designer_id
  where d.admin_status = 'approved'
    and nullif(trim(p.image_url), '') is not null
    and (p_speciality is null or p_speciality = any(d.speciality_tags) or p.outfit_category = p_speciality)
    and (p_country is null or d.country_code = upper(p_country))
  order by p.created_at desc nulls last, p.id
  limit least(greatest(coalesce(p_limit, 30), 1), 60)
  offset greatest(coalesce(p_offset, 0), 0)
$$;
revoke execute on function public.wearvia_style_gallery(text, text, integer, integer) from public;
grant execute on function public.wearvia_style_gallery(text, text, integer, integer) to anon, authenticated;


-- Report: every line should say OK
select case when exists (select 1 from information_schema.columns
                         where table_schema = 'public' and table_name = 'measurement_profiles'
                           and column_name = 'extra_measurements')
            then 'OK — measurement_profiles.extra_measurements is ready'
            else 'NOT OK — the column is missing' end as result
union all
select 'OK — ' || count(*) || ' tailors show the ID verified badge' from public.wearvia_verified_tailor_ids()
union all
select 'OK — ' || coalesce(max(total_count), 0) || ' photos in Style ideas' from public.wearvia_style_gallery(null, null, 1, 0);
