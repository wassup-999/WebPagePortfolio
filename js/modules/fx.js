/**
 * Efectos visuales interactivos de estilo retro.
 * No modifica el contenido: solo añade capas decorativas y movimiento.
 */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

const PALETTE = ["#f4f4ff", "#8b7bff", "#45e0c8", "#ffb86b", "#58c9ff"];

function createCanvas(className) {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  canvas.setAttribute("aria-hidden", "true");
  canvas.setAttribute("role", "presentation");
  document.body.appendChild(canvas);
  return canvas;
}

function sizeCanvas(canvas, ctx) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width, height };
}

/* ------------------------------ Fondo estrellado ------------------------- */
function initStars() {
  const canvas = createCanvas("fx-stars");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let stars = [];
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  function buildStars() {
    const total = Math.min(120, Math.max(48, Math.round((width * height) / 16000)));
    stars = Array.from({ length: total }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() < 0.82 ? 2 : 3,
      speed: 0.06 + Math.random() * 0.22,
      alpha: 0.22 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    }));
  }

  function resize() {
    const size = sizeCanvas(canvas, ctx);
    width = size.width;
    height = size.height;
    buildStars();
  }

  function draw(time = 0) {
    ctx.clearRect(0, 0, width, height);
    pointerX += (targetX - pointerX) * 0.05;
    pointerY += (targetY - pointerY) * 0.05;
    const offsetX = pointerX * -12;
    const offsetY = pointerY * -12;

    for (const star of stars) {
      if (!reduceMotion) {
        star.y += star.speed;
        if (star.y > height + 4) {
          star.y = -4;
          star.x = Math.random() * width;
        }
      }
      const blink = reduceMotion ? 1 : 0.62 + Math.sin(time * 0.0012 + star.phase) * 0.38;
      ctx.globalAlpha = star.alpha * blink;
      ctx.fillStyle = star.color;
      ctx.fillRect(
        Math.round(star.x + offsetX),
        Math.round(star.y + offsetY),
        star.size,
        star.size
      );
    }
    ctx.globalAlpha = 1;
  }

  function loop(time) {
    draw(time);
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize, { passive: true });

  if (finePointer && !reduceMotion) {
    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = (event.clientX / width - 0.5) * 2;
        targetY = (event.clientY / height - 0.5) * 2;
      },
      { passive: true }
    );
  }

  resize();
  if (reduceMotion) draw(0);
  else requestAnimationFrame(loop);
}

/* --------------------------- Rastro y partículas ------------------------- */
function initParticles() {
  if (!finePointer || reduceMotion) return;

  const canvas = createCanvas("fx-trail");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let lastSpawn = 0;
  let running = false;

  function resize() {
    const size = sizeCanvas(canvas, ctx);
    width = size.width;
    height = size.height;
  }

  function spawn(x, y, count = 1, burst = false) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const force = burst ? 1.2 + Math.random() * 2.6 : Math.random() * 0.9;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force - (burst ? 0.4 : 0.12),
        life: 1,
        decay: burst ? 0.035 + Math.random() * 0.02 : 0.055 + Math.random() * 0.025,
        size: burst ? 3 + Math.floor(Math.random() * 3) : 2 + Math.floor(Math.random() * 2),
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    }
    if (particles.length > 120) particles = particles.slice(-120);
    start();
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);
    particles = particles.filter((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.035;
      particle.life -= particle.decay;
      if (particle.life <= 0) return false;
      ctx.globalAlpha = Math.max(0, particle.life) * 0.8;
      ctx.fillStyle = particle.color;
      ctx.fillRect(
        Math.round(particle.x),
        Math.round(particle.y),
        particle.size,
        particle.size
      );
      return true;
    });
    ctx.globalAlpha = 1;
    if (particles.length) {
      requestAnimationFrame(loop);
    } else {
      running = false;
      ctx.clearRect(0, 0, width, height);
    }
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(loop);
  }

  document.addEventListener(
    "pointermove",
    (event) => {
      const now = performance.now();
      if (now - lastSpawn < 32) return;
      lastSpawn = now;
      spawn(event.clientX, event.clientY, 1);
    },
    { passive: true }
  );

  document.addEventListener(
    "click",
    (event) => {
      if (!event.clientX && !event.clientY) return;
      const target = event.target.closest(
        ".btn, .chip, .project-card, .contact-card, .nav-link, .gallery-thumb, .to-top, .filter-reset, .dialog-close"
      );
      if (!target) return;
      spawn(event.clientX, event.clientY, 10, true);
    },
    { passive: true }
  );

  window.addEventListener("resize", resize, { passive: true });
  resize();
}

/* ------------------------------ Parallax del hero ------------------------ */
function initHeroParallax() {
  if (!finePointer || reduceMotion) return;

  const hero = document.querySelector(".hero");
  if (!hero) return;

  let frame = 0;
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;

  function update() {
    frame = 0;
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    hero.style.setProperty("--fx-x", currentX.toFixed(3));
    hero.style.setProperty("--fx-y", currentY.toFixed(3));
    if (Math.abs(currentX - targetX) > 0.002 || Math.abs(currentY - targetY) > 0.002) {
      frame = requestAnimationFrame(update);
    }
  }

  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  hero.addEventListener(
    "pointermove",
    (event) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      requestUpdate();
    },
    { passive: true }
  );

  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    requestUpdate();
  });
}

/* ----------------------------- Inclinación de tarjetas ------------------- */
function initCardTilt() {
  if (!finePointer || reduceMotion) return;

  let active = null;
  let lastEvent = null;
  let frame = 0;

  function reset(card) {
    card.classList.remove("is-tilting");
    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");
  }

  function update() {
    frame = 0;
    if (!active || !lastEvent) return;
    const rect = active.getBoundingClientRect();
    const x = (lastEvent.clientX - rect.left) / rect.width - 0.5;
    const y = (lastEvent.clientY - rect.top) / rect.height - 0.5;
    active.style.setProperty("--tilt-x", `${(-y * 6).toFixed(2)}deg`);
    active.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
  }

  document.addEventListener(
    "pointermove",
    (event) => {
      const card = event.target.closest(".project-card");
      if (!card) {
        if (active) {
          reset(active);
          active = null;
        }
        return;
      }
      if (card !== active) {
        if (active) reset(active);
        active = card;
        card.classList.add("is-tilting");
      }
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(update);
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerout",
    (event) => {
      const card = event.target.closest(".project-card");
      if (!card || card.contains(event.relatedTarget)) return;
      if (active === card) {
        reset(card);
        active = null;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      if (active) {
        reset(active);
        active = null;
      }
    },
    { passive: true }
  );
}

export function initEffects() {
  initStars();
  initParticles();
  initHeroParallax();
  initCardTilt();
}
