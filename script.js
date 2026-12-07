const button = document.querySelector("#messageButton");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Отлично! Изменения в проекте можно фиксировать коммитами.";
});
