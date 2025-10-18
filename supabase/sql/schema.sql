-- Extensões
create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

-- Helper role
create or replace function app_get_role() returns text
language sql stable security definer set search_path = public as $$
  select coalesce(p.role, 'operator')
  from profiles p
  where p.id = auth.uid();
$$;

-- updated_at
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end; $$;

-- Tabelas
create table if not exists companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid not null references companies(id) on delete cascade,
  role text check (role in ('admin','manager','operator')) default 'operator',
  created_at timestamptz default now()
);

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  tax_id text,
  address jsonb,
  tags text[],
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_clients_company_id on clients(company_id);
create index if not exists idx_clients_name_trgm on clients using gin (name gin_trgm_ops);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  name text not null,
  type text check (type in ('income','expense')) not null,
  created_at timestamptz default now()
);

create table if not exists entries (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  category_id uuid not null references categories(id) on delete restrict,
  type text check (type in ('income','expense')) not null,
  amount numeric(14,2) not null,
  description text,
  date date not null,
  status text check (status in ('pending','paid','canceled')) default 'paid',
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_entries_company_date on entries(company_id, date);
create index if not exists idx_entries_company_category on entries(company_id, category_id);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  entry_id uuid references entries(id) on delete set null,
  file_path text not null,
  file_name text not null,
  mime_type text,
  size_bytes bigint,
  uploaded_by uuid references profiles(id) on delete set null,
  created_at timestamptz default now()
);
create index if not exists idx_documents_company_id on documents(company_id);
create index if not exists idx_documents_client_id on documents(client_id);
create index if not exists idx_documents_entry_id on documents(entry_id);

create table if not exists audit_logs (
  id bigserial primary key,
  company_id uuid not null,
  user_id uuid references profiles(id),
  table_name text not null,
  record_id uuid,
  action text check (action in ('insert','update','delete')),
  changes jsonb,
  created_at timestamptz default now()
);

-- Triggers
create trigger clients_set_updated_at
before update on clients
for each row execute procedure set_updated_at();

create trigger entries_set_updated_at
before update on entries
for each row execute procedure set_updated_at();

-- RLS
alter table companies enable row level security;
alter table profiles enable row level security;
alter table clients enable row level security;
alter table categories enable row level security;
alter table entries enable row level security;
alter table documents enable row level security;
alter table audit_logs enable row level security;

-- policies
create policy "select my company" on companies
for select using (
  exists (
    select 1 from profiles p
    where p.id = auth.uid() and p.company_id = companies.id
  )
);

create policy "select my profile or same company (admin/manager)" on profiles
for select using (
  id = auth.uid() or (
    exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = profiles.company_id)
    and app_get_role() in ('admin','manager')
  )
);
create policy "update my profile" on profiles
for update using (id = auth.uid());

create policy "rw same company - clients" on clients
for all using (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = clients.company_id)
) with check (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = clients.company_id)
);

create policy "rw same company - categories" on categories
for all using (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = categories.company_id)
) with check (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = categories.company_id)
);

create policy "rw same company - entries" on entries
for all using (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = entries.company_id)
) with check (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = entries.company_id)
);

create policy "rw same company - documents" on documents
for all using (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = documents.company_id)
) with check (
  exists (select 1 from profiles p where p.id = auth.uid() and p.company_id = documents.company_id)
);

create policy "select admin same company - audit" on audit_logs
for select using (
  app_get_role() = 'admin' and exists (
    select 1 from profiles p where p.id = auth.uid() and p.company_id = audit_logs.company_id
  )
);

-- Auditoria (triggers)
create or replace function audit_changes()
returns trigger language plpgsql security definer as $$
begin
  insert into audit_logs (company_id, user_id, table_name, record_id, action, changes)
  values (
    case TG_TABLE_NAME
      when 'clients' then coalesce(new.company_id, old.company_id)
      when 'entries' then coalesce(new.company_id, old.company_id)
      when 'categories' then coalesce(new.company_id, old.company_id)
      when 'documents' then coalesce(new.company_id, old.company_id)
      else null end,
    auth.uid(), TG_TABLE_NAME::text,
    coalesce(new.id, old.id), TG_OP::text,
    jsonb_build_object('new', to_jsonb(new), 'old', to_jsonb(old))
  );
  return coalesce(new, old);
end; $$;

create trigger audit_clients
after insert or update or delete on clients
for each row execute procedure audit_changes();

create trigger audit_entries
after insert or update or delete on entries
for each row execute procedure audit_changes();
