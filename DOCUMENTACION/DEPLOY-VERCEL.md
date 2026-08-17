# Despliegue en Vercel — Nexorashop

Guia paso a paso para publicar los 2 modulos del SaaS en Vercel (plan gratuito).
El repo Git de este proyecto entrega 2 aplicaciones estaticas:

| Aplicacion | Carpeta en el repo | Que es |
|---|---|---|
| POS (panel administrativo) | `apps/pos` | Login, ventas, caja, stock, compras, reportes, usuarios |
| Tienda Virtual (publica) | `apps/store` | Catalogo, carrito, checkout para clientes |

---

## 0. Requisitos previos

- [ ] Repositorio GitHub del cliente ya creado y con estos archivos subidos.
- [ ] Base de datos creada en Supabase del cliente (6 scripts ejecutados OK).
- [ ] Credenciales ya puestas en los archivos:
  - `apps/pos/js/config.js` (Project URL + anon + service key) — VER PASO 3 ANTES DE DEPLOY.
  - `apps/store/js/api/supabase-client.js` (Project URL + anon key publica).
- [ ] Cuenta en Vercel (https://vercel.com) con acceso al repo de GitHub.

---

## 1. Importar el repositorio en Vercel

1. Ir a https://vercel.com y entrar con la cuenta.
2. `Add New...` → `Project`.
3. Autorizar/importar el repositorio de Nexorashop.
4. **No** usar el "Import" de una sola vez para los 2 modulos: cada modulo es un
   proyecto Vercel separado. Se importa el mismo repo 2 veces, cambiando el
   "Root Directory".

---

## 2. Proyecto 1 — Tienda Virtual (modulo publico)

Configuracion del proyecto en Vercel:

| Campo | Valor |
|---|---|
| Framework Preset | `Other` |
| Root Directory | `apps/store` |
| Build Command | (vacio — no compila) |
| Output Directory | (vacio / por defecto) |
| Install Command | (vacio) |
| Variables de entorno | Ninguna (credenciales embebidas en JS) |

1. En el wizard de import: desplegar la seccion "Root Directory" y escribir `apps/store`.
2. Framework Preset seleccionar `Other`.
3. `Deploy`.
4. La tienda queda publica en una URL tipo `https://<proyecto-store>.vercel.app`.

NOTA: la anon key viaja en el JS publicado porque es publica por diseno.
Los datos estan protegidos por RLS (solo el checkout anonimo puede insertar
en pedidos; el catalogo es de solo lectura).

---

## 3. Proyecto 2 — POS (modulo administrativo)

| Campo | Valor |
|---|---|
| Framework Preset | `Other` |
| Root Directory | `apps/pos` |
| Build Command | (vacio) |
| Output Directory | (vacio / por defecto) |
| Install Command | (vacio) |
| Variables de entorno | Ninguna (credenciales embebidas en JS) |

### 3.1 PUNTO CRITICO: `config.js` esta excluido del repo

Por seguridad, `apps/pos/js/config.js` figura en `.gitignore` (contiene la
SERVICE ROLE key). Vercel publica lo que esta en el repo, asi que **si no se
hace nada, el POS desplegado quedara SIN config.js y el login fallara**.

Elegir UNA de las 2 opciones:

**OPCION A (recomendada para este proyecto — rapida): forzar el commit de config.js**

Como el repo es privado y exclusivo del cliente, se puede subir `config.js`
con las credenciales reales:

```bash
git add -f apps/pos/js/config.js
git commit -m "config: credenciales Supabase del cliente (repo privado)"
git push
```

Vercel redeploya automaticamente y el POS queda funcional.
Advertencia de seguridad: la service key queda en el historial del repo.
Si algun dia el repo se hace publico o se comparte, rotar la service key en
Supabase (Settings → API → `New key`) y actualizar `config.js`.

**OPCION B (mas segura): no subir config.js y generarlo en el deploy**

1. En Vercel, configurar variables de entorno del proyecto POS:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_KEY`
2. Crear un endpoint que genere `config.js` con esas variables y reescribir la
   ruta `/js/config.js` hacia el. Esto requiere un servidorless function en
   Vercel (`api/config.js` en `apps/pos`) y actualizar `vercel.json`.
3. Es mas trabajo inicial; usar solo si el requisito de no subir la key es
   estricto.

### 3.2 Desplegar

1. En el wizard: Root Directory `apps/pos`, Framework `Other`, `Deploy`.
2. Si se eligio la Opcion A, tras el `push` el proyecto se publica solo.
3. El POS queda en una URL tipo `https://<proyecto-pos>.vercel.app`.

NOTA: `vercel.json` ya incluye las rewrites de `factura-print` y
`cuenta-cobro-print` (clean URLs) — no hace falta configurar nada extra.

---

## 4. Prueba post-despliegue (smoke test)

En la URL del **POS**:
- [ ] `login.html` carga y muestra el logo.
- [ ] Login con el email/password del admin creado en Supabase Auth.
- [ ] Panel principal carga KPIs sin errores.
- [ ] Imprimir una factura de prueba (clean URL `factura-print?id=...`).

En la URL de la **Tienda**:
- [ ] Home carga (carrusel y menu de categorias — vacios hasta crear productos).
- [ ] Abrir un producto (fallback placeholder si no hay catalogo).
- [ ] Checkout anonimo crea el pedido en `st_pedidos` (verificar en Supabase).

---

## 5. Notas de seguridad

- La **service key** del POS solo existe en `apps/pos/js/config.js`. El archivo
  esta en `.gitignore` (se sube solo con la Opcion A, a un repo privado).
- La **anon key** del Store es publica por diseno; la proteccion real es RLS.
- El plan gratuito de Vercel pausa proyectos sin actividad; es normal.

---

## 6. Siguientes pasos tras el deploy

- Cargar **productos y categorias** (desde el POS: Productos → Categorias → Stock)
  o via importacion SQL. La base arranca vacia: sin productos, la tienda no
  muestra catalogo.
- Configurar **datos de empresa** (POS → Configuracion): NIT, razon social,
  telefono, logo, `store_url` (pegar la URL publica de la tienda).
- Dominio propio: Settings → Domains (requiere plan pago — opcional).
