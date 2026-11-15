(function () {
  'use strict';

  var SEG_RATIO = 0.08;  // длина светящегося отрезка — 8% периметра
  var SPEED     = 200;   // пикселей в секунду

  var _pathBg   = null;
  var _pathGlow = null;
  var _totalLen = 0;
  var _startTs  = null;

  function buildD(x1, y1, x2, y2, r) {
    var f = function (n) { return n.toFixed(1); };
    return [
      'M', f(x1 + r), f(y1),
      'H', f(x2 - r),
      'Q', f(x2), f(y1), f(x2), f(y1 + r),
      'V', f(y2 - r),
      'Q', f(x2), f(y2), f(x2 - r), f(y2),
      'H', f(x1 + r),
      'Q', f(x1), f(y2), f(x1), f(y2 - r),
      'V', f(y1 + r),
      'Q', f(x1), f(y1), f(x1 + r), f(y1),
      'Z'
    ].join(' ');
  }

  function updatePath() {
    var bento = document.getElementById('bento');
    var rows  = bento && bento.querySelectorAll('.bento-row');
    if (!rows || rows.length < 3) return;

    var br = bento.getBoundingClientRect();

    // x: центры крайних тайлов row 2
    var midLeft  = rows[1].children[0].getBoundingClientRect();
    var midRight = rows[1].children[2].getBoundingClientRect();
    var x1 = midLeft.left  + midLeft.width  / 2 - br.left;
    var x2 = midRight.left + midRight.width / 2 - br.left;

    // y: центры тайлов row 1 и row 3
    var topTile = rows[0].children[0].getBoundingClientRect();
    var botTile = rows[2].children[0].getBoundingClientRect();
    var y1 = topTile.top + topTile.height / 2 - br.top;
    var y2 = botTile.top + botTile.height / 2 - br.top;

    var r  = 16;
    var d  = buildD(x1, y1, x2, y2, r);
    _pathBg.setAttribute('d', d);
    _pathGlow.setAttribute('d', d);

    _totalLen = _pathGlow.getTotalLength();
    var seg   = (_totalLen * SEG_RATIO).toFixed(1);
    _pathGlow.setAttribute('stroke-dasharray', seg + ' ' + (_totalLen - parseFloat(seg)).toFixed(1));
  }

  function tick(ts) {
    if (!_startTs) _startTs = ts;
    if (_totalLen > 0) {
      var dur    = (_totalLen / SPEED) * 1000;
      var offset = -(((ts - _startTs) % dur) / dur) * _totalLen;
      _pathGlow.setAttribute('stroke-dashoffset', offset.toFixed(1));
    }
    requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var bento = document.getElementById('bento');
    if (!bento) return;

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    svg.setAttribute('aria-hidden', 'true');

    _pathBg   = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    _pathGlow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    _pathBg.setAttribute('class',   'bento-connector-bg');
    _pathGlow.setAttribute('class', 'bento-connector-glow');

    svg.appendChild(_pathBg);
    svg.appendChild(_pathGlow);
    bento.insertBefore(svg, bento.firstChild);

    setTimeout(function () {
      updatePath();
      requestAnimationFrame(tick);
      window.addEventListener('resize', updatePath);
    }, 150);
  });
})();
