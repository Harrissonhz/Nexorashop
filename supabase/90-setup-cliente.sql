-- ============================================================
-- 90-setup-cliente.sql — Setup inicial para el proyecto Supabase de Nexorashop
-- ============================================================
-- PASOS (ejecutar en orden DESPUES de 01-bootstrap → 05-timezone):
--
--   1. pos_configuracion_empresa: datos de la empresa.
--      Reemplazar los valores placeholder (NIT, direccion, telefono, email,
--      sitio_web, resolucion DIAN, logo_url, store_url).
--
--   2. Usuario administrador:
--      a. Crear el usuario en Supabase Auth:
--         Dashboard → Authentication → Users → Add user
--         email: <email-del-admin>  password: <clave-segura>  confirm: on
--      b. Copiar el UUID que genera Supabase y pegarlo en ADMIN_UUID abajo.
--      c. Ejecutar el bloque "INSERT pos_usuarios".
--
--   NOTA: pos_usuarios.id DEBE ser igual al UUID del Auth user para que el
--   login de auth.js (que busca por email) encuentre al usuario con su rol.
-- ============================================================

-- ════════════════════════════════════════════════════════════
-- 1. Configuracion de la empresa
-- ════════════════════════════════════════════════════════════
insert into public.pos_configuracion_empresa (
  id, nombre_empresa, nit, direccion, telefono, email, sitio_web,
  resolucion_dian, rango_desde, rango_hasta, impuesto_default,
  moneda, zona_horaria, created_by, updated_by,
  fecha_vencimiento_resolucion, prefijo_facturacion, logo_url,
  mensaje_legal, store_url, deleted_at
) values (
  gen_random_uuid(),
  'Nexorashop',              -- nombre_empresa
  'PEGA_AQUI_NIT',           -- nit
  'Medellin, Colombia',      -- direccion
  '+57 300 000 0000',        -- telefono
  'contacto@nexorashop.co',  -- email
  'https://nexorashop-store.vercel.app', -- sitio_web / store_url
  'PEGA_AQUI_RESOLUCION',    -- resolucion_dian (no visible en factura aun)
  1,                         -- rango_desde
  10000,                     -- rango_hasta
  0.19,                      -- impuesto_default (decimal: 0.19 = 19%)
  'COP',
  'America/Bogota',
  null,                      -- created_by (se llena tras crear admin)
  null,                      -- updated_by
  '2026-12-31',              -- fecha_vencimiento_resolucion
  'FAC',                     -- prefijo_facturacion
  null,                      -- logo_url (URL del logo, ej: img/icon2.svg hospedado)
  'Factura Segun resolucion vigente', -- mensaje_legal
  'https://nexorashop-store.vercel.app', -- store_url (link "Tienda Virtual" del POS)
  null
);

-- ════════════════════════════════════════════════════════════
-- 2. Usuario administrador
--    ADMIN_UUID = UUID del Auth user creado en el Dashboard
-- ════════════════════════════════════════════════════════════
-- Reemplaza esta variable por el UUID real:
--   PENDIENTE: asignar UUID tras crear el Auth user.

-- (Bloque opcional: ejecutar solo cuando se tenga el UUID del Auth user)
-- insert into public.pos_usuarios (
--   id, nombre_completo, usuario, email, telefono, documento,
--   fecha_nacimiento, direccion, rol_id, activo, ultimo_acceso,
--   password_hash, created_by, updated_by
-- )
-- select
--   '<ADMIN_UUID>'::uuid,            -- id = UUID del Auth user
--   'Administrador Nexorashop',      -- nombre_completo
--   'admin',                         -- usuario
--   '<email-del-admin>',             -- email (DEBE coincidir con el Auth user)
--   '+57 300 000 0000',              -- telefono
--   'PEGA_AQUI_DOCUMENTO',           -- documento (cedula/NIT)
--   null,                            -- fecha_nacimiento
--   'Medellin, Colombia',            -- direccion
--   r.id,                            -- rol_id
--   true,                            -- activo
--   null,                            -- ultimo_acceso
--   '',                              -- password_hash (auth la maneja via Supabase Auth)
--   null,                            -- created_by
--   null                             -- updated_by
-- from public.pos_roles r
-- where r.nombre = 'Administrador'
--   and not exists (select 1 from public.pos_usuarios u where u.email = '<email-del-admin>');

-- ════════════════════════════════════════════════════════════
-- 3. Verificaciones post-setup
-- ════════════════════════════════════════════════════════════
-- select id, nombre, descripcion from public.pos_roles;
-- select id, clave from public.pos_permisos order by clave;
-- select * from public.pos_configuracion_empresa;
-- select nombre_completo, email, rol_id from public.pos_usuarios;
-- select codigo, nombre, tipo from public.pos_canales_venta; -- debe incluir 'web' para el checkout del Store
