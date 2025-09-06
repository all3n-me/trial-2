// Function to create a floating heart at random position
function createHeart(x = null, y = null) {
  const heart = document.createElement("div");
  heart.className = "heart";

  // Randomize position if no click coordinates are given
  const posX = x ?? Math.random() * window.innerWidth;
  const posY = y ?? window.innerHeight; // start from bottom

  heart.style.left = `${posX}px`;
  heart.style.top = `${posY}px`;
  heart.style.background = getRandomColor();

  // Random size for variety
  const size = Math.random() * 20 + 10; // between 10px and 30px
  heart.style.width = `${size}px`;
  heart.style.height = `${size}px`;
  heart.style.opacity = Math.random() * 0.8 + 0.2;

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 2000);
}

// Random pastel colors for variety
function getRandomColor() {
  const colors = ["#ff4d6d", "#ff7eb9", "#ff65a3", "#fbb1bd", "#ff3366"];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Generate hearts automatically every 300ms
setInterval(() => {
  createHeart();
}, 300);

// Reveal the date question after 10s
setTimeout(() => {
  document.getElementById("question").classList.remove("hidden");
}, 10000);

const music = document.getElementById("bg-music");

// Function to fade in music
function fadeInMusic(audio) {
  audio.volume = 0; // start muted
  audio.play().catch(err => console.log("Autoplay blocked:", err));

  let vol = 0;
  const fade = setInterval(() => {
    if (vol < 1) {
      vol += 0.02; // increase volume gradually
      audio.volume = vol;
    } else {
      clearInterval(fade);
    }
  }, 200); // every 200ms
}

// Start music after first user interaction
document.addEventListener("click", () => {
  fadeInMusic(music);
}, { once: true });

// Fun responses
document.querySelector(".yes-btn")?.addEventListener("click", () => {
  alert("Yaaay! Can’t wait 😍✨");
});

// Make No button run away
const noBtn = document.querySelector(".no-btn");

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    const container = document.querySelector("#question");
    const containerRect = container.getBoundingClientRect();

    const randomX = Math.floor(Math.random() * (containerRect.width - 100));
    const randomY = Math.floor(Math.random() * (containerRect.height - 50));

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
  });
}

