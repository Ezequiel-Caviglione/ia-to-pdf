window.IA2PDF = window.IA2PDF || {};

IA2PDF.printCss = `
@page { size: A4; margin: 16mm 14mm; }
* { box-sizing: border-box; }
html, body { background: #fff; color: #1a1a1a; }
body {
  font-family: -apple-system, "Segoe UI", Roboto, sans-serif;
  font-size: 11pt;
  line-height: 1.55;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.answer { max-width: 100%; }
.answer h1 { font-size: 18pt; }
.answer h2 { font-size: 15pt; }
.answer h3 { font-size: 13pt; }
.answer h4 { font-size: 11.5pt; }
.answer h1, .answer h2, .answer h3, .answer h4 {
  margin: 1.2em 0 0.5em;
  line-height: 1.25;
  break-after: avoid;
}
.answer p, .answer ul, .answer ol, .answer blockquote {
  margin: 0.5em 0;
  orphans: 3;
  widows: 3;
}
.answer ul, .answer ol { padding-left: 1.5em; }
.answer li { margin: 0.2em 0; }
.answer li > ul, .answer li > ol { margin: 0.2em 0; }
.answer blockquote {
  border-left: 3px solid #d0d7de;
  color: #555;
  padding: 0.2em 0.9em;
  break-inside: avoid;
}
.answer a { color: #0b5cad; text-decoration: underline; }
.answer strong { font-weight: 600; }
.answer hr { border: 0; border-top: 1px solid #ddd; margin: 1.2em 0; }
.answer code {
  font-family: ui-monospace, Consolas, "Courier New", monospace;
  font-size: 0.88em;
  background: #f2f4f6;
  border: 1px solid #e2e6ea;
  border-radius: 4px;
  padding: 0.08em 0.3em;
}
.answer pre {
  background: #f6f8fa;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  padding: 10px 12px;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: anywhere;
  break-inside: avoid;
  font-size: 9pt;
  line-height: 1.45;
}
.answer pre code {
  background: none;
  border: 0;
  padding: 0;
  font-size: inherit;
}
.answer table {
  border-collapse: collapse;
  width: 100%;
  margin: 0.8em 0;
  font-size: 9.5pt;
  break-inside: avoid;
  table-layout: auto;
}
.answer th, .answer td {
  border: 1px solid #d0d7de;
  padding: 5px 8px;
  text-align: left;
  vertical-align: top;
  word-break: break-word;
}
.answer th { background: #f0f3f5; font-weight: 600; }
.answer img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 0.8em auto;
  break-inside: avoid;
}
.answer svg { max-width: 100%; height: auto; display: block; margin: 0.8em auto; }
.answer figure { break-inside: avoid; }
.answer math { font-size: 1.05em; }
.answer .meta {
  border-bottom: 1px solid #ddd;
  margin-bottom: 1.2em;
  padding-bottom: 0.6em;
}
.answer .meta h1 { font-size: 15pt; margin: 0 0 0.2em; }
.answer .meta p { color: #666; font-size: 9pt; margin: 0; }
.answer [data-code-block] {
  background: #f6f8fa;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  padding: 10px 12px;
  margin: 0.8em 0;
  break-inside: avoid;
}
.answer [data-code-block] .cm-editor,
.answer [data-code-block] .cm-scroller,
.answer [data-code-block] .cm-content {
  font-family: ui-monospace, Consolas, "Courier New", monospace;
  font-size: 9pt;
  line-height: 1.45;
  color: #1f2328;
  background: transparent;
  height: auto !important;
  overflow: visible !important;
}
.answer [data-code-block] .cm-line {
  white-space: pre-wrap;
  word-break: break-word;
  overflow-wrap: anywhere;
  padding: 0;
}
.answer [data-code-block] .cm-cursor,
.answer [data-code-block] .cm-selectionLayer,
.answer [data-code-block] .cm-layer {
  display: none !important;
}
`;
