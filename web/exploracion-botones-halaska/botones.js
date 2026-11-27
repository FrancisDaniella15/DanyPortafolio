(function () {
  'use strict';

  // Dos etiquetas apiladas dentro de una ventana: el gesto observado en Halaska.
  // Sin JavaScript se conserva la etiqueta original y el botón sigue siendo legible.
  document.querySelectorAll('[data-label]').forEach(function (label) {
    const text = label.textContent;
    const track = document.createElement('span');
    const first = document.createElement('span');
    const second = document.createElement('span');
    track.className = 'fd-button__track';
    first.textContent = text;
    second.textContent = text;
    second.setAttribute('aria-hidden', 'true');
    track.append(first, second);
    label.textContent = '';
    label.append(track);
  });

  // La vista permite comprobar que los botones responden a la interacción sin navegar.
  document.querySelectorAll('[data-button-demo]').forEach(function (button) {
    button.addEventListener('click', function () {
      button.classList.add('is-pressed');
      window.setTimeout(function () { button.classList.remove('is-pressed'); }, 180);
    });
  });
})();
