(function () {
  var REMOVE = 'script, style, noscript, link, meta, iframe, button, input, textarea, select, object, embed, base, form, video, audio, source';
  var DROP_ATTRS = ['contenteditable', 'tabindex', 'role', 'aria-label', 'aria-hidden', 'data-testid'];
  var HREF_ALLOWED = /^(https?:|mailto:|#)/i;
  var SRC_ALLOWED = /^(https?:|data:image\/)/i;

  function sanitize(node) {
    node.querySelectorAll(REMOVE).forEach(function (el) {
      el.remove();
    });
    node.querySelectorAll('[aria-hidden="true"]').forEach(function (el) {
      if (!el.closest('.katex') && !el.closest('[data-ia2pdf-visual]')) el.remove();
    });
    node.querySelectorAll('[hidden]').forEach(function (el) {
      el.remove();
    });
    node.querySelectorAll('.sr-only').forEach(function (el) {
      el.remove();
    });
    node.querySelectorAll('a').forEach(function (a) {
      a.removeAttribute('target');
      a.setAttribute('rel', 'noopener noreferrer');
    });
    [node].concat(Array.from(node.querySelectorAll('*'))).forEach(function (el) {
      DROP_ATTRS.forEach(function (attr) {
        el.removeAttribute(attr);
      });
      Array.from(el.attributes).forEach(function (attr) {
        if (/^on/i.test(attr.name)) el.removeAttribute(attr.name);
      });
      var href = el.getAttribute('href');
      if (href !== null && !HREF_ALLOWED.test(href.trim())) el.removeAttribute('href');
      var src = el.getAttribute('src');
      if (src !== null && !SRC_ALLOWED.test(src.trim())) el.removeAttribute('src');
      var style = el.getAttribute('style');
      if (style && /display:\s*none/i.test(style)) el.remove();
    });
    node.querySelectorAll('svg').forEach(function (el) {
      if (!el.closest('[data-ia2pdf-visual]')) el.remove();
    });
    [node].concat(Array.from(node.querySelectorAll('[data-ia2pdf-visual]'))).forEach(function (el) {
      el.removeAttribute('data-ia2pdf-visual');
    });
    return node;
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.sanitize = sanitize;
})();
