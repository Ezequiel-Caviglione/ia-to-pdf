(function () {
  var PROPS = [
    'color',
    'background-color',
    'font-family',
    'font-size',
    'font-weight',
    'font-style',
    'text-decoration-line',
    'white-space',
    'padding',
    'margin',
    'border',
    'border-radius',
    'line-height',
    'vertical-align',
    'display',
    'opacity',
  ];

  function inlineStyles(originalRoot, cloneRoot) {
    var selector = 'pre, pre *, code';
    var originals = originalRoot.querySelectorAll(selector);
    var clones = cloneRoot.querySelectorAll(selector);
    originals.forEach(function (orig, i) {
      var clone = clones[i];
      if (!clone) return;
      var cs = getComputedStyle(orig);
      PROPS.forEach(function (prop) {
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
