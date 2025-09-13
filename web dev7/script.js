// ===== Part 2: Functions, Scope, Parameters, Return Values =====
let globalMultiplier = 2;

function calculateArea(width, height) {
  let area = width * height; // local variable
  return area * globalMultiplier;
}

function updateResult(text) {
  document.getElementById("result").textContent = text;
}

document.getElementById("calcBtn").addEventListener("click", () => {
  let width = 5;
  let height = 10;
  let area = calculateArea(width, height);
  updateResult(`The adjusted area is: ${area}`);
});

// ===== Part 3: Combining CSS & JS =====
function toggleBoxAnimation(elementId) {
  let box = document.getElementById(elementId);
  box.classList.toggle("animate");
}
document.getElementById("animateBtn").addEventListener("click", () => {
  toggleBoxAnimation("triggerBox");
});

// ===== Bonus: Modal Popup =====
let modal = document.getElementById("modal");
let btn = document.getElementById("learnMoreBtn");
let closeBtn = document.getElementById("closeModal");

btn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});
