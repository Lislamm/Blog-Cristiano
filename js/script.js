

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú móvil en todas las páginas
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const abierto = nav.classList.toggle('abierto');
      menuToggle.setAttribute('aria-expanded', String(abierto));
    });

    nav.querySelectorAll('a').forEach((enlace) => {
      enlace.addEventListener('click', () => {
        nav.classList.remove('abierto');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Filtro por categoría y buscador en index.html
  const pills = document.querySelectorAll('#filtroPills .pill');
  const buscador = document.getElementById('buscador');
  const entradas = document.querySelectorAll('#listaEntradas .entrada');
  let categoriaActiva = 'todo';

  function filtrarEntradas() {
    if (!entradas.length) return;
    const texto = buscador ? buscador.value.toLowerCase().trim() : '';

    entradas.forEach((entrada) => {
      const categoria = entrada.dataset.categoria || '';
      const contenido = entrada.textContent.toLowerCase();
      const coincideCategoria = categoriaActiva === 'todo' || categoria === categoriaActiva;
      const coincideTexto = !texto || contenido.includes(texto);
      entrada.style.display = coincideCategoria && coincideTexto ? '' : 'none';
    });
  }

  if (pills.length) {
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        categoriaActiva = pill.dataset.categoria || 'todo';
        filtrarEntradas();
      });
    });
  }

  if (buscador) {
    buscador.addEventListener('input', filtrarEntradas);
  }

  // 3. Boletín / Newsletter en sidebar
  const formNewsletter = document.getElementById('formNewsletter');
  const msgNewsletter = document.getElementById('msgNewsletter');

  if (formNewsletter && msgNewsletter) {
    formNewsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputCorreo = formNewsletter.querySelector('input[type="email"]');
      const correo = inputCorreo ? inputCorreo.value.trim() : '';

      if (!correo) return;

      msgNewsletter.textContent = `¡Listo! Suscripción registrada para ${correo}.`;
      formNewsletter.reset();
    });
  }
});