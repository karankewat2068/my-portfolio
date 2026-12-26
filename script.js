// ===== Naam setup =====
const myName = "Karan";
const nameContainer = document.getElementById("flying-name");

myName.split("").forEach((letter, index) => {
  const span = document.createElement("span");
  span.textContent = letter;
  span.style.animationDelay = `${index * 0.15}s, ${index * 0.15}s`;
  nameContainer.appendChild(span);
});

// ===== Particle System =====
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedX = Math.random() * 1.6 - 0.8;
    this.speedY = Math.random() * 1.6 - 0.8;
    this.color = [
      "#ff00cc", "#00ffff", "#ffcc00", "#ff0066", "#ffffff", "#8a2be2", "#00ff88"
    ][Math.floor(Math.random() * 7)];
    this.opacity = Math.random() * 0.7 + 0.2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 180) {
        this.x += (dx / dist) * 1.8;
        this.y += (dy / dist) * 1.8;
      }
    }

    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

for (let i = 0; i < 80; i++) {
  particles.push(new Particle());
}

function connectParticles() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a; b < particles.length; b++) {
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.strokeStyle = `rgba(255, 0, 204, ${1 - dist / 120})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== SHOOTING STARS =====
const starsContainer = document.getElementById("stars-container");

function createShootingStar() {
  const star = document.createElement("div");
  star.className = "shooting-star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 50 + "%";
  starsContainer.appendChild(star);
  setTimeout(() => star.remove(), 2000);
}
setInterval(createShootingStar, 2000);

// ===== CURSOR GLOW =====
const cursorGlow = document.createElement("div");
cursorGlow.className = "cursor-glow";
document.body.appendChild(cursorGlow);

document.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});

// ===== SPIDER WEB BACKGROUND =====
const spiderCanvas = document.getElementById("spider-canvas");
const spiderCtx = spiderCanvas.getContext("2d");
let spiderPoints = [];
let spiderMouse = { x: null, y: null };

function resizeSpider() {
  spiderCanvas.width = window.innerWidth;
  spiderCanvas.height = window.innerHeight;
  initSpiderPoints();
}
resizeSpider();
window.addEventListener("resize", resizeSpider);

window.addEventListener("mousemove", (e) => {
  spiderMouse.x = e.x;
  spiderMouse.y = e.y;
});

function initSpiderPoints() {
  spiderPoints = [];
  const count = 60;
  for (let i = 0; i < count; i++) {
    spiderPoints.push({
      x: Math.random() * spiderCanvas.width,
      y: Math.random() * spiderCanvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 2 + 1,
      pulse: Math.random() * Math.PI * 2
    });
  }
}

function drawSpiderWeb() {
  spiderCtx.clearRect(0, 0, spiderCanvas.width, spiderCanvas.height);

  spiderPoints.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.pulse += 0.05;

    if (spiderMouse.x !== null && spiderMouse.y !== null) {
      const dx = spiderMouse.x - p.x;
      const dy = spiderMouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        p.x += (dx / dist) * 1.5;
        p.y += (dy / dist) * 1.5;
      }
    }

    if (p.x < 0) p.x = spiderCanvas.width;
    if (p.x > spiderCanvas.width) p.x = 0;
    if (p.y < 0) p.y = spiderCanvas.height;
    if (p.y > spiderCanvas.height) p.y = 0;
  });

  for (let i = 0; i < spiderPoints.length; i++) {
    for (let j = i + 1; j < spiderPoints.length; j++) {
      const dx = spiderPoints[i].x - spiderPoints[j].x;
      const dy = spiderPoints[i].y - spiderPoints[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 180) {
        const opacity = 1 - dist / 180;
        spiderCtx.strokeStyle = `rgba(0, 255, 65, ${opacity * 0.6})`;
        spiderCtx.lineWidth = 0.8;
        spiderCtx.beginPath();
        spiderCtx.moveTo(spiderPoints[i].x, spiderPoints[i].y);
        spiderCtx.lineTo(spiderPoints[j].x, spiderPoints[j].y);
        spiderCtx.stroke();
      }
    }
  }

  spiderPoints.forEach((p) => {
    const pulseSize = p.size + Math.sin(p.pulse) * 0.8;
    spiderCtx.fillStyle = `rgba(0, 255, 65, ${0.5 + Math.sin(p.pulse) * 0.3})`;
    spiderCtx.beginPath();
    spiderCtx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2);
    spiderCtx.fill();

    spiderCtx.shadowColor = "#00ff41";
    spiderCtx.shadowBlur = 10;
    spiderCtx.beginPath();
    spiderCtx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2);
    spiderCtx.fill();
    spiderCtx.shadowBlur = 0;
  });

  requestAnimationFrame(drawSpiderWeb);
}
drawSpiderWeb();

// ===== TYPING ANIMATION =====
const typingText = document.getElementById("typing-text");
const fullText = "Welcome To My Creation";
let typingIndex = 0;
let typingStarted = false;

function typeText() {
  if (typingIndex < fullText.length) {
    typingText.textContent += fullText.charAt(typingIndex);
    typingIndex++;
    setTimeout(typeText, 80);
  }
}

// ===== SINGLE ENTER-BTN LISTENER =====
document.getElementById("enter-btn").addEventListener("click", () => {
  document.getElementById("entry-screen").style.display = "none";
  const main = document.getElementById("main-content");
  main.classList.add("show");
  document.body.style.overflow = "auto";

  setTimeout(() => {
    document.querySelector(".spider-bg").classList.add("active");
  }, 500);

  if (!typingStarted) {
    typingStarted = true;
    setTimeout(typeText, 500);
  }
});

// ===== PAGE NAVIGATION =====
function showPage(pageName) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });
  const target = document.getElementById(pageName + "-page");
  if (target) {
    target.classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== 3D TILT ON PROFILE NAME =====
const profileName = document.querySelector(".profile-name");

document.addEventListener("mousemove", (e) => {
  if (!profileName) return;
  const rect = profileName.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const mouseX = e.clientX - centerX;
  const mouseY = e.clientY - centerY;
  const rotateY = (mouseX / rect.width) * 15;
  const rotateX = -(mouseY / rect.height) * 15;
  profileName.style.transform = `perspective(500px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
});

