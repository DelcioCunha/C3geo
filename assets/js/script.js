/* C3-GEO — interações do site */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Navegação mobile ---- */
  const toggle = document.querySelector('.nav-toggle');
  const drawer = document.querySelector('.nav-drawer');
  const backdrop = document.querySelector('.nav-backdrop');

  const setMenu = (open) => {
    drawer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
    if (backdrop) backdrop.classList.toggle('show', open);
  };

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      setMenu(!drawer.classList.contains('open'));
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    if (backdrop) backdrop.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });
    /* fecha o menu automaticamente se o ecrã voltar ao tamanho desktop */
    window.addEventListener('resize', () => {
      if (window.innerWidth > 940) setMenu(false);
    });
  }

  /* ---- Ano no rodapé ---- */
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---- Leitura de coordenadas animada (hero) ---- */
  const readout = document.querySelector('[data-coord-readout]');
  if (readout) {
    const points = [
      { lat: '8°50\'19.0"S', lng: '13°14\'02.0"E', place: 'LUANDA' },
      { lat: '12°34\'11.4"S', lng: '13°30\'47.8"E', place: 'BENGUELA' },
      { lat: '9°32\'58.0"S', lng: '16°21\'05.0"E', place: 'MALANJE' },
      { lat: '14°55\'12.0"S', lng: '13°30\'56.0"E', place: 'HUAMBO' },
    ];
    let i = 0;
    const render = () => {
      const p = points[i % points.length];
      readout.innerHTML = `<span class="b">${p.place}</span> &nbsp; LAT ${p.lat} &nbsp; LON ${p.lng}`;
      i++;
    };
    render();
    setInterval(render, 3400);
  }

  /* ---- Filtro do portfólio ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projCards = document.querySelectorAll('.proj-card');
  if (filterBtns.length && projCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        projCards.forEach(card => {
          const match = f === 'todos' || card.dataset.sector === f;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ---- Formulário de contacto (envio simulado) ---- */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const success = document.querySelector('.form-success');
      form.reset();
      if (success) {
        success.classList.add('show');
        success.setAttribute('tabindex', '-1');
        success.focus();
      }
    });
  }

});
