create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  price numeric not null
);
alter table public.products enable row level security;
create policy "anyone reads products" on public.products for select using (true);

-- On purpose: no row level security on a table with customer data.
create table public.orders (
  id bigint generated always as identity primary key,
  customer_email text not null,
  product_id bigint references public.products (id),
  paid boolean not null default false
);
