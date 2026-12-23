(function () {
  'use strict';

  var LANG_NATIVE = { en: 'English', ru: 'Русский', es: 'Español', fr: 'Français', ar: 'العربية', zh: '中文', hi: 'हिन्दी', ka: 'ქართული' };

  function ga(event, params) {
    if (typeof gtag === 'function') gtag('event', event, params || {});
  }

  /* ── ТЕМА (светлая / тёмная) ── */
  function initTheme() {
    if (localStorage.getItem('an-theme-ver') !== '3') {
      localStorage.removeItem('an-theme');
      localStorage.setItem('an-theme-ver', '3');
    }
    var stored = localStorage.getItem('an-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', stored);
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || 'dark';
    var next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('an-theme', next);
    ga('theme_toggle', { theme: next });
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
  }

  /* ── ЯЗЫК — плашка ── */
  function updateLangTile() {
    var label = document.getElementById('langTileLabel');
    if (!label) return;
    var lang = window.i18n ? window.i18n.getLang() : 'en';
    label.textContent = LANG_NATIVE[lang] || lang;
  }

  /* ── APP MODAL ── */
  var _modalApps    = [];
  var _modalOverlay = null;

  function initModal() {
    var overlay = document.createElement('div');
    overlay.className = 'app-modal-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = [
      '<div class="app-modal" id="appModal">',
      '  <button class="app-modal__close" id="appModalClose" aria-label="Close">',
      '    <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      '  </button>',
      '  <div class="app-modal__header">',
      '    <div class="app-modal__icon-wrap"><img class="app-modal__icon" id="appModalIcon" src="" alt=""></div>',
      '    <div class="app-modal__meta">',
      '      <h3 class="app-modal__name" id="appModalTitle"></h3>',
      '      <div class="app-modal__badges" id="appModalBadges"></div>',
      '    </div>',
      '  </div>',
      '  <div class="app-modal__body"><p class="app-modal__desc" id="appModalDesc"></p></div>',
      '</div>'
    ].join('');
    document.body.appendChild(overlay);
    _modalOverlay = overlay;

    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
    overlay.querySelector('#appModalClose').addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      var badge = e.target.closest('.store-badge');
      if (!badge) return;
      var store = badge.classList.contains('store-badge--apple') ? 'appstore' : 'googleplay';
      var titleEl = overlay.querySelector('#appModalTitle');
      ga('store_click', { store: store, app_name: titleEl ? titleEl.textContent : '' });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && _modalOverlay && _modalOverlay.classList.contains('is-open')) closeModal();
    });
  }

  function openModal(appId) {
    var app = _modalApps.find(function (a) { return a.id === appId; });
    if (!app || !_modalOverlay) return;
    var t    = window._i18nT || null;
    var lang = window.i18n ? window.i18n.getLang() : 'en';
    var desc = getAppDesc(app, lang);

    _modalOverlay.querySelector('#appModalIcon').src = app.icon;
    _modalOverlay.querySelector('#appModalIcon').alt = app.name;
    _modalOverlay.querySelector('#appModalTitle').textContent = app.name;
    _modalOverlay.querySelector('#appModalBadges').innerHTML  = buildBadges(app.stores || [], app.links || {}, t);
    _modalOverlay.querySelector('#appModalDesc').textContent  = desc;

    ga('app_view', { app_id: app.id, app_name: app.name });
    _modalOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var body = _modalOverlay.querySelector('.app-modal__body');
    if (body) body.scrollTop = 0;
  }

  function closeModal() {
    if (!_modalOverlay) return;
    _modalOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function getAppDesc(app, lang) {
    var d = app.description;
    if (!d) return '';
    if (typeof d === 'string') return d;
    return d[lang] || d.en || d.ru || '';
  }

  /* ── ПАНЕЛИ ── */
  var _openPanels = [];

  function openPanel(id) {
    var overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var bento = document.getElementById('bento');
    if (bento) bento.style.overflowY = 'hidden';
    if (!_openPanels.includes(id)) _openPanels.push(id);
  }

  function closePanel(id) {
    var overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    _openPanels = _openPanels.filter(function (p) { return p !== id; });
    if (_openPanels.length === 0) {
      document.body.style.overflow = '';
      var bento = document.getElementById('bento');
      if (bento) bento.style.overflowY = '';
    }
  }

  function closeTopPanel() {
    if (_openPanels.length > 0) closePanel(_openPanels[_openPanels.length - 1]);
  }

  function initPanels() {
    ['panelAbout', 'panelPortfolio', 'panelCta', 'panelQr', 'panelLang', 'panelProfile'].forEach(function (id) {
      var overlay = document.getElementById(id);
      if (!overlay) return;
      overlay.addEventListener('click', function (e) { if (e.target === overlay) closePanel(id); });
      var closeBtn = overlay.querySelector('.panel__close');
      if (closeBtn) closeBtn.addEventListener('click', function () { closePanel(id); });
    });

    /* Выбор языка в панели: применить и закрыть */
    var langPanel = document.getElementById('panelLang');
    if (langPanel) {
      langPanel.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var lang = btn.getAttribute('data-lang');
          if (window.i18n) window.i18n.setLang(lang);
          ga('language_change', { language: lang });
          closePanel('panelLang');
        });
      });
    }

    var qrCopyBtn = document.getElementById('qrCopyBtn');
    if (qrCopyBtn) {
      qrCopyBtn.addEventListener('click', function () {
        ga('qr_copy');
        var url = 'https://jnpercorso.github.io/jnpercorso-card/?utm_source=card&utm_medium=share';
        var origText = qrCopyBtn.textContent;
        navigator.clipboard.writeText(url).then(function () {
          qrCopyBtn.textContent = '✓ ' + url;
          qrCopyBtn.classList.add('is-copied');
          setTimeout(function () {
            qrCopyBtn.textContent = origText;
            qrCopyBtn.classList.remove('is-copied');
          }, 2500);
        }).catch(function () {
          var ta = document.createElement('textarea');
          ta.value = url;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        });
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && _openPanels.length > 0) {
        if (!_modalOverlay || !_modalOverlay.classList.contains('is-open')) closeTopPanel();
      }
    });
  }

  /* ── ПЛАШКИ ── */
  function initTiles() {
    /* плашки, открывающие панели */
    [
      { id: 'tileAbout',     panel: 'panelAbout',    gaName: 'about'     },
      { id: 'tilePortfolio', panel: 'panelPortfolio', gaName: 'portfolio' },
      { id: 'tileContact',   panel: 'panelCta',       gaName: 'contact'   },
      { id: 'tileLang',      panel: 'panelLang',       gaName: 'lang'      },
      { id: 'tileQr',        panel: 'panelQr',         gaName: 'qr'        },
      { id: 'tileProfile',   panel: 'panelProfile',    gaName: 'profile'   }
    ].forEach(function (item) {
      var tile = document.getElementById(item.id);
      if (!tile) return;
      tile.addEventListener('click', function () { openPanel(item.panel); ga('panel_open', { panel: item.gaName }); });
      tile.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPanel(item.panel); }
      });
    });

    /* плашка темы — переключает светлую/тёмную */
    var themeTile = document.getElementById('tileTheme');
    if (themeTile) {
      themeTile.addEventListener('click', toggleTheme);
      themeTile.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTheme(); }
      });
    }
  }

  /* ── КАРТОЧКИ ПРИЛОЖЕНИЙ ── */
  function buildBadges(stores, links, t) {
    var html  = '';
    var asUrl = links && links.appstore;
    var gpUrl = links && links.googleplay;
    if (stores.includes('appstore') && asUrl) {
      html += '<a class="store-badge store-badge--apple" href="' + asUrl + '" target="_blank" rel="noopener">'
        + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.3.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>'
        + '<span class="badge-text"><small>' + (t ? t.portfolio.downloadOn : 'Download on the') + '</small><strong>' + (t ? t.portfolio.appstore : 'App Store') + '</strong></span>'
        + '</a>';
    }
    if (stores.includes('googleplay') && gpUrl) {
      html += '<a class="store-badge store-badge--google" href="' + gpUrl + '" target="_blank" rel="noopener">'
        + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.18 23.76c.3.17.64.24.99.19L15.34 12 11.7 8.36 3.18 23.76zm17.29-10.17c.33-.28.53-.7.53-1.21 0-.48-.18-.89-.49-1.17L18.6 10l-3.87 3.87 3.9 3.9 1.84-1.18zM2.38.4C2.14.69 2 1.1 2 1.62v20.77c0 .52.14.92.38 1.21l.06.06 11.63-11.63v-.27L2.44.34 2.38.4zm12.54 8.67L11.7 5.85 3.18.24C2.83.19 2.49.26 2.19.43L14.92 13.1l0 0 0 0z"/></svg>'
        + '<span class="badge-text"><small>' + (t ? t.portfolio.getItOn : 'GET IT ON') + '</small><strong>' + (t ? t.portfolio.googleplay : 'Google Play') + '</strong></span>'
        + '</a>';
    }
    return html;
  }

  function renderApps(t) {
    var grid = document.getElementById('appsGrid');
    if (!grid || !window.APPS_CONFIG) return;
    var apps = window.APPS_CONFIG.slice().sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
    _modalApps = apps;
    var lang      = window.i18n ? window.i18n.getLang() : 'en';
    var learnMore = t ? t.portfolio.learnMore : 'Learn more';

    grid.innerHTML = apps.map(function (app) {
      var desc   = escapeHtml(getAppDesc(app, lang));
      var badges = buildBadges(app.stores || [], app.links || {}, t);
      return [
        '<article class="app-card" data-app="' + app.id + '">',
        '  <div class="app-card__header">',
        '    <div class="app-card__icon-wrap">',
        '      <img class="app-card__icon" src="' + app.icon + '" alt="' + app.name + '" loading="lazy"'
              + ' onerror="if(this.src.indexOf(\'placeholder\')===-1)this.src=\'assets/app-placeholder.svg\'">',
        '    </div>',
        '    <div class="app-card__meta">',
        '      <h3 class="app-card__name">' + app.name + '</h3>',
        '      <div class="app-card__badges">' + badges + '</div>',
        '    </div>',
        '  </div>',
        '  <div class="app-card__desc-wrap"><p class="app-card__desc">' + desc + '</p></div>',
        '  <button class="app-card__toggle" data-app-id="' + app.id + '">',
        '    <span class="toggle-label">' + learnMore + '</span>',
        '  </button>',
        '</article>'
      ].join('\n');
    }).join('\n');

    grid.querySelectorAll('.app-card__toggle').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        openModal(btn.getAttribute('data-app-id'));
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g,  '&amp;')
      .replace(/</g,  '&lt;')
      .replace(/>/g,  '&gt;')
      .replace(/"/g,  '&quot;');
  }

  /* ── КОНТАКТЫ ── */
  function buildContactsHtml(t) {
    if (!window.CONTACTS_CONFIG) return '';
    var c   = window.CONTACTS_CONFIG;
    var txt = t ? t.contact : {};
    var emailSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'
      + '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>'
      + '<polyline points="22,6 12,13 2,6"/></svg>';

    var items = [
      {
        href:  c.telegram && c.telegram.url,
        label: txt.telegram || 'Write on Telegram',
        cls:   'contact-item--tg',
        svg:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>'
      },
      {
        href:  c.whatsapp && c.whatsapp.url,
        label: txt.whatsapp || 'Write on WhatsApp',
        cls:   'contact-item--wa',
        svg:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>'
      }
    ];

    var html = items.filter(function (item) { return item.href; }).map(function (item) {
      return '<a class="contact-item ' + item.cls + '" href="' + item.href + '" target="_blank" rel="noopener">'
        + item.svg + '<span class="contact-item__label">' + item.label + '</span></a>';
    }).join('\n');

    if (c.email && c.email.address) {
      var emailLabel = txt.email || 'Send an Email';
      html += '\n<button class="contact-item contact-item--email" data-copy="' + c.email.address + '" data-label="' + emailLabel + '">'
        + emailSvg + '<span class="contact-item__label">' + emailLabel + '</span></button>';
    }

    return html;
  }

  function buildSocialLinksHtml() {
    if (!window.CONTACTS_CONFIG) return '';
    var c = window.CONTACTS_CONFIG;

    var items = [
      {
        href:  c.x && c.x.url,
        label: 'X',
        cls:   'social-item--x',
        svg:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
      },
      {
        href:  c.linkedin && c.linkedin.url,
        label: 'LinkedIn',
        cls:   'social-item--linkedin',
        svg:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'
      },
      {
        href:  c.threads && c.threads.url,
        label: 'Threads',
        cls:   'social-item--threads',
        svg:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>'
      },
      {
        href:  c.tenchat && c.tenchat.url,
        label: 'TenChat',
        cls:   'social-item--tenchat',
        svg:   '<svg viewBox="0 0 24 24" aria-hidden="true" fill-rule="evenodd"><path d="M7,0 H17 A7,7 0 0 1 24,7 V14 A7,7 0 0 1 17,21 H7 A7,7 0 0 1 0,14 V7 A7,7 0 0 1 7,0 Z M13,21 L17,21 L15,24 Z M7,5.5 H17 V8 H13.5 V18 H10.5 V8 H7 Z"/></svg>'
      }
    ];

    return items.filter(function (item) { return item.href; }).map(function (item) {
      return '<a class="social-item ' + item.cls + '" href="' + item.href + '" target="_blank" rel="noopener">'
        + item.svg + '<span class="social-item__label">' + item.label + '</span></a>';
    }).join('\n');
  }

  function renderContacts(t) {
    ['contactLinks', 'ctaContactLinks'].forEach(function (wrapId) {
      var wrap = document.getElementById(wrapId);
      if (!wrap) return;
      wrap.innerHTML = buildContactsHtml(t);

      wrap.addEventListener('click', function (e) {
        var item = e.target.closest('.contact-item');
        if (!item) return;
        if (item.classList.contains('contact-item--tg'))    ga('contact_click', { method: 'telegram' });
        else if (item.classList.contains('contact-item--wa'))    ga('contact_click', { method: 'whatsapp' });
        else if (item.classList.contains('contact-item--email')) ga('contact_click', { method: 'email' });
      });

      wrap.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var email     = btn.getAttribute('data-copy');
          var origLabel = btn.getAttribute('data-label');
          var span      = btn.querySelector('.contact-item__label');
          navigator.clipboard.writeText(email).then(function () {
            if (span) span.textContent = '✓ ' + email;
            btn.classList.add('is-copied');
            setTimeout(function () {
              if (span) span.textContent = origLabel;
              btn.classList.remove('is-copied');
            }, 2500);
          }).catch(function () {
            window.location.href = 'mailto:' + email;
          });
        });
      });
    });

    var socialWrap = document.getElementById('ctaSocialLinks');
    if (socialWrap) {
      socialWrap.innerHTML = buildSocialLinksHtml();
      socialWrap.addEventListener('click', function (e) {
        var item = e.target.closest('.social-item');
        if (!item) return;
        var platform = item.classList.contains('social-item--linkedin') ? 'linkedin'
          : item.classList.contains('social-item--x')       ? 'x'
          : item.classList.contains('social-item--threads')  ? 'threads'
          : item.classList.contains('social-item--tenchat')  ? 'tenchat' : '';
        if (platform) ga('social_click', { platform: platform });
      });
    }
  }

  /* ── SPOTLIGHT НА КАРТОЧКАХ ── */
  function initTilt() {
    if (window.matchMedia('(hover: none)').matches) return;
    var grid = document.getElementById('appsGrid');
    if (!grid) return;
    grid.addEventListener('mousemove', function (e) {
      var card = e.target.closest('.app-card');
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width  * 100).toFixed(1) + '%');
      card.style.setProperty('--my', ((e.clientY - rect.top)  / rect.height * 100).toFixed(1) + '%');
    }, { passive: true });
  }

  /* ── КАСТОМНЫЙ КУРСОР ── */
  function initCursor() {
    var dot  = document.getElementById('cursorDot');
    var ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;
    if (window.matchMedia('(hover: none)').matches) return;

    var mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + (mx - 3) + 'px,' + (my - 3) + 'px)';
    }, { passive: true });

    (function loop() {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.transform = 'translate(' + (rx - 13) + 'px,' + (ry - 13) + 'px)';
      requestAnimationFrame(loop);
    })();

    document.querySelectorAll(
      'a, button, .tile--clickable, .contact-item, .app-modal__close, .panel__close, .app-card, .lang-panel-btn'
    ).forEach(function (el) {
      el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-hover'); });
      el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-hover'); });
    });
  }

  /* ── СМЕНА ЯЗЫКА ── */
  document.addEventListener('langchange', function (e) {
    renderApps(e.detail.t);
    renderContacts(e.detail.t);
    updateLangTile();

    if (_modalOverlay && _modalOverlay.classList.contains('is-open')) {
      var titleEl = _modalOverlay.querySelector('#appModalTitle');
      if (titleEl) {
        var app = _modalApps.find(function (a) { return a.name === titleEl.textContent; });
        if (app) openModal(app.id);
      }
    }
  });

  /* ── ИНИЦИАЛИЗАЦИЯ ── */
  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initModal();
    initPanels();
    initTiles();
    initTilt();
    initCursor();

    var t = window._i18nT || null;
    renderApps(t);
    renderContacts(t);
    updateLangTile();
  });
})();
