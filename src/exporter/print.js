(function () {
  function waitForAssets(doc, timeoutMs) {
    Array.from(doc.images).forEach(function (img) {
      if (img.hasAttribute('loading')) img.setAttribute('loading', 'eager');
    });
    Array.from(doc.images).forEach(function (img) {
      if (img.complete && !img.naturalWidth) {
        img.alt = '[imagen no disponible]';
        img.removeAttribute('src');
      }
    });
    var pendingImages = Array.from(doc.images)
      .filter(function (img) { return !img.complete; })
      .map(function (img) {
        return new Promise(function (resolve) {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', function () {
            img.alt = '[imagen no disponible]';
            img.removeAttribute('src');
            resolve();
          }, { once: true });
        });
      });
    var fonts = doc.fonts ? doc.fonts.ready : Promise.resolve();
    var timeout = new Promise(function (resolve) { setTimeout(resolve, timeoutMs); });
    return Promise.race([Promise.all(pendingImages.concat([fonts])), timeout]);
  }

  function printDocument(html, opts) {
    var timeoutMs = (opts && opts.timeoutMs) || 5000;
    var iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;';
    document.documentElement.appendChild(iframe);
    var doc = iframe.contentDocument;
    doc.open();
    doc.write(html);
    doc.close();
    return waitForAssets(doc, timeoutMs).then(function () {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } finally {
        iframe.remove();
      }
    });
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.printDocument = printDocument;
})();
