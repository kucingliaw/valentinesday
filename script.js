function showMessage() {
  const modal = document.getElementById("special-message");
  const overlay = document.getElementById("modal-overlay");
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeMessage() {
  const modal = document.getElementById("special-message");
  const overlay = document.getElementById("modal-overlay");
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Close modal when clicking overlay
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) {
    overlay.addEventListener("click", closeMessage);
  }
});

function createConfetti() {
  const confettiPieces = [];
  const colors = ["❤️", "💕", "💖", "💗", "✨", "🌹"];

  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement("div");
    confetti.textContent = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.top = "-50px";
    confetti.style.fontSize = Math.random() * 20 + 20 + "px";
    confetti.style.pointerEvents = "none";
    confetti.style.zIndex = "1000";
    confetti.style.animation = `fall ${Math.random() * 3 + 3}s linear`;
    confetti.style.opacity = "1";

    document.body.appendChild(confetti);

    setTimeout(
      () => {
        confetti.remove();
      },
      (Math.random() * 3 + 3) * 1000,
    );
  }

  // Trigger vibration if available
  if (navigator.vibrate) {
    navigator.vibrate([100, 50, 100]);
  }
}

// Add animation for confetti
const style = document.createElement("style");
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;

document.head.appendChild(style);

// Auto-trigger confetti on page load for a surprise
window.addEventListener("load", () => {
  setTimeout(() => {
    createConfetti();
  }, 500);
});
