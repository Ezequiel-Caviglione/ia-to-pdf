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

  Tests.test('sanitize neutraliza handlers y urls peligrosas', function () {
    var host = document.createElement('div');
    host.innerHTML = '<div class="markdown"><img src="x" onerror="window.__x=1"><a href="javascript:alert(1)">bad</a><a href="https://ok.example">ok</a><object data="x"></object></div>';
    document.body.appendChild(host);
    var clone = IA2PDF.sanitize(host.firstElementChild.cloneNode(true));
    Tests.assert(clone.querySelector('[onerror]') === null, 'quedó onerror');
    Tests.assert(clone.querySelector('a[href^="javascript"]') === null, 'quedó javascript:');
    Tests.assert(clone.querySelector('a[href="https://ok.example"]') !== null, 'perdió link válido');
    Tests.assert(clone.querySelector('object') === null, 'quedó object');
    host.remove();
  });

  Tests.test('inlineStyles copia el color de los tokens de código', function () {
    var root = mountFixture('rich');
    var message = root.firstElementChild;
    var clone = message.cloneNode(true);
    clone.querySelectorAll('pre, pre *, code').forEach(function (el) {
      el.removeAttribute('style');
    });
    IA2PDF.inlineStyles(message, clone);
    var originalToken = message.querySelector('pre code span');
    var token = clone.querySelector('pre code span');
    var expected = getComputedStyle(originalToken).color;
    Tests.assert(token && token.style.color, 'el token no tiene color inline');
    Tests.assert(token.style.color === expected, 'color distinto al computado: ' + token.style.color + ' != ' + expected);
    root.remove();
  });

  Tests.test('inlineStyles no copia colores cuando el bloque es oscuro', function () {
    var host = document.createElement('div');
    host.innerHTML = '<div class="markdown"><pre style="background-color:#111"><code><span style="color:#fff">x</span></code></pre></div>';
    document.body.appendChild(host);
    var message = host.firstElementChild;
    var clone = message.cloneNode(true);
    clone.querySelectorAll('pre, pre *, code').forEach(function (el) { el.removeAttribute('style'); });
    IA2PDF.inlineStyles(message, clone);
    var token = clone.querySelector('pre code span');
    Tests.assert(!token.style.color, 'copió color de bloque oscuro');
    host.remove();
  });

  Tests.test('normalizeMath conserva MathML y descarta katex-html', function () {
    var root = mountFixture('rich');
    var clone = root.firstElementChild.cloneNode(true);
    IA2PDF.normalizeMath(clone);
    Tests.assert(clone.querySelector('math') !== null, 'no quedó MathML');
    Tests.assert(clone.querySelector('.katex-html') === null, 'quedó katex-html');
    root.remove();
  });

  Tests.test('buildDocument arma documento con título y estilos', function () {
    var html = IA2PDF.buildDocument({
      contentHtml: '<p>hola</p>',
      meta: { siteName: 'ChatGPT', title: 'Mi chat', model: 'gpt-5' },
      includeMetadata: false,
      css: 'body{color:red}',
    });
    Tests.assert(html.indexOf('<!doctype html>') === 0, 'sin doctype');
    Tests.assert(html.indexOf('<title>ChatGPT - Mi chat - ') !== -1, 'título mal formado');
    Tests.assert(html.indexOf('<style>body{color:red}</style>') !== -1, 'falta css');
    Tests.assert(html.indexOf('class="meta"') === -1, 'metadatos incluidos con includeMetadata=false');
  });

  Tests.test('buildDocument incluye metadatos si se piden', function () {
    var html = IA2PDF.buildDocument({
      contentHtml: '<p>hola</p>',
      meta: { siteName: 'ChatGPT', title: 'Mi chat', model: 'gpt-5' },
      includeMetadata: true,
      css: '',
    });
    Tests.assert(html.indexOf('class="meta"') !== -1, 'faltan metadatos');
    Tests.assert(html.indexOf('gpt-5') !== -1, 'falta modelo');
  });

  Tests.test('printCss define A4 y reglas de paginación', function () {
    Tests.assert(IA2PDF.printCss.indexOf('@page') !== -1, 'sin @page');
    Tests.assert(IA2PDF.printCss.indexOf('break-inside') !== -1, 'sin break-inside');
  });

  Tests.test('chatgpt adapter encuentra respuestas y barra de acciones', function () {
    var root = mountFixture('chatgptPage');
    var adapter = IA2PDF.adapters.getAdapter('https://chatgpt.com/c/123');
    Tests.assert(adapter !== null, 'sin adaptador para chatgpt.com');
    var messages = adapter.findAssistantMessages();
    Tests.assert(messages.length === 1, 'esperaba 1 respuesta de IA, hay ' + messages.length);
    var bar = adapter.getActionBar(messages[0]);
    Tests.assert(bar && bar.querySelector('button[aria-haspopup="menu"]'), 'no encontró la barra');
    root.remove();
  });

  Tests.test('chatgpt adapter detecta streaming', function () {
    var root = mountFixture('chatgptPage');
    document.body.insertAdjacentHTML('beforeend', '<button aria-label="Detener respuesta"></button>');
    var stop = document.querySelector('button[aria-label="Detener respuesta"]');
    var adapter = IA2PDF.adapters.getAdapter('https://chatgpt.com/c/123');
    var message = adapter.findAssistantMessages()[0];
    Tests.assert(adapter.isStreaming(message) === true, 'no detectó streaming');
    stop.remove();
    Tests.assert(adapter.isStreaming(message) === false, 'sigue en streaming sin stop-button');
    root.remove();
  });

  Tests.test('chatgpt adapter detecta streaming por estado del turn', function () {
    var root = mountFixture('chatgptPage');
    var adapter = IA2PDF.adapters.getAdapter('https://chatgpt.com/c/123');
    var message = adapter.findAssistantMessages()[0];
    message.closest('[data-talvt-turn-state]').setAttribute('data-talvt-turn-state', 'streaming');
    Tests.assert(adapter.isStreaming(message) === true, 'no detectó estado streaming');
    root.remove();
  });

  Tests.test('registry no aplica a otros sitios', function () {
    Tests.assert(IA2PDF.adapters.getAdapter('https://gemini.google.com/app') === null, 'adaptador incorrecto');
  });

  Tests.test('buildPdfDocument produce un documento completo desde una respuesta', function () {
    var root = mountFixture('chatgptPage');
    var adapter = IA2PDF.adapters.getAdapter('https://chatgpt.com/c/123');
    var message = adapter.findAssistantMessages()[0];
    var html = IA2PDF.buildPdfDocument(message, adapter, { includeMetadata: false });
    Tests.assert(html.indexOf('<!doctype html>') === 0, 'sin doctype');
    Tests.assert(html.indexOf('<article class="answer">') !== -1, 'falta article');
    Tests.assert(html.indexOf('<strong>mundo</strong>') !== -1, 'falta contenido');
    Tests.assert(html.indexOf('<button') === -1, 'quedaron botones');
    root.remove();
  });

  Tests.test('buildPdfDocument sobre rich conserva matemáticas y tokens', function () {
    var root = mountFixture('rich');
    var adapter = {
      extractContent: function (el) {
        var content = el.classList.contains('markdown') ? el : el.querySelector('.markdown') || el;
        return content.cloneNode(true);
      },
      extractMeta: function () { return { siteName: 'Test', title: 'rich' }; },
    };
    var html = IA2PDF.buildPdfDocument(root.firstElementChild, adapter, { includeMetadata: false });
    Tests.assert(html.indexOf('<math') !== -1, 'no sobrevivió MathML');
    Tests.assert(html.indexOf('katex-html') === -1, 'quedó katex-html');
    Tests.assert(html.indexOf('style="color') !== -1, 'no se copiaron colores de tokens');
    root.remove();
  });

  Tests.test('chatgpt adapter soporta el modo invitado', function () {
    var root = mountFixture('guestChatgptPage');
    var adapter = IA2PDF.adapters.getAdapter('https://chatgpt.com/uc/123');
    var messages = adapter.findAssistantMessages();
    Tests.assert(messages.length === 1, 'esperaba 1 respuesta guest, hay ' + messages.length);
    var bar = adapter.getActionBar(messages[0]);
    Tests.assert(bar && bar.hasAttribute('data-assistant-message-actions'), 'no encontró acciones guest');
    var content = adapter.extractContent(messages[0]);
    Tests.assert(content.querySelector('[data-d-component="text"]') !== null, 'no extrajo markdown guest');
    Tests.assert(adapter.isStreaming(messages[0]) === false, 'streaming falso positivo en guest');
    messages[0].removeAttribute('data-message-complete');
    Tests.assert(adapter.isStreaming(messages[0]) === true, 'no detectó streaming guest');
    root.remove();
  });

  Tests.test('prepareMedia conserva svg de contenido y descarta íconos', function () {
    var root = mountFixture('media');
    var message = root.firstElementChild;
    var clone = message.cloneNode(true);
    IA2PDF.prepareMedia(message, clone);
    IA2PDF.sanitize(clone);
    var svgs = clone.querySelectorAll('svg');
    Tests.assert(svgs.length === 1, 'esperaba 1 svg de contenido, hay ' + svgs.length);
    Tests.assert(svgs[0].style.width !== '', 'el svg de contenido no tiene ancho inline');
    Tests.assert(clone.querySelector('button') === null, 'quedó el botón');
    root.remove();
  });

  Tests.test('prepareMedia copia tamaño de imágenes y layout de grilla', function () {
    var root = mountFixture('media');
    var message = root.firstElementChild;
    var clone = message.cloneNode(true);
    IA2PDF.prepareMedia(message, clone);
    var img = clone.querySelector('.img-grid img');
    Tests.assert(img.style.width === '200px', 'no copió el ancho: ' + img.style.width);
    var grid = clone.querySelector('.img-grid');
    Tests.assert(grid.style.display === 'grid', 'no copió display grid');
    Tests.assert(grid.style.gridTemplateColumns !== '', 'no copió grid-template-columns');
    root.remove();
  });

  Tests.test('prepareMedia rasteriza canvas a imagen', function () {
    var root = mountFixture('media');
    var message = root.firstElementChild;
    var canvas = message.querySelector('canvas');
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(0, 0, 120, 60);
    var clone = message.cloneNode(true);
    IA2PDF.prepareMedia(message, clone);
    Tests.assert(clone.querySelector('canvas') === null, 'quedó el canvas');
    var img = clone.querySelector('img[src^="data:image/png"]');
    Tests.assert(img !== null, 'no rasterizó el canvas');
    root.remove();
  });

  Tests.test('inlineStyles copia colores de CodeMirror en tema claro', function () {
    var root = mountFixture('codeBlockEditor');
    var message = root.firstElementChild;
    var clone = message.cloneNode(true);
    IA2PDF.inlineStyles(message, clone);
    var token = clone.querySelector('.cm-line span');
    Tests.assert(token.style.color !== '', 'no copió color del token CodeMirror');
    root.remove();
  });

  Tests.test('inlineStyles no copia colores de CodeMirror en tema oscuro', function () {
    var root = mountFixture('codeBlockEditorDark');
    var message = root.firstElementChild;
    var clone = message.cloneNode(true);
    IA2PDF.inlineStyles(message, clone);
    var token = clone.querySelector('.cm-line span');
    Tests.assert(!token.style.color, 'copió color en bloque CodeMirror oscuro');
    root.remove();
  });

  Tests.test('sanitize quita contenteditable de CodeMirror', function () {
    var root = mountFixture('codeBlockEditor');
    var clone = IA2PDF.sanitize(root.firstElementChild.cloneNode(true));
    Tests.assert(clone.querySelector('[contenteditable]') === null, 'quedó contenteditable');
    Tests.assert(clone.querySelector('.cm-line') !== null, 'se perdió el código');
    root.remove();
  });

  Tests.test('printCss estiliza bloques CodeMirror', function () {
    Tests.assert(IA2PDF.printCss.indexOf('[data-code-block]') !== -1, 'sin reglas para CodeMirror');
  });

  Tests.render();
})();
