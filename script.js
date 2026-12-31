// EDIT THESE FOUR VALUES to change the default greeting.
// Alternatively, open the published site with ?edit=1 to create custom links.
const greeting = {
  recipient: "Friend",
  sender: "Someone who appreciates you",
  year: "2027",
  message: "As another year begins, I just want to thank you for being part of my journey.\n\nI hope 2027 brings you peace of mind, good health, unexpected happiness, and the courage to chase the things that matter to you.\n\nMay you find more reasons to smile, more moments worth remembering, and a little more magic in the ordinary days.\n\nHappy New Year! Here's to a beautiful chapter ahead."
};

const $ = (id) => document.getElementById(id);
const fragment = new URLSearchParams(location.hash.slice(1));
const year = fragment.get("year");
const current = {
  recipient: fragment.get("to")?.slice(0, 60) || greeting.recipient,
  sender: fragment.get("from")?.slice(0, 60) || greeting.sender,
  year: year && /^20\d\d$|^2100$/.test(year) ? year : greeting.year,
  message: fragment.get("message")?.slice(0, 1800) || greeting.message
};

// Use textContent so a personalized link cannot execute HTML or JavaScript.
document.querySelectorAll("[data-year]").forEach(el => el.textContent = current.year);
$("welcome-name").textContent = current.recipient;
$("recipient").textContent = current.recipient;
$("sender").textContent = current.sender;
$("message").textContent = current.message;

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let opening = false;
function openLetter() {
  if (opening || !$("letter").hidden) return;
  opening = true;
  $("envelope").classList.add("opening");
  $("envelope").setAttribute("aria-expanded", "true");
  $("open").disabled = true;
  setTimeout(() => {
    $("welcome").hidden = true;
    $("letter").hidden = false;
    $("letter-heading").focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: "auto"});
    celebrate();
    opening = false;
  }, reduceMotion.matches ? 0 : 730);
}
$("envelope").addEventListener("click", openLetter);
$("open").addEventListener("click", openLetter);
$("replay").addEventListener("click", () => {
  stopFireworks();
  $("letter").hidden = true;
  $("welcome").hidden = false;
  $("envelope").classList.remove("opening");
  $("envelope").setAttribute("aria-expanded", "false");
  $("open").disabled = false;
  $("open").focus({preventScroll: true});
  window.scrollTo({top: 0, behavior: "auto"});
});

// Creator mode is intentionally separate from the recipient's experience.
const editMode = new URLSearchParams(location.search).get("edit") === "1";
if (editMode) {
  $("welcome").hidden = true;
  $("creator").hidden = false;
  $("input-name").value = current.recipient;
  $("input-sender").value = current.sender;
  $("input-year").value = current.year;
  $("input-message").value = current.message;
}
$("greeting-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const to = $("input-name").value.trim();
  const from = $("input-sender").value.trim();
  const message = $("input-message").value.trim();
  if (!to || !from || !message) {
    alert("Please fill in each field with text.");
    return;
  }
  const data = new URLSearchParams({to, from, year: $("input-year").value, message});
  const link = new URL(location.href);
  link.search = "";
  link.hash = data.toString();
  $("share-link").value = link.href;
  $("preview-link").href = link.href;
  $("share-result").hidden = false;
  $("status").textContent = link.protocol === "file:" ?
    "Local preview only. Publish the website first to create a link you can send." :
    "Copy this link or turn it into a QR code.";
});
$("copy-link").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("share-link").value);
    $("status").textContent = "Link copied!";
  } catch {
    $("share-link").focus();
    $("share-link").select();
    $("status").textContent = "Select and copy the link manually.";
  }
});

// Short, quiet fireworks; no sound, network requests, or endless animation.
const canvas = $("fireworks");
const ctx = canvas.getContext("2d");
let frame = 0, particles = [], started = 0;
let width = 0, height = 0;
function resizeCanvas() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  width = innerWidth;
  height = innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function burst(x, y, color) {
  for (let i = 0; i < 34; i++) {
    const angle = Math.PI * 2 * i / 34;
    const speed = 1.1 + Math.random() * 2.5;
    particles.push({x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color});
  }
}
function stopFireworks() {
  cancelAnimationFrame(frame);
  particles = [];
  ctx.clearRect(0, 0, width, height);
}
function celebrate() {
  if (reduceMotion.matches) return;
  stopFireworks();
  resizeCanvas();
  burst(width * .20, height * .21, "#edcb89");
  burst(width * .80, height * .24, "#c5dcfa");
  burst(width * .52, height * .12, "#edcb89");
  started = performance.now();
  frame = requestAnimationFrame(draw);
}
function draw(now) {
  ctx.clearRect(0, 0, width, height);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.vy += .021; p.life -= .012;
    ctx.globalAlpha = Math.max(0, p.life) * .72;
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.55, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (particles.length && now - started < 2600) frame = requestAnimationFrame(draw);
  else stopFireworks();
}
window.addEventListener("resize", resizeCanvas);
reduceMotion.addEventListener("change", () => { if (reduceMotion.matches) stopFireworks(); });
