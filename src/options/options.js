(function () {
  var checkbox = document.getElementById('includeMetadata');

  chrome.storage.sync.get({ includeMetadata: false }, function (settings) {
    checkbox.checked = settings.includeMetadata;
  });

  checkbox.addEventListener('change', function () {
    chrome.storage.sync.set({ includeMetadata: checkbox.checked });
  });
})();
