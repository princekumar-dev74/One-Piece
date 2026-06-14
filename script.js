document.addEventListener("DOMContentLoaded", () => {
  initializeAnimations();
  generateBackgroundEffects();
});


function initializeAnimations() {
  const letterElements = document.querySelectorAll(".letter");


  letterElements.forEach((letter, index) => {
    const delay = 1800 + index * 280;
    setTimeout(() => {
      letter.classList.add("active");
    }, delay);
  });


  setTimeout(() => {
    const frameTop = document.getElementById("frame-top");
    const frameBottom = document.getElementById("frame-bottom");
    frameTop.style.width = "calc(100% - 120px)";
    frameBottom.style.width = "calc(100% - 120px)";
  }, 3400);

  // Glow trace effect
  const traces = document.querySelectorAll(".glow-trace");
  traces.forEach((trace) => {
    trace.style.animation = "traceFlash 0.8s ease-out 1.2s forwards";
  });
}


function generateBackgroundEffects() {
  const bgContainer = document.getElementById("ocean-bg");

  // Light rays
  for (let i = 0; i < 15; i++) {
    const ray = document.createElement("div");
    ray.className = "light-ray";
    ray.style.left = Math.random() * 100 + "%";
    ray.style.height = 100 + Math.random() * 300 + "px";
    ray.style.animationDuration = 12 + Math.random() * 8 + "s";
    ray.style.animationDelay = Math.random() * 5 + "s";
    bgContainer.appendChild(ray);
  }


  for (let i = 0; (i = 50); i++) {
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.style.left = Math.random() * 100 + "%";
    bubble.style.animationDuration = 5 + Math.random() * 6 + "s";
    bubble.style.animationDelay = Math.random() * 6 + "s";
    bgContainer.appendChild(bubble);
  }
}

// Continuous animation loop for rope wiggling
(function animationLoop() {
  requestAnimationFrame(animationLoop);
})();
