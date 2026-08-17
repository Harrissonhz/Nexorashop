-- ============================================================
-- 13-migrate-timezone.sql — Configurar zona horaria Colombia
-- ============================================================
-- Ejecutar DESPUES de los scripts 01→12 (migracion V1→V2)
-- y ANTES de poner la aplicacion en produccion.
--
-- Contexto:
--   PostgreSQL usa UTC por defecto. Colombia es UTC-5.
--   Sin esta configuracion, las consultas JS que envian
--   fechas sin zona horaria (ej. "2026-07-05T00:00:00")
--   son interpretadas como UTC, generando un desfase de
--   5 horas en reportes, dashboard y filtros.
--
--   Esta configuracion hace que PostgreSQL interprete
--   cualquier string de fecha SIN timezone como hora
--   Colombia (America/Bogota, UTC-5).
--
--   No modifica datos existentes. timestamptz sigue
--   almacenando UTC internamente. Solo cambia la
--   interpretacion de strings sin timezone en queries.
--
-- Referencia: AGENTS.md seccion 5 (Zona horaria)
-- ============================================================

alter database postgres set timezone = 'America/Bogota';

-- Verificacion (debe mostrar 'America/Bogota'):
-- show timezone;
