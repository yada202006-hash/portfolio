
document.addEventListener("DOMContentLoaded", () => {

    const chatToggle = document.getElementById("chat-toggle");
    const chatWindow = document.getElementById("chat-window");
    const chatClose = document.getElementById("chat-close");

    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");
    const chatSend = document.getElementById("chat-send");

    // Open chatbot
    chatToggle.addEventListener("click", () => {
        chatWindow.classList.add("active");
        chatToggle.style.display = "none";
        chatInput.focus();
    });

    // Close chatbot
    chatClose.addEventListener("click", () => {
        chatWindow.classList.remove("active");
        chatToggle.style.display = "block";
    });

    // Display messages
    function addMessage(message, sender) {
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("message", `${sender}-message`);

        const contentDiv = document.createElement("div");
        contentDiv.classList.add("message-content");

        // textContent prevents HTML injection
        contentDiv.textContent = message;

        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Send message
    chatForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const question = chatInput.value.trim();

        if (!question) return;

        // Display visitor's message
        addMessage(question, "user");

        chatInput.value = "";
        chatSend.disabled = true;

        // Show typing indicator
        const typingMessage = document.createElement("div");
        typingMessage.classList.add("message", "bot-message");
        typingMessage.id = "typing-indicator";

        const typingContent = document.createElement("div");
        typingContent.classList.add("message-content");
        typingContent.textContent = "Thinking...";

        typingMessage.appendChild(typingContent);
        chatMessages.appendChild(typingMessage);

        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {

            const response = await fetch("/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: question
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong.");
            }

            addMessage(data.answer, "bot");

        } catch (error) {

            console.error("Chat error:", error);

            addMessage(
                "Sorry, I'm unable to respond right now. Please try again.",
                "bot"
            );

        } finally {

            const typingIndicator =
                document.getElementById("typing-indicator");

            if (typingIndicator) {
                typingIndicator.remove();
            }

            chatSend.disabled = false;
            chatInput.focus();

        }
    });

});
