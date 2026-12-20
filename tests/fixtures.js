window.FIXTURES = {
  simple: `
    <div class="markdown">
      <h2>Título</h2>
      <p>Texto con <strong>negrita</strong>, <em>cursiva</em> y <a href="https://example.com" target="_blank">un enlace</a>.</p>
      <ul><li>uno</li><li>dos<ul><li>anidado</li></ul></li></ul>
      <blockquote><p>Cita</p></blockquote>
      <pre><code>const x = 1;</code></pre>
      <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="pixel">
      <button data-testid="copy">Copiar</button>
      <span class="sr-only">oculto</span>
      <div class="hidden-junk" style="display:none">no se ve</div>
      <script>window.__junk = true;<\/script>
    </div>
  `,
  rich: `
    <div class="markdown">
      <pre><code class="language-js"><span style="color:#cf222e">const</span> <span style="color:#0550ae">answer</span> = <span style="color:#0a3069">42</span>;</code></pre>
      <p>Inline <code>npm install</code>.</p>
      <p>Fórmula: <span class="katex"><span class="katex-mathml"><math><mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></math></span><span class="katex-html" aria-hidden="true"><span class="mord">E</span></span></span></p>
      <table>
        <thead><tr><th>Nombre</th><th>Valor</th></tr></thead>
        <tbody><tr><td>a</td><td>1</td></tr><tr><td>b</td><td>2</td></tr></tbody>
      </table>
      <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="imagen">
    </div>
  `,
  long: (function () {
    var html = '<div class="markdown">';
    for (var i = 0; i < 60; i++) {
      html += '<p>Párrafo ' + i + ' con <strong>negrita</strong> y <em>cursiva</em> para probar la paginación.</p>';
    }
    var lines = [];
    for (var j = 0; j < 40; j++) {
      lines.push('<span style="color:#0550ae">linea_' + j + '</span>');
    }
    html += '<pre><code>' + lines.join('\n') + '</code></pre>';
    for (var k = 0; k < 20; k++) {
      html += '<p>Cola ' + k + '</p>';
    }
    return html + '</div>';
  })(),
  chatgptPage: `
    <main>
      <article>
        <div data-message-author-role="assistant" data-message-model-slug="gpt-5">
          <div class="markdown prose"><p>Hola <strong>mundo</strong></p></div>
        </div>
        <div class="flex items-center">
          <button data-testid="copy-turn-action-button"><svg></svg></button>
          <button data-testid="good-response-turn-action-button"><svg></svg></button>
        </div>
      </article>
      <article>
        <div data-message-author-role="user"><div class="whitespace-pre-wrap">pregunta</div></div>
      </article>
    </main>
  `,
};
