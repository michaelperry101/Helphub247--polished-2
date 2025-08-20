const toggleBtn = document.getElementById("carys-toggle");
const carysBox = document.getElementById("carys-box");
const input = document.getElementById("carys-input");
const messages = document.getElementById("carys-messages");

toggleBtn.onclick = () => carysBox.classList.toggle("hidden");

input.addEventListener("keypress", function(e) {
  if (e.key === "Enter" && input.value.trim()) {
    const userMsg = document.createElement("div");
    userMsg.textContent = "You: " + input.value;
    messages.appendChild(userMsg);

    const reply = document.createElement("div");
    reply.textContent = "Carys: Thanks for your question! (Demo response)";
    messages.appendChild(reply);

    input.value = "";
    messages.scrollTop = messages.scrollHeight;
  }
});

function subscribe() {
  alert("Stripe checkout coming soon! Replace with your live key.");
}