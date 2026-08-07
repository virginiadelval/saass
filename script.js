/*
  AGS - Consultora Técnica en Ambiente, Geología y SIG
  Main Application UI Controller (script.js)
*/

document.addEventListener('DOMContentLoaded', () => {
  // Initialize UI Components
  initNavigation();
  initModals();
  initSmoothScroll();
});

/* ----------------------------------------------------
   1. NAVIGATION & HEADER CONTROLLER
---------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('main-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Header scroll styling
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // ScrollSpy active link updates
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);

      if (link && scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      mobileToggle.innerHTML = isOpen 
        ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>`
        : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
      });
    });
  }
}

/* ----------------------------------------------------
   2. MODALS SYSTEM (MEETING REQUEST & SERVICE DETAILS)
---------------------------------------------------- */
// Comprehensive technical detail data for services based on portfolio
const serviceDetailsData = {
  // Pillar 1: Ambiental y Social
  "regulatoria": {
    pillar: "Gestión Ambiental y Social",
    title: "Gestión Regulatoria y Permisos",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#557351" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    description: "Acompañamos al cliente durante todo el proceso regulatorio del proyecto. Identificamos los permisos y autorizaciones necesarios según la etapa y la jurisdicción, preparamos la documentación técnica y administrativa requerida, presentamos los expedientes ante las autoridades de aplicación y realizamos el seguimiento continuo.",
    deliverables: [
      "Obtención y renovación de la Declaración de Impacto Ambiental (DIA).",
      "Permisos y autorizaciones específicas ante organismos provinciales y nacionales.",
      "Inscripciones y actualizaciones de registros de generadores de residuos, transportistas y operadores.",
      "Seguimiento técnico-administrativo y respuesta de observaciones oficiales."
    ]
  },
  "eia": {
    pillar: "Gestión Ambiental y Social",
    title: "Estudios e Informes de Impacto Ambiental (EsIA)",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#557351" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    description: "Desarrollamos la Línea de Base Ambiental integral mediante relevamientos rigurosos de campo. Identificamos y evaluamos los impactos potenciales asociados a cada fase de actividad (prospección, exploración, construcción, operación y cierre).",
    deliverables: [
      "Elaboración de Líneas de Base Biótica, Abiótica y Antrópica.",
      "Matriz de evaluación cuantitativa y cualitativa de impactos.",
      "Integración del componente social, arqueológico y patrimonial.",
      "Modelación ambiental y diseño de medidas de mitigación específicas."
    ]
  },
  "pga": {
    pillar: "Gestión Ambiental y Social",
    title: "Planes de Gestión Ambiental (PGA)",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#557351" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    description: "Diseñamos Planes de Gestión Ambiental totalmente a medida para cada proyecto. No utilizamos plantillas ni documentos genéricos; contemplamos la magnitud real del proyecto, los hallazgos de campo y los requisitos legales aplicables.",
    deliverables: [
      "Programas de Prevención, Mitigación y Contingencias.",
      "Procedimientos operativos de manejo de residuos e insumos.",
      "Capacitación continua para personal propio y contratistas.",
      "Planes de adecuación operativa según la evolución del proyecto."
    ]
  },
  "social": {
    pillar: "Gestión Ambiental y Social",
    title: "Gestión Social y Relacionamiento Comunitario",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#557351" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    description: "Brindamos diagnósticos sociales y programas estratégicos de relacionamiento comunitario para generar valor compartido y viabilidad territorial.",
    deliverables: [
      "Mapeo y caracterización de actores clave en la zona de influencia.",
      "Acompañamiento en procesos de participación ciudadana y audiencias públicas.",
      "Diseño e implementación de programas de Responsabilidad Social Empresaria (RSE).",
      "Mecanismos permanentes de diálogo y gestión de requerimientos comunitarios."
    ]
  },
  "monitoreo": {
    pillar: "Gestión Ambiental y Social",
    title: "Monitoreo Ambiental y Social Participativo",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#557351" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    description: "Planificamos y ejecutamos campañas de monitoreo técnico de agua, aire, suelo y ruido, integrando activamente a la comunidad y autoridades.",
    deliverables: [
      "Coordinación de campañas de campo con laboratorios acreditados ISO 17025.",
      "Monitoreos ambientales participativos con comunidades locales.",
      "Informes de trazabilidad física, química y de calidad de vida.",
      "Presentación transparente de resultados en talleres comunitarios."
    ]
  },
  "auditoria": {
    pillar: "Gestión Ambiental y Social",
    title: "Inspección, Supervisión y Auditoría Ambiental",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#557351" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,
    description: "Supervisamos en terreno el cumplimiento efectivo del Plan de Gestión Ambiental (PGA) y de las obligaciones asumidas en la DIA.",
    deliverables: [
      "Inspección periódica y permanente de obras y procesos productivos.",
      "Detección temprana de desvíos y prescripción de medidas correctivas.",
      "Emisión de reportes diarios, semanales y consolidados mensuales.",
      "Actualización dinámica del PGA según avances de obra."
    ]
  },

  // Pillar 2: Geología e Inteligencia Territorial
  "geologia": {
    pillar: "Geología e Inteligencia Territorial",
    title: "Estudios Geológicos, Geoquímicos y Geofísicos",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#203351" stroke-width="2"><path d="M8 3l4 8 5-5 5 15H2L8 3z"/></svg>`,
    description: "Generamos información geoscientífica rigurosa para caracterizar el subsuelo, evaluar el potencial geológico y guiar la ingeniería.",
    deliverables: [
      "Mapeo geológico-estructural de detalle y regional.",
      "Muestreo sistemático de suelos, sedimentos de corriente y rocas (rock chip).",
      "Diseño e interpretación de estudios geofísicos (SEV, Tomografía Eléctrica).",
      "Evaluación geológica de áreas de interés prospectivo."
    ]
  },
  "hidrogeologia": {
    pillar: "Geología e Inteligencia Territorial",
    title: "Hidrogeología y Balances Hídricos",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#203351" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    description: "Caracterizamos los recursos hídricos subterráneos y superficiales para garantizar el suministro sostenible del proyecto y preservar los acuíferos.",
    deliverables: [
      "Estudios piezométricos y ensayos de bombeo en pozos de exploración.",
      "Cálculo de balances hídricos integrales y modelación hidrológica.",
      "Ubicación y diseño técnico de obras de captación de agua.",
      "Monitoreo cuali-cuantitativo de recursos hídricos."
    ]
  },
  "aptitud": {
    pillar: "Geología e Inteligencia Territorial",
    title: "Evaluación de Aptitud Territorial y Factibilidad",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#203351" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
    description: "Analizamos la viabilidad física del territorio para la implantación de infraestructura crítica, minimizando riesgos geológicos y geotécnicos.",
    deliverables: [
      "Selección de sitio para campamentos, plantas, caminos y perforaciones.",
      "Identificación de riesgos por remoción en masa, alud y anegamiento.",
      "Interpretación geológica de imágenes satelitales y sensores remotos.",
      "Estudios de factibilidad técnico-territorial."
    ]
  },

  // Pillar 3: SIG y Análisis Espacial
  "sig": {
    pillar: "Sistemas de Información Geográfica (SIG)",
    title: "Cartografía Digital y Bases de Datos Espaciales",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#203351" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    description: "Estructuramos, estandarizamos y digitalizamos toda la información geográfica del proyecto en arquitecturas de bases de datos espaciales (PostGIS / QGIS / ArcGIS).",
    deliverables: [
      "Diseño de modelos de datos espacio-temporales.",
      "Generación de cartografía temática oficial y para presentación pública.",
      "Normalización de capas catastrales, geológicas, ambientales y sociales.",
      "Migración e integración de datos multi-fuente."
    ]
  },
  "visores": {
    pillar: "Sistemas de Información Geográfica (SIG)",
    title: "Desarrollo de Visores Cartográficos y WebGIS",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#203351" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    description: "Creamos visores web dinámicos y seguros para que las empresas consulten en tiempo real el estado de su proyecto desde cualquier dispositivo.",
    deliverables: [
      "Plataformas WebGIS interactivas personalizadas para la gerencia.",
      "Dashboards geoespaciales para el seguimiento de monitoreos y obras.",
      "Acceso jerarquizado por roles con altos estándares de seguridad.",
      "Integración de modelos digitales de terreno (DEM) e imágenes satelitales."
    ]
  },
  "inteligencia": {
    pillar: "Sistemas de Información Geográfica (SIG)",
    title: "Gestión de Datos y Soporte para Decisiones",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#203351" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    description: "Transformamos grandes volúmenes de datos dispares en inteligencia territorial estratégica para anticipar riesgos y optimizar recursos.",
    deliverables: [
      "Análisis de patrones espaciales y zonas de atención prioritaria.",
      "Identificación de restricciones legales, ambientales y sociales superpuestas.",
      "Informes ejecutivos basados en evidencia cartográfica incontestable.",
      "Optimización de costos operativos mediante planificación espacial."
    ]
  }
};

