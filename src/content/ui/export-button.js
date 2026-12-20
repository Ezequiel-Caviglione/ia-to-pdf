(function () {
  var ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
    '<polyline points="14 2 14 8 20 8"/>' +
    '<line x1="9" y1="13" x2="15" y2="13"/>' +
    '<line x1="9" y1="17" x2="15" y2="17"/></svg>';

  function getSettings() {
    return new Promise(function (resolve) {
      try {
        chrome.storage.sync.get({ includeMetadata: false }, resolve);
      } catch (err) {
        resolve({ includeMetadata: false });
      }
    });
  }

  function handleExport(btn, messageEl, adapter) {
    if (adapter.isStreaming && adapter.isStreaming(messageEl)) {
      IA2PDF.showToast('La respuesta todavía se está generando');
      return;
    }
    btn.disabled = true;
    btn.dataset.state = 'working';
    getSettings()
      .then(function (settings) {
        var html = IA2PDF.buildPdfDocument(messageEl, adapter, settings);
        return IA2PDF.printDocument(html);
      })
      .catch(function (err) {
        console.error('[ia2pdf]', err);
        IA2PDF.showToast('No se pudo exportar la respuesta');
      })
      .then(function () {
        btn.dataset.state = 'idle';
        btn.disabled = false;
      });
  }

  function createExportButton(messageEl, adapter) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ia2pdf-btn';
    btn.dataset.ia2pdf = '1';
    btn.dataset.state = 'idle';
    btn.title = 'Exportar a PDF';
    btn.setAttribute('aria-label', 'Exportar a PDF');
    btn.innerHTML = ICON + '<span class="ia2pdf-spinner"></span>';
    btn.addEventListener('click', function () {
      handleExport(btn, messageEl, adapter);
    });
    return btn;
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.createExportButton = createExportButton;
})();
