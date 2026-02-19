// Get button elements
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// Track click counts
let noClickCount = 0;
let yesClicked = false;

// No button click handler
noBtn.addEventListener("click", function () {
  if (yesClicked) return; // Prevent action if Yes was already clicked

  noClickCount++;

  // Shrink No button (a little bit smaller each time)
  const currentScale =
    parseFloat(window.getComputedStyle(noBtn).transform.split(",")[3]) || 1;
  const newScale = Math.max(0.3, currentScale * 0.9);

  noBtn.style.transform = `scale(${newScale})`;
  noBtn.style.opacity = Math.max(0.5, 1 - noClickCount * 0.05);

  // Grow Yes button
  const yesCurrentScale =
    parseFloat(window.getComputedStyle(yesBtn).transform.split(",")[3]) || 1;
  const yesNewScale = Math.min(2, yesCurrentScale * 1.2);

  yesBtn.style.transform = `scale(${yesNewScale})`;

  // Add animation classes
  noBtn.classList.add("shrink");
  yesBtn.classList.add("grow");

  // Move No button to random position after a few clicks
  if (noClickCount > 2) {
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 100);
    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
    noBtn.style.zIndex = "1000";
  }

  // Prevent further shrinking if too small
  if (newScale <= 0.3) {
    noBtn.style.pointerEvents = "none";
    noBtn.style.opacity = 0.3;
  }
});

// Yes button click handler
yesBtn.addEventListener("click", function () {
  if (yesClicked) return;

  yesClicked = true;

  // Add celebration effect
  yesBtn.style.animation = "bounce 0.5s infinite";

  // Create confetti effect
  createConfetti();

  // Open YouTube after a short delay
  setTimeout(() => {
    window.open(
      "https://www.youtube.com/watch?v=TsCXMRVAnVE&list=RDTsCXMRVAnVE&start_radio=1",
      "_blank"
    );
  }, 500);
});

// Create confetti effect
function createConfetti() {
  const colors = ["#ff6b9d", "#ff8fab", "#ffb3d1", "#ffd1e8", "#ff9a9e"];
  const emojis = ["💕", "💖", "✨", "🎀", "💝", "🌸", "🌺"];

  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.style.position = "fixed";
      confetti.style.left = Math.random() * 100 + "%";
      confetti.style.top = "-10px";
      confetti.style.fontSize = Math.random() * 20 + 15 + "px";
      confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      confetti.style.zIndex = "9999";
      confetti.style.pointerEvents = "none";
      confetti.style.animation = `fall ${
        Math.random() * 2 + 1
      }s linear forwards`;

      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }, i * 20);
  }
}

// Add fall animation for confetti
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

// Add hover effect to make No button move slightly when hovered (after some clicks)
noBtn.addEventListener("mouseenter", function () {
  if (noClickCount > 1 && !yesClicked) {
    const randomX = Math.random() * 50 - 25;
    const randomY = Math.random() * 50 - 25;
    noBtn.style.transform += ` translate(${randomX}px, ${randomY}px)`;
  }
});
