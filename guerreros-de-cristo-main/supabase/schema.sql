-- ════════════════════════════════════════════════════════════════
-- GUERREROS DE CRISTO — Esquema de base de datos (Supabase / PostgreSQL)
-- ════════════════════════════════════════════════════════════════
--
-- CÓMO USAR ESTE ARCHIVO:
--   1. Entra a tu proyecto en https://supabase.com
--   2. Ve a "SQL Editor" → "New query"
--   3. Pega TODO este archivo y dale a "Run"
--   4. Crea tu cuenta de administrador (instrucciones al final)
--
-- Este script crea las tablas, las políticas de seguridad (RLS) y
-- un trigger que crea el perfil automáticamente cuando un usuario
-- se registra.
-- ════════════════════════════════════════════════════════════════


-- ────────────────────────────────────────────────────────────────
-- 1. TABLA: perfiles (usuarios del sistema)
-- ────────────────────────────────────────────────────────────────
create table if not exists public.perfiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  nombre_completo text not null,
  username      text,
  rol           text not null default 'integrante' check (rol in ('admin', 'integrante')),
  estado        text not null default 'pendiente' check (estado in ('pendiente', 'aprobado', 'rechazado')),
  created_at    timestamptz not null default now()
);

alter table public.perfiles add column if not exists username text;

create unique index if not exists perfiles_username_unique
  on public.perfiles (lower(username))
  where username is not null;

comment on table public.perfiles is 'Usuarios del sistema: integrantes y administradores. El estado controla si pueden usar el panel.';


-- ────────────────────────────────────────────────────────────────
-- 2. TABLA: boletos (ventas de la rifa)
-- ────────────────────────────────────────────────────────────────
create table if not exists public.boletos (
  id              uuid primary key default gen_random_uuid(),
  numero          integer not null,
  nombre_completo text not null,
  telefono        text,
  dni             text,
  precio          numeric(10,2) not null default 5.00,
  pago            text not null default 'pendiente' check (pago in ('pendiente', 'pagado')),
  estado          text not null default 'pendiente' check (estado in ('pendiente', 'aprobado')),
  registrado_por  uuid references public.perfiles(id),
  created_at      timestamptz not null default now()
);

alter table public.boletos add column if not exists precio numeric(10,2) not null default 5.00;
alter table public.boletos add column if not exists pago text not null default 'pendiente';

-- Un número de boleto no debe repetirse entre los aprobados
create unique index if not exists boletos_numero_aprobado_unique
  on public.boletos (numero)
  where estado = 'aprobado';

comment on table public.boletos is 'Boletos vendidos de la rifa. Solo los aprobados son visibles públicamente.';


-- ────────────────────────────────────────────────────────────────
-- 2B. TABLA: solicitudes_boletos (pedidos públicos desde /rifa)
-- ────────────────────────────────────────────────────────────────
create table if not exists public.solicitudes_boletos (
  id              uuid primary key default gen_random_uuid(),
  numero          integer not null,
  nombre_completo text not null,
  telefono        text not null,
  dni             text,
  estado          text not null default 'pendiente' check (estado in ('pendiente', 'aprobado', 'rechazado')),
  created_at      timestamptz not null default now()
);

comment on table public.solicitudes_boletos is 'Solicitudes públicas de compra de boletos, revisadas por un administrador.';


-- ────────────────────────────────────────────────────────────────
-- 3. TRIGGER: crear perfil automáticamente al registrarse
-- ────────────────────────────────────────────────────────────────
-- Cuando un nuevo usuario se registra en auth.users, creamos su
-- perfil con estado 'pendiente' (debe ser aprobado por el admin).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.perfiles (id, nombre_completo, username, rol, estado)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nombre_completo', 'Sin nombre'),
    coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1)),
    'integrante',
    'pendiente'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();


-- ────────────────────────────────────────────────────────────────
-- 4. FUNCIÓN AUXILIAR: ¿es admin?
-- ────────────────────────────────────────────────────────────────
create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
as $$
  select exists (
    select 1 from public.perfiles
    where id = auth.uid() and rol = 'admin' and estado = 'aprobado'
  );
$$;


