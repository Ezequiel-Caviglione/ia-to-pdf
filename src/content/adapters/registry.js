(function () {
  var adapters = [];

  function register(adapter) {
    adapters.push(adapter);
  }

  function getAdapter(url) {
    for (var i = 0; i < adapters.length; i++) {
      if (adapters[i].matches(url)) return adapters[i];
    }
    return null;
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.adapters = { register: register, getAdapter: getAdapter };
})();
