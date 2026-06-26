/* ════════════════════════════════════════════════════════════════
   GUERREROS DE CRISTO — Lógica del módulo de Rifas
   ════════════════════════════════════════════════════════════════
   - Consulta pública de boletos (SOLO muestra los APROBADOS)
   - "Quiero Comprar": el público envía una solicitud

   Cuando Supabase esté configurado, las funciones usan la base de
   datos real. Mientras tanto, usan datos de ejemplo para que veas
   cómo funciona visualmente.
   ════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Datos de ejemplo (demo, sin Supabase aún) ─────────────── */
  const DEMO_BOLETOS = [
    { numero: 1, nombre_completo: 'María Fernández', telefono: '993 111 222', dni: '12345678', estado: 'aprobado' },
    { numero: 7, nombre_completo: 'José Ramírez', telefono: '993 333 444', dni: '87654321', estado: 'aprobado' },
    { numero: 15, nombre_completo: 'Lucía Mendoza', telefono: '993 555 666', dni: '11223344', estado: 'aprobado' },
    { numero: 22, nombre_completo: 'Pedro Salazar', telefono: '993 777 888', dni: '55667788', estado: 'aprobado' },
    { numero: 8, nombre_completo: 'Ana Vargas (pendiente)', telefono: '993 000 000', dni: '99998888', estado: 'pendiente' },
  ];

  /* Tab de búsqueda activo */
  let currentTab = 'numero';

  /* ════════════════════════════════════════════════════════════════
     NAVEGACIÓN (globals para onclick en el HTML)
     ════════════════════════════════════════════════════════════════ */

  // Abrir / cerrar el modal de compra
  window.rifaOpenBuy = function () {
    const modal = document.getElementById('buyModal');
    if (modal) modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.rifaCloseBuy = function () {
    const modal = document.getElementById('buyModal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
    // Reset al estado de formulario
    document.getElementById('buyForm').classList.remove('hidden');
    document.getElementById('buySuccess').classList.add('hidden');
  };

  // Scroll suave a la consulta
  window.rifaScrollToConsulta = function () {
    const el = document.getElementById('consulta');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Cerrar modal con tecla Escape o clic fuera
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') rifaCloseBuy();
  });
  document.addEventListener('click', function (e) {
    const modal = document.getElementById('buyModal');
    if (modal && e.target === modal) rifaCloseBuy();
  });

  /* ════════════════════════════════════════════════════════════════
     CONSULTA DE BOLETOS
     ════════════════════════════════════════════════════════════════ */

  // Cambiar entre buscar por número o por nombre
  window.rifaSwitchTab = function (tab) {
    currentTab = tab;

    // Actualizar botones
    document.querySelectorAll('.consulta-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    // Actualizar placeholder e ícono
    const input = document.getElementById('consultaInput');
    const icon = document.querySelector('.consulta-input-wrap > i');
    if (tab === 'numero') {
      input.placeholder = 'Ej: 15';
      input.type = 'number';
      icon.className = 'fas fa-hashtag';
    } else {
      input.placeholder = 'Ej: María';
      input.type = 'text';
      icon.className = 'fas fa-user';
    }
    input.value = '';

    // Limpiar resultado
    document.getElementById('consultaResultado').innerHTML = '';
  };

  // Buscar boleto
  window.rifaBuscar = async function () {
    const input = document.getElementById('consultaInput');
    const resultEl = document.getElementById('consultaResultado');
    const query = (input.value || '').trim();

    if (!query) {
      resultEl.innerHTML =
        '<div class="result-empty"><i class="fas fa-circle-info"></i>Ingresa un valor para buscar.</div>';
      return;
    }

    // Mostrar spinner
    resultEl.innerHTML = '<div class="loading-center"><div class="spinner"></div></div>';

    try {
      let boletos = [];

      if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured()) {
        // ── MODO REAL (Supabase) ──
        const client = await getSupabase();
        let queryBuilder = client
          .from('boletos')
          .select('numero, nombre_completo, telefono, dni, estado')
          .eq('estado', 'aprobado'); // ← CLAVE: solo aprobados

        if (currentTab === 'numero') {
          queryBuilder = queryBuilder.eq('numero', parseInt(query, 10));
        } else {
          queryBuilder = queryBuilder.ilike('nombre_completo', '%' + query + '%');
        }

        const { data, error } = await queryBuilder;
        if (error) throw error;
        boletos = data || [];
      } else {
        // ── MODO DEMO ──
        await new Promise(function (r) { setTimeout(r, 500); });
        boletos = DEMO_BOLETOS.filter(function (b) {
          if (b.estado !== 'aprobado') return false;
          if (currentTab === 'numero') {
            return b.numero === parseInt(query, 10);
          }
          return b.nombre_completo.toLowerCase().includes(query.toLowerCase());
        });
      }

      renderResultado(boletos);
    } catch (err) {
      console.error(err);
      resultEl.innerHTML =
        '<div class="result-empty"><i class="fas fa-triangle-exclamation"></i>Error al buscar. Inténtalo de nuevo.</div>';
    }
  };

  // Pintar el resultado de la búsqueda
  function renderResultado(boletos) {
    const resultEl = document.getElementById('consultaResultado');

    if (!boletos || boletos.length === 0) {
      resultEl.innerHTML =
        '<div class="result-empty"><i class="fas fa-circle-xmark"></i>' +
        'No encontramos un boleto aprobado con ese dato.<br>' +
        '<small style="font-weight:400;opacity:.8">Si recién lo compraste, puede estar pendiente de aprobación.</small>' +
        '</div>';
      return;
    }

    let html = '';
    boletos.forEach(function (b) {
      html +=
        '<div class="result-box result-found">' +
          '<div class="result-found-icon"><i class="fas fa-ticket"></i></div>' +
          '<div class="result-found-body">' +
            '<strong>Boleto N° ' + b.numero + ' — ' + escapeHtml(b.nombre_completo) + '</strong>' +
            '<span>DNI: ' + escapeHtml(b.dni || '-') + ' · Tel: ' + escapeHtml(b.telefono || '-') + '</span>' +
          '</div>' +
          '<span class="result-badge"><i class="fas fa-check"></i> Aprobado</span>' +
        '</div>';
    });
    resultEl.innerHTML = html;
  }

  /* ════════════════════════════════════════════════════════════════
     QUIERO COMPRAR (envío de solicitud)
     ════════════════════════════════════════════════════════════════ */

  window.rifaSubmitCompra = async function (event) {
    event.preventDefault();

    const numero = document.getElementById('buyNumero').value;
    const nombre = document.getElementById('buyNombre').value.trim();
    const telefono = document.getElementById('buyTelefono').value.trim();
    const dni = document.getElementById('buyDni').value.trim();
    const btn = event.target.querySelector('button[type="submit"]');

    if (!numero || !nombre || !telefono) {
      alert('Por favor completa todos los campos obligatorios.');
      return;
    }

    // Estado de carga
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>Enviando...';

    try {
      if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured()) {
        // ── MODO REAL ──
        // El público NO puede escribir directamente en 'boletos' (lo bloquea el RLS).
        // Aquí usamos una tabla pública de solicitudes. Si no existe, se envía por WhatsApp.
        const client = await getSupabase();
        const { error } = await client.from('solicitudes_boletos').insert([{
          numero: parseInt(numero, 10),
          nombre_completo: nombre,
          telefono: telefono,
          dni: dni || null,
          estado: 'pendiente',
        }]);

        if (error) throw error;
      } else {
        // ── MODO DEMO ──
        await new Promise(function (r) { setTimeout(r, 900); });
        console.log('[DEMO] Solicitud de compra:', { numero, nombre, telefono, dni });
      }

      // Mostrar estado de éxito
      document.getElementById('buyForm').classList.add('hidden');
      document.getElementById('buySuccess').classList.remove('hidden');

      // Limpiar formulario
      document.getElementById('buyForm').reset();
    } catch (err) {
      console.error(err);
      alert('Hubo un problema al enviar tu solicitud. Puedes escribirnos por WhatsApp: +51 993 790 722');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i>Enviar Solicitud';
    }
  };

  /* ════════════════════════════════════════════════════════════════
     UTILIDADES
     ════════════════════════════════════════════════════════════════ */

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* ─── Aviso de configuración (sutil, al pie) ─────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    if (typeof isSupabaseConfigured === 'function' && !isSupabaseConfigured()) {
      const consulta = document.getElementById('consultaResultado');
      if (consulta) {
        consulta.innerHTML =
          '<div class="result-hint">' +
          '<i class="fas fa-flask" style="color:#b28504;display:block;font-size:22px;margin-bottom:8px"></i>' +
          '<strong>Modo demostración.</strong> Prueba buscando el boleto <strong>15</strong> o el nombre <strong>María</strong>. ' +
          'Una vez conectado a Supabase, aquí aparecerán solo los boletos aprobados reales.' +
          '</div>';
      }
    }
  });

})();