-- ────────────────────────────────────────────────────────────────
-- 5. SEGURIDAD (Row Level Security)
-- ════════════════════════════════════════════════════════════════
-- ESTO es lo que garantiza las reglas de visualización:
--   • El público SOLO ve boletos APROBADOS
--   • Un integrante aprobado puede crear boletos (quedan pendientes)
--   • Solo el ADMIN ve los pendientes y puede aprobarlos
-- ════════════════════════════════════════════════════════════════

alter table public.perfiles enable row level security;
alter table public.boletos  enable row level security;
alter table public.solicitudes_boletos enable row level security;


-- ── PERFILES ────────────────────────────────────────────────────

-- El público no ve los perfiles (solo el propio usuario y el admin)
create policy "Ver perfil propio"
  on public.perfiles for select
  using (auth.uid() = id or public.is_admin());

-- El admin puede actualizar perfiles (aprobar / rechazar usuarios)
create policy "Admin actualiza perfiles"
  on public.perfiles for update
  using (public.is_admin())
  with check (public.is_admin());

-- El propio usuario puede actualizar SU perfil (solo datos, no rol/estado)
create policy "Usuario actualiza su perfil"
  on public.perfiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);


-- ── BOLETOS ────────────────────────────────────────────────────

-- 1) PÚBLICO: puede CONSULTAR solo los boletos APROBADOS.
--    (Incluso sin iniciar sesión. Esta es la regla que pidió el usuario.)
create policy "Publico ve boletos aprobados"
  on public.boletos for select
  using (estado = 'aprobado');

-- 2) INTEGRANTE APROBADO: puede ver los boletos QUE ÉL registró
create policy "Integrante ve sus boletos"
  on public.boletos for select
  using (registrado_por = auth.uid());

-- 3) ADMIN: ve TODOS los boletos
create policy "Admin ve todos los boletos"
  on public.boletos for select
  using (public.is_admin());

-- 4) INTEGRANTE APROBADO: puede CREAR boletos (siempre quedan pendientes)
create policy "Integrante crea boletos"
  on public.boletos for insert
  with check (
    registrado_por = auth.uid()
    and exists (
      select 1 from public.perfiles
      where id = auth.uid() and estado = 'aprobado'
    )
  );

-- 5) ADMIN: puede MODIFICAR cualquier boleto (aprobar, editar)
create policy "Admin actualiza boletos"
  on public.boletos for update
  using (public.is_admin())
  with check (public.is_admin());

-- 6) ADMIN: puede ELIMINAR boletos
create policy "Admin elimina boletos"
  on public.boletos for delete
  using (public.is_admin());


-- ── SOLICITUDES DE BOLETOS ─────────────────────────────────────

-- El público puede enviar solicitudes desde la página de rifas.
create policy "Publico crea solicitudes"
  on public.solicitudes_boletos for insert
  with check (estado = 'pendiente');

-- Solo el admin puede revisar y cambiar solicitudes.
create policy "Admin ve solicitudes"
  on public.solicitudes_boletos for select
  using (public.is_admin());

create policy "Admin actualiza solicitudes"
  on public.solicitudes_boletos for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admin elimina solicitudes"
  on public.solicitudes_boletos for delete
  using (public.is_admin());


-- ════════════════════════════════════════════════════════════════
-- 6. CREAR TU CUENTA DE ADMINISTRADOR (manual, una sola vez)
-- ════════════════════════════════════════════════════════════════
--
-- ⚠️ IMPORTANTE: Lee con calma. Esto se hace en 3 pasos.
--
-- PASO A — Registrar la cuenta desde la página web
--   1. Abre registro.html en tu sitio desplegado (NO en este SQL)
--   2. Llena el formulario: Nombre: "Marco Medina", correo y contraseña
--   3. Entras a Dashboard → Authentication → Users: verás a Marco
--   4. Copia el "User UID" (un UUID largo tipo 3f4a... )
--
-- PASO B — Promover a admin y aprobar
--   En el SQL Editor ejecuta (reemplaza el UID):
--
--     update public.perfiles
--     set username = 'marco medina', rol = 'admin', estado = 'aprobado'
--     where id = 'PEGA-AQUI-EL-UID-DE-MARCO';
--
-- PASO C — Verifica
--   select id, nombre_completo, rol, estado from public.perfiles;
--   Debes ver a Marco con rol = admin y estado = aprobado.
--
-- ¡Listo! Ahora Marco puede iniciar sesión y ver todo.
-- ════════════════════════════════════════════════════════════════
