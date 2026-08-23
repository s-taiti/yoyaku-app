create table public.receptions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  reception_date date not null,
  reception_time text not null check (reception_time in ('10:00～', '13:00～', '15:00～')),
  age_group text not null check (age_group in ('大人', '高校生／中学生', '小学生', '未就学児')),
  activity text not null check (activity in ('大洲市カヌー', 'ハイスペック艇', 'カヌー2人乗り', 'SUP', 'MEGASUP')),
  category text not null check (category in ('体験', 'レンタル')),
  created_at timestamptz not null default now()
);

alter table public.receptions enable row level security;

grant select, insert on table public.receptions to anon, authenticated;

create policy "Anyone can view receptions"
on public.receptions for select
to anon, authenticated
using (true);

create policy "Anyone can add receptions"
on public.receptions for insert
to anon, authenticated
with check (true);
