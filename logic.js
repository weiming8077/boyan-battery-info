(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BatteryLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const languages = ['bg', 'cs', 'da', 'de', 'el', 'en', 'es', 'et', 'fi', 'fr', 'ga', 'hr', 'hu', 'it', 'lt', 'lv', 'mt', 'nl', 'pl', 'pt', 'ro', 'sk', 'sl', 'sv', 'zh', 'ru'];

  function detectLanguage(locale) {
    const language = String(locale || '').toLowerCase().split('-')[0];
    return languages.includes(language) ? language : 'en';
  }

  function selectBatch(model, batch) {
    if (!model || !Array.isArray(model.batches) || !batch) return null;
    return model.batches.find((item) => item.batch === batch) || null;
  }

  return { languages, detectLanguage, selectBatch };
});
