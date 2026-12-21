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
      <div data-turn-key="t1">
        <div data-talvt-turn-state="complete">
          <div data-turn-response="answer">
            <div data-chatgpt-assistant-response="true">
              <div class="markdown-prose" data-markdown-text-style="assistant-message">
                <p>Hola <strong>mundo</strong></p>
              </div>
            </div>
          </div>
          <div data-markdown-copy="exclude">
            <button aria-label="Valorar respuesta" aria-haspopup="menu"></button>
            <button aria-label="Más acciones" aria-haspopup="menu"></button>
          </div>
        </div>
      </div>
      <div data-talvt-turn-state="streaming">
        <div data-markdown-text-style="assistant-message" data-markdown-text-tone="tertiary"><p>Revisado el CV</p></div>
      </div>
      <div data-chatgpt-search-unit-key="u1">
        <div data-user-message-bubble="true">
          <div data-markdown-text-tone="user-message">pregunta</div>
        </div>
        <div data-markdown-copy="exclude">
          <button aria-label="Copiar mensaje"></button>
          <button aria-label="Editar mensaje"></button>
        </div>
      </div>
    </main>
  `,
  media: `
    <div class="markdown">
      <style>
        .img-grid { display: grid; grid-template-columns: 200px 200px; gap: 8px; }
        .img-grid img { width: 200px; }
      </style>
      <div class="img-grid">
        <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="a">
        <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="b">
      </div>
      <svg aria-hidden="true" width="200" height="100"><rect width="200" height="100" fill="red"></rect></svg>
      <svg aria-hidden="true" width="16" height="16"><path d="M0 0h16v16H0z"></path></svg>
      <button><svg width="24" height="24"><path d="M0 0h24v24H0z"></path></svg>Copiar</button>
      <canvas width="120" height="60"></canvas>
    </div>
  `,
  codeBlockEditor: `
    <div class="markdown">
      <style>.text-codex-syntax-variable { color: #953800; }</style>
      <div data-code-block="true" data-language="python" data-theme="light">
        <div class="cm-editor">
          <div class="cm-scroller">
            <div class="cm-content" contenteditable="true" data-language="python">
              <div class="cm-line"><span class="text-codex-syntax-variable">print</span><span>("hola")</span></div>
              <div class="cm-line">segunda linea</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  codeBlockEditorDark: `
    <div class="markdown">
      <style>.text-codex-syntax-variable { color: #ffbd2e; }</style>
      <div data-code-block="true" data-language="python" data-theme="dark" style="background-color:#111">
        <div class="cm-editor">
          <div class="cm-scroller">
            <div class="cm-content" contenteditable="true" data-language="python">
              <div class="cm-line"><span class="text-codex-syntax-variable">print</span><span>("hola")</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  guestChatgptPage: `
    <div data-web-mobile-conversation>
      <section aria-label="DIL content">
        <div data-mobile-thread-content>
          <ol>
            <li data-message-role="user" data-message-complete>
              <div data-user-message-bubble="true"><p>pregunta</p></div>
              <div data-user-message-actions><button>Copiar</button></div>
            </li>
            <li data-message-role="assistant" data-message-complete data-assistant-content-started>
              <div aria-busy="false">
                <div data-assistant-markdown data-assistant-markdown-root>
                  <p data-d-component="text">Hola <strong>mundo</strong></p>
                </div>
              </div>
              <div data-assistant-message-actions><button data-copy-message>Copiar</button></div>
            </li>
          </ol>
        </div>
      </section>
    </div>
  `,
};
