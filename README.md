# Nexorashop

Sistema de comercio electronico para **Nexorashop**: Punto de Venta (POS) + Tienda Virtual (Store), construido con HTML + Tailwind CSS + JavaScript vanilla sobre Supabase.

## Estructura del repositorio

```
├── apps/
│   ├── pos/        # Modulo Punto de Venta (gestion interna del negocio)
│   └── store/      # Modulo Tienda Virtual (catalogo publico, carrito, checkout)
└── supabase/       # Scripts SQL: schema, seeds y setup inicial
```

## Requisitos previos

- Cuenta **Supabase** (plan gratuito) — base de datos, auth y API del proyecto.
- Cuenta **Vercel** (plan gratuito) — hosting de los 2 modulos.
- Repositorio **GitHub** de esta instancia.

## Configuracion (imprescindible antes de desplegar)

### 1. Supabase — Base de datos

1. Crear proyecto en https://supabase.com
2. Abrir **SQL Editor** y ejecutar en orden (¡el orden importa!):
   - `supabase/01-bootstrap.sql` (extensiones requeridas: unaccent)
   - `supabase/02-schema.sql` (35 tablas, RLS, indices, seeds de canales de venta)
   - `supabase/03-seed-permisos.sql` (roles Administrador/Vendedor y permisos)
   - `supabase/04-seed-store-grants.sql` (grants RLS para checkout anonimo del Store)
   - `supabase/06-rpcs-ventas.sql` (**OBLIGATORIO** — tabla `pos_consecutivos` + RPCs `generar_consecutivo`/`actualizar_finanzas_mensuales`; sin esto ventas falla con `404 PGRST202` — bug NexoraShop 2026-05)
   - `supabase/05-timezone.sql` (zona horaria America/Bogota)

   > **Atajo:** ejecutar `supabase/01-bootstrap.sql` completo — ya orquesta los 6 pasos en orden. Verificar al final con `select public.generar_consecutivo('VENTA','KBT');` (debe devolver `KBT-YYYY-00001`).
3. Crear el usuario administrador:
   - Dashboard → Authentication → Users → **Add user** (email + password + confirm)
   - Ejecutar la parte del bloque 2 de `supabase/90-setup-cliente.sql` con el UUID generado
   - Ejecutar el bloque 1 del mismo archivo para los datos de la empresa (ajustando NIT, email, resolucion, logo_url, store_url)

### 2. Credenciales de conexion

> **SEGURIDAD:** el modulo POS usa una service-role key. Jamas se sube a GitHub.

| Archivo | Contenido | Estado en Git |
|---|---|---|
| `apps/pos/js/config.js` | URL + anon + service-role de Supabase | **IGNORADO** (copiar desde `apps/pos/js/config.ejemplo.js`) |
| `apps/store/js/api/supabase-client.js` | URL + anon key del Store | Subir (anon key es publica por diseno; RLS protege los datos — reemplazar los placeholders `PEGA_AQUI_*`) |

Pegar las credenciales desde Supabase → Project Settings → API.

### 3. Branding de la tienda

Todos los datos de marca (nombre, logo, contacto, WhatsApp, redes sociales) se editan en **un solo archivo**:

```
apps/store/js/compartido/config-tienda.js
```

## Despliegue en Vercel

Crear **2 proyectos** con Root Directory distinto:

| Proyecto | Root Directory | URL sugerida |
|---|---|---|
| POS | `apps/pos` | `https://nexorashop-pos.vercel.app` |
| Store | `apps/store` | `https://nexorashop-store.vercel.app` |

1. Importar este repositorio en Vercel.
2. En cada proyecto, setear **Root Directory** a la carpeta del modulo.
3. Framework Preset: **Other** (HTML estatico; sin build).
4. El archivo `supabase-client.js` del Store contiene la anon key (publica) y se despliega con el repo. El `config.js` del POS **no** esta en Git — inyectarlo en Vercel:

   **Opcion recomendada:** configurar `config.js` via Vercel CLI o subirlo manualmente al proyecto POS (fuera del control de git), siguiendo las instrucciones de `apps/pos/js/config.ejemplo.js`.

5. En el POS, el link "Tienda Virtual" del sidebar se configura desde la pagina **Configuracion** (campo "URL Tienda Virtual").

## Uso

- **POS** (`/apps/pos`): login con el usuario administrador creado, apertura de caja, registro de ventas, inventario, compras, gastos, facturacion, reportes.
- **Store** (`/apps/store`): catalogo publico con carrito y checkout; los pedidos se crean como canal `web`.

## Notas tecnicas

- Sin frameworks SPA: HTML semantico + Tailwind CSS (CDN) + JavaScript vanilla.
- API a Supabase via fetch() directo (PostgREST), sin clientes ni ORMs.
- PWA: ambas apps instalables (manifest + service-worker).
- Cache del Service Worker: versionado `YYYYMMDD-NN`; incrementar NN en cada deploy del mismo dia.