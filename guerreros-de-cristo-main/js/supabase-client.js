/* ════════════════════════════════════════════════════════════════
   GUERREROS DE CRISTO — Cliente de Supabase
   ════════════════════════════════════════════════════════════════

   ⚠️  CONFIGURACIÓN OBLIGATORIA  ⚠️
   Reemplaza estas dos variables con las de TU proyecto de Supabase.
   Las encuentras en: Supabase Dashboard → Project Settings → API
       - Project URL   →  SUPABASE_URL
       - anon public   →  SUPABASE_ANON_KEY
   ════════════════════════════════════════════════════════════════ */

const SUPABASE_URL = 'https://TU-PROYECTO.supabase.co';
const SUPABASE_ANON_KEY = 'PEGA-AQUI-TU-ANON-KEY';

/* ─── Inicialización ──────────────────────────────────────────── */

// Carga dinámica de la librería de Supabase desde el CDN
let supabase = null;

async function initSupabase() {
  if (supabase) return supabase;

  // Si la librería no está cargada, la importamos
  if (!window.supabase || !window.supabase.createClient) {
    await new Promise(function (resolve, reject) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase-js.min.js';
      script.onload = resolve;
      script.onerror = function () {
        reject(new Error('No se pudo cargar la librería de Supabase.'));
      };
      document.head.appendChild(script);
    });
  }

  supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });

  return supabase;
}

/* ─── Utilidades de sesión ────────────────────────────────────── */

// Devuelve el cliente de Supabase (creándolo si hace falta)
async function getSupabase() {
  return await initSupabase();
}

// ¿Está configurado Supabase? (para mostrar avisos amigables)
function isSupabaseConfigured() {
  return (
    SUPABASE_URL &&
    SUPABASE_URL !== 'https://TU-PROYECTO.supabase.co' &&
    SUPABASE_ANON_KEY &&
    SUPABASE_ANON_KEY !== 'PEGA-AQUI-TU-ANON-KEY'
  );
}

// Devuelve el usuario actual + su perfil, o null si no hay sesión
async function getCurrentUser() {
  const client = await getSupabase();
  const { data: { session } } = await client.auth.getSession();

  if (!session) return null;

  // Traemos el perfil (nombre, rol, estado)
  const { data: perfil } = await client
    .from('perfiles')
    .select('*')
    .eq('id', session.user.id)
    .single();

  return {
    auth: session.user,
    perfil: perfil,
  };
}

// Cierra la sesión activa
async function signOut() {
  const client = await getSupabase();
  await client.auth.signOut();
}

/* ─── Aviso de configuración pendiente ────────────────────────── */
// Muestra un mensaje si Supabase aún no está configurado
function requireSupabaseConfig(contextMessage) {
  if (!isSupabaseConfigured()) {
    const msg =
      '⚠️ Supabase no está configurado todavía.\n\n' +
      (contextMessage || 'Para que esta página funcione,') +
      ' edita el archivo js/supabase-client.js y pega tu URL y anon key de Supabase. ' +
      'Consulta el README.md para las instrucciones paso a paso.';
    alert(msg);
    return false;
  }
  return true;
}
