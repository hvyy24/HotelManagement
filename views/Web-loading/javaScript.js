tailwind.config = {
  theme: {
    extend: {
      colors: { primary: "#2196F3", secondary: "#90caf9" },
      borderRadius: {
        none: "0px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "32px",
        full: "9999px",
        button: "8px",
      },
    },
  },
};

//

// chatFunctionality"
document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("toggleChat");
  const chatContainer = document.getElementById("chatContainer");
  const closeButton = document.getElementById("closeChat");
  const messageArea = document.getElementById("messageArea");
  const messageInput = document.getElementById("chatInput");
  const sendButton = document.getElementById("sendMessage");
  const fileInput = document.querySelector("#file-input");
  const chatIcon = document.getElementById("chatIcon");
  const API_KEY = "AIzaSyCvZ7pFpnNcwuqTA3Zyt-BfVyqpt-QhjYI";
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;
  const userData = { message: null };
  let isChatOpen = false;

  // send message
  // Tạo phần tử message động và trả về
  const createMessageElement = (content, ...classes) => {
    const div = document.createElement("div");
    div.classList.add("message", ...classes);
    div.innerHTML = content;
    return div;
  };
  //   Genarate bot response by using API
  const generateBotResponse = async (incomingMessageDiv) => {
    const messageElement = incomingMessageDiv.querySelector(".message-text");
    // API req options
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: userData.message }],
          },
        ],
      }),
    };
    try {
      // fetch bot res from API
      const response = await fetch(API_URL, requestOptions);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error.message);
      //   Extract and display bot's response text
      const apiResponseText = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();
      messageElement.innerText = apiResponseText;
    } catch (error) {
      console.log(error);
      messageElement.innerText = error.message;
      messageElement.style.color = "#ff0000";
    } finally {
      incomingMessageDiv.classList.remove("thinking");
      messageArea.scrollTo({
        top: messageArea.scrollHeight,
        behavior: "smooth",
      });
    }
  };
  // Xử lý tin nhắn gửi đi
  const handleOutgoingMessage = (e) => {
    e.preventDefault();
    userData.message = messageInput.value.trim();
    messageInput.value = "";
    //
    const messageContent = `<div class="message-text"></div>`;
    const outgoingMessageDiv = createMessageElement(
      messageContent,
      "user-message"
    );
    outgoingMessageDiv.querySelector(".message-text").textContent =
      userData.message;
    messageArea.appendChild(outgoingMessageDiv);
    messageArea.scrollTo({ top: messageArea.scrollHeight, behavior: "smooth" });
    // bot đang trả lời
    setTimeout(() => {
      const messageContent = `<img
              src="https://images.unsplash.com/photo-1725798451557-fc60db3eb6a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2hhdGJvdCUyMGF2YXJ0YXJ8ZW58MHx8MHx8fDA%3D"
              alt="Bot Avatar"
              class="w-8 h-8 rounded-full mr-3"
            />
            <div class="message-text">
              <div class="thinking-indicator">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
              </div>
            </div>`;
      const incomingMessageDiv = createMessageElement(
        messageContent,
        "bot-message",
        "thinking"
      );

      messageArea.appendChild(incomingMessageDiv);
      messageArea.scrollTo({
        top: messageArea.scrollHeight,
        behavior: "smooth",
      });
      generateBotResponse(incomingMessageDiv);
    }, 1000);
  };

  // Bắt sự kiện nhấn Enter để gửi tin nhắn
  messageInput.addEventListener("keydown", (e) => {
    const userMessage = e.target.value.trim();
    if (e.key === "Enter" && userMessage) {
      handleOutgoingMessage(e);
      e.target.value = ""; // Xoá input sau khi gửi
    }
  });
  sendButton.addEventListener("click", (e) => handleOutgoingMessage(e));
  document
    .querySelector("#file-upload")
    .addEventListener("click", () => fileInput.click());
  //   end message

  // Load chat state from localStorage
  const savedChatState = localStorage.getItem("chatState");
  if (savedChatState === "open") {
    openChat();
  }

  // Toggle chat visibility
  toggleButton.addEventListener("click", function (e) {
    createRippleEffect(e);

    if (isChatOpen) {
      closeChat();
    } else {
      openChat();
    }
  });

  // Close chat
  closeButton.addEventListener("click", closeChat);

  // Send message
  sendButton.addEventListener("click", sendMessage);

  // Send message on Enter key
  chatInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });

  function openChat() {
    isChatOpen = true;
    chatContainer.classList.remove("hidden", "scale-enter");
    chatContainer.classList.add("scale-enter-active");
    chatIcon.classList.remove("ri-message-3-line");
    chatIcon.classList.add("ri-close-line");
    localStorage.setItem("chatState", "open");

    // Focus on input after animation
    setTimeout(() => {
      chatInput.focus();
      scrollToBottom();
    }, 300);
  }

  function closeChat() {
    isChatOpen = false;
    chatContainer.classList.remove("scale-enter-active");
    chatContainer.classList.add("scale-exit-active");
    chatIcon.classList.remove("ri-close-line");
    chatIcon.classList.add("ri-message-3-line");
    localStorage.setItem("chatState", "closed");

    setTimeout(() => {
      chatContainer.classList.add("hidden");
      chatContainer.classList.remove("scale-exit-active");
      chatContainer.classList.add("scale-enter");
    }, 300);
  }

  function scrollToBottom() {
    messageArea.scrollTop = messageArea.scrollHeight;
  }

  function createRippleEffect(event) {
    const button = event.currentTarget;
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();

    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.className = "ripple";

    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  function saveMessages() {
    const messages = messageArea.innerHTML;
    sessionStorage.setItem("chatMessages", messages);
  }

  // Load saved messages
  function loadMessages() {
    const savedMessages = sessionStorage.getItem("chatMessages");
    if (savedMessages) {
      messageArea.innerHTML = savedMessages;
    }
  }

  // Load messages on init
  loadMessages();
});
