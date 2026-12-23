(function () {
  'use strict';

  var canvas = document.getElementById('matrixBg');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');

  // ── CONFIG ──────────────────────────────────────
  // Базовые («дизайнерские») размеры — НЕ меняются.
  // Рабочие значения пересчитываются в setup() через scale (см. ниже).
  var BASE_FONT      = 13;
  var BASE_LH        = 20;
  var BASE_PADT      = 28;
  var BASE_PADS      = 28;
  var BASE_INDENT    = 14;
  var BASE_NODE_H    = 44;
  var BASE_NODE_RPAD = 10;
  var BASE_ICON_W    = 14;  // ширина колонки иконки в дереве (кол.1)
  var BASE_ICON_GAP  = 3;   // зазор иконка→текст
  var REF_H          = 620; // высота, при которой всё влезает в полном размере
  var SCALE_FLOOR    = 0.45;

  // Рабочие (scaled) размеры — заполняются в setup()
  var scale = 1;
  var FONT_SIZE, LINE_HEIGHT, PADDING_TOP, PADDING_SIDE, INDENT_SIZE;
  var COL3_NODE_H, COL3_NODE_RPAD, ICON_W, ICON_GAP, ARROW_SZ, NODE_R;

  var CHARS_PER_SEC = 32;
  var ROWS_PER_SEC  = 1.0;
  var PAUSE_MS      = 3000;
  var CURSOR_BLINK  = 530;
  var GLITCH_MS     = 1600;
  var GLITCH_BH     = 10;
  var FALL_ACCEL     = 500;
  var FALL_STRIP_W   = 4;
  var FALL_MAX_DELAY = 600;
  var FALL_FADE_SECS = 2.0;
  var FALL_GAP_MS    = 1500;

  // col3 timing
  var COL3_NODE_MS   = 1280;
  var COL3_EDGE_MS   = 1680;
  var COL3_PAUSE_MS  = 520;

  // ── FILE TREE (col 1, только landscape) ──────────
  var COL1_TREE = [
    { level: 0, type: 'folder_open',   name: 'my-project' },
    { level: 1, type: 'folder_closed', name: '.git' },
    { level: 1, type: 'file_config',   name: '.gitignore' },
    { level: 1, type: 'file_config',   name: '.env' },
    { level: 1, type: 'folder_open',   name: 'assets' },
    { level: 2, type: 'folder_closed', name: 'fonts' },
    { level: 2, type: 'folder_closed', name: 'icons' },
    { level: 2, type: 'file_img',      name: 'logo.webp' },
    { level: 2, type: 'file_img',      name: 'photo.webp' },
    { level: 2, type: 'file_img',      name: 'qr-code.svg' },
    { level: 1, type: 'folder_open',   name: 'src' },
    { level: 2, type: 'folder_open',   name: 'components' },
    { level: 3, type: 'file_js',       name: 'App.jsx' },
    { level: 3, type: 'file_js',       name: 'Header.jsx' },
    { level: 3, type: 'file_css',      name: 'Header.css' },
    { level: 3, type: 'file_js',       name: 'Footer.jsx' },
    { level: 2, type: 'folder_closed', name: 'hooks' },
    { level: 2, type: 'folder_closed', name: 'utils' },
    { level: 2, type: 'file_js',       name: 'App.js' },
    { level: 2, type: 'file_css',      name: 'styles.css' },
    { level: 2, type: 'file_js',       name: 'index.js' },
    { level: 1, type: 'folder_open',   name: 'public' },
    { level: 2, type: 'file_html',     name: 'index.html' },
    { level: 2, type: 'file_img',      name: 'favicon.ico' },
    { level: 1, type: 'folder_closed', name: 'node_modules' },
    { level: 1, type: 'file_json',     name: 'package.json' },
    { level: 1, type: 'file_json',     name: 'tsconfig.json' },
    { level: 1, type: 'file_md',       name: 'README.md' },
  ];

  // ── PLACEHOLDER TEXT (col 2) ─────────────────────
  var LINES = [
    '// Hello, World!',
    '',
    'const developer = {',
    '  name:     "Andrey Nesterenko",',
    '  role:     "Digital Product Developer",',
    '  contacts: "t.me/JNPercorso",',
    '  status:   "available",',
    '};',
    '',
    'const services = {',
    '  mobile: {',
    '    platforms: ["iOS", "Android"],',
    '    publish:   ["App Store", "Google Play"],',
    '    cycle:     ["design", "build", "test", "ship"],',
    '  },',
    '  web: {',
    '    scope: ["landing", "multi-page", "web-app"],',
    '    style: "pixel-perfect",',
    '  },',
    '  automation: {',
    '    agents: {',
    '      ai: {',
    '        type:   "LLM",',
    '        mode:   "24/7",',
    '        output: "virtual employee",',
    '      },',
    '    },',
    '    bots:      true,',
    '    workflows: true,',
    '  },',
    '};',
    '',
    '// Digital products of any format.',
    '// From first concept through final release.',
    '// Deep immersion in every task.',
    '// Details that separate good from excellent.',
    '',
    'async function launch(project) {',
    '  const spec = await validate(project.idea);',
    '  const ui   = await design(spec);',
    '    const screens = await ui.layout();',
    '      const nodes = screens.map(s => s.render());',
    '        nodes.forEach(n => n.polish());',
    '    const styles = await ui.style();',
    '  const source = await develop({ ui, spec });',
    '    const backend  = await source.buildAPI();',
    '    const frontend = await source.buildUI();',
    '  const build = await test(source);',
    '    await build.unit();',
    '    await build.integration();',
    '  return publish(build);',
    '    // target: web | mobile | agent',
    '}',
    '',
    'const portfolio = [',
    '  { name: "BabyFlow",         type: "mobile" },',
    '  { name: "Trivia",           type: "mobile" },',
    '  { name: "Truth or Dare",    type: "mobile" },',
    '  { name: "Would You Rather", type: "mobile" },',
    '  { name: "VetBasic",         type: "mobile" },',
    '  { name: "Dogme",            type: "mobile" },',
    '];',
    '',
    'class DigitalProduct {',
    '  constructor(idea) {',
    '    this.idea      = idea;',
    '    this.developer = "jnpercorso";',
    '    this.quality   = "pixel-perfect";',
    '  }',
    '  async deploy() {',
    '    const ui = await this.design();',
    '      const screens = await ui.render();',
    '        const layout = await screens.compose();',
    '          const backend = await this.build();',
    '            return backend.connect(layout);',
    '  }',
    '}',
    '',
    '// url:      jnpercorso.github.io/jnpercorso-card',
    '// telegram: @jnpercorso',
    '// ready to build your next product.',
    '',
    'export default new DigitalProduct(yourIdea);',
  ];

  // ── AGENT GRAPH (col 3, только landscape) ────────
  var COL3_NODES = {
    prompt: { rx: 0.50, ry: 0.10, label: 'prompt'        },
    orch:   { rx: 0.50, ry: 0.24, label: 'orchestrator'  },
    web:    { rx: 0.18, ry: 0.42, label: 'agent:web'     },
    mob:    { rx: 0.50, ry: 0.42, label: 'agent:mobile'  },
    auto:   { rx: 0.82, ry: 0.42, label: 'agent:auto'    },
    aggr:   { rx: 0.50, ry: 0.60, label: 'aggregator'    },
    result: { rx: 0.50, ry: 0.76, label: 'result ✓' },
  };

  var COL3_SEQ = [
    { type: 'node', id: 'prompt' },
    { type: 'edge', from: 'prompt', to: 'orch'   },
    { type: 'node', id: 'orch'   },
    { type: 'edge', from: 'orch',   to: 'web'    },
    { type: 'node', id: 'web'    },
    { type: 'edge', from: 'orch',   to: 'mob'    },
    { type: 'node', id: 'mob'    },
    { type: 'edge', from: 'orch',   to: 'auto'   },
    { type: 'node', id: 'auto'   },
    { type: 'edge', from: 'web',    to: 'aggr'   },
    { type: 'edge', from: 'mob',    to: 'aggr'   },
    { type: 'edge', from: 'auto',   to: 'aggr'   },
    { type: 'node', id: 'aggr'   },
    { type: 'edge', from: 'aggr',   to: 'result' },
    { type: 'node', id: 'result' },
  ];

  // ── STATE ────────────────────────────────────────
  var W, H, charW;
  var col1ZoneX, col1ZoneW, col1TextX;
  var textZoneX, textZoneW, textLeft;
  var col3ZoneX, col3ZoneW;
  var state        = 'typing';
  var stateTs      = 0;
  var snapCanvas   = null;
  var stripDelays  = [];
  var glitchBands  = [];
  var glitchBands2 = [];
  // col1
  var col1RowIdx  = 0;
  var col1Done    = true;
  var col1LastRow = 0;
  // col2
  var lineIdx   = 0;
  var charIdx   = 0;
  var col2Done  = false;
  var lastChar  = 0;
  var cursorOn  = true;
  var lastBlink = 0;
  // col3
  var col3SeqIdx  = 0;
  var col3Done    = true;
  var col3LastTs  = 0;
  var col3StartTs = 0;
  var col3ItemT   = 0;

  // ── HELPERS ──────────────────────────────────────
  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }
  function isLandscape() { return W > H; }

  function getTextColor() {
    return isLight() ? 'rgba(1,32,64,0.35)' : 'rgba(126,200,255,0.38)';
  }
  function getBgColor() {
    return isLight() ? '#F4F9FC' : '#000714';
  }
  function getDividerColor() {
    return isLight() ? 'rgba(8,63,105,0.08)' : 'rgba(0,163,255,0.08)';
  }

  function getNodeIconColor(type) {
    var lt = isLight();
    if (type.startsWith('folder')) return lt ? 'rgba(160,100,0,0.13)' : 'rgba(255,185,0,0.12)';
    var c = {
      file_js:     lt ? 'rgba(160,120,0,0.13)'  : 'rgba(255,200,0,0.12)',
      file_css:    lt ? 'rgba(0,80,180,0.13)'   : 'rgba(60,160,255,0.12)',
      file_html:   lt ? 'rgba(160,60,0,0.13)'   : 'rgba(255,120,0,0.12)',
      file_json:   lt ? 'rgba(60,100,0,0.13)'   : 'rgba(140,200,80,0.12)',
      file_md:     lt ? 'rgba(60,20,140,0.13)'  : 'rgba(160,120,220,0.12)',
      file_img:    lt ? 'rgba(0,100,40,0.13)'   : 'rgba(80,200,120,0.12)',
      file_config: lt ? 'rgba(60,60,60,0.12)'   : 'rgba(160,160,160,0.11)',
    };
    return c[type] || c['file_config'];
  }

  function fillBg(alpha) {
    ctx.fillStyle = isLight()
      ? 'rgba(244,249,252,' + (alpha === undefined ? 1 : alpha) + ')'
      : 'rgba(0,7,20,'      + (alpha === undefined ? 1 : alpha) + ')';
    ctx.fillRect(0, 0, W, H);
  }

  function drawDividers() {
    if (!isLandscape()) return;
    var x1 = Math.floor(W * 0.20) + 0.5;
    var x2 = Math.floor(W * 0.60) + 0.5;
    ctx.save();
    ctx.strokeStyle = getDividerColor();
    ctx.lineWidth   = 1;
    ctx.beginPath(); ctx.moveTo(x1, 0); ctx.lineTo(x1, H); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, 0); ctx.lineTo(x2, H); ctx.stroke();
    ctx.restore();
  }

  function updateZone() {
    if (isLandscape()) {
      col1ZoneX = 0;
      col1ZoneW = Math.floor(W * 0.20);
      col1TextX = PADDING_SIDE;
      textZoneX = Math.floor(W * 0.20);
      textZoneW = Math.floor(W * 0.40);
      col3ZoneX = Math.floor(W * 0.60);
      col3ZoneW = W - col3ZoneX;
    } else {
      col1ZoneX = 0;
      col1ZoneW = 0;
      col1TextX = PADDING_SIDE;
      textZoneX = 0;
      textZoneW = W;
      col3ZoneX = W;
      col3ZoneW = 0;
    }
    textLeft = textZoneX + PADDING_SIDE;
  }

  function lineTop(i)      { return PADDING_TOP + i * LINE_HEIGHT; }
  function lineBaseline(i) { return lineTop(i) + FONT_SIZE; }

  // ── COL2: typewriter ─────────────────────────────
  function drawCursor(li, ci) {
    ctx.fillStyle = getTextColor();
    ctx.fillRect(textLeft + ci * charW, lineTop(li), Math.ceil(charW * 0.65), FONT_SIZE + 1);
  }
  function eraseCursor(li, ci) {
    ctx.fillStyle = getBgColor();
    ctx.fillRect(textLeft + ci * charW - 1, lineTop(li) - 1, Math.ceil(charW * 0.65) + 2, FONT_SIZE + 3);
  }
  function drawChar(li, ci, ch) {
    ctx.font      = FONT_SIZE + 'px "JetBrains Mono",monospace';
    ctx.fillStyle = getTextColor();
    ctx.fillText(ch, textLeft + ci * charW, lineBaseline(li));
  }

  // ── COL1: file tree ──────────────────────────────
  function drawNodeIcon(iconX, baseY, type) {
    var k   = scale;             // масштаб иконок = общий scale
    var top = baseY - FONT_SIZE; // верх иконки относительно базовой линии
    var col = getNodeIconColor(type);
    ctx.fillStyle = col;
    if (type.startsWith('folder')) {
      ctx.fillRect(iconX,         top + 1 * k, 5 * k,  2 * k);
      ctx.fillRect(iconX,         top + 3 * k, 11 * k, 7 * k);
    } else {
      ctx.fillRect(iconX,         top + 1 * k, 9 * k, 10 * k);
      ctx.fillStyle = getBgColor();
      ctx.fillRect(iconX + 6 * k, top + 1 * k, 3 * k, 3 * k);
      ctx.fillStyle = col;
      ctx.fillRect(iconX + 6 * k, top + 3 * k, 3 * k, 1 * k);
    }
  }

  function drawTreeRow(rowIdx) {
    if (rowIdx >= COL1_TREE.length) return;
    var item  = COL1_TREE[rowIdx];
    var baseY = lineBaseline(rowIdx);
    var iconX = col1TextX + item.level * INDENT_SIZE;
    var nameX = iconX + ICON_W + ICON_GAP;

    ctx.save();
    ctx.beginPath();
    ctx.rect(col1ZoneX, 0, col1ZoneW, H);
    ctx.clip();

    drawNodeIcon(iconX, baseY, item.type);

    ctx.font = FONT_SIZE + 'px "JetBrains Mono",monospace';
    ctx.fillStyle = getTextColor();
    if (item.type.startsWith('folder')) {
      ctx.fillText((item.type === 'folder_open' ? '▾ ' : '▸ ') + item.name, nameX, baseY);
    } else {
      ctx.fillText(item.name, nameX, baseY);
    }

    ctx.restore();
  }

  // ── COL3: agent graph ────────────────────────────
  function col3NodeSize(id) {
    ctx.font = FONT_SIZE + 'px "JetBrains Mono",monospace';
    var tw = ctx.measureText(COL3_NODES[id].label).width;
    return { w: Math.ceil(tw) + COL3_NODE_RPAD * 2, h: COL3_NODE_H };
  }

  function col3NodePos(id) {
    var n = COL3_NODES[id];
    return {
      x: col3ZoneX + col3ZoneW * n.rx,
      y: H * n.ry,
    };
  }

  function col3RoundRect(nx, ny, nw, nh, r) {
    ctx.beginPath();
    ctx.moveTo(nx + r, ny);
    ctx.lineTo(nx + nw - r, ny);
    ctx.arcTo(nx + nw, ny,      nx + nw, ny + r,      r);
    ctx.lineTo(nx + nw, ny + nh - r);
    ctx.arcTo(nx + nw, ny + nh, nx + nw - r, ny + nh, r);
    ctx.lineTo(nx + r, ny + nh);
    ctx.arcTo(nx,      ny + nh, nx,      ny + nh - r,  r);
    ctx.lineTo(nx,      ny + r);
    ctx.arcTo(nx,      ny,      nx + r,  ny,           r);
    ctx.closePath();
  }

  function col3DrawNodeFull(id) {
    var pos = col3NodePos(id);
    var sz  = col3NodeSize(id);
    var nx  = pos.x - sz.w / 2;
    var ny  = pos.y - sz.h / 2;
    ctx.save();
    ctx.strokeStyle = getTextColor();
    ctx.lineWidth   = 1;
    ctx.setLineDash([]);
    col3RoundRect(nx, ny, sz.w, sz.h, NODE_R);
    ctx.stroke();
    ctx.font      = FONT_SIZE + 'px "JetBrains Mono",monospace';
    ctx.fillStyle = getTextColor();
    var tw = ctx.measureText(COL3_NODES[id].label).width;
    ctx.fillText(COL3_NODES[id].label, pos.x - tw / 2, pos.y + FONT_SIZE / 2);
    ctx.restore();
  }

  function col3DrawNodePartial(id, t) {
    var pos   = col3NodePos(id);
    var sz    = col3NodeSize(id);
    var nx    = pos.x - sz.w / 2;
    var ny    = pos.y - sz.h / 2;
    var perim = 2 * (sz.w + sz.h);
    ctx.save();
    ctx.strokeStyle    = getTextColor();
    ctx.lineWidth      = 1;
    ctx.setLineDash([perim, perim]);
    ctx.lineDashOffset = perim * (1 - t);
    col3RoundRect(nx, ny, sz.w, sz.h, NODE_R);
    ctx.stroke();
    ctx.setLineDash([]);
    if (t >= 1) {
      ctx.font      = FONT_SIZE + 'px "JetBrains Mono",monospace';
      ctx.fillStyle = getTextColor();
      var tw = ctx.measureText(COL3_NODES[id].label).width;
      ctx.fillText(COL3_NODES[id].label, pos.x - tw / 2, pos.y + FONT_SIZE / 2);
    }
    ctx.restore();
  }

  function col3EdgePoints(fromId, toId) {
    var fp = col3NodePos(fromId);
    var fz = col3NodeSize(fromId);
    var tp = col3NodePos(toId);
    var tz = col3NodeSize(toId);
    return {
      x1: fp.x, y1: fp.y + fz.h / 2,
      x2: tp.x, y2: tp.y - tz.h / 2,
    };
  }

  function col3DrawArrow(x, y, angle) {
    var size = ARROW_SZ;
    var cos  = Math.cos(angle);
    var sin  = Math.sin(angle);
    ctx.fillStyle = getTextColor();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - size * cos + size * 0.5 * sin,
               y - size * sin - size * 0.5 * cos);
    ctx.lineTo(x - size * cos - size * 0.5 * sin,
               y - size * sin + size * 0.5 * cos);
    ctx.closePath();
    ctx.fill();
  }

  function col3DrawEdgeFull(fromId, toId) {
    var e = col3EdgePoints(fromId, toId);
    ctx.save();
    ctx.strokeStyle = getTextColor();
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(e.x1, e.y1);
    ctx.lineTo(e.x2, e.y2);
    ctx.stroke();
    col3DrawArrow(e.x2, e.y2, Math.atan2(e.y2 - e.y1, e.x2 - e.x1));
    ctx.restore();
  }

  function col3DrawEdgePartial(fromId, toId, t) {
    var e  = col3EdgePoints(fromId, toId);
    var cx = e.x1 + (e.x2 - e.x1) * t;
    var cy = e.y1 + (e.y2 - e.y1) * t;
    ctx.save();
    ctx.strokeStyle = getTextColor();
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(e.x1, e.y1);
    ctx.lineTo(cx,   cy);
    ctx.stroke();
    if (t >= 1) {
      col3DrawArrow(e.x2, e.y2, Math.atan2(e.y2 - e.y1, e.x2 - e.x1));
    }
    ctx.restore();
  }

  function redrawCol3() {
    // clear col3 zone
    ctx.fillStyle = getBgColor();
    ctx.fillRect(col3ZoneX, 0, col3ZoneW, H);

    // restore left boundary divider
    ctx.save();
    ctx.strokeStyle = getDividerColor();
    ctx.lineWidth   = 1;
    ctx.beginPath();
    ctx.moveTo(col3ZoneX + 0.5, 0);
    ctx.lineTo(col3ZoneX + 0.5, H);
    ctx.stroke();
    ctx.restore();

    // header label (появляется после того, как col2 успевает напечатать первую строку)
    if (performance.now() - col3StartTs >= 2000) {
      ctx.save();
      ctx.font      = FONT_SIZE + 'px "JetBrains Mono",monospace';
      ctx.fillStyle = getTextColor();
      ctx.fillText('## agent network', col3ZoneX + PADDING_SIDE, PADDING_TOP + FONT_SIZE);
      ctx.restore();
    }

    // completed items
    for (var i = 0; i < col3SeqIdx; i++) {
      var item = COL3_SEQ[i];
      if (item.type === 'node') col3DrawNodeFull(item.id);
      else                      col3DrawEdgeFull(item.from, item.to);
    }

    // current item with progress
    if (col3SeqIdx < COL3_SEQ.length) {
      var curr = COL3_SEQ[col3SeqIdx];
      if (curr.type === 'node') col3DrawNodePartial(curr.id,         col3ItemT);
      else                      col3DrawEdgePartial(curr.from, curr.to, col3ItemT);
    }
  }

  // ── GLITCH HELPERS ───────────────────────────────
  function genGlitchBands(n) {
    var arr = [];
    for (var i = 0; i < n; i++) {
      arr.push({
        shift:   Math.random() < 0.55 ? (Math.random() * 120 - 60) : 0,
        alpha:   0.25 + Math.random() * 0.75,
        delay:   Math.random() * 280,
        dropout: Math.random() < 0.07,
      });
    }
    return arr;
  }

  // ── SETUP ────────────────────────────────────────
  function setup() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;

    // Единый масштаб: ужимаем только в коротком альбоме (W>H и H<REF_H).
    // В портрете и на больших экранах scale = 1 → фон без изменений.
    scale = Math.max(SCALE_FLOOR, Math.min(1, (W > H) ? H / REF_H : 1));
    FONT_SIZE      = BASE_FONT      * scale;
    LINE_HEIGHT    = BASE_LH        * scale;
    PADDING_TOP    = BASE_PADT      * scale;
    PADDING_SIDE   = BASE_PADS      * scale;
    INDENT_SIZE    = BASE_INDENT    * scale;
    COL3_NODE_H    = BASE_NODE_H    * scale;
    COL3_NODE_RPAD = BASE_NODE_RPAD * scale;
    ICON_W         = BASE_ICON_W    * scale;
    ICON_GAP       = BASE_ICON_GAP  * scale;
    ARROW_SZ       = 5 * scale;
    NODE_R         = 3 * scale;

    ctx.direction = 'ltr';
    ctx.font = FONT_SIZE + 'px "JetBrains Mono",monospace';
    charW    = ctx.measureText('M').width;
    updateZone();
    fillBg(1);
    drawDividers();
    reset();
  }

  function reset() {
    col1RowIdx  = 0;
    col1Done    = !isLandscape();
    col1LastRow = performance.now();
    lineIdx     = 0;
    charIdx     = 0;
    col2Done    = false;
    lastChar    = performance.now();
    state       = 'typing';
    stateTs     = 0;
    cursorOn    = true;
    lastBlink   = performance.now();
    col3SeqIdx  = 0;
    col3Done    = !isLandscape();
    col3StartTs = performance.now();
    col3LastTs  = performance.now() + 3000; // цепочка стартует через 3с (заголовок через 2с)
    col3ItemT   = 0;
  }

  // ── MAIN LOOP ────────────────────────────────────
  function tick(now) {
    requestAnimationFrame(tick);

    if (state === 'pause') {
      if (now - stateTs >= PAUSE_MS) {
        snapCanvas = document.createElement('canvas');
        snapCanvas.width  = W;
        snapCanvas.height = H;
        snapCanvas.getContext('2d').drawImage(canvas, 0, 0);
        var nb = Math.ceil(H / GLITCH_BH);
        glitchBands  = genGlitchBands(nb);
        glitchBands2 = genGlitchBands(nb);
        state   = 'glitch';
        stateTs = now;
      }
      return;
    }

    if (state === 'glitch') {
      var glitchEl  = now - stateTs;
      var curBands  = (glitchEl > GLITCH_MS * 0.5) ? glitchBands2 : glitchBands;
      fillBg(1);
      for (var bi = 0; bi < curBands.length; bi++) {
        var band  = curBands[bi];
        var bandY = bi * GLITCH_BH;
        var bEl   = glitchEl - band.delay;
        if (bEl < 0) {
          ctx.globalAlpha = 1;
          ctx.drawImage(snapCanvas, 0, bandY, W, GLITCH_BH, 0, bandY, W, GLITCH_BH);
        } else if (band.dropout) {
          // blank strip — fillBg already cleared it
        } else {
          ctx.globalAlpha = band.alpha;
          ctx.drawImage(snapCanvas, 0, bandY, W, GLITCH_BH, band.shift, bandY, W, GLITCH_BH);
          ctx.globalAlpha = 1;
        }
      }
      ctx.globalAlpha = 1;
      if (glitchEl >= GLITCH_MS) {
        var numStrips = Math.ceil(W / FALL_STRIP_W);
        stripDelays = [];
        for (var s = 0; s < numStrips; s++) {
          stripDelays[s] = Math.random() * FALL_MAX_DELAY;
        }
        state   = 'falling';
        stateTs = now;
      }
      return;
    }

    if (state === 'falling') {
      fillBg(1);
      var numStrips2 = Math.ceil(W / FALL_STRIP_W);
      for (var si = 0; si < numStrips2; si++) {
        var elapsed_i = (now - stateTs) - stripDelays[si];
        if (elapsed_i <= 0) continue;
        var ti     = elapsed_i / 1000;
        var offset = 0.5 * FALL_ACCEL * ti * ti;
        var alpha  = Math.max(0, 1 - ti / FALL_FADE_SECS);
        if (alpha <= 0) continue;
        ctx.globalAlpha = alpha;
        ctx.drawImage(snapCanvas,
          si * FALL_STRIP_W, 0, FALL_STRIP_W, H,
          si * FALL_STRIP_W, offset, FALL_STRIP_W, H);
      }
      ctx.globalAlpha = 1;
      if ((now - stateTs) > FALL_MAX_DELAY + FALL_FADE_SECS * 1000 + 200) {
        state   = 'gap';
        stateTs = now;
      }
      return;
    }

    if (state === 'gap') {
      fillBg(1);
      if (now - stateTs >= FALL_GAP_MS) { fillBg(1); drawDividers(); reset(); }
      return;
    }

    // ── TYPING: Col1 ──
    if (!col1Done) {
      if (now - col1LastRow >= 1000 / ROWS_PER_SEC) {
        col1LastRow = now;
        if (col1RowIdx < COL1_TREE.length && lineTop(col1RowIdx) < H - LINE_HEIGHT) {
          drawTreeRow(col1RowIdx);
          col1RowIdx++;
        } else {
          col1Done = true;
        }
      }
    }

    // ── TYPING: Col2 ──
    if (!col2Done) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(textZoneX, 0, textZoneW, H);
      ctx.clip();

      if (now - lastBlink >= CURSOR_BLINK) {
        lastBlink = now;
        cursorOn  = !cursorOn;
        if (cursorOn) drawCursor(lineIdx, charIdx);
        else          eraseCursor(lineIdx, charIdx);
      }

      if (now - lastChar >= 1000 / CHARS_PER_SEC) {
        lastChar = now;

        if (lineIdx < LINES.length) {
          var line = LINES[lineIdx];
          eraseCursor(lineIdx, charIdx);

          if (line.length > 0 && charIdx < line.length) {
            drawChar(lineIdx, charIdx, line[charIdx]);
            charIdx++;
          }

          if (charIdx >= line.length) {
            lineIdx++;
            charIdx = 0;
          }

          if (lineIdx >= LINES.length || lineTop(lineIdx) > H - LINE_HEIGHT) {
            col2Done = true;
          } else {
            cursorOn  = true;
            lastBlink = now;
            drawCursor(lineIdx, charIdx);
          }
        } else {
          col2Done = true;
        }
      }

      ctx.restore();
    }

    // ── TYPING: Col3 ──
    if (!col3Done && isLandscape()) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(col3ZoneX, 0, col3ZoneW, H);
      ctx.clip();

      if (col3SeqIdx < COL3_SEQ.length) {
        var elapsed3 = now - col3LastTs;

        if (elapsed3 >= 0) {
          var item3 = COL3_SEQ[col3SeqIdx];
          var dur3  = item3.type === 'node' ? COL3_NODE_MS : COL3_EDGE_MS;

          if (elapsed3 < COL3_PAUSE_MS) {
            col3ItemT = 0;
          } else {
            col3ItemT = Math.min((elapsed3 - COL3_PAUSE_MS) / dur3, 1);
          }

          if (col3ItemT >= 1) {
            col3SeqIdx++;
            col3LastTs = now;
            col3ItemT  = 0;
          }
        }

        redrawCol3();
      } else {
        col3Done = true;
      }

      ctx.restore();
    }

    // все колонки завершены → пауза
    if (col1Done && col2Done && col3Done) {
      state   = 'pause';
      stateTs = now;
    }
  }

  // ── INIT ─────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    setup();
    requestAnimationFrame(tick);
  });

  document.addEventListener('themechange', function () {
    updateZone();
    fillBg(1);
    drawDividers();
    reset();
  });

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setup, 150);
  });
})();
