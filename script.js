// رابط دعوة Crown
const INVITE = "https://discord.com/oauth2/authorize?client_id=1577968369767030835&scope=bot%20applications.commands&permissions=137710914576";
document.querySelectorAll("[data-invite]").forEach(a => { a.href = INVITE; a.target = "_blank"; a.rel = "noopener"; });
document.getElementById("y").textContent = new Date().getFullYear();

const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("s", scrollY > 30), { passive: true });

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-n]").forEach(count);
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });

function count(el) {
  const n = +el.dataset.n; let c = 0;
  const t = setInterval(() => { c += Math.max(1, Math.ceil(n / 40)); if (c >= n) { c = n; clearInterval(t); } el.textContent = c; }, 30);
}

document.querySelectorAll(".card").forEach(c => c.addEventListener("pointermove", e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty("--x", e.clientX - r.left + "px"); c.style.setProperty("--y", e.clientY - r.top + "px");
}));

// شرارات ذهبية
const cv = document.getElementById("sparks"), cx = cv.getContext("2d");
let W, H, P = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener("resize", size); size();
const N = innerWidth < 760 ? 30 : 70;
for (let i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4, v: Math.random() * .4 + .1, a: Math.random() });
(function loop() {
  cx.clearRect(0, 0, W, H);
  for (const p of P) {
    p.y -= p.v; p.a += .015; if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
    cx.globalAlpha = (Math.sin(p.a) + 1) / 2 * .6;
    cx.fillStyle = "#f1c40f"; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
  }
  requestAnimationFrame(loop);
})();

// إضاءة واحدة تنتقل بين الخيارات 1 ثم 2 ثم 3 ثم 4
(() => {
  const chips = document.querySelectorAll(".chips i");
  if (!chips.length) return;
  let k = 0;
  const step = () => {
    chips.forEach(c => c.classList.remove("on"));
    setTimeout(() => { chips[k].classList.add("on"); k = (k + 1) % chips.length; }, 350);
  };
  step(); setInterval(step, 1600);
})();
