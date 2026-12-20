(function () {
  var results = [];

  function test(name, fn) {
    try {
      fn();
      results.push({ status: 'PASS', name: name });
    } catch (err) {
      results.push({ status: 'FAIL', name: name, error: err.message });
    }
  }

  function assert(condition, message) {
    if (!condition) throw new Error(message || 'assertion failed');
  }

  function render() {
    var container = document.getElementById('results');
    container.innerHTML = results
      .map(function (r) {
        var cls = r.status === 'PASS' ? 'pass' : 'fail';
        return '<p class="' + cls + '">' + r.status + ' - ' + r.name + (r.error ? ': ' + r.error : '') + '</p>';
      })
      .join('');
  }

  function mountFixture(name) {
    var container = document.createElement('div');
    container.innerHTML = window.FIXTURES[name];
    document.body.appendChild(container);
    return container;
  }

  window.Tests = { test: test, assert: assert, render: render, results: results };
  window.mountFixture = mountFixture;

  // Los casos de test de cada tarea se agregan ACÁ ARRIBA de la línea Tests.render().
  Tests.test('el harness corre', function () {
    Tests.assert(true, 'ok');
  });

  Tests.test('sanitize elimina botones, scripts y elementos ocultos', function () {
    var root = mountFixture('simple');
    var clone = IA2PDF.sanitize(root.firstElementChild.cloneNode(true));
    Tests.assert(clone.querySelector('button') === null, 'quedaron botones');
    Tests.assert(clone.querySelector('script') === null, 'quedó script');
    Tests.assert(clone.querySelector('.hidden-junk') === null, 'quedó elemento oculto');
    Tests.assert(clone.querySelector('.sr-only') === null, 'quedó .sr-only');
    Tests.assert(clone.querySelector('pre code') !== null, 'se perdió el código');
    Tests.assert(clone.querySelector('img') !== null, 'se perdió la imagen');
    root.remove();
  });

  Tests.render();
})();
