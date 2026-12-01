/* ==========================================================================
   Roes & Co. — Main JS
   ========================================================================== */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --------------------------------------------------------
  // 1. Navigation — scroll state
  // --------------------------------------------------------
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 32) nav.classList.add('nav--scrolled');
      else nav.classList.remove('nav--scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // --------------------------------------------------------
  // 2. Mobile menu toggle
  // --------------------------------------------------------
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  if (toggle && menu) {
    const close = () => {
      menu.classList.remove('nav__menu--open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
      document.body.style.overflow = '';
    };

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('nav__menu--open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 960) close();
      });
    });

    // Close on escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.classList.contains('nav__menu--open')) close();
    });

    // Close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && menu.classList.contains('nav__menu--open')) close();
    });
  }

  // --------------------------------------------------------
  // 3. Reveal on scroll
  // --------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  }

})();

// --------------------------------------------------------
// 4. Benefits — interactive tabs
// --------------------------------------------------------
(function initBenefits() {
  const tabs = document.querySelectorAll('.benefits__tab');
  const panels = document.querySelectorAll('.benefits__panel');
  if (!tabs.length) return;

  function activate(id) {
    tabs.forEach(t => {
      const match = t.getAttribute('data-benefit') === id;
      t.classList.toggle('is-active', match);
      t.setAttribute('aria-selected', String(match));
    });
    panels.forEach(p => {
      const match = p.getAttribute('data-panel') === id;
      p.classList.toggle('is-active', match);
      if (match) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
  }

  tabs.forEach(t => {
    t.addEventListener('click', () => activate(t.getAttribute('data-benefit')));
    t.addEventListener('mouseenter', () => {
      if (window.innerWidth > 880) activate(t.getAttribute('data-benefit'));
    });
  });

  // Keyboard navigation (arrows)
  tabs.forEach((tab, idx) => {
    tab.addEventListener('keydown', (e) => {
      let next = idx;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      else return;
      e.preventDefault();
      tabs[next].focus();
      activate(tabs[next].getAttribute('data-benefit'));
    });
  });
})();

// --------------------------------------------------------
// 5. Interactive map — pin + list interactions
// --------------------------------------------------------
(function initMap() {
  const svgPins = document.querySelectorAll('.map-pin');
  const listBtns = document.querySelectorAll('.map-pin-btn');
  const distEl = document.getElementById('mapInfoDistance');
  const nameEl = document.getElementById('mapInfoName');
  const descEl = document.getElementById('mapInfoDesc');
  if (!svgPins.length || !distEl) return;

  const data = {
    luum: {
      name: "Cenote Lu'um",
      distance: '4.03 km',
      desc: "Maravilla natural de ocho millones de años, parte del tour Xenotes del Grupo Xcaret. Aguas azul turquesa y 25 metros de profundidad con actividades de rappel y saltos desde plataformas."
    },
    kaak: {
      name: "Cenote Ka'ak",
      distance: '5.84 km',
      desc: "Cenote abierto de aguas color esmeralda, con paredes verticales cubiertas de vegetación. Ingreso por tobogán y tirolesa. Experiencia de aventura en plena selva maya."
    },
    selvatica: {
      name: 'Selvatica Park',
      distance: '13.1 km',
      desc: 'Parque ecoturístico de referencia en la Riviera Maya. Tirolesas, cenotes, vehículos ATV y experiencias inmersivas en la selva, a solo 15 minutos en auto.'
    },
    puerto: {
      name: 'Puerto Morelos · Tren Maya',
      distance: '~15 km',
      desc: 'Pueblo mágico con una estación del Tren Maya que conecta la región. Playas tranquilas, arrecife de coral protegido y un centro gastronómico creciente.'
    },
    aeropuerto: {
      name: 'Aeropuerto Internacional de Cancún',
      distance: '~45 min',
      desc: 'Uno de los aeropuertos más conectados de América Latina, con vuelos directos a más de 100 destinos. Acceso rápido para propietarios internacionales y huéspedes de renta vacacional.'
    },
    cancun: {
      name: 'Centro de Cancún',
      distance: '~50 min',
      desc: 'Centro urbano, zona hotelera y toda la infraestructura comercial, médica y de servicios de la ciudad. Fácil acceso desde la carretera federal.'
    },
    playa: {
      name: 'Playa del Carmen',
      distance: '~40 min',
      desc: 'La Quinta Avenida, una de las zonas turísticas más activas del Caribe mexicano. Conexión directa con el Tren Maya desde Puerto Morelos.'
    }
  };

  function activate(id) {
    if (!data[id]) return;
    const d = data[id];

    // Update info panel
    if (distEl) distEl.textContent = d.distance;
    if (nameEl) nameEl.textContent = d.name;
    if (descEl) descEl.textContent = d.desc;

    // Pins on SVG
    svgPins.forEach(p => {
      p.classList.toggle('is-active', p.getAttribute('data-pin') === id);
    });

    // List buttons
    listBtns.forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-pin') === id);
    });
  }

  svgPins.forEach(p => {
    const id = p.getAttribute('data-pin');
    p.addEventListener('click', () => activate(id));
    p.addEventListener('mouseenter', () => activate(id));
    p.addEventListener('focus', () => activate(id));
    p.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(id);
      }
    });
  });

  listBtns.forEach(b => {
    const id = b.getAttribute('data-pin');
    b.addEventListener('click', () => activate(id));
    b.addEventListener('mouseenter', () => {
      if (window.innerWidth > 880) activate(id);
    });
  });
})();
