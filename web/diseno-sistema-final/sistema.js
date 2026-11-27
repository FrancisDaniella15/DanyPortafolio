(function () {
  'use strict';

  function createTrack(label, className, gapCopy) {
    const value = label.textContent.trim();
    const track = document.createElement('span');
    track.className = className;
    [false, true].forEach(function (isCopy) {
      const item = document.createElement('span');
      item.textContent = value;
      if (isCopy) item.setAttribute('aria-hidden', 'true');
      track.append(item);
    });
    label.replaceChildren(track);
  }

  document.querySelectorAll('[data-label]').forEach(function (label) {
    createTrack(label, 'fd-button__track');
  });

  document.querySelectorAll('[data-roll]').forEach(function (label) {
    label.classList.add('roll');
    createTrack(label, 'roll-track');
  });

  function updateCaracasTime() {
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'America/Caracas',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());

    document.querySelectorAll('[data-caracas-time]').forEach(function (node) {
      node.textContent = 'VZLA ' + time;
    });
  }

  updateCaracasTime();
  window.setInterval(updateCaracasTime, 30000);
})();
