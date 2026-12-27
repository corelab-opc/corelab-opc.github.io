-- Public read model: only reconciled transfers; historical names stay private.
begin;
alter table public.donation_intents add column if not exists public_name_consent boolean not null default false;
create or replace function public.corelab_consent_public_name(p_receipt uuid, p_code text) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  update public.donation_intents set public_name_consent = true
  where id = p_receipt and code = p_code and paid_at is null and anonymous = false
    and (user_id is null or user_id = (select auth.uid()));
  return found;
end; $$;
revoke all on function public.corelab_consent_public_name(uuid,text) from public, anon, authenticated;
grant execute on function public.corelab_consent_public_name(uuid,text) to anon, authenticated;
create or replace function public.corelab_public_board(p_period text default 'month') returns jsonb language sql stable security definer set search_path = '' as $$
  with recent as (
    select case when public_name_consent and not anonymous then donor_name else 'Người ủng hộ ẩn danh' end as name,
           amount, date_trunc('minute', paid_at) as confirmed_at
    from public.donation_intents where paid_at is not null order by paid_at desc, id limit 50
  ), top_gifts as (
    select case when public_name_consent and not anonymous then donor_name else 'Người ủng hộ ẩn danh' end as name,
           amount, date_trunc('minute', paid_at) as confirmed_at
    from public.donation_intents where paid_at is not null
      and paid_at >= (case p_period when 'day' then date_trunc('day', now() at time zone 'Asia/Ho_Chi_Minh') when 'week' then date_trunc('week', now() at time zone 'Asia/Ho_Chi_Minh') when 'year' then date_trunc('year', now() at time zone 'Asia/Ho_Chi_Minh') else date_trunc('month', now() at time zone 'Asia/Ho_Chi_Minh') end at time zone 'Asia/Ho_Chi_Minh')
    order by amount desc, paid_at desc, id limit 10
  ) select jsonb_build_object('total', (select coalesce(sum(amount),0) from public.donation_intents where paid_at is not null), 'count', (select count(*) from public.donation_intents where paid_at is not null), 'recent', coalesce((select jsonb_agg(to_jsonb(recent) order by confirmed_at desc) from recent),'[]'::jsonb), 'top', coalesce((select jsonb_agg(to_jsonb(top_gifts) order by amount desc, confirmed_at desc) from top_gifts),'[]'::jsonb));
$$;
revoke all on function public.corelab_public_board(text) from public, anon, authenticated;
grant execute on function public.corelab_public_board(text) to anon, authenticated;
commit;
