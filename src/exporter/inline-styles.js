(function () {
  var CONTAINER_PROPS = ['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height'];
  var TOKEN_PROPS = ['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-decoration-line', 'vertical-align'];

  function isDarkBackground(cs) {
    var match = /rgba?\(([^)]+)\)/.exec(cs.backgroundColor || '');
    if (!match) return false;
    var parts = match[1].split(',').map(function (part) { return parseFloat(part); });
    var alpha = parts.length > 3 ? parts[3] : 1;
    if (!alpha) return false;
    var luminance = (0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2]) / 255;
    return luminance < 0.5;
  }

  function isContainer(el) {
    return el.tagName === 'PRE' || el.tagName === 'CODE';
  }

  function inlineStyles(originalRoot, cloneRoot) {
    var selector = 'pre, pre *, code';
    var originals = originalRoot.querySelectorAll(selector);
    var clones = cloneRoot.querySelectorAll(selector);
    originals.forEach(function (orig, i) {
      var clone = clones[i];
      if (!clone) return;
      var cs = getComputedStyle(orig);
      var pre = orig.closest('pre');
      var dark = pre ? isDarkBackground(getComputedStyle(pre)) : false;
      var props = isContainer(orig) ? CONTAINER_PROPS : TOKEN_PROPS;
      props.forEach(function (prop) {
        if (dark && prop === 'color') return;
        var value = cs.getPropertyValue(prop);
        if (value) clone.style.setProperty(prop, value);
      });
    });
  }

  function normalizeMath(cloneRoot) {
    cloneRoot.querySelectorAll('.katex').forEach(function (katex) {
      var mathml = katex.querySelector('.katex-mathml math');
      if (mathml) {
        katex.replaceWith(mathml.cloneNode(true));
      } else {
        var html = katex.querySelector('.katex-html');
        if (html) html.removeAttribute('aria-hidden');
      }
    });
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.inlineStyles = inlineStyles;
  IA2PDF.normalizeMath = normalizeMath;
})();