function initModals() {
  const meetingModal = document.getElementById('modal-meeting');
  const serviceModal = document.getElementById('modal-service');
  const modalCloseBtns = document.querySelectorAll('.modal-close, [data-modal-dismiss]');
  const meetingTriggers = document.querySelectorAll('[data-open-meeting]');
  const serviceTriggers = document.querySelectorAll('[data-open-service]');
  const meetingForm = document.getElementById('meeting-form');

  // Open Meeting Modal
  meetingTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(meetingModal);
    });
  });

  // Open Service Detail Modal
  serviceTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceId = trigger.getAttribute('data-open-service');
      const data = serviceDetailsData[serviceId];
      if (data) {
        populateServiceModal(data);
        openModal(serviceModal);
      }
    });
  });

  // Close Modals on click button
  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeAllModals();
    });
  });

  // Close Modal on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  // Close Modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // Form Submit Handler
  if (meetingForm) {
    meetingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const body = meetingForm.querySelector('.modal-body-content');
      const success = meetingForm.querySelector('.form-success-message');
      
      if (body && success) {
        body.style.display = 'none';
        success.style.display = 'block';
      }
    });
  }
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
  });
  document.body.style.overflow = '';
}

function populateServiceModal(data) {
  const pillarEl = document.getElementById('service-modal-pillar');
  const titleEl = document.getElementById('service-modal-title');
  const descEl = document.getElementById('service-modal-desc');
  const listEl = document.getElementById('service-modal-deliverables');

  if (pillarEl) pillarEl.textContent = data.pillar;
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.description;
  if (listEl) {
    listEl.innerHTML = data.deliverables.map(item => `
      <li class="service-card-item" style="font-size:0.9375rem; color:var(--color-text-main);">
        ${item}
      </li>
    `).join('');
  }
}

/* ----------------------------------------------------
   3. SMOOTH SCROLLING
---------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
