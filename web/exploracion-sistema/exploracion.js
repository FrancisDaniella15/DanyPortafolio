(function () {
  'use strict';

  // La referencia usa una segunda copia del texto dentro de una ventana para hacerlo
  // rodar verticalmente. Se construye al cargar; sin JavaScript queda el texto original.
  document.querySelectorAll('.proposal--precision [data-roll]').forEach(function (element) {
    const text = element.textContent;
    element.setAttribute('aria-label', text);
    element.textContent = '';

    const word = document.createElement('span');
    word.className = 'roll-word';
    word.setAttribute('aria-hidden', 'true');
    Array.from(text).forEach(function (character, index) {
      const clip = document.createElement('span');
      const stack = document.createElement('span');
      const first = document.createElement('span');
      const second = document.createElement('span');
      clip.className = 'roll-char';
      stack.className = 'roll-char__stack';
      stack.style.setProperty('--i', index);
      first.textContent = character === ' ' ? '\u00a0' : character;
      second.textContent = character === ' ' ? '\u00a0' : character;
      stack.append(first, second);
      clip.append(stack);
      word.append(clip);
    });
    element.append(word);
  });
})();
