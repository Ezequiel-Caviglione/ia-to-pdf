(function () {
  var chatgptAdapter = {
    matches: function (url) {
      return /^https:\/\/(chatgpt\.com|chat\.openai\.com)\//.test(url);
    },
    findAssistantMessages: function () {
      return Array.from(document.querySelectorAll('[data-markdown-text-style="assistant-message"]')).filter(function (el) {
        return !el.hasAttribute('data-markdown-text-tone');
      });
    },
    getActionBar: function (messageEl) {
      var turn = messageEl.closest('[data-talvt-turn-state]');
      if (!turn) return null;
      return turn.querySelector('[data-markdown-copy="exclude"]:has(button[aria-haspopup="menu"])');
    },
    extractContent: function (messageEl) {
      return messageEl.cloneNode(true);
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
      var turn = messageEl.closest('[data-talvt-turn-state]');
      if (turn && turn.getAttribute('data-talvt-turn-state') !== 'complete') return true;
      return !!document.querySelector('button[aria-label*="Detener" i], button[aria-label*="Stop" i]');
    },
  };

  IA2PDF.adapters.register(chatgptAdapter);
  IA2PDF.chatgptAdapter = chatgptAdapter;
})();
