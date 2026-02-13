/*const heading = document.querySelector("#heading");

const changeFontColor = () => {
    heading.classList.add("blue-text");
};

heading.addEventListener("click", changeFontColor);*/ //this hass been updated from add -> toggle

const subheading = document.querySelector("#subheading");

const changesubheadingFontColor = () => {
    subheading.classList.add("blue-text");
};

subheading.addEventListener("click", changesubheadingFontColor);

const subtitle = document.querySelector("#sender");

const changeSubtitleColor = () => {
    subtitle.classList.add("blue-text");
};

subtitle.addEventListener("click", changeSubtitleColor);

const replyBtn = document.querySelector("#reply-buttons");
const replyMessage = document.querySelector("#reply-message");

const showReply = () => {
    replyMessage.classList.remove("hidden");
};

replyBtn.addEventListener("click", showReply);

const sendBtn = document.querySelector("#send-button");
const cancelBtn = document.querySelector("#cancel-button");

const hideReply = () => {
    replyMessage.classList.add("hidden");
};

sendBtn.addEventListener("click", hideReply);
cancelBtn.addEventListener("click", hideReply);

const openBtn = document.querySelector("#open-button");
const inbox = document.querySelector("#inbox");
const inboxMessage = document.querySelector("#inbox-message");
const unreadBtn = document.querySelector("#mark-button");

const openMessage = () => {
    inbox.classList.add("is-read");
    inboxMessage.classList.remove("hidden");
    unreadBtn.classList.remove("hidden");
};

openBtn.addEventListener("click", openMessage);

const closeBtn = document.querySelector("#close");

const closeMessage = () => {
    inboxMessage.classList.add("hidden");
};

closeBtn.addEventListener("click", closeMessage);

const markUnread = () => {
    inboxMessage.classList.add("hidden");
    inbox.classList.remove("is-read");
    unreadBtn.classList.add("hidden");
};

unreadBtn.addEventListener("click", markUnread);

const targetElement = document.querySelector("#button");

const toggleCustomClass = () => {
    if (targetElement.classList.contains("button")) {
        targetElement.classList.remove("button");
    } else {
        targetElement.classList.add("button");
    }
};

subtitle.addEventListener("click", toggleCustomClass);


const heading = document.querySelector("#heading");

const changeFontColor = () => {
    heading.classList.toggle("blue-text");
};

heading.addEventListener("click", changeFontColor);

const checkbox = document.querySelector("#checkbox");
const actionButtons = document.querySelector("#action-buttons");

const handleCheckbox = () => {
    inbox.classList.toggle("is-selected");
    actionButtons.classList.toggle("hidden");
};

checkbox.addEventListener("click", handleCheckbox);

const deleteBtn = document.querySelector("#action-buttons");

const handleDelete = () => {
    inbox.classList.toggle("hidden");

    if (deleteBtn.innerHTML === "Delete Message(s)") {
        deleteBtn.innerHTML = "Undo Deletion";
    } else {
        deleteBtn.innerHTML = "Delete Message(s)";
    }
};

deleteBtn.addEventListener("click", handleDelete);

const readBtn = document.querySelector("#action-buttons");

const markRead = () => {
    unreadBtn.classList.remove("hidden");
    inbox.classList.remove("is-selected");
    inbox.classList.add("is-read");
    checkbox.checked = false;
};

readBtn.addEventListener("click", markRead);

const darkModeBtn = document.querySelector("#page");
const body = document.querySelector("body");

const toggleDarkMode = () => {
    body.classList.toggle("dark-mode");
};

darkModeBtn.addEventListener("click", toggleDarkMode);