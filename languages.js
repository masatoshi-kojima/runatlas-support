// Localized pages are explicit choices. Only negotiate on the original entry URLs.
(() => {
  const links = Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'));
  const page = document.documentElement.lang;
  if (page === 'ja' && location.protocol !== 'file:' &&
      new URLSearchParams(location.search).get('lang') !== 'ja') {
    const preferred = (navigator.languages || [navigator.language])
      .map(code => code.toLowerCase().split('-')[0])
      .find(code => links.some(link => link.hreflang === code));
    const link = links.find(el => el.hreflang === (preferred || 'en'));
    if (link && link.hreflang !== page) {
      location.replace(link.href + location.hash);
      return;
    }
  }
  // Preserve a manual choice of Japanese without cookies or persistent storage.
  document.addEventListener('DOMContentLoaded', () => {
    for (const link of document.links) {
      if (link.hreflang === 'ja' || (page === 'ja' &&
          /^(index|maps|terms|contact|privacy)\.html$/.test(link.getAttribute('href')))) {
        link.search = '?lang=ja';
      }
    }
  });
})();
