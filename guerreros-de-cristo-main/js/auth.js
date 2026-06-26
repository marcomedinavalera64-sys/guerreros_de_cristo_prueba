/* ════════════════════════════════════════════════════════════════
   GUERREROS DE CRISTO — Autenticación (login + registro)
   ════════════════════════════════════════════════════════════════
   Sistema de usuarios locales + Supabase Auth (cuando esté conf.)
   ════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Usuarios locales (demo/local) ────────────────────────── */
  // Contraseñas en texto plano sólo para modo local sin Supabase.
  // En producción con Supabase, el hash lo gestiona Supabase Auth.
  const LOCAL_USERS = [
    {
      username: 'marco medina',
      aliases: ['MarcoMedina', 'marcomedina'],
      password: 'marco medina',
      nombre_completo: 'Marco Medina',
      rol: 'admin',
      estado: 'aprobado',
    },
    {
      username: 'Jhack',
      aliases: ['Jhacksot', 'jhack', 'jhacksot'],
      password: '60670806',
      nombre_completo: 'Jhack',
      rol: 'admin',
      estado: 'aprobado',
    },
    {
      username: 'prueba',
      aliases: ['Prueba', 'userprueba', 'test'],
      password: 'prueba123',
      nombre_completo: 'Usuario de Prueba',
      rol: 'integrante',
      estado: 'aprobado',
    },
  ];

  /* ─── Al cargar: si ya hay sesión, ir al panel ──────────────── */
  document.addEventListener('DOMContentLoaded', async function () {
    // Solo ejecutar en páginas de auth (login/registro), no en el panel
    const esAuthPage = document.getElementById('loginForm') || document.getElementById('registroForm');
    if (!esAuthPage) return;

    // Verificar sesión local primero
    const session = getLocalSession();
    if (session && session.estado === 'aprobado') {
      redirectToPanel();
      return;
    }

    if (!isSupabaseConfigured()) return; // modo demo/local
    try {
      const user = await getCurrentUser();
      if (user && user.perfil && user.perfil.estado === 'aprobado') {
        redirectToPanel();
      }
    } catch (e) {
      /* sin sesión, nada que hacer */
    }
  });

  /* ════════════════════════════════════════════════════════════════
     LOGIN
     ════════════════════════════════════════════════════════════════ */
  window.handleLogin = async function (event) {
    event.preventDefault();
    clearMsg();

    // Soporte para campo "username" (nuevo) o "email" (fallback legacy)
    const usernameField = document.getElementById('username');
    const emailField    = document.getElementById('email');
    const identifier    = usernameField
      ? usernameField.value.trim()
      : (emailField ? emailField.value.trim() : '');

    const password = document.getElementById('password').value;
    const btn      = document.getElementById('loginBtn');

    if (!identifier || !password) {
      showMsg('form-error', '<i class="fas fa-triangle-exclamation"></i> Completa todos los campos.');
      return;
    }

    setLoading(btn, true, 'Ingresando...');

    try {
      // ── MODO LOCAL (sin Supabase) ──────────────────────────────
      if (!isSupabaseConfigured()) {
        await delay(600);

        const found = LOCAL_USERS.find(function (u) {
          return matchesUser(u, identifier) && u.password === password;
        });

        if (!found) {
          throw new Error('Usuario o contraseña incorrectos.');
        }
        if (found.estado === 'pendiente') {
          throw new Error('Tu cuenta está <strong>pendiente de aprobación</strong>.');
        }
        if (found.estado === 'rechazado') {
          throw new Error('Tu cuenta fue <strong>rechazada</strong>. Contacta al administrador.');
        }

        // Guardar sesión local
        saveLocalSession(found);
        showMsg('form-success',
          '<i class="fas fa-check"></i> ¡Bienvenido, ' + found.nombre_completo + '! Redirigiendo...');
        setTimeout(function () {
          redirectToPanel();
        }, 800);
        return;
      }

      // ── MODO REAL (Supabase) ───────────────────────────────────
      // En Supabase el login es siempre con email, así que el campo
      // "username" se trata como email si contiene "@", o se mapea.
      const email = identifier.includes('@') ? identifier : toLocalEmail(identifier);
      const client = await getSupabase();
      const { data, error } = await client.auth.signInWithPassword({ email, password });

      if (error) throw error;

      const { data: perfil } = await client
        .from('perfiles')
        .select('rol, estado, nombre_completo, username')
        .eq('id', data.user.id)
        .single();

      if (!perfil) {
        await client.auth.signOut();
        throw new Error('Tu perfil no existe. Contacta al administrador.');
      }
      if (perfil.estado === 'pendiente') {
        await client.auth.signOut();
        showMsg('form-error',
          '<i class="fas fa-clock"></i> Tu cuenta aún está <strong>pendiente de aprobación</strong>.');
        return;
      }
      if (perfil.estado === 'rechazado') {
        await client.auth.signOut();
        showMsg('form-error',
          '<i class="fas fa-circle-xmark"></i> Tu solicitud fue <strong>rechazada</strong>.');
        return;
      }

      showMsg('form-success',
        '<i class="fas fa-check"></i> ¡Bienvenido, ' + (perfil.nombre_completo || '') + '! Redirigiendo...');
      saveLocalSession({
        uid: data.user.id,
        username: perfil.username || identifier,
        nombre_completo: perfil.nombre_completo || identifier,
        rol: perfil.rol,
        estado: perfil.estado,
      });
      setTimeout(function () {
        redirectToPanel();
      }, 800);

    } catch (err) {
      console.error(err);
      showMsg('form-error',
        '<i class="fas fa-triangle-exclamation"></i> ' + (err.message || 'Error al iniciar sesión.'));
    } finally {
      setLoading(btn, false, '<i class="fas fa-right-to-bracket"></i>Ingresar');
    }
  };

  /* ════════════════════════════════════════════════════════════════
     REGISTRO (solicitud de acceso → queda pendiente)
     ════════════════════════════════════════════════════════════════ */
  window.handleRegistro = async function (event) {
    event.preventDefault();
    clearMsg();

    const nombre   = document.getElementById('nombre_completo').value.trim();
    const email    = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const password2= document.getElementById('password2').value;
    const btn      = document.getElementById('registroBtn');

    if (password !== password2) {
      showMsg('form-error', '<i class="fas fa-triangle-exclamation"></i> Las contraseñas no coinciden.');
      return;
    }

    setLoading(btn, true, 'Enviando...');

    try {
      if (isSupabaseConfigured()) {
        const client = await getSupabase();
        const { data, error } = await client.auth.signUp({
          email: email,
          password: password,
          options: { data: { nombre_completo: nombre } },
        });
        if (error) throw error;
        if (data.user && !data.session) {
          showMsg('form-success',
            '<i class="fas fa-envelope-circle-check"></i> Revisa tu correo para confirmar tu cuenta.');
        }
      } else {
        await delay(800);
      }

      document.getElementById('registroForm').classList.add('hidden');
      document.getElementById('pendingNotice').classList.remove('hidden');

    } catch (err) {
      console.error(err);
      showMsg('form-error',
        '<i class="fas fa-triangle-exclamation"></i> ' + (err.message || 'Error al registrarse.'));
    } finally {
      setLoading(btn, false, '<i class="fas fa-paper-plane"></i>Enviar Solicitud');
    }
  };

  /* ════════════════════════════════════════════════════════════════
     SESIÓN LOCAL (sessionStorage)
     ════════════════════════════════════════════════════════════════ */
  function saveLocalSession(user) {
    sessionStorage.setItem('gc_user', JSON.stringify({
      uid: user.uid || null,
      nombre_completo: user.nombre_completo,
      username: user.username,
      rol: user.rol,
      estado: user.estado,
    }));
  }

  function getLocalSession() {
    try {
      const raw = sessionStorage.getItem('gc_user');
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  // Exponer para uso en panel.html
  window.getLocalSession = getLocalSession;
  window.clearLocalSession = function () {
    sessionStorage.removeItem('gc_user');
  };

  /* ════════════════════════════════════════════════════════════════
     UTILIDADES DE UI
     ════════════════════════════════════════════════════════════════ */
  function showMsg(type, html) {
    const el = document.getElementById('authMsg');
    if (!el) return;
    el.innerHTML = '<div class="' + type + '">' + html + '</div>';
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearMsg() {
    const el = document.getElementById('authMsg');
    if (el) el.innerHTML = '';
  }

  function setLoading(btn, loading, normalHtml) {
    if (!btn) return;
    if (loading) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
    } else {
      btn.disabled = false;
      btn.innerHTML = normalHtml;
    }
  }

  function delay(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function normalizeLogin(value) {
    return String(value || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function matchesUser(user, identifier) {
    const wanted = normalizeLogin(identifier);
    const accepted = [user.username].concat(user.aliases || []);
    return accepted.some(function (value) {
      return normalizeLogin(value) === wanted;
    });
  }

  function toLocalEmail(identifier) {
    const slug = normalizeLogin(identifier).replace(/[^a-z0-9._-]/g, '');
    return (slug || 'usuario') + '@guerreros.local';
  }

  function redirectToPanel() {
    window.location.href = 'panel.html';
  }

})();
