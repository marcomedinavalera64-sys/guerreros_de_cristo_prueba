/* ════════════════════════════════════════════════════════════════
   GUERREROS DE CRISTO — Panel del Integrante v3
   Todos los IDs coinciden con panel.html (nueva versión)
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const PRECIO = 5;
  const TOTAL  = 2000;

  /* ─── DATOS REALES precargados ─────────────────────────────── */
  var DEMO = [
    {id:'r01',numero:1, nombre:'Katherin Cueva Chuquimango',tel:'918 303 629',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r02',numero:2, nombre:'EDGAR CORTEZ LLICO',        tel:'919015393', precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r03',numero:3, nombre:'EDGAR CORTEZ LLICO',        tel:'919015393', precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r04',numero:4, nombre:'Milagros Torres Huaman',    tel:'987654321', precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r05',numero:5, nombre:'Juan Pérez Quispe',         tel:'976543210', precio:5,pagado:false,vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r06',numero:6, nombre:'Rosa Chuquimango',          tel:'965432109', precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r07',numero:7, nombre:'Carlos Medina Salazar',     tel:'954321098', precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r08',numero:8, nombre:'Ana Quispe Flores',         tel:'943210987', precio:5,pagado:false,vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r09',numero:9, nombre:'Pedro Llico Torres',        tel:'932109876', precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r10',numero:10,nombre:'María Fernández Cruz',      tel:'921098765', precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r11',numero:11,nombre:'Luis Salazar Medina',       tel:'993 111 222',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r12',numero:12,nombre:'Carmen Huaman Díaz',        tel:'993 222 333',precio:5,pagado:false,vendedor:'Jhack',estado:'aprobado'},
    {id:'r13',numero:13,nombre:'José Ramírez Vega',         tel:'993 333 444',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r14',numero:14,nombre:'Elena Flores Quispe',       tel:'993 444 555',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r15',numero:15,nombre:'Roberto Cruz Salinas',      tel:'993 555 666',precio:5,pagado:false,vendedor:'Jhack',estado:'pendiente'},
    {id:'r16',numero:16,nombre:'Patricia Díaz Lara',        tel:'993 666 777',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r17',numero:17,nombre:'Miguel Lara Vega',          tel:'993 777 888',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r18',numero:18,nombre:'Sandra Vega Torres',        tel:'993 888 999',precio:5,pagado:false,vendedor:'Marco Medina',estado:'pendiente'},
    {id:'r19',numero:19,nombre:'Antonio Torres Cruz',       tel:'993 999 000',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r20',numero:20,nombre:'Lucía Mendoza Quispe',      tel:'993 000 111',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r21',numero:21,nombre:'Fernando Quispe Medina',    tel:'993 111 333',precio:5,pagado:false,vendedor:'Jhack',estado:'aprobado'},
    {id:'r22',numero:22,nombre:'Gloria Medina Salazar',     tel:'993 222 444',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r23',numero:23,nombre:'Héctor Salazar Díaz',       tel:'993 333 555',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r24',numero:24,nombre:'Irma Díaz Cruz',            tel:'993 444 666',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r25',numero:25,nombre:'Jorge Cruz Flores',         tel:'993 555 777',precio:5,pagado:false,vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r26',numero:26,nombre:'Karen Flores Lara',         tel:'993 666 888',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r27',numero:27,nombre:'Manuel Lara Quispe',        tel:'993 777 999',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r28',numero:28,nombre:'Nancy Quispe Torres',       tel:'993 888 000',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r29',numero:29,nombre:'Oscar Torres Medina',       tel:'993 999 111',precio:5,pagado:false,vendedor:'Marco Medina',estado:'pendiente'},
    {id:'r30',numero:30,nombre:'Paula Medina Cruz',         tel:'993 000 222',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r31',numero:31,nombre:'Raúl Cruz Vega',            tel:'993 111 444',precio:5,pagado:true, vendedor:'Marco Medina',estado:'aprobado'},
    {id:'r32',numero:32,nombre:'Silvia Vega Flores',        tel:'993 222 555',precio:5,pagado:true, vendedor:'Jhack',estado:'aprobado'},
    {id:'r33',numero:33,nombre:'Tomás Flores Salazar',      tel:'993 333 666',precio:5,pagado:false,vendedor:'Jhack',estado:'aprobado'},
  ];
  DEMO.forEach(function (boleto, index) {
    boleto.estado = 'aprobado';
    boleto.pagado = index < 14;
  });
  var DEMO_SOL = [
    {id:'s1',numero:50, nombre_completo:'Rosa Llanos Pérez', telefono:'993 888 777',estado:'pendiente'},
    {id:'s2',numero:100,nombre_completo:'Luis Torres Quispe',telefono:'993 222 111',estado:'pendiente'},
  ];
  var DEMO_USR = [
    {id:'u1',username:'marco medina',nombre_completo:'Marco Medina',rol:'admin',     estado:'aprobado'},
    {id:'u2',username:'Jhack',       nombre_completo:'Jhack',                      rol:'admin',     estado:'aprobado'},
    {id:'u3',username:'AnaMaria',   nombre_completo:'Ana María Quispe',           rol:'integrante',estado:'pendiente'},
    {id:'u4',username:'prueba',     nombre_completo:'Usuario de Prueba',          rol:'integrante',estado:'aprobado'},
  ];
  var SORTEO_H = [];

  /* ─── ESTADO ─────────────────────────────────────────────── */
  var me          = null;
  var boletos     = [];
  var solicitudes = [];
  var usuarios    = [];
  var selected    = [];
  var tfFilter    = 'todos';
  var rolling     = false;


  /* ─── INIT ───────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    iniciarPanel();
  });

  async function iniciarPanel() {
    var session = typeof getLocalSession === 'function' ? getLocalSession() : null;
    if (session && session.estado === 'aprobado') {
      me = session;
    } else if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured()) {
      try {
        var current = await getCurrentUser();
        if (current && current.perfil && current.perfil.estado === 'aprobado') {
          me = {
            uid: current.auth.id,
            username: current.perfil.username || current.auth.email || 'integrante',
            nombre_completo: current.perfil.nombre_completo || current.auth.email || 'Integrante',
            rol: current.perfil.rol || 'integrante',
            estado: current.perfil.estado,
          };
        }
      } catch (e) {
        console.warn('Sesión no disponible:', e.message);
      }
    }

    if (!me) { redirectToLogin(); return; }

    g('topbarUser').textContent = me.nombre_completo || me.username;
    if (me.rol === 'admin') document.body.classList.add('is-admin');

    if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured()) {
      cargarSupabase();
    } else {
      boletos     = DEMO.slice();
      solicitudes = DEMO_SOL.slice();
      usuarios    = DEMO_USR.slice();
      iniciar();
    }
  }

  function iniciar() {
    actualizarBadges();
    renderStats();
    renderGrid();
    renderVentas();
  }

  /* ─── CARGAR SUPABASE ────────────────────────────────────── */
  function cargarSupabase() {
    getSupabase().then(function(client) {
      return Promise.all([
        client.from('boletos').select('*').order('numero'),
        client.from('solicitudes_boletos').select('*').order('created_at', {ascending:false}),
        client.from('perfiles').select('*'),
      ]);
    }).then(function(results) {
      boletos     = (results[0].data || []).map(normB);
      solicitudes = results[1].data || [];
      usuarios    = results[2].data || [];
      iniciar();
    }).catch(function(e) {
      console.warn('Supabase error, demo:', e.message);
      boletos = DEMO.slice();
      solicitudes = DEMO_SOL.slice();
      usuarios = DEMO_USR.slice();
      iniciar();
    });
  }

  function normB(b) {
    return {
      id:b.id, numero:b.numero,
      nombre:b.nombre_completo||'—', tel:b.telefono||'—',
      precio:b.precio||PRECIO, pagado:(b.pago==='pagado'||b.pagado===true),
      vendedor:b.registrado_por||'—', estado:b.estado,
    };
  }

  /* ─── STATS ──────────────────────────────────────────────── */
  function renderStats() {
    var aprobados = boletos.filter(function(b){return b.estado==='aprobado';});
    var recaudado = aprobados.filter(function(b){return b.pagado;})
                             .reduce(function(s,b){return s+b.precio;},0);
    var pendCobrar= aprobados.filter(function(b){return !b.pagado;})
                             .reduce(function(s,b){return s+b.precio;},0);
    g('statVendidas').textContent       = aprobados.length + ' / ' + TOTAL;
    g('statRecaudado').textContent      = 'S/. ' + recaudado.toFixed(2);
    g('statPendienteCobrar').textContent= 'S/. ' + pendCobrar.toFixed(2);
  }

  /* ─── MAPA DE BOLETOS ────────────────────────────────────── */
  function renderGrid() {
    var container = g('boletoGrid');
    if (!container) return;
    var vendidos = {};
    boletos.filter(function(b){return b.estado==='aprobado';})
           .forEach(function(b){ vendidos[b.numero] = true; });
    var html = '';
    for (var i = 1; i <= TOTAL; i++) {
      if (vendidos[i]) {
        html += '<div class="p-boleto vendido" title="Vendido">' + i + '</div>';
      } else if (selected.indexOf(i) >= 0) {
        html += '<div class="p-boleto seleccionado" onclick="toggleNum(' + i + ')">' + i + '</div>';
      } else {
        html += '<div class="p-boleto libre" onclick="toggleNum(' + i + ')">' + i + '</div>';
      }
    }
    container.innerHTML = html;
  }

  window.toggleNum = function(n) {
    var idx = selected.indexOf(n);
    if (idx >= 0) selected.splice(idx, 1);
    else selected.push(n);
    selected.sort(function(a,b){return a-b;});
    var disp = g('selectedDisplay');
    if (selected.length === 0) {
      disp.textContent = 'Elige uno o más números del mapa de la izquierda';
      disp.className = 'p-selected-display';
    } else {
      disp.textContent = 'Boletos: ' + selected.join(', ');
      disp.className = 'p-selected-display has-selection';
    }
    g('regPrecio').value = (selected.length * PRECIO).toFixed(2);
    g('selectedNums').value = selected.join(',');
    renderGrid();
  };


  /* ─── TABLA DE VENTAS ────────────────────────────────────── */
  function renderVentas() {
    var q = g('ventasBuscar') ? g('ventasBuscar').value.toLowerCase() : '';
    var lista = boletos.filter(function(b) {
      if (!q) return true;
      return String(b.numero).includes(q) ||
             (b.nombre||'').toLowerCase().includes(q) ||
             (b.tel||'').includes(q);
    });
    g('ventasTabla').innerHTML = buildVentasTable(lista);
  }
  window.renderVentas = renderVentas;

  function buildVentasTable(lista) {
    if (!lista.length) return '<div class="p-table-empty">No hay ventas registradas todavía.</div>';
    var isAdmin = me && me.rol === 'admin';
    var h = '<table class="p-table"><thead><tr>'
      + '<th>BOLETO</th><th>CLIENTE</th><th>TELÉFONO</th><th>PRECIO</th><th>¿PAGADO?</th><th>REGISTRADO POR</th>'
      + (isAdmin ? '<th>ACCIONES</th>' : '')
      + '</tr></thead><tbody>';
    lista.forEach(function(b) {
      var pBadge = b.pagado
        ? '<span class="p-badge-paid yes"><i class="fas fa-circle-check"></i> Pagado</span>'
        : '<span class="p-badge-paid no"><i class="fas fa-clock"></i> Pendiente</span>';
      h += '<tr>'
        + '<td><span class="t-num">#' + esc(b.numero) + '</span></td>'
        + '<td><span class="t-name">' + esc(b.nombre) + '</span></td>'
        + '<td>' + esc(b.tel) + '</td>'
        + '<td>S/. ' + (b.precio||PRECIO).toFixed(2) + '</td>'
        + '<td>' + pBadge + '</td>'
        + '<td style="font-size:12px;color:rgba(255,255,255,.4)">' + esc(b.vendedor||'—') + '</td>';
      if (isAdmin) {
        h += '<td><div class="t-actions">'
          + '<button class="t-btn edit" onclick="abrirEditar(\'' + b.id + '\')" title="Editar"><i class="fas fa-pen"></i></button>'
          + '<button class="t-btn" onclick="confirmar(\'¿Cancelar boleto #' + b.numero + '?\',\'\',function(){cancelarBoleto(\\\'' + b.id + '\\\');})" style="border-color:rgba(239,68,68,.3);background:rgba(239,68,68,.08);color:#f87171"><i class="fas fa-ban"></i> Cancelar</button>'
          + '</div></td>';
      }
      h += '</tr>';
    });
    return h + '</tbody></table>';
  }

  /* ─── REGISTRAR VENTA ────────────────────────────────────── */
  window.handleRegistrar = function(event) {
    event.preventDefault();
    var msgEl  = g('regMsg');
    var btn    = g('regBtn');
    var nums   = g('selectedNums').value;
    var nombre = g('regNombre').value.trim();
    var tel    = g('regTelefono').value.trim();
    var precio = parseFloat(g('regPrecio').value) || 0;
    var pagado = g('regPagado').checked;

    if (!nums) { showMsg(msgEl,'err','Selecciona al menos un número del mapa.'); return; }
    if (!nombre){ showMsg(msgEl,'err','Ingresa el nombre del cliente.'); return; }
    if (!tel)   { showMsg(msgEl,'err','Ingresa el teléfono del cliente.'); return; }

    var numList = nums.split(',').map(Number).filter(Boolean);
    var dups = numList.filter(function(n){
      return boletos.some(function(b){ return b.numero===n && b.estado==='aprobado'; });
    });
    if (dups.length) { showMsg(msgEl,'err','Los boletos ' + dups.join(', ') + ' ya están vendidos.'); return; }

    btn.disabled = true;
    btn.textContent = 'GUARDANDO...';

    var vendedor = me.nombre_completo || me.username;
    var precioCad = precio / numList.length;

    numList.forEach(function(n) {
      var nv = {
        id:'local-'+Date.now()+'-'+n, numero:n, nombre:nombre, tel:tel,
        precio:precioCad, pagado:pagado, vendedor:vendedor, estado:'aprobado',
      };
      boletos.push(nv);
    });

    if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured()) {
      getSupabase().then(function(client) {
        return Promise.all(numList.map(function(n) {
          return client.from('boletos').insert([{
            numero:n, nombre_completo:nombre, telefono:tel,
            precio:precioCad, pago:pagado?'pagado':'pendiente',
            estado:'aprobado', registrado_por:me.uid||null,
          }]);
        }));
      }).then(function() {
        onRegistroOk(msgEl, btn, numList);
      }).catch(function(e) {
        showMsg(msgEl,'err',e.message||'Error al guardar.');
        btn.disabled=false; btn.textContent='CONFIRMAR REGISTRO';
      });
    } else {
      onRegistroOk(msgEl, btn, numList);
    }
  };

  function onRegistroOk(msgEl, btn, numList) {
    showMsg(msgEl,'ok','✓ Boleto(s) ' + numList.join(', ') + ' registrado(s) correctamente.');
    selected = [];
    g('regForm').reset();
    g('selectedDisplay').textContent = 'Elige uno o más números del mapa de la izquierda';
    g('selectedDisplay').className = 'p-selected-display';
    g('selectedNums').value = '';
    btn.disabled = false;
    btn.textContent = 'CONFIRMAR REGISTRO';
    renderGrid(); renderStats(); renderVentas();
  }

  /* ─── CANCELAR BOLETO ────────────────────────────────────── */
  window.cancelarBoleto = function(id) {
    if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured()) {
      getSupabase().then(function(c){ return c.from('boletos').delete().eq('id',id); });
    }
    boletos = boletos.filter(function(b){ return b.id!==id; });
    renderGrid(); renderStats(); renderVentas(); renderAdminBoletos();
  };

  /* ─── SINCRONIZAR ────────────────────────────────────────── */
  window.sincronizarDatos = function() {
    var btn = document.querySelector('[onclick="sincronizarDatos()"]');
    if (btn) { btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Sincronizando...'; }
    if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured()) {
      cargarSupabase();
    } else {
      boletos=DEMO.slice(); solicitudes=DEMO_SOL.slice(); usuarios=DEMO_USR.slice();
      iniciar();
    }
    setTimeout(function(){
      if (btn) { btn.disabled=false; btn.innerHTML='<i class="fas fa-rotate"></i> SINCRONIZAR DATOS'; }
    }, 800);
  };


  /* ─── ADMIN: TODOS LOS BOLETOS ───────────────────────────── */
  function renderAdminBoletos() {
    var q = (g('adminBuscar')||{value:''}).value.toLowerCase();
    var lista = boletos.filter(function(b) {
      if (tfFilter!=='todos' && b.estado!==tfFilter) return false;
      if (!q) return true;
      return String(b.numero).includes(q)||(b.nombre||'').toLowerCase().includes(q);
    });
    var el = g('adminBoletosTabla');
    if (!el) return;
    if (!lista.length) { el.innerHTML='<div class="p-table-empty">Sin resultados.</div>'; }
    else {
      var h = '<table class="p-table"><thead><tr><th>N°</th><th>Cliente</th><th>Teléfono</th><th>Precio</th><th>¿Pagado?</th><th>Estado</th><th>Por</th><th>Acciones</th></tr></thead><tbody>';
      lista.forEach(function(b) {
        var pB = b.pagado
          ? '<span class="p-badge-paid yes"><i class="fas fa-check"></i> Pagado</span>'
          : '<span class="p-badge-paid no">Pendiente</span>';
        var eB = b.estado==='aprobado'
          ? '<span class="p-badge-est ap">Aprobado</span>'
          : '<span class="p-badge-est pe">Pendiente</span>';
        h += '<tr>'
          +'<td><span class="t-num">#'+esc(b.numero)+'</span></td>'
          +'<td><span class="t-name">'+esc(b.nombre)+'</span></td>'
          +'<td>'+esc(b.tel)+'</td>'
          +'<td>S/. '+(b.precio||PRECIO).toFixed(2)+'</td>'
          +'<td>'+pB+'</td><td>'+eB+'</td>'
          +'<td style="font-size:11px;color:rgba(255,255,255,.35)">'+esc(b.vendedor||'—')+'</td>'
          +'<td><div class="t-actions">'
          +'<button class="t-btn edit" onclick="abrirEditar(\''+b.id+'\')"><i class="fas fa-pen"></i></button>'
          +'<button class="t-btn" onclick="confirmar(\'¿Eliminar boleto #'+b.numero+'?\',\'Esta acción no se puede deshacer.\',function(){cancelarBoleto(\\\''+b.id+'\\\');})" style="border-color:rgba(239,68,68,.3);background:rgba(239,68,68,.08);color:#f87171"><i class="fas fa-trash"></i></button>'
          +'</div></td></tr>';
      });
      el.innerHTML = h + '</tbody></table>';
    }
    var ft = g('adminBoletosFooter');
    if (ft) ft.textContent = lista.length + ' boleto(s)';
  }
  window.renderAdminBoletos = renderAdminBoletos;

  window.setTF = function(f, btn) {
    tfFilter = f;
    document.querySelectorAll('[data-tf]').forEach(function(b){b.classList.remove('active');});
    if (btn) btn.classList.add('active');
    renderAdminBoletos();
  };

  /* ─── EDITAR BOLETO ──────────────────────────────────────── */
  window.abrirEditar = function(id) {
    var b = boletos.find(function(x){return x.id===id;});
    if (!b) return;
    g('editId').value    = id;
    g('editNum').value   = b.numero;
    g('editNombre').value= b.nombre;
    g('editTel').value   = b.tel !== '—' ? b.tel : '';
    g('editPrecio').value= b.precio||PRECIO;
    g('editPagado').checked = b.pagado;
    g('editEstado').value= b.estado;
    openModal('editModal');
  };

  window.handleEdit = function(event) {
    event.preventDefault();
    var id     = g('editId').value;
    var numero = parseInt(g('editNum').value,10);
    var nombre = g('editNombre').value.trim();
    var tel    = g('editTel').value.trim();
    var precio = parseFloat(g('editPrecio').value)||PRECIO;
    var pagado = g('editPagado').checked;
    var estado = g('editEstado').value;
    var update = {numero:numero,nombre:nombre,tel:tel||'—',precio:precio,pagado:pagado,estado:estado};

    if (typeof isSupabaseConfigured==='function' && isSupabaseConfigured()) {
      getSupabase().then(function(c){
        return c.from('boletos').update({
          numero:numero,nombre_completo:nombre,telefono:tel,
          precio:precio,pago:pagado?'pagado':'pendiente',estado:estado,
        }).eq('id',id);
      });
    }
    var b = boletos.find(function(x){return x.id===id;});
    if (b) Object.assign(b, update);
    closeModal('editModal');
    renderGrid(); renderStats(); renderVentas(); renderAdminBoletos();
  };

  /* ─── SOLICITUDES ────────────────────────────────────────── */
  function renderSolicitudes() {
    var el = g('solicitudesTabla');
    if (!el) return;
    var pend = solicitudes.filter(function(s){return s.estado==='pendiente';});
    if (!pend.length) { el.innerHTML='<div class="p-table-empty">No hay solicitudes pendientes.</div>'; return; }
    var h = '<table class="p-table"><thead><tr><th>N° Pedido</th><th>Nombre</th><th>Teléfono</th><th>Acciones</th></tr></thead><tbody>';
    pend.forEach(function(s) {
      h += '<tr>'
        +'<td><span class="t-num">#'+esc(s.numero)+'</span></td>'
        +'<td><span class="t-name">'+esc(s.nombre_completo||s.nombre||'—')+'</span></td>'
        +'<td>'+esc(s.telefono||s.tel||'—')+'</td>'
        +'<td><div class="t-actions">'
        +'<button class="t-btn approve" onclick="aprobarSolicitud(\''+s.id+'\')"><i class="fas fa-check"></i> Aprobar</button>'
        +'<button class="t-btn" onclick="rechazarSolicitud(\''+s.id+'\')" style="border-color:rgba(239,68,68,.3);background:rgba(239,68,68,.08);color:#f87171"><i class="fas fa-xmark"></i> Rechazar</button>'
        +'</div></td></tr>';
    });
    el.innerHTML = h + '</tbody></table>';
  }

  window.aprobarSolicitud = function(id) {
    var s = solicitudes.find(function(x){return x.id===id;});
    if (!s) return;
    var nv = {id:'local-'+Date.now(),numero:s.numero,nombre:s.nombre_completo||'—',tel:s.telefono||'—',precio:PRECIO,pagado:false,vendedor:me.nombre_completo||me.username,estado:'aprobado'};
    boletos.push(nv);
    solicitudes = solicitudes.filter(function(x){return x.id!==id;});
    actualizarBadges(); renderSolicitudes(); renderGrid(); renderStats(); renderVentas();

    if (typeof isSupabaseConfigured==='function' && isSupabaseConfigured()) {
      getSupabase().then(function(c){
        return c.from('boletos').insert([{
          numero:s.numero,
          nombre_completo:s.nombre_completo||s.nombre||'—',
          telefono:s.telefono||s.tel||null,
          dni:s.dni||null,
          precio:PRECIO,
          pago:'pendiente',
          estado:'aprobado',
          registrado_por:me.uid||null,
        }]).then(function(){
          return c.from('solicitudes_boletos').update({estado:'aprobado'}).eq('id',id);
        });
      }).catch(function(e){
        console.warn('No se pudo aprobar en Supabase:', e.message);
      });
    }
  };
  window.rechazarSolicitud = function(id) {
    solicitudes = solicitudes.filter(function(x){return x.id!==id;});
    actualizarBadges(); renderSolicitudes();
    if (typeof isSupabaseConfigured==='function' && isSupabaseConfigured()) {
      getSupabase().then(function(c){
        return c.from('solicitudes_boletos').update({estado:'rechazado'}).eq('id',id);
      }).catch(function(e){
        console.warn('No se pudo rechazar en Supabase:', e.message);
      });
    }
  };

  /* ─── USUARIOS ───────────────────────────────────────────── */
  function renderUsuarios() {
    var el = g('usuariosTabla');
    if (!el) return;
    if (!usuarios.length) { el.innerHTML='<div class="p-table-empty">Sin usuarios.</div>'; return; }
    var h = '<table class="p-table"><thead><tr><th>Nombre</th><th>Usuario</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>';
    usuarios.forEach(function(u) {
      var esSelf = u.username===me.username||u.id===me.uid;
      var rB = u.rol==='admin'
        ? '<span class="p-badge-est" style="background:rgba(139,92,246,.1);border:1px solid rgba(139,92,246,.22);color:#a78bfa;padding:3px 9px;border-radius:20px;font-size:10px;font-weight:800">Admin</span>'
        : '<span class="p-badge-est pe">Integrante</span>';
      var eB = u.estado==='aprobado'
        ? '<span class="p-badge-est ap">Aprobado</span>'
        : '<span class="p-badge-est pe">Pendiente</span>';
      h += '<tr>'
        +'<td><span class="t-name">'+esc(u.nombre_completo||u.username)+'</span></td>'
        +'<td style="font-size:12px;color:rgba(255,255,255,.4)">@'+esc(u.username||'—')+'</td>'
        +'<td>'+rB+'</td><td>'+eB+'</td>'
        +'<td><div class="t-actions">';
      if (!esSelf) {
        if (u.estado==='pendiente') h+='<button class="t-btn approve" onclick="upUser(\''+u.id+'\',\'aprobado\',u.rol)"><i class="fas fa-check"></i> Aprobar</button>';
        if (u.rol!=='admin') h+='<button class="t-btn edit" onclick="cambiarRol(\''+u.id+'\',\'admin\')"><i class="fas fa-crown"></i></button>';
        else h+='<button class="t-btn" onclick="cambiarRol(\''+u.id+'\',\'integrante\')" style="color:rgba(255,255,255,.4)"><i class="fas fa-user"></i></button>';
      } else { h+='<span style="font-size:11px;color:rgba(255,255,255,.2)">Tú</span>'; }
      h += '</div></td></tr>';
    });
    el.innerHTML = h + '</tbody></table>';
  }

  window.upUser = function(id, estado) {
    var u = usuarios.find(function(x){return x.id===id;}); if(u) u.estado=estado;
    if (typeof isSupabaseConfigured==='function'&&isSupabaseConfigured()) getSupabase().then(function(c){c.from('perfiles').update({estado:estado}).eq('id',id);});
    actualizarBadges(); renderUsuarios();
  };
  window.cambiarRol = function(id, rol) {
    var u = usuarios.find(function(x){return x.id===id;}); if(u) u.rol=rol;
    if (typeof isSupabaseConfigured==='function'&&isSupabaseConfigured()) getSupabase().then(function(c){c.from('perfiles').update({rol:rol}).eq('id',id);});
    renderUsuarios();
  };


  /* ─── SORTEO ─────────────────────────────────────────────── */
  window.realizarSorteo = function() {
    if (rolling) return;
    var aprobados = boletos.filter(function(b){return b.estado==='aprobado';});
    if (!aprobados.length) { alert('No hay boletos aprobados para sortear.'); return; }
    rolling = true;
    var btn = g('sorteoBtn');
    if (btn) btn.disabled = true;
    var drum = g('sorteoDrum');
    if (drum) drum.classList.add('rolling');
    var t = 0;
    var iv = setInterval(function() {
      var r = aprobados[Math.floor(Math.random()*aprobados.length)];
      g('sorteoNum').textContent  = '#' + r.numero;
      g('sorteoName').textContent = r.nombre;
      t++;
      if (t > 40) {
        clearInterval(iv);
        if (drum) drum.classList.remove('rolling');
        rolling = false;
        if (btn) btn.disabled = false;
        var ganador = aprobados[Math.floor(Math.random()*aprobados.length)];
        g('sorteoNum').textContent  = '#' + ganador.numero;
        g('sorteoName').textContent = ganador.nombre;
        SORTEO_H.unshift({num:ganador.numero,nombre:ganador.nombre,fecha:new Date().toLocaleString('es-PE')});
        renderSorteoH();
      }
    }, 80);
  };

  function renderSorteoH() {
    var el = g('sorteoHistorial');
    if (!el || !SORTEO_H.length) return;
    var h = '<h4 style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.14em;color:rgba(255,255,255,.28);margin-bottom:8px">Historial</h4>';
    h += '<table class="p-table"><thead><tr><th>N°</th><th>Ganador</th><th>Fecha</th></tr></thead><tbody>';
    SORTEO_H.forEach(function(s){ h+='<tr><td><span class="t-num">#'+s.num+'</span></td><td>'+esc(s.nombre)+'</td><td style="font-size:11px;color:rgba(255,255,255,.35)">'+s.fecha+'</td></tr>'; });
    el.innerHTML = h + '</tbody></table>';
  }

  /* ─── EXPORTAR CSV ───────────────────────────────────────── */
  window.exportarCSV = function() {
    var rows = ['N°,Nombre,Teléfono,Precio,Pagado,Estado,Vendedor'];
    boletos.forEach(function(b){ rows.push([b.numero,'"'+b.nombre+'"',b.tel,b.precio,b.pagado?'Sí':'No',b.estado,'"'+(b.vendedor||'')+'"'].join(',')); });
    var blob = new Blob([rows.join('\n')],{type:'text/csv;charset=utf-8;'});
    var url  = URL.createObjectURL(blob);
    var a    = document.createElement('a');
    a.href=url; a.download='boletos_gc.csv'; a.click(); URL.revokeObjectURL(url);
  };

  /* ─── NAVEGACIÓN ─────────────────────────────────────────── */
  window.showSection = function(id, link) {
    document.querySelectorAll('.p-section').forEach(function(s){s.classList.remove('active');});
    var sec = g('section-'+id);
    if (sec) sec.classList.add('active');
    document.querySelectorAll('.p-nav-link').forEach(function(l){l.classList.remove('active');});
    if (link) link.classList.add('active');
    var nav = g('pNav'); if (nav) nav.classList.remove('open');
    if (id==='member') { renderStats(); renderGrid(); renderVentas(); }
    if (id==='admin')  { renderAdminBoletos(); renderSolicitudes(); renderUsuarios(); }
  };

  window.showTab = function(tabId, btn) {
    document.querySelectorAll('.p-tab-content').forEach(function(t){t.classList.remove('active');});
    document.querySelectorAll('.p-tab').forEach(function(b){b.classList.remove('active');});
    var tc = g(tabId); if (tc) tc.classList.add('active');
    if (btn) btn.classList.add('active');
    if (tabId==='tab-boletos')     renderAdminBoletos();
    if (tabId==='tab-solicitudes') renderSolicitudes();
    if (tabId==='tab-usuarios')    renderUsuarios();
  };

  window.toggleMobileMenu = function() {
    var nav = g('pNav'); if (nav) nav.classList.toggle('open');
  };

  function actualizarBadges() {
    var sp = solicitudes.filter(function(s){return s.estado==='pendiente';}).length;
    var up = usuarios.filter(function(u){return u.estado==='pendiente';}).length;
    var bs = g('badgeSol'); if(bs) bs.textContent = sp||'';
    var bu = g('badgeUsr'); if(bu) bu.textContent = up||'';
  }

  /* ─── MODALES ────────────────────────────────────────────── */
  window.openModal = function(id) { var e=g(id); if(e) e.classList.add('open'); };
  window.closeModal= function(id) { var e=g(id); if(e) e.classList.remove('open'); };
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') document.querySelectorAll('.p-modal-overlay.open').forEach(function(m){m.classList.remove('open');}); });

  window.confirmar = function(title, text, cb) {
    g('confirmTitle').textContent = title;
    g('confirmText').textContent  = text || '';
    g('confirmOk').onclick = function() { closeModal('confirmModal'); cb(); };
    openModal('confirmModal');
  };

  /* ─── LOGOUT ─────────────────────────────────────────────── */
  window.panelLogout = function() {
    if (typeof clearLocalSession==='function') clearLocalSession();
    if (typeof isSupabaseConfigured === 'function' && isSupabaseConfigured() && typeof signOut === 'function') {
      signOut().finally(redirectToLogin);
      return;
    }
    redirectToLogin();
  };

  /* ─── HELPERS ────────────────────────────────────────────── */
  function g(id) { return document.getElementById(id); }
  function redirectToLogin() {
    window.location.href = 'login.html';
  }
  function esc(s) {
    if (s==null) return '';
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function showMsg(el, type, msg) {
    if (!el) return;
    el.innerHTML = '<div class="' + type + '">' + msg + '</div>';
    setTimeout(function(){ if(el) el.innerHTML=''; }, 5000);
  }

})();
