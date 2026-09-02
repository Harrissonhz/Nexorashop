# Checklist Deploy Cliente — Template Kubit (POS + Store)

> **Objetivo:** evitar que un nuevo cliente (copia del template Kubit) quede bloqueado al crear su primera venta con `Error inesperado al procesar la venta` / `404 PGRST202 generar_consecutivo`.

## Origen del bug

El template base `specs/01-schema.sql` (35 tablas) **no versionaba** las 2 RPCs que el frontend POS invoca desde el dia 1:

* `apps/pos/js/paginas/ventas.js:635` → `rpc('generar_consecutivo', {p_entidad:'VENTA', p_prefijo:'KBT'})` — genera `numero_venta` con formato `KBT-YYYY-NNNNN`
* `apps/pos/js/paginas/ventas-rapido.js:449` → mismo contrato
* `apps/pos/js/compartido/database.js:1277` → `rpc('actualizar_finanzas_mensuales', {p_anio,p_mes,p_venta_bruta,p_descuento,p_costo_comision,p_costo_mercaderia})` — acumula la venta en `pos_finanzas_mensuales`

Sin ellas Supabase responde `404 PGRST202: Could not find function public.generar_consecutivo` y el catch en `ventas.js:737` muestra el toast generico. El error se vio por primera vez en **NexoraShop (2026-05)** y tambien en `HSM_FamilySportMALO` (parcheado como FASE 7). El fix canonico esta en `supabase/06-rpcs-ventas.sql`.

## Que copiar al crear un nuevo cliente

Cuando clonas `C:\hz\SAAS-KUBIT` (o `specs/`) para un cliente nuevo (ej. `Nexorashop`, `ClienteX`):

**Copiar SIEMPRE estos 4 archivos SQL juntos — son atomicos:**

| Orden | Archivo template | Destino cliente | Contenido |
|---|---|---|---|
| 1 | `specs/01-schema.sql` | `supabase/02-schema.sql` | 35 tablas + triggers + RLS |
| 2 | `specs/02-seed-permisos.sql` | `supabase/03-seed-permisos.sql` | roles/permisos |
| 3 | `specs/03-seed-store-grants.sql` | `supabase/04-seed-store-grants.sql` | grants anon Store |
| 4 | **`specs/04-rpcs-ventas.sql`** | **`supabase/06-rpcs-ventas.sql`** | **`pos_consecutivos` + 2 RPCs criticas** |

Si olvidas el paso 4, el POS compila pero **todas las ventas fallan en runtime**.

En el repo template el orquestador es `specs/00-bootstrap.sql` (PASO 4 documentado). En cada cliente el equivalente es `supabase/01-bootstrap.sql` (PASO 4 + PASO 5 timezone).

## Deploy en Supabase (SQL Editor)

Ejecutar en este orden, bloque por bloque, sin saltos:

1. `01-bootstrap.sql` → `create extension unaccent`
2. `02-schema.sql` (o el contenido de `01-schema.sql` si usas bootstrap orquestado)
3. `03-seed-permisos.sql`
4. `04-seed-store-grants.sql`
5. **`06-rpcs-ventas.sql` ← OBLIGATORIO**
6. `05-timezone.sql` (`ALTER DATABASE postgres SET timezone = 'America/Bogota'`)
7. `90-setup-cliente.sql` (datos empresa + usuario admin via Auth)

### Verificacion post-deploy (2 min)

En SQL Editor, con rol `authenticated`:

```sql
-- 1. RPC generar_consecutivo debe existir y ser incremental
select public.generar_consecutivo('VENTA','KBT'); -- → KBT-2026-00001
select public.generar_consecutivo('VENTA','KBT'); -- → KBT-2026-00002

-- 2. Tabla backing existe
select * from public.pos_consecutivos where entidad='VENTA';

-- 3. RPC finanzas existe (no comitea, solo verifica firma)
select proname, pg_get_function_identity_arguments(oid)
from pg_proc where proname in ('generar_consecutivo','actualizar_finanzas_mensuales');

-- 4. Grants
select grantee, privilege_type from information_schema.routine_privileges
where routine_name='generar_consecutivo';
```

En el POS (navegador):

* Abrir `apps/pos/ventas.html` → DevTools → Network → filtrar `rpc/generar_consecutivo` debe ser `200` (no `404`).
* Crear venta de prueba (1 producto con stock >0, cliente `222222222222`, canal fisico, metodo Transferencia) → debe aparecer modal `Venta Completada` y `select numero_venta from pos_ventas order by created_at desc limit 1` con formato `KBT-YYYY-...`.

Si ves `404 PGRST202` en Network, el archivo `06-rpcs-ventas.sql` no se ejecuto o el schema cache no se refresco (esperar 10s y reintentar; Supabase invalida el cache automatico al crear la funcion).

## Que hacer si un cliente ya esta en produccion y reporta el error

1. No tocar `apps/pos/js/paginas/ventas.js` ni `database.js` — el frontend esta bien.
2. Abrir Supabase del cliente → SQL Editor → pegar y ejecutar `supabase/06-rpcs-ventas.sql` completo (es idempotente, `if not exists` / `create or replace`).
3. Verificar con `select public.generar_consecutivo('VENTA','KBT');`.
4. Recargar POS (hard refresh) y reprobar venta.
5. No se pierden datos; `pos_consecutivos` arranca en `1` para el anio actual, no afecta ventas ya creadas (aunque en NexoraShop no habia ninguna por el bug).

## Referencias

* Fix canonico: `Nexorashop/supabase/06-rpcs-ventas.sql` (copia de `specs/04-rpcs-ventas.sql`)
* Origen HSM: `HSM_FamilySportMALO/specs/01-schema.sql:2198-2419` (FASE 7) y `15-produccion-distribucion-cartera.sql`
* Contrato frontend: `apps/pos/js/paginas/ventas.js:635`, `database.js:1275-1290`
* Template base parcheado: `specs/00-bootstrap.sql` PASO 4 + `specs/04-rpcs-ventas.sql`
