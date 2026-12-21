(function () {
  function buildPdfDocument(messageEl, adapter, settings) {
    var originalRoot = adapter.contentRoot ? adapter.contentRoot(messageEl) : (messageEl.querySelector('.markdown') || messageEl);
    var clone = adapter.extractContent(messageEl);

    IA2PDF.inlineStyles(originalRoot, clone);
    IA2PDF.prepareMedia(originalRoot, clone);
    IA2PDF.normalizeMath(clone);
    IA2PDF.sanitize(clone);

    return IA2PDF.buildDocument({
      contentHtml: clone.outerHTML,
      meta: adapter.extractMeta(messageEl),
      includeMetadata: !!(settings && settings.includeMetadata),
      css: IA2PDF.printCss,
    });
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.buildPdfDocument = buildPdfDocument;
})();
