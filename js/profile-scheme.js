(function () {
  'use strict';

  var container = document.getElementById('schemeDiagram');
  if (!container) return;

  var NODE_DEFS = [
    { id: 'idea',    key: 'idea',    fallback: 'Идея / задача',              cls: 'scheme-node--good' },
    { id: 'brief',   key: 'brief',   fallback: 'Брифинг / брейншторм' },
    { id: 'plan',    key: 'plan',    fallback: 'Планирование / архитектура' },
    { id: 'proto',   key: 'proto',   fallback: 'Прототип / макет' },
    { id: 'approve', key: 'approve', fallback: 'Финализация концепции' },
    { id: 'build',   key: 'build',   fallback: 'Разработка' },
    { id: 'test',    key: 'test',    fallback: 'Тестирование' },
    { id: 'result',  key: 'result',  fallback: 'Продакшен',                 cls: 'scheme-node--good' },
    { id: 'ideaFix', key: 'ideaFix', fallback: 'Проверка гипотез',          cls: 'scheme-node--warn' },
    { id: 'bugfix',  key: 'bugfix',  fallback: 'Анализ багов',              cls: 'scheme-node--warn' },
    { id: 'rework',  key: 'rework',  fallback: 'Доработка проекта',        cls: 'scheme-node--warn' }
  ];

  // mode 'h': источник выходит через левую/правую грань, цель — через верх/низ.
  // mode 'v': источник выходит через верх/низ, цель — через левую/правую грань.
  var EDGES_V = [
    // idea→build: выход влево, вход сверху
    { from: 'idea',    to: 'build',   color: 'good', bend: { v: 'h' }, labelKey: 'edgeFast',     labelFallback: 'Быстрый\nпуть' },
    // idea→brief: выход вправо, вход сверху
    { from: 'idea',    to: 'brief',   color: 'good', bend: { v: 'h' }, labelKey: 'edgeWeighted', labelFallback: 'Взвешенный\nподход' },
    { from: 'brief',   to: 'plan' },
    { from: 'plan',    to: 'proto' },
    // brief и proto сходятся в approve сбоку; plan→approve — автопрямая (одна строка)
    { from: 'brief',   to: 'approve', bend: { v: 'h' } },
    { from: 'plan',    to: 'approve' },
    { from: 'proto',   to: 'approve', bend: { v: 'h' } },
    // approve→build: выход влево, два изгиба, вход справа
    { from: 'approve', to: 'build',   path: 'approveToBuiltRight' },
    { from: 'build',   to: 'test' },
    // test→result: выход снизу, вход слева
    { from: 'test',    to: 'result',  color: 'good', bend: { v: 'v' }, labelKey: 'edgeOk',   labelFallback: 'Ок' },
    // test→ideaFix: выход снизу, вход слева
    { from: 'test',    to: 'ideaFix', color: 'warn', dash: true, bend: { v: 'v' }, labelKey: 'edgeFail', labelFallback: 'Правки' },
    // test→bugfix: выход снизу, три изгиба, вход слева (огибает ideaFix)
    { from: 'test',    to: 'bugfix',  color: 'warn', dash: true, path: 'testToBugfix' },
    // ideaFix/bugfix→rework: выход вправо, огибание справа, вход справа
    { from: 'ideaFix', to: 'rework',  color: 'warn', dash: true, path: 'rightDetourUp' },
    { from: 'bugfix',  to: 'rework',  color: 'warn', dash: true, path: 'rightDetourUp' },
    // rework→test: та же строка — автопрямая влево; выход слева rework, вход справа test
    { from: 'rework',  to: 'test',    color: 'warn', dash: true }
  ];

  // EDGES_H — горизонтальная раскладка (GRID_H). Маршруты подобраны вручную под конкретные
  // координаты GRID_H, через edge.path — кастомные ломаные, минующие соседние блоки.
  var EDGES_H = [
    { from: 'idea',    to: 'build',   color: 'good', bend: { h: 'v' }, labelKey: 'edgeFast',     labelFallback: 'Быстрый\nпуть' },
    { from: 'idea',    to: 'brief',   color: 'good', bend: { h: 'v' }, labelKey: 'edgeWeighted', labelFallback: 'Взвешенный\nподход' },
    { from: 'brief',   to: 'plan' },
    { from: 'plan',    to: 'proto' },
    // Все три (proto/brief/plan) сходятся в одну и ту же точку левого края approve.
    { from: 'proto',   to: 'approve', path: 'mergeGapLeft' },
    { from: 'brief',   to: 'approve', path: 'mergeGapLeft' },
    { from: 'plan',    to: 'approve' }, // та же строка (row5) — авто-прямая, тоже входит в левый край
    { from: 'approve', to: 'build',   path: 'topStraight' },
    { from: 'build',   to: 'test' },
    { from: 'test',    to: 'result',  color: 'good', bend: { h: 'h' }, labelKey: 'edgeOk', labelFallback: 'Ок' },
    { from: 'test',    to: 'ideaFix', color: 'warn', dash: true, path: 'rightDetour', labelKey: 'edgeFail', labelFallback: 'Правки' },
    { from: 'test',    to: 'bugfix',  color: 'warn', dash: true, path: 'rightDetour' },
    { from: 'ideaFix', to: 'bugfix',  color: 'warn', dash: true },
    { from: 'bugfix',  to: 'rework',  color: 'warn', dash: true,  bend: { h: 'h' } },
    { from: 'ideaFix', to: 'rework',  color: 'warn', dash: true, path: 'dipBottom' },
    { from: 'rework',  to: 'test',    color: 'warn', path: 'leftDetour', loop: true }
  ];

  // grid cell: [columnStart, rowStart, colSpan?] (1-индексные). 6 колонок x 7 строк, строки 4 и 6 пустые (только отступ).
  var GRID_H = {
    cols: 6, rows: 7,
    idea:    [1, 2], brief:   [2, 3], plan:    [2, 5],
    proto:   [2, 7], approve: [3, 5],
    build:   [2, 1, 2], test:    [4, 1, 2], result:  [6, 2],
    ideaFix: [5, 3], bugfix:  [5, 5], rework:  [4, 3]
  };
  // 3 колонки × 9 строк. Строка 5 — разделитель между «планированием» и «исполнением».
  // col1=лево(build/test), col2=центр(idea/approve/rework/ideaFix/bugfix/result), col3=право(brief/plan/proto)
  var GRID_V = {
    cols: 3, rows: 9,
    idea:    [2, 1],
    build:   [1, 2], brief:   [3, 2],
    approve: [2, 3], plan:    [3, 3],
                     proto:   [3, 4],
    // row 5 — gap
    test:    [1, 6], rework:  [2, 6],
                     ideaFix: [2, 7],
                     bugfix:  [2, 8],
                     result:  [2, 9]
  };

  var grid, svg, nodeEls = {};

  // "/" никогда не переносится на новую строку — остаётся с предыдущим словом.
  function noBreakSlash(s) {
    return s.replace(/ \//g, ' /');
  }
  function label(def) {
    var t = window._i18nT;
    return noBreakSlash((t && t.profile && t.profile[def.key]) || def.fallback);
  }
  function edgeLabel(edge) {
    if (!edge.labelKey) return '';
    var t = window._i18nT;
    return noBreakSlash((t && t.profile && t.profile[edge.labelKey]) || edge.labelFallback || '');
  }

  function buildDom() {
    container.innerHTML = '';
    grid = document.createElement('div');
    grid.className = 'scheme-grid';
    NODE_DEFS.forEach(function (def) {
      var el = document.createElement('div');
      el.className = 'scheme-node' + (def.cls ? ' ' + def.cls : '');
      var span = document.createElement('span');
      span.className = 'scheme-node__text';
      span.textContent = label(def);
      el.appendChild(span);
      el.dataset.id = def.id;
      grid.appendChild(el);
      nodeEls[def.id] = el;
    });
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'scheme-lines');
    grid.appendChild(svg);
    container.appendChild(grid);
  }

  // --- Подбор размера текста по РЕАЛЬНОМУ рендеру (не по оценке) ---
  // Любая аналитическая оценка ширины текста (canvas.measureText и т.п.) расходится с тем,
  // как реально ломает строки браузер (letter-spacing, посимвольный перенос). Поэтому меряем
  // напрямую: временно ставим font-size/padding, даём браузеру разложить текст, и читаем
  // реальную высоту контента (scrollHeight). Делим на line-height — получаем число строк.
  // (getClientRects() для подсчёта строк не подходит: span — единственный ребёнок flex-
  // контейнера, поэтому он "blockify"-ится в блочный бокс и getClientRects даёt один rect
  // на весь блок, а не один на строку — проверено эмпирически.)
  // Работает для любого языка одинаково: label(def) всегда читает АКТУАЛЬНЫЙ перевод.
  function measureLines(def, fontPx) {
    var span = nodeEls[def.id].querySelector('.scheme-node__text');
    var lineH = fontPx * 1.3;
    return Math.round(span.scrollHeight / lineH) || 1;
  }

  // --- Единый scale-коэффициент (как в bg-code.js: один множитель → все размеры) ---
  // font/padding/высота блока все выводятся из ОДНОГО scale, привязанного к ширине сетки.
  // Так X (ширина блока, geom. gridWidth/8) и высота блока уменьшаются СИНХРОННО —
  // пропорции блока не "плывут", в отличие от случая, когда шрифт держался на потолке
  // до самого порога обрезания, а ширина уменьшалась всё время.
  var FONT_CEIL = 13, FONT_FLOOR = 4;
  var PAD_CEIL = 16, PAD_FLOOR = 4;
  var MIN_SCALE = FONT_FLOOR / FONT_CEIL;
  var SCALE_STEP = 0.04;
  var REF_GRID_WIDTH = 740; // ширина сетки, при которой scale=1 (полный размер шрифта/паддинга)
  var MAX_LINES = 2;
  var PANEL_W_DEFAULT = 60, PANEL_W_MAX = 88, PANEL_W_STEP = 4;

  function sizesForScale(scale) {
    return {
      font: FONT_CEIL * scale,
      pad: Math.max(PAD_FLOOR, PAD_CEIL * scale)
    };
  }

  // От "естественного" scale (по ширине сетки) вниз до MIN_SCALE — реальным рендером
  // проверяет, укладывается ли текст всех блоков в MAX_LINES строк при каждом шаге.
  function trySizes(gridWidth) {
    var naturalScale = Math.min(1, gridWidth / REF_GRID_WIDTH);
    for (var scale = naturalScale; scale >= MIN_SCALE - 1e-6; scale -= SCALE_STEP) {
      var s = sizesForScale(scale);
      grid.style.fontSize = s.font + 'px';
      grid.style.setProperty('--node-pad', s.pad + 'px');
      var maxLines = 1;
      for (var i = 0; i < NODE_DEFS.length; i++) {
        maxLines = Math.max(maxLines, measureLines(NODE_DEFS[i], s.font));
      }
      if (maxLines <= MAX_LINES) return s;
    }
    return null;
  }

  // Подбирает ширину модального окна (от 60vw и выше, пока не хватает места) и итоговые
  // font-size/padding, чтобы текст не переносился больше MAX_LINES строк. Все размеры —
  // по реальному рендеру в DOM, не по оценке.
  function computeHorizontalLayout(panelEl) {
    var vw = PANEL_W_DEFAULT, found = null, gridWidth = 0;
    for (;;) {
      panelEl.style.width = vw + 'vw';
      gridWidth = grid.getBoundingClientRect().width || container.clientWidth;
      found = trySizes(gridWidth);
      if (found || vw >= PANEL_W_MAX) break;
      vw += PANEL_W_STEP;
    }
    if (!found) found = sizesForScale(MIN_SCALE); // последний рубеж — пол как есть
    grid.style.fontSize = found.font + 'px';
    grid.style.setProperty('--node-pad', found.pad + 'px');
    return { vw: vw, gridWidth: gridWidth, font: found.font, pad: found.pad };
  }

  // X (ширина стандартного блока) и Y (горизонтальный зазор) связаны соотношением
  // 6X + 5Y = ширина сетки, Y ≈ X/2.5 → Y = ширина/20. Колонки делят остаток равномерно (1fr = X).
  function applyGrid() {
    var W = window.innerWidth, H = window.innerHeight;
    var horizontal = W >= H;
    var cfg = horizontal ? GRID_H : GRID_V;
    grid.style.gridTemplateColumns = 'repeat(' + cfg.cols + ', minmax(0,1fr))';
    var panelEl = document.querySelector('#panelProfile .panel');

    // Позиции блоков выставляем ДО подбора шрифта — замер строк должен видеть
    // реальную ширину колонок, а не дефолтную.
    NODE_DEFS.forEach(function (def) {
      var pos = cfg[def.id];
      var el  = nodeEls[def.id];
      el.style.gridColumn = pos[2] ? (pos[0] + ' / span ' + pos[2]) : String(pos[0]);
      el.style.gridRow    = String(pos[1]);
    });

    if (horizontal) {
      // Вертикальный зазор даёт только высота пустых строк 4 и 6 — между остальными
      // соседними строками никакого row-gap нет (блоки не делят колонку — не слипнутся).
      var L = computeHorizontalLayout(panelEl);
      var y = L.gridWidth / 20;
      grid.style.columnGap = y + 'px';
      grid.style.rowGap = '0px';
      grid.style.gridTemplateRows = 'auto auto auto ' + y + 'px auto ' + y + 'px auto';
      // Высота блока считается из тех же font/pad (резерв ровно под MAX_LINES строк) —
      // те же числа, что и font/padding, поэтому высота уменьшается СИНХРОННО с ними,
      // а не отдельно. Единая для всех блоков (правило: высота у всех одна).
      grid.style.setProperty('--node-h', (MAX_LINES * L.font * 1.3 + 2 * L.pad) + 'px');
    } else {
      if (panelEl) panelEl.style.width = '';
      // Вертикальный режим: подбираем шрифт/паддинг по реальной ширине контейнера,
      // выставляем gap-строку (row5) пропорционально ширине.
      var gridWv = grid.getBoundingClientRect().width || container.clientWidth;
      var gapV = Math.max(8, gridWv / 25);
      grid.style.columnGap = gapV + 'px';
      grid.style.rowGap = gapV + 'px';
      grid.style.gridTemplateRows = 'auto auto auto auto 0px auto auto auto auto';
      var Lv = trySizes(gridWv) || sizesForScale(MIN_SCALE);
      grid.style.fontSize = Lv.font + 'px';
      grid.style.setProperty('--node-pad', Lv.pad + 'px');
      grid.style.setProperty('--node-h', (MAX_LINES * Lv.font * 1.3 + 2 * Lv.pad) + 'px');
    }
    return { cfg: cfg, horizontal: horizontal };
  }

  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }
  function colorFor(name) {
    if (name === 'good') return isLight() ? 'rgba(20,130,70,0.7)'  : 'rgba(110,210,150,0.7)';
    if (name === 'warn') return isLight() ? 'rgba(150,130,0,0.75)' : 'rgba(235,210,60,0.8)';
    return isLight() ? 'rgba(1,32,64,0.45)' : 'rgba(126,200,255,0.5)';
  }
  function panelBg() {
    return isLight() ? '#0e1f33' : '#0a1830'; // приблизительный фон панели, для подложки под текстом
  }

  function rectRel(el) {
    var r  = el.getBoundingClientRect();
    var gr = grid.getBoundingClientRect();
    return { x: r.left - gr.left, y: r.top - gr.top, w: r.width, h: r.height };
  }

  function svgEl(tag, attrs) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function ensureMarker() {
    var defs = svgEl('defs', {});
    ['line', 'good', 'warn'].forEach(function (name) {
      var marker = svgEl('marker', {
        id: 'arrow-' + name, viewBox: '0 0 10 10', refX: '8', refY: '5',
        markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse'
      });
      marker.appendChild(svgEl('path', {
        d: 'M2 1L8 5L2 9', fill: 'none', stroke: 'context-stroke',
        'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
      }));
      defs.appendChild(marker);
    });
    svg.appendChild(defs);
  }

  // Скругление углов: ломаную из N точек превращаем в путь с дугой (Q) в каждой внутренней вершине.
  function roundedPath(points, r) {
    if (points.length < 3) {
      return 'M' + points[0].x + ',' + points[0].y + ' L' + points[1].x + ',' + points[1].y;
    }
    var d = 'M' + points[0].x + ',' + points[0].y;
    for (var i = 1; i < points.length - 1; i++) {
      var p0 = points[i - 1], p1 = points[i], p2 = points[i + 1];
      var d1x = p1.x - p0.x, d1y = p1.y - p0.y, len1 = Math.hypot(d1x, d1y);
      var d2x = p2.x - p1.x, d2y = p2.y - p1.y, len2 = Math.hypot(d2x, d2y);
      var rr = Math.max(0, Math.min(r, len1 / 2, len2 / 2));
      if (rr > 0 && len1 > 0 && len2 > 0) {
        var a = { x: p1.x - d1x / len1 * rr, y: p1.y - d1y / len1 * rr };
        var b = { x: p1.x + d2x / len2 * rr, y: p1.y + d2y / len2 * rr };
        d += ' L' + a.x + ',' + a.y + ' Q' + p1.x + ',' + p1.y + ' ' + b.x + ',' + b.y;
      } else {
        d += ' L' + p1.x + ',' + p1.y;
      }
    }
    var last = points[points.length - 1];
    d += ' L' + last.x + ',' + last.y;
    return d;
  }

  var ALIGN_EPS = 3;
  var CORNER_R = 12;
  var LOOP_MARGIN = 16;

  // Возвращает {points:[{x,y},...], mx, my, dir} — точки маршрута и якорь для подписи
  // (середина и направление первого сегмента, выходящего из источника).
  // Кастомные ломаные для GRID_H, минующие соседние блоки через пустые зазоры сетки.
  // Используются ТОЛЬКО в горизонтальной раскладке — вертикальная (EDGES_V) их не видит.
  var CUSTOM_PATHS = {
    // brief/proto → approve: выход с правого края, через зазор col2/col3, вход в левый
    // край approve в ОДНОЙ и той же точке (совпадает с точкой входа прямой plan→approve).
    mergeGapLeft: function (a, b, ac, bc) {
      var planR = rectRel(nodeEls.plan), approveR = rectRel(nodeEls.approve);
      var gapX = (planR.x + planR.w + approveR.x) / 2;
      var exitY = ac.y, enterY = bc.y;
      var p0 = { x: a.x + a.w, y: exitY };
      var p1 = { x: gapX, y: exitY };
      var p2 = { x: gapX, y: enterY };
      var p3 = { x: b.x, y: enterY };
      return { points: [p0, p1, p2, p3], mx: (p1.x + p2.x) / 2, my: enterY, dir: 'h' };
    },
    // approve → build: прямая вертикаль по x approve (входит build не по центру), верх approve → низ build.
    topStraight: function (a, b, ac, bc) {
      var p0 = { x: ac.x, y: a.y };
      var p1 = { x: ac.x, y: b.y + b.h };
      return { points: [p0, p1], mx: ac.x, my: (p0.y + p1.y) / 2, dir: 'v' };
    },
    // test → ideaFix / bugfix: общая точка выхода с правого края test и общий участок пути
    // через зазор col5/col6 — расходятся только перед входом в разные цели (это нормально,
    // что стрелки частично накладываются друг на друга).
    rightDetour: function (a, b, ac, bc) {
      var resultR = rectRel(nodeEls.result);
      var exitX = a.x + a.w, enterX = b.x + b.w;
      var gapW = Math.max(8, resultR.x - exitX);
      var detourX = exitX + gapW / 2;
      var exitY = ac.y;
      var enterY = bc.y;
      var p0 = { x: exitX, y: exitY };
      var p1 = { x: detourX, y: exitY };
      var p2 = { x: detourX, y: enterY };
      var p3 = { x: enterX, y: enterY };
      return { points: [p0, p1, p2, p3], mx: (p1.x + p2.x) / 2, my: (p1.y + p2.y) / 2, dir: 'h' };
    },
    // ideaFix → rework: выход с левого края ideaFix ГОРИЗОНТАЛЬНО в зазор col4/col5,
    // затем поворот вниз, нырок в пустую строку 4, поворот влево, вход в нижний край rework.
    // Три излома: горизонталь → вниз → влево → вверх (не сразу вниз от самого края).
    dipBottom: function (a, b, ac, bc) {
      var bugfixR = rectRel(nodeEls.bugfix);
      var band = { top: a.y + a.h, bottom: bugfixR.y };
      var dipY = band.top + (band.bottom - band.top) * 0.5;
      var gapW = Math.max(8, a.x - (b.x + b.w));
      var midX = a.x - gapW / 2;
      var p0 = { x: a.x, y: ac.y };
      var p1 = { x: midX, y: ac.y };
      var p2 = { x: midX, y: dipY };
      var p3 = { x: bc.x, y: dipY };
      var p4 = { x: bc.x, y: b.y + b.h };
      return { points: [p0, p1, p2, p3, p4], mx: (p2.x + p3.x) / 2, my: dipY, dir: 'h' };
    },
    // rework → test: выход с левого края rework, через зазор col3/col4, вход в левый край test.
    leftDetour: function (a, b, ac, bc) {
      var approveR = rectRel(nodeEls.approve);
      var gapW = Math.max(8, a.x - (approveR.x + approveR.w));
      var detourX = a.x - gapW / 2;
      var p0 = { x: a.x, y: ac.y };
      var p1 = { x: detourX, y: ac.y };
      var p2 = { x: detourX, y: bc.y };
      var p3 = { x: b.x, y: bc.y };
      return { points: [p0, p1, p2, p3], mx: (p1.x + p2.x) / 2, my: (p1.y + p2.y) / 2, dir: 'h' };
    }
  };

  // Кастомные пути только для вертикальной раскладки (GRID_V).
  var CUSTOM_PATHS_V = {
    // approve→build: выход влево, два изгиба (зигзаг), вход справа в build
    approveToBuiltRight: function (a, b, ac, bc) {
      var midX = (a.x + b.x + b.w) / 2;
      return {
        points: [
          { x: a.x,       y: ac.y },
          { x: midX,      y: ac.y },
          { x: midX,      y: bc.y },
          { x: b.x + b.w, y: bc.y }
        ],
        mx: midX, my: (ac.y + bc.y) / 2, dir: 'v'
      };
    },
    // test→bugfix: выход снизу, три изгиба, вход слева — огибает ideaFix снизу
    testToBugfix: function (a, b, ac, bc) {
      var ideaFixR = rectRel(nodeEls.ideaFix);
      var midY = ideaFixR.y + ideaFixR.h + (b.y - ideaFixR.y - ideaFixR.h) / 2;
      var midX = (ac.x + b.x) / 2;
      return {
        points: [
          { x: ac.x, y: a.y + a.h },
          { x: ac.x, y: midY },
          { x: midX, y: midY },
          { x: midX, y: bc.y },
          { x: b.x,  y: bc.y }
        ],
        mx: midX, my: midY, dir: 'h'
      };
    },
    // ideaFix/bugfix→rework: выход вправо, огибание справа, вход справа в rework
    rightDetourUp: function (a, b, ac, bc) {
      var rightX = Math.max(a.x + a.w, b.x + b.w) + LOOP_MARGIN;
      return {
        points: [
          { x: a.x + a.w, y: ac.y },
          { x: rightX,    y: ac.y },
          { x: rightX,    y: bc.y },
          { x: b.x + b.w, y: bc.y }
        ],
        mx: rightX, my: (ac.y + bc.y) / 2, dir: 'v'
      };
    }
  };

  function routePoints(a, b, edge, horizontal) {
    var ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
    var bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };

    if (horizontal && edge.path && CUSTOM_PATHS[edge.path]) {
      return CUSTOM_PATHS[edge.path](a, b, ac, bc, edge);
    }
    if (!horizontal && edge.path && CUSTOM_PATHS_V[edge.path]) {
      return CUSTOM_PATHS_V[edge.path](a, b, ac, bc, edge);
    }

    if (edge.loop) {
      var aTop = a.y - LOOP_MARGIN;
      var bTop = b.y;
      var topY = Math.min(aTop, bTop) - LOOP_MARGIN;
      var p0 = { x: ac.x, y: a.y };
      var p1 = { x: ac.x, y: topY };
      var p2 = { x: bc.x, y: topY };
      var p3 = { x: bc.x, y: b.y };
      return { points: [p0, p1, p2, p3], mx: (p1.x + p2.x) / 2, my: topY, dir: 'h' };
    }

    if (Math.abs(ac.y - bc.y) <= ALIGN_EPS) {
      var y = (ac.y + bc.y) / 2;
      var x1 = ac.x + (bc.x > ac.x ? a.w / 2 : -a.w / 2);
      var x2 = bc.x + (bc.x > ac.x ? -b.w / 2 : b.w / 2);
      return { points: [{ x: x1, y: y }, { x: x2, y: y }], mx: (x1 + x2) / 2, my: y, dir: 'h' };
    }
    if (Math.abs(ac.x - bc.x) <= ALIGN_EPS) {
      var x = (ac.x + bc.x) / 2;
      var y1 = ac.y + (bc.y > ac.y ? a.h / 2 : -a.h / 2);
      var y2 = bc.y + (bc.y > ac.y ? -b.h / 2 : b.h / 2);
      return { points: [{ x: x, y: y1 }, { x: x, y: y2 }], mx: x, my: (y1 + y2) / 2, dir: 'v' };
    }

    var bendCfg = edge.bend || { h: 'h', v: 'v' };
    var mode = horizontal ? bendCfg.h : bendCfg.v;

    if (mode === 'h') {
      var ex = ac.x + (bc.x > ac.x ? a.w / 2 : -a.w / 2);
      var ey = bc.y + (bc.y > ac.y ? -b.h / 2 : b.h / 2);
      return {
        points: [{ x: ex, y: ac.y }, { x: bc.x, y: ac.y }, { x: bc.x, y: ey }],
        mx: (ex + bc.x) / 2, my: ac.y, dir: 'h'
      };
    }
    var ey2 = ac.y + (bc.y > ac.y ? a.h / 2 : -a.h / 2);
    var ex2 = bc.x + (bc.x > ac.x ? -b.w / 2 : b.w / 2);
    return {
      points: [{ x: ac.x, y: ey2 }, { x: ac.x, y: bc.y }, { x: ex2, y: bc.y }],
      mx: ac.x, my: (ey2 + bc.y) / 2, dir: 'v'
    };
  }

  // Привязка подписи к конкретному отрезку маршрута (а не общей mx/my-эвристике) —
  // точка ПРЯМО НА линии (не сбоку и не над ней): подпись лежит "в теле" стрелки,
  // фон подписи перекрывает линию под текстом — выглядит как разрыв линии.
  var LABEL_ANCHORS = {
    edgeFast:     function (info) { var s = info.points[1], e = info.points[2]; return { x: (s.x + e.x) / 2, y: s.y }; },
    edgeWeighted: function (info) { var s = info.points[1], e = info.points[2]; return { x: (s.x + e.x) / 2, y: s.y }; },
    edgeOk:       function (info) { var s = info.points[0], e = info.points[1]; return { x: s.x + (e.x - s.x) * 2 / 3, y: s.y + (e.y - s.y) * 2 / 3 }; },
    edgeFail:     function (info) { var s = info.points[1], e = info.points[2]; return { x: s.x, y: (s.y + e.y) / 2 }; }
  };

  function drawEdges(horizontal) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    ensureMarker();

    var edges = horizontal ? EDGES_H : EDGES_V;
    var radius = Math.max(6, Math.min(CORNER_R, (grid.getBoundingClientRect().width || 600) / 60));
    var nodeFont = parseFloat(getComputedStyle(grid).fontSize) || 12;
    var fontSize = Math.max(7, nodeFont - 2);

    // Проход 1: все пути. Метки — отдельным проходом поверх всех путей.
    var labelQueue = [];
    edges.forEach(function (edge) {
      var a = rectRel(nodeEls[edge.from]);
      var b = rectRel(nodeEls[edge.to]);
      var color    = colorFor(edge.color);
      var markerId = edge.color === 'good' ? 'arrow-good' : (edge.color === 'warn' ? 'arrow-warn' : 'arrow-line');
      var info     = routePoints(a, b, edge, horizontal);

      var path = svgEl('path', {
        d: roundedPath(info.points, radius), fill: 'none', stroke: color, 'stroke-width': '1',
        'stroke-linejoin': 'round', 'stroke-linecap': 'round',
        'marker-end': 'url(#' + markerId + ')'
      });
      if (edge.loop || edge.dash) { path.setAttribute('stroke-dasharray', '4 4'); path.setAttribute('data-dashed', 'true'); }
      path.setAttribute('data-edge', edge.from + '-' + edge.to);
      svg.appendChild(path);

      var txt = edgeLabel(edge);
      if (txt) labelQueue.push({ edge: edge, info: info, color: color, txt: txt });
    });

    // Проход 2: все метки поверх всех путей, разрыв гарантирован.
    labelQueue.forEach(function (item) {
      var edge = item.edge, info = item.info, color = item.color, txt = item.txt;
      var lineH = fontSize * 1.25;
      var lines = txt.split('\n');
      var anchorFn = LABEL_ANCHORS[edge.labelKey];
      var anchor = anchorFn ? anchorFn(info) : { x: info.mx, y: info.my };
      var maxW = 0;
      lines.forEach(function (l) { maxW = Math.max(maxW, l.length * (fontSize * 0.62)); });
      var boxW = maxW + 8;
      var boxH = lines.length * lineH + 4;
      var boxX = anchor.x - boxW / 2;
      var boxY = anchor.y - boxH / 2;
      var textX = anchor.x;

      var lg = svgEl('g', { 'data-elabel': edge.labelKey });
      lg.appendChild(svgEl('rect', {
        x: boxX, y: boxY, width: boxW, height: boxH,
        fill: panelBg(), opacity: '1', rx: '2'
      }));
      lines.forEach(function (line, i) {
        lg.appendChild(Object.assign(svgEl('text', {
          x: textX, y: boxY + lineH * (i + 0.5) + 2, 'text-anchor': 'middle', 'dominant-baseline': 'central',
          'font-family': '"JetBrains Mono",monospace', 'font-size': String(fontSize), fill: color
        }), { textContent: line }));
      });
      svg.appendChild(lg);
    });

    // Если анимация ещё не запустилась — скрыть всё, что нарисовали, без перехода
    if (animPending) {
      Array.from(svg.querySelectorAll('path[data-edge]')).forEach(function (p) {
        p.style.transition = 'none'; p.style.opacity = '0';
      });
      Array.from(svg.querySelectorAll('g[data-elabel]')).forEach(function (g) {
        g.style.transition = 'none'; g.style.opacity = '0';
      });
    }
  }

  function render() {
    var r = applyGrid();
    requestAnimationFrame(function () { drawEdges(r.horizontal); });
  }

  function isOpen() {
    var panel = document.getElementById('panelProfile');
    return panel && panel.classList.contains('is-open');
  }

  // --- Анимация схемы ---

  var animToken = 0;
  var animPending = false; // true пока ждём запуска анимации — drawEdges сразу скрывает всё

  // Мгновенно скрыть все элементы схемы (без перехода), чтобы не было вспышки.
  function hideAllImmediate() {
    NODE_DEFS.forEach(function (def) {
      nodeEls[def.id].style.transition = 'none';
      nodeEls[def.id].style.opacity = '0';
    });
    Array.from(svg.querySelectorAll('path[data-edge]')).forEach(function (p) {
      p.style.transition = 'none';
      p.style.opacity = '0';
    });
    Array.from(svg.querySelectorAll('g[data-elabel]')).forEach(function (g) {
      g.style.transition = 'none';
      g.style.opacity = '0';
    });
  }

  function cancelAnim() {
    animToken++;
    animPending = false;
    NODE_DEFS.forEach(function (def) {
      nodeEls[def.id].style.opacity = '';
      nodeEls[def.id].style.transition = '';
    });
  }

  function runAnimation(horizontal) {
    if (!isOpen()) return;
    animPending = false;
    var token = ++animToken;
    var FADE = 250, STEP = 500, DRAW = 500;

    function nd(id) { return nodeEls[id]; }
    function ep(from, to) { return svg.querySelector('path[data-edge="' + from + '-' + to + '"]'); }
    function el(key) { return svg.querySelector('g[data-elabel="' + key + '"]'); }

    function showEls(els) {
      els.forEach(function (e) {
        if (!e) return;
        if (e.tagName === 'path') {
          var L = e.getTotalLength();
          e.style.opacity = '1';
          if (e.getAttribute('data-dashed') === 'true') {
            // Пунктирные: rAF-анимация — дашики появляются от начала к концу
            e.setAttribute('stroke-dasharray', '0 ' + L);
            e.style.markerEnd = 'none';
            var startTime = null;
            requestAnimationFrame(function frame(ts) {
              if (animToken !== token) { e.setAttribute('stroke-dasharray', '4 4'); e.style.markerEnd = ''; return; }
              if (!startTime) startTime = ts;
              var prog = Math.min((ts - startTime) / DRAW, 1);
              if (prog >= 1) { e.setAttribute('stroke-dasharray', '4 4'); e.style.markerEnd = ''; return; }
              var visLen = prog * L;
              var dashes = [];
              var pos = 0;
              while (pos < visLen) { dashes.push(Math.min(4, visLen - pos)); pos += 4; }
              if (dashes.length % 2 === 1) dashes.push(0); // закрыть нечётный дашик нулевым зазором
              dashes.push(0, L); // нулевой дашик + зазор L = скрыть остаток
              e.setAttribute('stroke-dasharray', dashes.join(' '));
              requestAnimationFrame(frame);
            });
          } else {
            // Сплошные: stroke-dashoffset, наконечник скрываем до конца
            e.style.transition = 'none';
            e.style.strokeDasharray = String(L);
            e.style.strokeDashoffset = String(L);
            e.style.markerEnd = 'none';
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                e.style.transition = 'stroke-dashoffset ' + DRAW + 'ms linear';
                e.style.strokeDashoffset = '0';
                setTimeout(function () { e.style.markerEnd = ''; }, DRAW);
              });
            });
          }
        } else {
          e.style.transition = 'opacity ' + FADE + 'ms';
          e.style.opacity = '1';
        }
      });
    }
    function hideEls(els) {
      els.forEach(function (e) {
        if (!e) return;
        e.style.transition = 'opacity ' + FADE + 'ms';
        e.style.opacity = '0';
      });
    }

    var t = 0;
    function seq(els) {
      t += STEP;
      var snap = els;
      setTimeout(function () { if (animToken !== token) return; showEls(snap); }, t);
    }
    function seqHide(els) {
      t += STEP;
      var snap = els;
      setTimeout(function () { if (animToken !== token) return; hideEls(snap); }, t);
    }

    if (horizontal) {
      // === ГОРИЗОНТАЛЬНАЯ АНИМАЦИЯ ===

      // Быстрый путь
      seq([nd('idea')]);
      seq([ep('idea', 'build'), el('edgeFast')]);
      seq([nd('build')]);
      seq([ep('build', 'test')]);
      seq([nd('test')]);
      seq([ep('test', 'result'), el('edgeOk')]);
      seq([nd('result')]);

      // Сброс — всё исчезает, кроме idea
      seqHide([
        nd('build'), nd('test'), nd('result'),
        ep('idea', 'build'), el('edgeFast'),
        ep('build', 'test'),
        ep('test', 'result'), el('edgeOk')
      ]);

      // Взвешенный подход
      seq([ep('idea', 'brief'), el('edgeWeighted')]);
      seq([nd('brief')]);
      seq([ep('brief', 'plan')]);
      seq([nd('plan')]);
      seq([ep('plan', 'proto')]);
      seq([nd('proto')]);
      seq([ep('brief', 'approve'), ep('plan', 'approve'), ep('proto', 'approve')]);
      seq([nd('approve')]);
      seq([ep('approve', 'build'), ep('idea', 'build'), el('edgeFast')]);
      seq([nd('build')]);
      seq([ep('build', 'test')]);
      seq([nd('test')]);
      seq([ep('test', 'ideaFix'), el('edgeFail')]);
      seq([nd('ideaFix')]);
      seq([ep('test', 'bugfix')]);
      seq([nd('bugfix')]);
      seq([ep('ideaFix', 'bugfix')]);
      seq([ep('ideaFix', 'rework'), ep('bugfix', 'rework')]);
      seq([nd('rework')]);
      seq([ep('rework', 'test')]);
      seq([ep('test', 'result'), el('edgeOk')]);
      seq([nd('result')]);

    } else {
      // === ВЕРТИКАЛЬНАЯ АНИМАЦИЯ ===

      // Быстрый путь
      seq([nd('idea')]);
      seq([ep('idea', 'build'), el('edgeFast')]);
      seq([nd('build')]);
      seq([ep('build', 'test')]);
      seq([nd('test')]);
      seq([ep('test', 'result'), el('edgeOk')]);
      seq([nd('result')]);

      // Сброс — всё исчезает, кроме idea
      seqHide([
        nd('build'), nd('test'), nd('result'),
        ep('idea', 'build'), el('edgeFast'),
        ep('build', 'test'),
        ep('test', 'result'), el('edgeOk')
      ]);

      // Взвешенный подход
      seq([ep('idea', 'brief'), el('edgeWeighted')]);
      seq([nd('brief')]);
      seq([ep('brief', 'plan')]);
      seq([nd('plan')]);
      seq([ep('plan', 'proto')]);
      seq([nd('proto')]);
      // brief/plan/proto → approve одновременно
      seq([ep('brief', 'approve'), ep('plan', 'approve'), ep('proto', 'approve')]);
      seq([nd('approve')]);
      // approve→build + возврат стрелки быстрого пути
      seq([ep('approve', 'build'), ep('idea', 'build'), el('edgeFast')]);
      seq([nd('build')]);
      seq([ep('build', 'test')]);
      seq([nd('test')]);
      seq([ep('test', 'ideaFix'), el('edgeFail')]);
      seq([nd('ideaFix')]);
      seq([ep('test', 'bugfix')]);
      seq([nd('bugfix')]);
      seq([ep('ideaFix', 'rework'), ep('bugfix', 'rework')]);
      seq([nd('rework')]);
      seq([ep('rework', 'test')]);
      seq([ep('test', 'result'), el('edgeOk')]);
      seq([nd('result')]);
    }
  }

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { if (isOpen()) { cancelAnim(); render(); } }, 150);
  });

  document.addEventListener('themechange', function () {
    if (isOpen()) { cancelAnim(); render(); }
  });

  document.addEventListener('langchange', function () {
    NODE_DEFS.forEach(function (def) {
      var el = nodeEls[def.id];
      if (el) el.querySelector('.scheme-node__text').textContent = label(def);
    });
    if (isOpen()) { cancelAnim(); render(); }
  });

  buildDom();

  var panel = document.getElementById('panelProfile');
  if (panel) {
    new MutationObserver(function () {
      if (isOpen()) {
        cancelAnim(); // Сбросить предыдущую анимацию (если была)
        animPending = true; // drawEdges будет скрывать пути сразу при рисовании
        // Скрыть узлы мгновенно — до rAF/drawEdges, чтобы не было вспышки
        NODE_DEFS.forEach(function (def) {
          nodeEls[def.id].style.transition = 'none';
          nodeEls[def.id].style.opacity = '0';
        });
        render();
      } else {
        cancelAnim();
      }
    }).observe(panel, { attributes: true, attributeFilter: ['class'] });

    // .panel анимируется (transform: scale) при открытии — drawEdges, запущенный сразу
    // после applyGrid, может захватить геометрию блоков ДО завершения этой анимации
    // (getBoundingClientRect отражает промежуточный transform). Перерисовываем линии
    // повторно, когда transform-переход реально завершился — и тогда же запускаем анимацию.
    var innerPanel = panel.querySelector('.panel');
    if (innerPanel) {
      innerPanel.addEventListener('transitionend', function (e) {
        if (e.propertyName === 'transform' && isOpen()) {
          var horiz = applyGrid().horizontal;
          drawEdges(horiz);
          hideAllImmediate();
          var tok = ++animToken;
          setTimeout(function () {
            if (animToken === tok) runAnimation(horiz);
          }, 200);
        }
      });
    }
  }
})();
