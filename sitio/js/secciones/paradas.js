// El giro de los proyectos está en aro.js. Aquí queda solo el viaje de la imagen y el nombre
// del proyecto hasta la página de su caso.

// Transición compartida: la imagen y el nombre de la tarjeta viajan al caso (y vuelven).
const CLAVE = 'sendero:caso';
const nombrar = (tarjeta, activo) => {
  const imagen = tarjeta.querySelector('img');
  const titulo = document.querySelector(`.aro__nombre[data-proyecto="${tarjeta.dataset.proyecto}"] h3`);
  if (imagen) imagen.style.viewTransitionName = activo ? 'caso-imagen' : '';
  if (titulo) titulo.style.viewTransitionName = activo ? 'caso-titulo' : '';
};

if (document.startViewTransition) {
  document.querySelectorAll('a.work-card').forEach((tarjeta) => {
    tarjeta.addEventListener('click', () => {
      nombrar(tarjeta, true);
      sessionStorage.setItem(CLAVE, tarjeta.href);
    });
  });

  // Al volver desde el caso, quitar los nombres si la página regresa de la caché.
  window.addEventListener('pageshow', (evento) => {
    if (evento.persisted) document.querySelectorAll('a.work-card').forEach((t) => nombrar(t, false));
  });

  window.addEventListener('pagereveal', (evento) => {
    const guardada = sessionStorage.getItem(CLAVE);
    if (!guardada || !evento.viewTransition) return;
    const tarjeta = [...document.querySelectorAll('a.work-card')].find((t) => t.href === guardada);
    if (!tarjeta) return;
    nombrar(tarjeta, true);
    evento.viewTransition.finished.finally(() => {
      nombrar(tarjeta, false);
      sessionStorage.removeItem(CLAVE);
    });
  });
}
