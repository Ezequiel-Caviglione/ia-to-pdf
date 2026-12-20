(function () {
  var hideTimer;

  function showToast(message, duration) {
    var el = document.querySelector('.ia2pdf-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'ia2pdf-toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      el.remove();
    }, duration || 3000);
  }

  window.IA2PDF = window.IA2PDF || {};
  IA2PDF.showToast = showToast;
})();