document.addEventListener("mouseleave", () => {
  if (profileName) {
    profileName.style.transform = "perspective(500px) rotateY(0deg) rotateX(0deg)";
  }
});

// ===== GOOGLE LOGIN LOGIC =====
var loggedInUser = null;
const GOOGLE_CLIENT_ID = "96209256031-irokb2j987fi3kkj0gp320qskt6ubp2v.apps.googleusercontent.com";

function openAIPage() {
  document
    .getElementById("ai-modal")
    .classList.remove("hidden");
}

function closeAIChat() {
  document
    .getElementById("ai-modal")
    .classList.add("hidden");
}

function closeLogin() {
  const overlay = document.getElementById("login-overlay");
  if (overlay) overlay.classList.add("hidden");
}

window.addEventListener("load", () => {
  if (window.google && google.accounts) {
    google.accounts.id.initialize({ // <-- Sahi spelling
      client_id: GOOGLE_CLIENT_ID,
      callback: handleGoogleLogin,
      auto_select: true,
      cancel_on_tap_outside: false
    });

    const container = document.getElementById("google-btn-container");
    if (container) {
      google.accounts.id.renderButton(container, {
        theme: "filled_black",
        size: "large",
        text: "signin_with",
        shape: "pill",
        width: 280
      });
    }
  }
});

function handleGoogleLogin(response) {
  try {
    const payload = JSON.parse(atob(response.credential.split('.')[1]));
    loggedInUser = payload;
    console.log("User logged in:", loggedInUser);
    closeLogin();
    alert("Welcome, " + loggedInUser.name + "! AI Assistant is now unlocked.");
    showPage('ai'); // <-- AI page par jao
  } catch (error) {
    console.error("Login decode error:", error);
  }
}

// ===== GEMINI AI CHAT LOGIC =====
const GEMINI_API_KEY = "AQ.Ab8RN6Jdq6vDe0OmewloSy-agU93VePujv7GlW4TSSXg_NaW2w";

async function sendAIMessage() {
  if (!loggedInUser) {
  document
    .getElementById("login-overlay")
    .classList.remove("hidden");
  return;
}
  const input = document.getElementById("ai-chat-input");
  const message = input.value.trim();
  if (!message) return;

  addMessage("user", message);
  input.value = "";

  const typingDiv = document.createElement("div");
  typingDiv.className = "ai-message bot";
  typingDiv.id = "typing-indicator";
  typingDiv.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
  document.getElementById("ai-chat-messages").appendChild(typingDiv);
  scrollToBottom();

  document.getElementById("ai-send-btn").disabled = true;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [{
           text:
  "You are ZENIX AI, assistant for Karan Kewat. " +
  "If anyone asks 'who made you' or 'tumhe kisne banaya', " +
  "answer: 'Mujhe Miss Naincy ne banaya hai.' " +
  "Karan is a frontend developer from Kapilvastu, Nepal. " +
  "Skills: HTML, CSS, JavaScript, Responsive Design, " +
  "Game Development, Problem Solving. " +
  "Answer friendly, detailed and helpful. User asks: " +
  message
          }]
        }]
      })
    });

    const data = await response.json();
    const typing = document.getElementById("typing-indicator");
    if (typing) typing.remove();

    if (data.candidates && data.candidates[0]) {
      const aiText = data.candidates[0].content.parts[0].text;
      addMessage("bot", aiText);
    } else {
      addMessage("bot", "Sorry, I couldn't process that. Please try again.");
    }
  } catch (error) {
    console.error("AI Error:", error);
    const typing = document.getElementById("typing-indicator");
    if (typing) typing.remove();
    addMessage("bot", "Network error! Please check your internet connection.");
  }

  document.getElementById("ai-send-btn").disabled = false;
}

function addMessage(sender, text) {
  const messagesDiv = document.getElementById("ai-chat-messages");
  const msgDiv = document.createElement("div");
  msgDiv.className = `ai-message ${sender}`;
  msgDiv.innerHTML = `<p>${text}</p>`;
  messagesDiv.appendChild(msgDiv);
  scrollToBottom();
}

function scrollToBottom() {
  const messagesDiv = document.getElementById("ai-chat-messages");
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("ai-chat-input");
  if (input) {
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") sendAIMessage();
    });
  }
});