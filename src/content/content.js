(function () {
  var adapter = IA2PDF.adapters.getAdapter(location.href);
  if (!adapter) return;

  var timer;

  function scan() {
    adapter.findAssistantMessages().forEach(function (messageEl) {
      var bar = adapter.getActionBar(messageEl);
      if (!bar || bar.querySelector('[data-ia2pdf="1"]')) return;
      bar.appendChild(IA2PDF.createExportButton(messageEl, adapter));
    });
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(scan, 200);
  }

  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  scan();
})();
