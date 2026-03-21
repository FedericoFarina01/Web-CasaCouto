document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  cargarCatalogos();
  initScrollSuave();
  initNavbarScroll();
  initAnimacionesScroll();
  initFormularioContacto();
});


/* ==============================
   THEME TOGGLE - Modo claro/oscuro
   ============================== */
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const body = document.body;

  // Verificar si hay tema guardado en localStorage o usar preferencia del sistema
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Aplicar tema inicial
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  }

  // Manejar el click del botón
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      
      // Cambiar icono
      if (body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
      } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
      }
    });
  }
}

/* ==============================
   CATÁLOGOS - Carga dinámica
   ============================== */
async function cargarCatalogos() {
  const contenedor = document.getElementById('catalogos-grid');
  if (!contenedor) return;

  try {
    const resp = await fetch('data/catalogos.json');
    if (!resp.ok) throw new Error('No se pudo cargar catalogos.json');
    const catalogos = await resp.json();

    contenedor.innerHTML = catalogos.map(cat => `
      <div class="col-md-6 col-lg-4 mb-4">
        <a href="${cat.url}" target="_blank" rel="noopener noreferrer" class="text-decoration-none">
          <div class="card catalogo-card h-100 shadow-sm">
            <img src="${cat.imagen}" class="card-img-top" alt="${cat.nombre}" loading="lazy">
            <div class="card-body text-center">
              <h5 class="card-title">${cat.nombre}</h5>
              <p class="card-text text-muted">${cat.descripcion}</p>
              <span class="btn btn-outline-primary btn-sm">Ver catálogo <i class="fas fa-external-link-alt ms-1"></i></span>
            </div>
          </div>
        </a>
      </div>
    `).join('');
  } catch (err) {
    contenedor.innerHTML = '<p class="text-center text-muted">No se pudieron cargar los catálogos.</p>';
    console.error(err);
  }
}

/* ==============================
   SCROLL SUAVE
   ============================== */
function initScrollSuave() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const offset = document.querySelector('.navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });

      // Cerrar navbar mobile si está abierta
      const navCollapse = document.querySelector('.navbar-collapse');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
}

/* ==============================
   NAVBAR - Efecto al hacer scroll
   ============================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  function actualizarNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  }

  window.addEventListener('scroll', actualizarNavbar);
  actualizarNavbar();

  // Marcar link activo según la sección visible
  const secciones = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  window.addEventListener('scroll', () => {
    let actual = '';
    const offset = navbar.offsetHeight + 100;

    secciones.forEach(seccion => {
      const top = seccion.offsetTop - offset;
      if (window.scrollY >= top) {
        actual = seccion.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + actual) {
        link.classList.add('active');
      }
    });
  });
}

/* ==============================
   FORMULARIO DE CONTACTO
   ============================== */
function initFormularioContacto() {
  const form = document.getElementById('contacto-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = document.getElementById('btn-enviar');
    const textoOriginal = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
    btn.disabled = true;

    try {
      const resp = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (resp.ok) {
        form.reset();
        new bootstrap.Modal(document.getElementById('modalEnvio')).show();
      } else {
        new bootstrap.Modal(document.getElementById('modalError')).show();
      }
    } catch {
      new bootstrap.Modal(document.getElementById('modalError')).show();
    } finally {
      btn.innerHTML = textoOriginal;
      btn.disabled = false;
    }
  });
}

/* ==============================
   ANIMACIONES AL HACER SCROLL
   ============================== */
function initAnimacionesScroll() {
  const elementos = document.querySelectorAll('.fade-in');
  if (!elementos.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elementos.forEach(el => observer.observe(el));
}
