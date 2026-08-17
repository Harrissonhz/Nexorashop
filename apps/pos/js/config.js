/**
 * config.js — Configuracion del cliente Nexorashop
 * =================================================
 * ⚠ NUNCA subir este archivo a GitHub (esta en .gitignore).
 * Generado desde config.ejemplo.js. El usuario pega aqui las
 * credenciales reales del proyecto Supabase de Nexorashop.
 */

const ENTORNO = 'development'; // 'development' | 'production'

const CONFIG = {
  development: {
    supabaseUrl: 'https://ohmrqqteuxoxyxuglohg.supabase.co',
    supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9obXJxcXRldXhveHl4dWdsb2hnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5Mzk2NDIsImV4cCI6MjEwMjUxNTY0Mn0.PLSdwc3AM0t09xfoTEnFwSDZBoH70kCjzpsOTa9M-Bk',
    supabaseServiceKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9obXJxcXRldXhveHl4dWdsb2hnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NjkzOTY0MiwiZXhwIjoyMTAyNTE1NjQyfQ.1HUE9QmLg13Vuh7UU1SUNmXujBeEnO_xzdCarDLdmUc',
  },
  production: {
    supabaseUrl: 'https://ohmrqqteuxoxyxuglohg.supabase.co',
    supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9obXJxcXRldXhveHl4dWdsb2hnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY5Mzk2NDIsImV4cCI6MjEwMjUxNTY0Mn0.PLSdwc3AM0t09xfoTEnFwSDZBoH70kCjzpsOTa9M-Bk',
    supabaseServiceKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9obXJxcXRldXhveHl4dWdsb2hnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NjkzOTY0MiwiZXhwIjoyMTAyNTE1NjQyfQ.1HUE9QmLg13Vuh7UU1SUNmXujBeEnO_xzdCarDLdmUc',
  }
};

// ============================================
// NO MODIFICAR DE AQUI EN ADELANTE
// ============================================
const SUPABASE_URL = CONFIG[ENTORNO].supabaseUrl;
const SUPABASE_ANON_KEY = CONFIG[ENTORNO].supabaseAnonKey;
const SUPABASE_SERVICE_KEY = CONFIG[ENTORNO].supabaseServiceKey;