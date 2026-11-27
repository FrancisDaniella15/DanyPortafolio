(function () {
  'use strict';

  // El efecto establecido: dos etiquetas idénticas se desplazan dentro de una ventana.
  document.querySelectorAll('[data-label]').forEach(function (label) {
    const value = label.textContent.trim();
    const track = document.createElement('span');
    track.className = 'fd-button__track';

    [false, true].forEach(function (isCopy) {
      const item = document.createElement('span');
      item.textContent = value;
      if (isCopy) item.setAttribute('aria-hidden', 'true');
      track.append(item);
    });

    label.replaceChildren(track);
  });

  document.querySelectorAll('[data-roll]').forEach(function (label) {
    const value = label.textContent.trim();
    const track = document.createElement('span');
    track.className = 'roll-track';

    [false, true].forEach(function (isCopy) {
      const item = document.createElement('span');
      item.textContent = value;
      if (isCopy) item.setAttribute('aria-hidden', 'true');
      track.append(item);
    });

    label.replaceChildren(track);
  });
})();
