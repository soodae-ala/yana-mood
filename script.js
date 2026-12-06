const messages = [
  "Ты не обязана быть идеальной, чтобы быть невероятной. ♡",
  "Мир стал чуточку красивее в тот момент, когда в нём появилась ты.",
  "Пожалуйста, не забывай быть к себе такой же доброй, как к другим.",
  "Ты уже прошла через столько всего — и всё ещё сияешь. Это сильно.",
  "Сегодняшний день ещё может удивить тебя чем-нибудь хорошим. ✨",
  "Если бы улыбки были звёздами, у тебя была бы целая галактика."
];

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}
function heartBurst(x, y) {
  for (let i = 0; i < 7; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["♡", "♥", "✿"][i % 3];
    heart.style.left = (x + (Math.random() - .5) * 100) + "px";
    heart.style.top = (y + (Math.random() - .5) * 35) + "px";
    heart.style.color = ["#e78eaa", "#d7a5c8", "#f0bd6d"][i % 3];
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1600);
  }
}
document.getElementById("surpriseBtn").addEventListener("click", (event) => {
  const message = messages[Math.floor(Math.random() * messages.length)];
  showToast(message);
  heartBurst(event.clientX, event.clientY);
});
document.getElementById("quoteBtn").addEventListener("click", () => {
  const quote = document.getElementById("quote");
  const current = quote.textContent;
  let next = current;
  while (next === current) next = messages[Math.floor(Math.random() * messages.length)];
  quote.textContent = next;
});
let hearts = 0;
document.getElementById("heartBtn").addEventListener("click", (event) => {
  hearts++;
  document.getElementById("heartCount").textContent = hearts;
  heartBurst(event.clientX, event.clientY);
  showToast("Обнимашка отправлена Яне! ♡");
});

// A tiny greeting when the page opens.
window.addEventListener("load", () => {
  setTimeout(() => showToast("Привет, Яна! Сегодня ты — главный лучик солнца ☼"), 900);
});
