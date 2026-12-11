-- KurvaUp AI Lab v0.4 - run in Supabase SQL Editor
create extension if not exists pgcrypto;

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  product_slug text,
  session_id text,
  visitor_id text,
  path text,
  properties jsonb not null default '{}'::jsonb,
  referrer text,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists analytics_events_created_at_idx on public.analytics_events(created_at desc);
create index if not exists analytics_events_product_idx on public.analytics_events(product_slug, event_name);
create index if not exists analytics_events_visitor_idx on public.analytics_events(visitor_id);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  product_slug text,
  name text,
  email text,
  rating int check (rating between 1 and 5),
  message text not null,
  created_at timestamptz not null default now()
);
create index if not exists feedback_created_at_idx on public.feedback(created_at desc);
create index if not exists feedback_product_slug_idx on public.feedback(product_slug);

create table if not exists public.product_ideas (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  role text,
  problem text not null,
  created_at timestamptz not null default now()
);
create index if not exists product_ideas_created_at_idx on public.product_ideas(created_at desc);

alter table public.analytics_events enable row level security;
alter table public.feedback enable row level security;
alter table public.product_ideas enable row level security;
-- No public policies are required: writes happen via server-only service-role API routes.

-- Server-only dashboard aggregation RPC (replaces fetching 20k raw rows)
create or replace function public.get_dashboard_summary(p_days int default 30)
returns jsonb
language sql
security definer
set search_path = public
as $$
  with bounds as (
    select
      now() as now_ts,
      now() - make_interval(days => greatest(1, p_days)) as since_ts,
      now() - interval '7 days' as since_7,
      now() - interval '14 days' as since_prev_7,
      (now() at time zone 'UTC')::date as today_utc
  ),
  ev as (
    select
      a.event_name,
      a.product_slug,
      a.visitor_id,
      a.session_id,
      a.created_at
    from public.analytics_events a, bounds b
    where a.created_at >= b.since_ts
  ),
  visitor_sessions as (
    select
      visitor_id,
      count(distinct session_id) as session_count
    from ev
    where visitor_id is not null and session_id is not null
    group by visitor_id
  ),
  overall as (
    select
      (select count(distinct visitor_id) from ev where visitor_id is not null)::int as visitors,
      (select count(distinct session_id) from ev where session_id is not null)::int as sessions,
      (select count(*) from visitor_sessions where session_count > 1)::int as returning_users,
      (select count(*) from visitor_sessions)::int as sessions_visitors,
      (select count(*) from ev where event_name = 'page_view')::int as page_views,
      (select count(*) from ev where event_name = 'product_view')::int as product_views,
      (select count(*) from ev where event_name = 'try_free_click')::int as try_clicks,
      (select count(*) from ev, bounds b where ev.created_at >= b.since_7)::int as current_7_events,
      (select count(*) from ev, bounds b where ev.created_at >= b.since_prev_7 and ev.created_at < b.since_7)::int as previous_7_events
  ),
  daily_series as (
    select
      to_char(d::date, 'YYYY-MM-DD') as key,
      coalesce((
        select count(*)::int
        from ev
        where (ev.created_at at time zone 'UTC')::date = d::date
          and ev.event_name in ('page_view', 'product_view', 'try_free_click')
      ), 0) as value
    from bounds b,
    generate_series(b.today_utc - 13, b.today_utc, interval '1 day') as d
    order by d asc
  ),
  prod_visitor_sessions as (
    select
      product_slug,
      visitor_id,
      count(distinct session_id) as session_count
    from ev
    where product_slug is not null and visitor_id is not null and session_id is not null
    group by product_slug, visitor_id
  ),
  prod_ev as (
    select
      ev.product_slug,
      count(*) filter (where ev.event_name = 'product_view')::int as views,
      count(*) filter (where ev.event_name = 'try_free_click')::int as tries,
      count(distinct ev.visitor_id) filter (where ev.visitor_id is not null)::int as unique_visitors,
      count(*) filter (where ev.created_at >= b.since_7)::int as current_7,
      count(*) filter (where ev.created_at >= b.since_prev_7 and ev.created_at < b.since_7)::int as previous_7
    from ev, bounds b
    where ev.product_slug is not null
    group by ev.product_slug
  ),
  prod_fb as (
    select
      f.product_slug,
      avg(f.rating)::float as avg_rating,
      count(*)::int as rating_count
    from public.feedback f, bounds b
    where f.created_at >= b.since_ts
      and f.product_slug is not null
      and f.rating is not null
    group by f.product_slug
  ),
  prod_slugs as (
    select product_slug from prod_ev
    union
    select product_slug from prod_fb
  ),
  products_agg as (
    select
      s.product_slug,
      coalesce(pe.views, 0) as views,
      coalesce(pe.tries, 0) as tries,
      coalesce(pe.unique_visitors, 0) as unique_visitors,
      coalesce((select count(*)::int from prod_visitor_sessions pvs where pvs.product_slug = s.product_slug and pvs.session_count > 1), 0) as returning_visitors,
      coalesce((select count(*)::int from prod_visitor_sessions pvs where pvs.product_slug = s.product_slug), 0) as sessions_visitors,
      coalesce(pe.current_7, 0) as current_7,
      coalesce(pe.previous_7, 0) as previous_7,
      coalesce(pf.avg_rating, 0)::float as avg_rating,
      coalesce(pf.rating_count, 0) as rating_count
    from prod_slugs s
    left join prod_ev pe on pe.product_slug = s.product_slug
    left join prod_fb pf on pf.product_slug = s.product_slug
  )
  select jsonb_build_object(
    'visitors', o.visitors,
    'sessions', o.sessions,
    'returning_users', o.returning_users,
    'sessions_visitors', o.sessions_visitors,
    'page_views', o.page_views,
    'product_views', o.product_views,
    'try_clicks', o.try_clicks,
    'current_7_events', o.current_7_events,
    'previous_7_events', o.previous_7_events,
    'daily', coalesce((select jsonb_agg(jsonb_build_object('key', key, 'value', value)) from daily_series), '[]'::jsonb),
    'products', coalesce((select jsonb_agg(to_jsonb(pa)) from products_agg pa), '[]'::jsonb)
  )
  from overall o;
$$;

revoke all on function public.get_dashboard_summary(int) from public;
grant execute on function public.get_dashboard_summary(int) to service_role;
