(function () {
  var CONTAINER_PROPS = ['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height'];
  var TOKEN_PROPS = ['color', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-decoration-line', 'vertical-align'];

  function isDark(color) {
    var match = /rgba?\(([^)]+)\)/.exec(color || '');
    if (!match) return false;
    var parts = match[1].split(',').map(function (part) { return parseFloat(part); });
    var alpha = parts.length > 3 ? parts[3] : 1;
    if (!alpha) return false;
    var luminance = (0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2]) / 255;
    return luminance < 0.5;
  }

  function isDarkBackground(cs) {
    return isDark(cs.backgroundColor);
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
    inlineCodeMirror(originalRoot, cloneRoot);
  }

  function inlineCodeMirror(originalRoot, cloneRoot) {
    var selector = '[data-code-block] .cm-line, [data-code-block] .cm-line *';
    var originals = originalRoot.querySelectorAll(selector);
    var clones = cloneRoot.querySelectorAll(selector);
    var fontProps = ['font-family', 'font-size', 'font-weight', 'font-style', 'line-height'];
    originals.forEach(function (orig, i) {
      var clone = clones[i];
      if (!clone) return;
      var block = orig.closest('[data-code-block]');
      var blockBg = block ? getComputedStyle(block).backgroundColor : '';
      var dark = block && (block.getAttribute('data-theme') === 'dark' || isDark(blockBg));
      var cs = getComputedStyle(orig);
      fontProps.forEach(function (prop) {
        var value = cs.getPropertyValue(prop);
        if (value) clone.style.setProperty(prop, value);
      });
      if (!dark) clone.style.setProperty('color', cs.getPropertyValue('color'));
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
