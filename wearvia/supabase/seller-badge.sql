-- ============================================================
-- NebedaHub: "ID verified" badge for fabric sellers
--
-- The approved fabric shops that sent NebedaHub their ID and proof of
-- address. Only their ids go out — never the files.
-- Safe to run more than once.
-- ============================================================

create or replace function public.wearvia_verified_seller_ids()
returns setof uuid
language sql stable security definer set search_path = public as $$
  select s.id from public.suppliers s
  where s.admin_status = 'approved'
    and s.verification_id_path is not null
    and s.verification_address_path is not null
$$;
revoke execute on function public.wearvia_verified_seller_ids() from public;
grant execute on function public.wearvia_verified_seller_ids() to anon, authenticated;

-- Report
select 'OK — ' || count(*) || ' fabric sellers show the ID verified badge' as result
from public.wearvia_verified_seller_ids();
