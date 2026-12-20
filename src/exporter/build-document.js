(function () {
  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function buildDocument(opts) {
    var contentHtml = opts.contentHtml;
    var meta = opts.meta || {};
    var includeMetadata = !!opts.includeMetadata;
    var css = opts.css || '';
    var today = new Date().toISOString().slice(0, 10);
    var site = meta.siteName || 'IA';
    var snippet = String(meta.title || 'Respuesta').trim().slice(0, 60);
    var title = site + ' - ' + snippet + ' - ' + today;
    var metaHtml = includeMetadata
      ? '<header class="meta"><h1>' + escapeHtml(meta.title || 'Conversación') + '</h1><p>' +
        escapeHtml(meta.model || '') + ' · ' + escapeHtml(today) + '</p></header>'
      : '';

    return '<!doctype html>\n<html>\n<head>\n<meta charset="utf-8">\n<title>' + escapeHtml(title) +
      '</title>\n<style>' + css + '</style>\n</head>\n<body>\n<article class="answer">\n' +
      metaHtml + '\n' + contentHtml + '\n</article>\n</body>\n</html>';
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.buildDocument = buildDocument;
})();
