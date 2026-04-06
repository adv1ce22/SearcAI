// chat.js

document.addEventListener('DOMContentLoaded', () => {
  const chatMessages = document.getElementById('chatMessages');
  const userInput = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');
  const exportBtn = document.getElementById('exportBtn');
  const searchSource = document.getElementById('searchSource');

  sendBtn.addEventListener('click', sendMessage);
  userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Автоматическая высота textarea
  userInput.addEventListener('input', autoResizeTextarea);
  autoResizeTextarea();

  exportBtn.addEventListener('click', exportChatAsPDF);

  function autoResizeTextarea() {
    userInput.style.height = 'auto';
    userInput.style.height = Math.min(userInput.scrollHeight, 150) + 'px';
  }

  function sendMessage() {
    const query = userInput.value.trim();
    const source = searchSource.value;

    if (!query) return;

    addMessageToChat(query, 'user');
    userInput.value = '';
    autoResizeTextarea();

    // Имитация ответа
    setTimeout(() => {
      const mockResponse = `Результаты поиска в "${getSourceLabel(source)}" по запросу: "${query}"`;
      addMessageToChat(mockResponse, 'ai');
    }, 800);
  }

  function getSourceLabel(value) {
    const labels = {
      all: 'Все сервисы',
      notion: 'Notion',
      jira: 'Jira',
      confluence: 'Confluence',
      gmail: 'Gmail'
    };
    return labels[value] || value;
  }

  function addMessageToChat(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);

    const content = document.createElement('div');
    content.classList.add('message-content');
    content.textContent = text;

    messageDiv.appendChild(content);
    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function exportChatAsPDF() {
    const chat = document.getElementById('chatMessages');
    if (chat.children.length === 0) {
      alert('Чат пуст. Нечего экспортировать.');
      return;
    }

    html2canvas(chat, { scale: 1.5 }).then(canvas => {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF('p', 'mm', 'a4');
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, width, height);
      pdf.save('search-ai-chat.pdf');
    });
  }
});