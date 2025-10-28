const aiLine = document.getElementById("ai-line");
const userInput = document.getElementById("userInput");

async function sendToAI(message) {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) throw new Error(`Server returned ${response.status}`);
    const data = await response.json();
    const reply = data.reply || data.message || "Hmm, got an unexpected response.";
    aiLine.textContent = reply;
  } catch (err) {
    console.error(err);
    aiLine.textContent = "Connection error — please try again.";
  }
}

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && userInput.value.trim() !== "") {
    const message = userInput.value.trim();
    aiLine.textContent = "Thinking...";
    sendToAI(message);
    userInput.value = "";
  }
});
