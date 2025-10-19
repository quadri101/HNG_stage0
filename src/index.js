timeElement = document.getElementById("current-time");
document.addEventListener(
  "DOMContentLoaded",
  setInterval(() => {
    timeElement.textContent = Date.now();
  }, 100)
);
