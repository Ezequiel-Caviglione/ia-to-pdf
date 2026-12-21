(function () {
  var IMAGE_PROPS = ['width', 'max-width', 'max-height', 'object-fit'];
  var CONTAINER_PROPS = ['display', 'grid-template-columns', 'grid-auto-flow', 'gap', 'align-items', 'justify-items', 'flex-wrap'];

  function pair(originalRoot, cloneRoot, selector) {
    var originals = originalRoot.querySelectorAll(selector);
    var clones = cloneRoot.querySelectorAll(selector);
    var pairs = [];
    originals.forEach(function (original, i) {
      if (clones[i]) pairs.push({ original: original, clone: clones[i] });
    });
    return pairs;
  }

  function pairContainers(imagePairs) {
    var pairs = [];
    var seen = [];
    imagePairs.forEach(function (item) {
      var original = item.original.parentElement;
      var clone = item.clone.parentElement;
      if (!original || !clone || seen.indexOf(original) !== -1) return;
      seen.push(original);
      pairs.push({ original: original, clone: clone });
    });
    return pairs;
  }

  function styleSvg(original, clone) {
    try {
      var rect = original.getBoundingClientRect();
      if (rect.width < 100 && rect.height < 100) return;
      var cs = getComputedStyle(original);
      clone.setAttribute('data-ia2pdf-visual', '1');
      if (cs.width) clone.style.width = cs.width;
      if (cs.height) clone.style.height = cs.height;
    } catch (err) {}
  }

  function rasterizeCanvas(original, clone) {
    try {
      if (original.width <= 0 || original.height <= 0) return;
      var dataUrl = original.toDataURL('image/png');
      var img = document.createElement('img');
      img.src = dataUrl;
      img.alt = '';
      img.setAttribute('data-ia2pdf-visual', '1');
      clone.replaceWith(img);
    } catch (err) {
      clone.remove();
    }
  }

  function styleImage(original, clone) {
    try {
      if (original.getBoundingClientRect().width <= 0) return;
      var cs = getComputedStyle(original);
      IMAGE_PROPS.forEach(function (prop) {
        var value = cs.getPropertyValue(prop);
        if (value) clone.style.setProperty(prop, value);
      });
    } catch (err) {}
  }

  function styleImageContainer(original, clone) {
    try {
      if (original.querySelectorAll('img').length < 2) return;
      var cs = getComputedStyle(original);
      CONTAINER_PROPS.forEach(function (prop) {
        var value = cs.getPropertyValue(prop);
        if (value) clone.style.setProperty(prop, value);
      });
    } catch (err) {}
  }

  function prepareMedia(originalRoot, cloneRoot) {
    var svgPairs = pair(originalRoot, cloneRoot, 'svg');
    var canvasPairs = pair(originalRoot, cloneRoot, 'canvas');
    var imagePairs = pair(originalRoot, cloneRoot, 'img');
    var containerPairs = pairContainers(imagePairs);

    svgPairs.forEach(function (item) { styleSvg(item.original, item.clone); });
    canvasPairs.forEach(function (item) { rasterizeCanvas(item.original, item.clone); });
    imagePairs.forEach(function (item) { styleImage(item.original, item.clone); });
    containerPairs.forEach(function (item) { styleImageContainer(item.original, item.clone); });
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.prepareMedia = prepareMedia;
})();
