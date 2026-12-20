(function () {
  var REMOVE = 'script, style, noscript, link, meta, iframe, button, input, textarea, select, svg';
  var DROP_ATTRS = ['contenteditable', 'tabindex', 'role', 'aria-label', 'aria-hidden', 'data-testid'];

  function sanitize(node) {
    node.querySelectorAll(REMOVE).forEach(function (el) {
      el.remove();
    });
    node.querySelectorAll('[aria-hidden="true"]').forEach(function (el) {
      if (!el.closest('.katex')) el.remove();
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
    node.querySelectorAll('*').forEach(function (el) {
      DROP_ATTRS.forEach(function (attr) {
        el.removeAttribute(attr);
      });
      var style = el.getAttribute('style');
      if (style && /display:\s*none/i.test(style)) el.remove();
    });
    return node;
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.sanitize = sanitize;
})();
