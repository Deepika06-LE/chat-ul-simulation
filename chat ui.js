let currentModel = "Model A";

function selectModel(m) {
  currentModel = m;
  document.querySelectorAll('.model-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent === m);
  });
}

function addMessage(text, sender) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  document.getElementById('messages').appendChild(msg);
  document.getElementById('messages').scrollTop = 1e9;
}

function randomBotReply(userText) {
  const replies = [
    `Interesting! What makes you say "${userText}"?`,
    `Hmm… "${userText}" got me thinking. Care to expand?`,
    `I hear you — "${userText}" sounds important.`,
    `Can you tell me more about "${userText}"?`,
    `Why do you feel that "${userText}"?`,
    `That's a thought! Have you considered why "${userText}" matters?`,
    `Good point! Let’s dive deeper into "${userText}".`,
    `I see! How does "${userText}" connect with other things you’re thinking about?`
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

function sendMessage() {
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  input.value = '';

  setTimeout(() => {
    const reply = `${currentModel}: ` + randomBotReply(text);
    addMessage(reply, 'bot');
  }, 700);
}
