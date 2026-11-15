(function () {
  'use strict';

  var INITIAL_DELAY  = 3000;
  var ROTATE_EVERY   = 5000;
  var SLIDE_DURATION = 700;
  var SLIDE_EASE     = 'cubic-bezier(0.65, 0, 0.35, 1)';
  var STAGGER        = 50;

  var busy  = false;
  var timer = null;

  // Возвращает 6 тайлов в порядке по часовой стрелке из текущего DOM
  // Слоты: 0=верх-лев, 1=верх-прав, 2=ср-прав, 3=низ-прав, 4=низ-лев, 5=ср-лев
  function getSlots() {
    var rows = document.querySelectorAll('.bento-row');
    return [
      rows[0].children[0],  // slot 0
      rows[0].children[1],  // slot 1
      rows[1].children[2],  // slot 2  (row2: [slot5, profile, slot2])
      rows[2].children[1],  // slot 3
      rows[2].children[0],  // slot 4
      rows[1].children[0],  // slot 5
    ];
  }

  function rotate() {
    if (busy) return;
    if (document.querySelector('.panel-overlay.is-open, .app-modal-overlay.is-open')) return;

    busy = true;

    var tiles   = getSlots();
    var profile = document.querySelector('.profile-card');
    var rows    = document.querySelectorAll('.bento-row');

    // FIRST: запомнить позиции
    var rects = tiles.map(function (t) { return t.getBoundingClientRect(); });

    // Снять все тайлы с DOM
    tiles.forEach(function (t) { t.remove(); });

    // LAST: вставить со сдвигом по часовой на 1 позицию
    // tiles[5]→slot0, tiles[0]→slot1, …, tiles[4]→slot5
    rows[0].appendChild(tiles[5]);            // slot 0
    rows[0].appendChild(tiles[0]);            // slot 1
    rows[1].insertBefore(tiles[4], profile);  // slot 5
    rows[1].appendChild(tiles[1]);            // slot 2
    rows[2].appendChild(tiles[3]);            // slot 4
    rows[2].appendChild(tiles[2]);            // slot 3

    // INVERSE: сместить тайлы обратно на старые позиции (без анимации)
    tiles.forEach(function (tile, i) {
      var cur = tile.getBoundingClientRect();
      tile.style.transition = 'none';
      tile.style.transform  = 'translate(' + (rects[i].left - cur.left) + 'px,' + (rects[i].top - cur.top) + 'px)';
    });

    // Принудительный reflow
    void tiles[0].offsetHeight;

    // PLAY: анимировать к новым позициям с небольшим stagger по часовой
    tiles.forEach(function (tile, i) {
      setTimeout(function () {
        tile.style.transition = 'transform ' + SLIDE_DURATION + 'ms ' + SLIDE_EASE;
        tile.style.transform  = '';
      }, i * STAGGER);
    });

    // Очистить инлайновые стили после завершения
    var totalMs = SLIDE_DURATION + (tiles.length - 1) * STAGGER + 80;
    setTimeout(function () {
      tiles.forEach(function (tile) {
        tile.style.transition = '';
        tile.style.transform  = '';
      });
      busy = false;
    }, totalMs);
  }

  function startCycle() {
    if (timer) return;
    timer = setInterval(rotate, ROTATE_EVERY);
  }

  function stopCycle() {
    clearInterval(timer);
    timer = null;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var bento = document.getElementById('bento');

    // Пауза при наведении курсора
    bento.addEventListener('mouseenter', stopCycle);
    bento.addEventListener('mouseleave', function () { startCycle(); });

    // Первая ротация через INITIAL_DELAY, затем по интервалу
    setTimeout(function () {
      rotate();
      startCycle();
    }, INITIAL_DELAY);
  });
})();
