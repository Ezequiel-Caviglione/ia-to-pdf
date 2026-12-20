(function () {
  var chatgptAdapter = {
    matches: function (url) {
      return /^https:\/\/(chatgpt\.com|chat\.openai\.com)\//.test(url);
    },
    findAssistantMessages: function () {
      return Array.from(document.querySelectorAll('[data-message-author-role="assistant"]'));
    },
    getActionBar: function (messageEl) {
      var copy = messageEl.querySelector('button[data-testid="copy-turn-action-button"]');
      if (copy) return copy.parentElement;
      var turn = messageEl.closest('article') || messageEl;
      return turn.querySelector('.flex.items-center') || null;
    },
    extractContent: function (messageEl) {
      var content = messageEl.querySelector('.markdown') || messageEl;
      return content.cloneNode(true);
    },
    extractMeta: function (messageEl) {
      return {
        siteName: 'ChatGPT',
        title: document.title,
        model: messageEl.getAttribute('data-message-model-slug') || 'ChatGPT',
        date: new Date().toISOString().slice(0, 10),
      };
    },
    isStreaming: function (messageEl) {
      return !!document.querySelector('button[data-testid="stop-button"]') ||
        !!messageEl.querySelector('.result-streaming');
    },
  };

  IA2PDF.adapters.register(chatgptAdapter);
  IA2PDF.chatgptAdapter = chatgptAdapter;
})();
