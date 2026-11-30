(() => {
  const STORAGE_KEY = 'next_utxj_2026_bitacora_v1';

  const DAYS = [
    { id: '2026-11-23', short: 'Lun 23', label: 'Lunes 23 de noviembre', tag: 'DÍA 1 · INAUGURACIÓN' },
    { id: '2026-11-24', short: 'Mar 24', label: 'Martes 24 de noviembre', tag: 'DÍA 2 · INTELIGENCIA ARTIFICIAL' },
    { id: '2026-11-25', short: 'Mié 25', label: 'Miércoles 25 de noviembre', tag: 'DÍA 3 · CIBERSEGURIDAD Y CLOUD' },
    { id: '2026-11-26', short: 'Jue 26', label: 'Jueves 26 de noviembre', tag: 'DÍA 4 · DESARROLLO E INNOVACIÓN' },
    { id: '2026-11-27', short: 'Vie 27', label: 'Viernes 27 de noviembre', tag: 'DÍA 5 · CIERRE Y HACKATHON' }
  ];

  const TYPE_LABELS = {
    magistral: 'Conferencia magistral',
    conferencia: 'Ponencia / Conferencia',
    taller: 'Taller práctico',
    demostracion: 'Demostración / Panel'
  };

  const CATALOG = [
    { catId: 'c1', day: '2026-11-23', type: 'magistral', time: '10:00 – 11:30 hrs', title: 'Ingeniería de Software en la era de los agentes autónomos', speaker: 'Dra. Elena Villalobos · UNAM' },
    { catId: 'c2', day: '2026-11-23', type: 'conferencia', time: '12:00 – 13:00 hrs', title: 'De la Sierra Norte al ecosistema global: talento tech regional', speaker: 'Mtro. Carlos Domínguez · TechPuebla' },
    { catId: 'c3', day: '2026-11-24', type: 'taller', time: '09:30 – 12:30 hrs', title: 'Taller: Construcción de flujos RAG con modelos abiertos', speaker: 'Ing. Valeria Ortega · CloudMX' },
    { catId: 'c4', day: '2026-11-24', type: 'conferencia', time: '15:00 – 16:00 hrs', title: 'Ética y gobernanza de datos en sistemas predictivos', speaker: 'Dr. Héctor Salgado · INAOE' },
    { catId: 'c5', day: '2026-11-25', type: 'taller', time: '10:00 – 13:00 hrs', title: 'Taller: Hardening de APIs REST y detección temprana de intrusiones', speaker: 'Ing. Marco Antonio Cruz · SecOps Lab' },
    { catId: 'c6', day: '2026-11-25', type: 'magistral', time: '16:00 – 17:30 hrs', title: 'Arquitecturas Zero-Trust para infraestructuras híbridas', speaker: 'Mtra. Fernanda Soto · CyberLatam' },
    { catId: 'c7', day: '2026-11-26', type: 'demostracion', time: '11:00 – 12:30 hrs', title: 'Panel: Lo que buscan los equipos de ingeniería en perfiles junior', speaker: 'Panel de Líderes Técnicos' },
    { catId: 'c8', day: '2026-11-26', type: 'taller', time: '14:30 – 17:00 hrs', title: 'Taller: Diseño de interfaces accesibles y sistemas de diseño', speaker: 'Lic. Sofía Paredes · UX Collective' },
    { catId: 'c9', day: '2026-11-27', type: 'demostracion', time: '10:00 – 13:00 hrs', title: 'Demo Day: Presentación de prototipos NEXT UTXJ 2026', speaker: 'Comité Evaluador TI' }
  ];

  const DEFAULT_DATA = {
    isDemo: true,
    profile: {
      name: 'Ana Sofía Mendoza Ríos',
      meta: 'Ingeniería en Desarrollo y Gestión de Software · Matrícula 2024TI089',
      focus: 'Desarrollo Web & Cloud',
      goal: 'Integrar prácticas de arquitectura limpia y automatización con IA en mi proyecto integrador de octavo cuatrimestre antes de finalizar enero de 2027.'
    },
    events: [
      {
        id: 'ev-1',
        catId: 'c1',
        day: '2026-11-23',
        type: 'magistral',
        time: '10:00 – 11:30 hrs',
        title: 'Ingeniería de Software en la era de los agentes autónomos',
        speaker: 'Dra. Elena Villalobos · UNAM',
        learned: 'La diferencia entre automatización determinista y agentes basados en LLM con herramientas, además de la importancia de evaluar alucinaciones mediante pruebas automatizadas.',
        liked: 'La demostración en vivo de cómo un agente revisa pull requests y sugiere pruebas unitarias sin perder trazabilidad humana.',
        action: 'Documentar los criterios de aceptación de mi proyecto integrador y probar un flujo de revisión asistida en GitHub.'
      },
      {
        id: 'ev-2',
        catId: 'c3',
        day: '2026-11-24',
        type: 'taller',
        time: '09:30 – 12:30 hrs',
        title: 'Taller: Construcción de flujos RAG con modelos abiertos',
        speaker: 'Ing. Valeria Ortega · CloudMX',
        learned: 'Fragmentación semántica de documentos (chunking), generación de embeddings y búsqueda vectorial para responder preguntas sobre normativa interna.',
        liked: 'Que toda la práctica se ejecutó con contenedores locales sin depender de APIs de pago.',
        action: 'Crear un prototipo de buscador documental para los manuales de laboratorio de la carrera.'
      },
      {
        id: 'ev-3',
        catId: 'c5',
        day: '2026-11-25',
        type: 'taller',
        time: '10:00 – 13:00 hrs',
        title: 'Taller: Hardening de APIs REST y detección temprana de intrusiones',
        speaker: 'Ing. Marco Antonio Cruz · SecOps Lab',
        learned: 'Configuración de rate-limiting, validación estricta de esquemas JSON y rotación de tokens JWT de corta duración.',
        liked: 'El ejercicio práctico de auditoría sobre una API vulnerable para identificar fugas de información en encabezados HTTP.',
        action: 'Auditar los endpoints de autenticación de nuestro sistema actual y añadir limitación de peticiones.'
      }
    ]
  };

  let state = loadState();
  let selectedDay = 'all';
  let selectedType = 'all';
  let allCollapsed = false;
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return structuredClone(DEFAULT_DATA);
  }

  function saveState(markCustom = true) {
    if (markCustom) state.isDemo = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    renderAll();
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  function getInitials(name) {
    return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'NX';
  }

  function escapeHtml(str = '') {
    return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function renderProfile() {
    const { name, meta, focus, goal } = state.profile;
    document.getElementById('avatarInitials').textContent = getInitials(name);
    document.getElementById('studentName').textContent = name;
    document.getElementById('studentMeta').textContent = meta;
    document.getElementById('focusArea').textContent = focus;
    document.getElementById('goalQuote').textContent = `“${goal.replace(/^[“"]|[”"]$/g, '')}”`;

    const badge = document.getElementById('modeBadge');
    if (state.isDemo) {
      badge.textContent = 'EJEMPLO SIMULADO';
      badge.style.background = 'rgba(6,182,212,.14)';
      badge.style.color = '#67e8f9';
      badge.style.borderColor = 'rgba(6,182,212,.4)';
    } else {
      badge.textContent = 'BITÁCORA PERSONAL';
      badge.style.background = 'rgba(79,70,229,.25)';
      badge.style.color = '#c7d2fe';
      badge.style.borderColor = 'rgba(129,140,248,.45)';
    }
  }

  function renderStats() {
    const total = state.events.length;
    const daysCount = new Set(state.events.map(e => e.day)).size;
    const completeCount = state.events.filter(e => e.learned.trim() && e.liked.trim() && e.action.trim()).length;

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statDays').textContent = daysCount;
    document.getElementById('statDone').textContent = completeCount;
  }

  function renderDayFilters() {
    const container = document.getElementById('dayFilters');
    const counts = { all: state.events.length };
    DAYS.forEach(d => { counts[d.id] = 0; });
    state.events.forEach(e => { if (counts[e.day] !== undefined) counts[e.day]++; });

    const buttons = [
      { id: 'all', label: 'Toda la ruta', count: counts.all },
      ...DAYS.map(d => ({ id: d.id, label: d.short, count: counts[d.id] }))
    ];

    container.innerHTML = buttons.map(b => `
      <button type="button" class="daybtn ${selectedDay === b.id ? 'selected' : ''}" data-day="${b.id}">
        <span>${b.label}</span>
        <span class="count">${b.count}</span>
      </button>
    `).join('');

    container.querySelectorAll('.daybtn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDay = btn.dataset.day;
        renderDayFilters();
        renderTimeline();
      });
    });
  }

  function renderTimeline() {
    const container = document.getElementById('timeline');
    const filtered = state.events.filter(ev => {
      const matchDay = selectedDay === 'all' || ev.day === selectedDay;
      const matchType = selectedType === 'all' || ev.type === selectedType;
      return matchDay && matchType;
    });

    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          <h3>Sin actividades en esta vista</h3>
          <p>No hay conferencias o talleres registrados con los filtros actuales. Agrega una sesión desde el programa oficial o crea una entrada libre.</p>
          <button type="button" class="btn soft" id="emptyAddBtn">+ Explorar programa oficial</button>
        </div>
      `;
      document.getElementById('emptyAddBtn')?.addEventListener('click', openCatalogModal);
      return;
    }

    const grouped = DAYS.map(day => ({
      ...day,
      items: filtered.filter(ev => ev.day === day.id)
    })).filter(g => g.items.length > 0);

    container.innerHTML = grouped.map(group => `
      <div class="daygroup">
        <div class="daylabel">
          <strong>${group.label}</strong>
          <span class="separator"></span>
          <em>${group.tag}</em>
        </div>
        ${group.items.map(ev => {
          const isComplete = ev.learned.trim() && ev.liked.trim() && ev.action.trim();
          return `
            <article class="eventcard ${allCollapsed ? 'collapsed' : ''}" data-id="${ev.id}">
              <div class="eventhead">
                <div>
                  <div class="metadata">
                    <span class="typepill ${ev.type}">${TYPE_LABELS[ev.type] || 'Actividad'}</span>
                    ${ev.time ? `<span class="timepill">◷ ${escapeHtml(ev.time)}</span>` : ''}
                  </div>
                  <h3 class="eventtitle">${escapeHtml(ev.title)}</h3>
                  <div class="presenter">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <span>Ponente: <b>${escapeHtml(ev.speaker || 'Por confirmar')}</b></span>
                  </div>
                </div>
                <div class="eventaction">
                  <button type="button" class="iconbtn" data-action="edit" data-id="${ev.id}" title="Editar reflexión" aria-label="Editar reflexión">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                  </button>
                  <button type="button" class="iconbtn" data-action="toggle" data-id="${ev.id}" title="Mostrar u ocultar reflexión" aria-label="Mostrar u ocultar reflexión">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
              </div>
              <div class="refl">
                <div class="reflcell">
                  <div class="refltag">Lo que aprendí</div>
                  <div class="refltext">${escapeHtml(ev.learned || 'Sin notas registradas aún.')}</div>
                </div>
                <div class="reflcell">
                  <div class="refltag">Lo que más me interesó</div>
                  <div class="refltext">${escapeHtml(ev.liked || 'Sin notas registradas aún.')}</div>
                </div>
                <div class="reflcell">
                  <div class="refltag">Lo que haré después</div>
                  <div class="refltext">${escapeHtml(ev.action || 'Sin compromiso definido aún.')}</div>
                </div>
              </div>
              <div class="cardfooter">
                <small>${isComplete ? '● Reflexión completa' : '○ Pendiente de completar reflexiones'}</small>
                <div class="cardlinks">
                  <button type="button" class="linkbtn" data-action="edit" data-id="${ev.id}">Editar notas</button>
                  <button type="button" class="linkbtn remove" data-action="delete" data-id="${ev.id}">Quitar</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `).join('');

    container.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        if (action === 'edit') openEventModal(id);
        if (action === 'toggle') {
          btn.closest('.eventcard')?.classList.toggle('collapsed');
        }
        if (action === 'delete') {
          state.events = state.events.filter(e => e.id !== id);
          saveState(true);
          showToast('Actividad eliminada de tu ruta.');
        }
      });
    });
  }

  function renderAll() {
    renderProfile();
    renderStats();
    renderDayFilters();
    renderTimeline();
  }

  // Modales
  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not([hidden])').forEach(m => { m.hidden = true; });
    }
  });

  // Modal: Evento libre o edición
  function openEventModal(eventId = null) {
    const form = document.getElementById('eventForm');
    form.reset();
    if (eventId) {
      const ev = state.events.find(e => e.id === eventId);
      if (!ev) return;
      document.getElementById('eventModalKicker').textContent = 'Edición de bitácora';
      document.getElementById('eventModalTitle').textContent = 'Editar actividad y reflexión';
      document.getElementById('evId').value = ev.id;
      document.getElementById('evTitle').value = ev.title;
      document.getElementById('evDay').value = ev.day;
      document.getElementById('evType').value = ev.type;
      document.getElementById('evTime').value = ev.time || '';
      document.getElementById('evSpeaker').value = ev.speaker || '';
      document.getElementById('evLearned').value = ev.learned || '';
      document.getElementById('evLiked').value = ev.liked || '';
      document.getElementById('evAction').value = ev.action || '';
    } else {
      document.getElementById('eventModalKicker').textContent = 'Nueva entrada';
      document.getElementById('eventModalTitle').textContent = 'Registrar actividad libre';
      document.getElementById('evId').value = '';
      if (selectedDay !== 'all') document.getElementById('evDay').value = selectedDay;
    }
    openModal('eventModal');
    document.getElementById('evTitle').focus();
  }

  document.getElementById('eventForm').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('evId').value;
    const payload = {
      title: document.getElementById('evTitle').value.trim(),
      day: document.getElementById('evDay').value,
      type: document.getElementById('evType').value,
      time: document.getElementById('evTime').value.trim(),
      speaker: document.getElementById('evSpeaker').value.trim(),
      learned: document.getElementById('evLearned').value.trim(),
      liked: document.getElementById('evLiked').value.trim(),
      action: document.getElementById('evAction').value.trim()
    };

    if (id) {
      const idx = state.events.findIndex(item => item.id === id);
      if (idx !== -1) state.events[idx] = { ...state.events[idx], ...payload };
      showToast('Reflexión actualizada.');
    } else {
      state.events.push({ id: 'ev-' + Date.now(), ...payload });
      showToast('Actividad agregada a tu línea de tiempo.');
    }
    closeModal('eventModal');
    saveState(true);
  });

  // Modal: Catálogo
  function renderCatalog() {
    const query = document.getElementById('catalogSearch').value.toLowerCase().trim();
    const dayFilter = document.getElementById('catalogDayFilter').value;
    const addedCatIds = new Set(state.events.map(e => e.catId).filter(Boolean));

    const items = CATALOG.filter(item => {
      const matchDay = dayFilter === 'all' || item.day === dayFilter;
      const matchQuery = !query || item.title.toLowerCase().includes(query) || item.speaker.toLowerCase().includes(query);
      return matchDay && matchQuery;
    });

    const list = document.getElementById('catalogList');
    if (!items.length) {
      list.innerHTML = '<p style="text-align:center;color:#64748b;padding:24px 0;font-size:12px;">No se encontraron actividades con ese criterio.</p>';
      return;
    }

    list.innerHTML = items.map(item => {
      const isAdded = addedCatIds.has(item.catId);
      const dayObj = DAYS.find(d => d.id === item.day);
      return `
        <div class="catalogitem">
          <div>
            <div class="metadata">
              <span class="typepill ${item.type}">${TYPE_LABELS[item.type]}</span>
              <span class="timepill">${dayObj ? dayObj.short : ''} · ${item.time}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.speaker)}</p>
          </div>
          <button type="button" class="btn sm ${isAdded ? 'light' : 'soft'}" data-cat="${item.catId}" ${isAdded ? 'disabled' : ''}>
            ${isAdded ? '✓ En tu ruta' : '+ Agregar'}
          </button>
        </div>
      `;
    }).join('');

    list.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        const catItem = CATALOG.find(c => c.catId === btn.dataset.cat);
        if (!catItem) return;
        state.events.push({
          id: 'ev-' + Date.now() + Math.random().toString(16).slice(2, 6),
          catId: catItem.catId,
          day: catItem.day,
          type: catItem.type,
          time: catItem.time,
          title: catItem.title,
          speaker: catItem.speaker,
          learned: '',
          liked: '',
          action: ''
        });
        saveState(true);
        renderCatalog();
        showToast('Actividad añadida. Haz clic en "Editar notas" para escribir tu reflexión.');
      });
    });
  }

  function openCatalogModal() {
    document.getElementById('catalogSearch').value = '';
    document.getElementById('catalogDayFilter').value = selectedDay;
    renderCatalog();
    openModal('catalogModal');
  }

  document.getElementById('catalogSearch').addEventListener('input', renderCatalog);
  document.getElementById('catalogDayFilter').addEventListener('change', renderCatalog);

  // Modal: Perfil
  document.getElementById('editProfileBtn').addEventListener('click', () => {
    document.getElementById('profName').value = state.profile.name;
    document.getElementById('profMeta').value = state.profile.meta;
    document.getElementById('profFocus').value = state.profile.focus;
    document.getElementById('profGoal').value = state.profile.goal;
    openModal('profileModal');
  });

  document.getElementById('profileForm').addEventListener('submit', e => {
    e.preventDefault();
    state.profile = {
      name: document.getElementById('profName').value.trim(),
      meta: document.getElementById('profMeta').value.trim(),
      focus: document.getElementById('profFocus').value.trim(),
      goal: document.getElementById('profGoal').value.trim()
    };
    closeModal('profileModal');
    saveState(true);
    showToast('Perfil y compromiso actualizados.');
  });

  // Controles generales
  document.getElementById('typeFilter').addEventListener('change', e => {
    selectedType = e.target.value;
    renderTimeline();
  });

  document.getElementById('toggleAllBtn').addEventListener('click', e => {
    allCollapsed = !allCollapsed;
    e.target.textContent = allCollapsed ? 'Expandir reflexiones' : 'Colapsar reflexiones';
    renderTimeline();
  });

  document.getElementById('openCatalogBtn').addEventListener('click', openCatalogModal);
  document.getElementById('openCustomBtn').addEventListener('click', () => openEventModal(null));

  document.getElementById('resetTop').addEventListener('click', () => {
    if (confirm('¿Restaurar los datos de ejemplo originales? Se reemplazarán tus cambios actuales.')) {
      state = structuredClone(DEFAULT_DATA);
      selectedDay = 'all';
      selectedType = 'all';
      document.getElementById('typeFilter').value = 'all';
      localStorage.removeItem(STORAGE_KEY);
      renderAll();
      showToast('Ejemplo restaurado.');
    }
  });

  renderAll();
})();