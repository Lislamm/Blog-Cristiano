// ===== MENÚ MÓVIL =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => nav.classList.toggle('abierto'));
}

// ===== BUSCADOR =====
const buscador = document.getElementById('buscador');
if (buscador) {
  buscador.addEventListener('input', (e) => {
    const texto = e.target.value.toLowerCase();
    document.querySelectorAll('.entrada').forEach(entrada => {
      entrada.style.display = entrada.textContent.toLowerCase().includes(texto) ? '' : 'none';
    });
  });
}

// ===== NEWSLETTER =====
const formNewsletter = document.getElementById('formNewsletter');
if (formNewsletter) {
  formNewsletter.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('msgNewsletter').textContent =
      '¡Gracias por suscribirte! Pronto recibirás noticias. 🙌';
    formNewsletter.reset();
  });
}

// ===== CONTACTO (con Formspree y fetch) =====
const formContacto = document.getElementById('formContacto');
if (formContacto) {
  formContacto.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('msgContacto');
    const formData = new FormData(formContacto);

    try {
      const response = await fetch(formContacto.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        msg.textContent = '¡Mensaje enviado! Gracias por escribirnos. 🙏';
        formContacto.reset();
      } else {
        msg.textContent = 'Hubo un error. Intenta de nuevo.';
      }
    } catch {
      msg.textContent = 'Error de conexión. Revisa tu internet.';
    }
  });
}