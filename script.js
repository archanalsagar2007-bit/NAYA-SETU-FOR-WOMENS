// The chat uses local sample text only; it does not call an AI service.
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");
const clearChatButton = document.querySelector("#clear-chat");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

const sampleAnswers = {
  "domestic violence": "If you are unsafe right now, call 112 or reach someone you trust. In India, the Protection of Women from Domestic Violence Act may provide routes to seek protection and other relief. A Protection Officer, legal aid service or qualified lawyer can explain options for your circumstances. You do not have to share details here.",
  "workplace harassment": "The POSH Act addresses sexual harassment at work. Many workplaces must have an Internal Committee; a Local Committee may help where there is no committee or the workplace is small. A qualified lawyer or District Local Committee can explain options and applicable time limits.",
  "maintenance": "Depending on the applicable law and circumstances, a person may ask a court for financial support or maintenance. Eligibility, process and amounts are case-specific. A lawyer or legal aid service can explain what may apply to you.",
  "family dispute": "Family law options depend on the issue, your circumstances and the law that applies. You may wish to ask a qualified family lawyer or legal aid service about your options, any deadlines and documents to bring. This demo cannot assess an individual case.",
  "property": "Property and inheritance rights may depend on how the property is held, family relationships, applicable personal law and relevant documents. Before signing or transferring property, seek advice from a qualified lawyer or legal aid service."
};

function findSampleAnswer(question) {
  const text = question.toLowerCase();
  if (text.includes("domestic") || text.includes("violence") || text.includes("abuse") || text.includes("unsafe")) return sampleAnswers["domestic violence"];
  if (text.includes("work") || text.includes("harass") || text.includes("office")) return sampleAnswers["workplace harassment"];
  if (text.includes("maint") || text.includes("support") || text.includes("alimony")) return sampleAnswers.maintenance;
  if (text.includes("property") || text.includes("inherit") || text.includes("land")) return sampleAnswers.property;
  if (text.includes("family") || text.includes("divorce") || text.includes("custody")) return sampleAnswers["family dispute"];
  return "Thank you for your question. This demo has sample information about safety at home, workplace harassment, maintenance, family disputes and property. Try one of those topics. For advice about your situation, please speak with a qualified lawyer or legal aid service.";
}

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender === "user" ? "user-message" : "assistant-message"}`;
  if (sender === "assistant") {
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "S";
    message.append(avatar);
  }
  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.textContent = text;
  message.append(bubble);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendQuestion(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  addMessage(cleanQuestion, "user");
  addMessage(findSampleAnswer(cleanQuestion), "assistant");
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendQuestion(chatInput.value);
  chatInput.value = "";
  chatInput.focus();
});

document.querySelectorAll(".topic-chip").forEach((button) => {
  button.addEventListener("click", () => sendQuestion(button.dataset.topic));
});

document.querySelectorAll("[data-topic-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const topic = link.dataset.topicLink;
    window.setTimeout(() => sendQuestion(topic), 100);
  });
});

clearChatButton.addEventListener("click", () => {
  chatMessages.replaceChildren();
  addMessage("Chat cleared. What would you like to understand today? Choose a topic or type a question below. This demo does not save messages.", "assistant");
});

const referralForm = document.querySelector("#referral-form");
const formMessage = document.querySelector("#form-message");

// Validate the demo form without sending or storing any of its values.
referralForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.classList.remove("error");

  if (!referralForm.checkValidity()) {
    formMessage.textContent = "Please choose a language, a legal issue and a contact preference, then check the privacy box.";
    formMessage.classList.add("error");
    referralForm.reportValidity();
    return;
  }

  formMessage.textContent = "Thanks. This demo has not sent your details. To seek real support, contact a qualified lawyer or legal aid service.";
  referralForm.reset();
});

document.querySelector("#clear-checklist").addEventListener("click", () => {
  document.querySelectorAll(".check-item input").forEach((checkbox) => {
    checkbox.checked = false;
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  const language = languageSelect.value;
  const menuLabels = language === "kn"
    ? { open: "ನ್ಯಾವಿಗೇಶನ್ ಮೆನು ತೆರೆಯಿರಿ", close: "ನ್ಯಾವಿಗೇಶನ್ ಮೆನು ಮುಚ್ಚಿರಿ" }
    : { open: "Open navigation menu", close: "Close navigation menu" };
  menuToggle.setAttribute("aria-label", isOpen ? menuLabels.open : menuLabels.close);
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", languageSelect.value === "kn" ? "ನ್ಯಾವಿಗೇಶನ್ ಮೆನು ತೆರೆಯಿರಿ" : "Open navigation menu");
  });
});

const languageSelect = document.querySelector("#language-select");

// Translate interface labels with paired English and Kannada text in the HTML.
languageSelect.addEventListener("change", () => {
  const language = languageSelect.value;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-kn]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  chatInput.placeholder = language === "kn" ? chatInput.dataset.placeholderKn : chatInput.dataset.placeholderEn;
  document.querySelector(".send-button").setAttribute("aria-label", language === "kn" ? "ಪ್ರಶ್ನೆ ಕಳುಹಿಸಿ" : "Send question");
  document.querySelector("#language-select").setAttribute("aria-label", language === "kn" ? "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ" : "Choose language");
  menuToggle.setAttribute("aria-label", language === "kn" ? "ನ್ಯಾವಿಗೇಶನ್ ಮೆನು ತೆರೆಯಿರಿ" : "Open navigation menu");
});
