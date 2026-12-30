(function () {
  'use strict';

  var SUPPORTED_LANGS = ['es', 'en', 'pt', 'ja', 'ko'];
  var STORAGE_KEY = 'opus_libre_legal_lang';

  var NAV_LABELS = {
    es: { home: 'Inicio', privacy: 'Privacidad', terms: 'Términos', dmca: 'DMCA / Licencias' },
    en: { home: 'Home', privacy: 'Privacy', terms: 'Terms', dmca: 'DMCA / Licenses' },
    pt: { home: 'Início', privacy: 'Privacidade', terms: 'Termos', dmca: 'DMCA / Licenças' },
    ja: { home: 'ホーム', privacy: 'プライバシー', terms: '利用規約', dmca: 'DMCA・ライセンス' },
    ko: { home: '홈', privacy: '개인정보', terms: '이용약관', dmca: 'DMCA · 라이선스' }
  };

  function normalizeLang(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var code = raw.toLowerCase().trim().split(/[-_]/)[0];
    return SUPPORTED_LANGS.indexOf(code) !== -1 ? code : null;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromUrl = normalizeLang(params.get('lang'));
      if (fromUrl) return fromUrl;
    } catch (_) {
      // Ignore URL parsing issues
    }

    try {
      var fromStorage = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch (_) {
      // Ignore storage access restrictions
    }

    var navList = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    for (var i = 0; i < navList.length; i++) {
      var matched = normalizeLang(navList[i]);
      if (matched) return matched;
    }

    return 'es';
  }

  function syncInternalLinks(lang) {
    var links = document.querySelectorAll('a[data-internal]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var baseHref = link.getAttribute('data-base-href') || link.getAttribute('href').split('?')[0];
      link.setAttribute('data-base-href', baseHref);
      link.setAttribute('href', baseHref + '?lang=' + encodeURIComponent(lang));
    }
  }

  function syncNavLabels(lang) {
    var labels = NAV_LABELS[lang] || NAV_LABELS.es;
    var navItems = document.querySelectorAll('[data-nav-key]');
    for (var i = 0; i < navItems.length; i++) {
      var el = navItems[i];
      var key = el.getAttribute('data-nav-key');
      if (labels[key]) {
        el.textContent = labels[key];
      }
    }
  }

  function applyLang(lang, updateUrl) {
    var active = normalizeLang(lang) || 'es';
    document.documentElement.setAttribute('lang', active);

    var localizedTitle = document.body.getAttribute('data-title-' + active);
    if (localizedTitle) {
      document.title = localizedTitle;
    }

    var blocks = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < blocks.length; i++) {
      var block = blocks[i];
      if (block.getAttribute('data-lang') === active) {
        block.classList.add('is-active');
      } else {
        block.classList.remove('is-active');
      }
    }

    var select = document.getElementById('lang-select');
    if (select && select.value !== active) {
      select.value = active;
    }

    var pills = document.querySelectorAll('.lang-pill[data-set-lang]');
    for (var j = 0; j < pills.length; j++) {
      var pill = pills[j];
      var isSelected = pill.getAttribute('data-set-lang') === active;
      pill.classList.toggle('active', isSelected);
      pill.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    }

    syncNavLabels(active);
    syncInternalLinks(active);

    try {
      window.localStorage.setItem(STORAGE_KEY, active);
    } catch (_) {
      // Ignore storage errors
    }

    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', active);
        window.history.replaceState(null, '', url.toString());
      } catch (_) {
        // Ignore history restrictions on file:// URLs
      }
    }
  }

  function init() {
    var initial = detectInitialLang();
    applyLang(initial, false);

    var select = document.getElementById('lang-select');
    if (select) {
      select.addEventListener('change', function (e) {
        applyLang(e.target.value, true);
      });
    }

    var pills = document.querySelectorAll('.lang-pill[data-set-lang]');
    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-set-lang'), true);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
