const chatEl = document.getElementById("chat");
const formEl = document.getElementById("chat-form");
const messageEl = document.getElementById("message");

const messages = [
  {
    role: "assistant",
    content: "Hi. I am Phi running locally. Ask me anything."
  }
];

function renderMessage(role, content) {
  const div = document.createElement("div");
  div.className = `message ${role === "user" ? "user" : "bot"}`;
  div.textContent = content;
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
}

function renderStatus(text) {
  const div = document.createElement("div");
  div.className = "status";
  div.textContent = text;
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
  return div;
}

function setFormEnabled(enabled) {
  messageEl.disabled = !enabled;
  formEl.querySelector("button").disabled = !enabled;
}

renderMessage("assistant", messages[0].content);

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();

  const content = messageEl.value.trim();
  if (!content) return;

  messageEl.value = "";
  messages.push({ role: "user", content });
  renderMessage("user", content);

  setFormEnabled(false);
  const status = renderStatus("Phi is thinking...");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Request failed");
    }

    const reply = data.content || "(no response)";
    messages.push({ role: "assistant", content: reply });
    renderMessage("assistant", reply);
  } catch (error) {
    renderMessage("assistant", `Error: ${error.message}`);
  } finally {
    status.remove();
    setFormEnabled(true);
    messageEl.focus();
  }
});
