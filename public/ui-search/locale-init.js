// Locale selection for the static localized routes. No server or IP lookup.
(() => {
  const supported = ['en', 'zh-CN', 'zh-TW'];
  const modes = ['auto', ...supported];
  const key = 'ex-lang';

  function browserLocale(languages) {
    for (const entry of languages || []) {
      const parts = String(entry).trim().toLowerCase().replaceAll('_', '-').split('-');
      if (parts[0] === 'en') return 'en';
      if (parts[0] !== 'zh') continue;
      if (parts.includes('hant')) return 'zh-TW';
      if (parts.includes('hans')) return 'zh-CN';
      if (parts.some(part => ['tw', 'hk', 'mo'].includes(part))) return 'zh-TW';
      return 'zh-CN';
    }
    return 'en';
  }

  function preference() {
    for (const storageName of ['localStorage', 'sessionStorage']) {
      try {
        const value = window[storageName].getItem(key);
        if (modes.includes(value)) return value;
      } catch {}
    }
    return 'auto';
  }

  function preferredLocale(mode = preference()) {
    if (supported.includes(mode)) return mode;
    const languages = navigator.languages;
    return browserLocale(languages?.length ? languages : [navigator.language]);
  }

  function localizedURL(href, locale) {
    const url = new URL(href);
    const path = url.pathname.replace(/^\/(?:zh-cn|zh-tw)(?=\/|$)/i, '') || '/';
    url.pathname = (locale === 'en' ? '' : '/' + locale.toLowerCase()) + path;
    return url.href;
  }

  function sync() {
    // Only actual generated routes participate; a 404 or a resource URL must not redirect.
    const html = document.documentElement;
    if (!html.dataset.route || !supported.includes(html.lang)) return false;
    const locale = preferredLocale();
    if (locale === html.lang) return false;
    const target = localizedURL(window.location.href, locale);
    if (target === window.location.href) return false;
    window.location.replace(target);
    return true;
  }

  function setPreference(mode) {
    if (!modes.includes(mode)) return false;
    // Keep compatibility with language choices stored by the previous UI.
    let saved = false;
    for (const storageName of ['localStorage', 'sessionStorage']) {
      try {
        window[storageName].setItem(key, mode);
        saved = true;
      } catch {}
    }
    const locale = preferredLocale(mode);
    const target = localizedURL(window.location.href, locale);
    if (target !== window.location.href) window.location.replace(target);
    else if (saved) window.location.reload();
    return true;
  }

  window.EXLocale = Object.freeze({ browserLocale, preference, preferredLocale, localizedURL, sync, setPreference });
  window.addEventListener('languagechange', () => {
    if (preference() === 'auto') sync();
  });
  window.addEventListener('storage', event => {
    if (event.key === key) {
      if (!sync()) window.location.reload();
    }
  });
  sync();
})();
