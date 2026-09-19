/**
 * hero.ts — Critical-path script.
 *
 * Initialises only what must be ready before the page is revealed:
 *   1. Custom cursor
 *   2. Theme toggle
 *   3. Hero text-pressure effect (needs fonts + DOM, not images)
 *   4. Hero canvas particles
 *
 * Waits for `document.fonts.ready` (fonts loaded, DOM parsed) — NOT
 * `window.load` — so CDN images / lazy assets don't delay the reveal.
 *
 * After init, adds `body.loaded` → CSS opacity transition fires.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

interface TextPressureConfig {
  text: string;
  fontFamily: string;
  width: boolean;
  weight: boolean;
  italic: boolean;
  alpha: boolean;
  flex: boolean;
  stroke: boolean;
  scale: boolean;
  textColor: string;
  strokeColor: string;
  strokeWidth: number;
  minFontSize: number;
}

interface Point {
  x: number;
  y: number;
}

// ─── Cursor ───────────────────────────────────────────────────────────────────

function initCursor(): void {
  const cursorDot = document.querySelector(".cursor-dot") as HTMLElement | null;
  const cursorOutline = document.querySelector(".cursor-outline") as HTMLElement | null;

  window.addEventListener("mousemove", (e: MouseEvent) => {
    if (!cursorDot || !cursorOutline) return;
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorOutline.animate(
      { left: `${e.clientX}px`, top: `${e.clientY}px` },
      { duration: 500, fill: "forwards" }
    );
  });

  document.querySelectorAll(".interactable").forEach((el) => {
    const element = el as HTMLElement;
    element.addEventListener("mouseenter", () => {
      if (!cursorOutline) return;
      cursorOutline.style.width = "60px";
      cursorOutline.style.height = "60px";
      cursorOutline.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
    });
    element.addEventListener("mouseleave", () => {
      if (!cursorOutline) return;
      cursorOutline.style.width = "40px";
      cursorOutline.style.height = "40px";
      cursorOutline.style.backgroundColor = "transparent";
    });
  });
}

// ─── Theme Toggle ─────────────────────────────────────────────────────────────

function initTheme(): void {
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const themeLabel = document.getElementById("themeLabel");
  const root = document.documentElement;

  const applyTheme = (mode: string): void => {
    const isLight = mode === "light";
    root.classList.toggle("light", isLight);
    root.classList.toggle("dark", !isLight);
    themeToggle?.setAttribute("aria-pressed", String(isLight));
    if (themeIconSun && themeIconMoon) {
      themeIconSun.classList.toggle("hidden", !isLight);
      themeIconMoon.classList.toggle("hidden", isLight);
    }
    if (themeLabel) themeLabel.textContent = isLight ? "Light" : "Dark";
    localStorage.setItem("theme", mode);
  };

  applyTheme(localStorage.getItem("theme") || "light");

  themeToggle?.addEventListener("click", () => {
    applyTheme(root.classList.contains("light") ? "dark" : "light");
  });
}

// ─── Hero Text Pressure ───────────────────────────────────────────────────────

function initHeroTextPressure(): void {
  const el = document.getElementById("heroTagline") as HTMLElement | null;
  if (!el) return;

  const container = el.parentElement as HTMLElement | null;
  if (!container) return;

  const config: TextPressureConfig = {
    text: "A Quantum Leap in Digital Solutions.",
    fontFamily: '"Inter", sans-serif',
    width: false,
    weight: true,
    italic: true,
    alpha: false,
    flex: true,
    stroke: false,
    scale: false,
    textColor: "#FFFFFF",
    strokeColor: "#FF0000",
    strokeWidth: 2,
    minFontSize: 24,
  };

  const dist = (a: Point, b: Point): number => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const getAttr = (distance: number, maxDist: number, minVal: number, maxVal: number): number => {
    const val = maxVal - Math.abs((maxVal * distance) / maxDist);
    return Math.max(minVal, val + minVal);
  };

  const debounce = <T extends (...args: unknown[]) => void>(
    func: T,
    delay: number
  ): ((...args: Parameters<T>) => void) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  const text = el.textContent || config.text;

  container.classList.add("text-pressure-container");
  container.style.cssText += "position:relative;width:100%;overflow:hidden;";

  el.classList.add("text-pressure");
  el.style.display = "flex";
  el.style.justifyContent = "space-between";
  el.style.textTransform = "uppercase";
  el.style.textAlign = "center";
  el.style.fontFamily = config.fontFamily;
  el.style.fontWeight = "100";
  el.style.color = config.stroke ? "transparent" : config.textColor;
  el.style.margin = "0";
  el.textContent = "";

  const chars = text.split("");
  const spans: HTMLSpanElement[] = chars.map((char) => {
    const span = document.createElement("span");
    span.className = "inline-block";
    span.style.fontFamily = '"Inter", sans-serif';
    span.style.fontOpticalSizing = "auto";
    span.dataset.char = char;
    span.textContent = char === " " ? "\u00A0" : char;
    el.appendChild(span);
    return span;
  });

  const mouse: Point = { x: 0, y: 0 };
  const cursor: Point = { x: 0, y: 0 };

  const setSize = (): void => {
    const containerRect = container.getBoundingClientRect();
    let newFontSize = containerRect.width / (chars.length / 2);
    newFontSize = Math.max(newFontSize, config.minFontSize);
    el.style.fontSize = `${newFontSize}px`;
    el.style.transform = "scale(1, 1)";
    el.style.transformOrigin = "center top";
    el.style.lineHeight = "1";

    if (config.scale) {
      const textRect = el.getBoundingClientRect();
      if (textRect.height > 0) {
        const yRatio = containerRect.height / textRect.height;
        el.style.transform = `scale(1, ${yRatio})`;
        el.style.lineHeight = `${yRatio}`;
      }
    }
  };

  const debouncedSetSize = debounce(setSize, 100);
  setSize(); // run immediately — fonts are already loaded at this point
  window.addEventListener("resize", debouncedSetSize);

  const updateMouse = (x: number, y: number): void => {
    cursor.x = x;
    cursor.y = y;
  };

  const handleMouseMove = (e: MouseEvent): void => updateMouse(e.clientX, e.clientY);
  const handleTouchMove = (e: TouchEvent): void => {
    const t = e.touches[0];
    updateMouse(t.clientX, t.clientY);
  };

  window.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("touchmove", handleTouchMove, { passive: true });

  const containerRect = container.getBoundingClientRect();
  mouse.x = containerRect.left + containerRect.width / 2;
  mouse.y = containerRect.top + containerRect.height / 2;
  cursor.x = mouse.x;
  cursor.y = mouse.y;

  let rafId: number;
  const animate = (): void => {
    mouse.x += (cursor.x - mouse.x) / 15;
    mouse.y += (cursor.y - mouse.y) / 15;

    const titleRect = el.getBoundingClientRect();
    const maxDist = titleRect.width / 2;

    spans.forEach((span) => {
      const rect = span.getBoundingClientRect();
      const charCenter: Point = {
        x: rect.x + rect.width / 2,
        y: rect.y + rect.height / 2,
      };
      const d = dist(mouse, charCenter);
      const wdth = config.width ? Math.floor(getAttr(d, maxDist, 5, 200)) : 100;
      const wght = config.weight ? Math.floor(getAttr(d, maxDist, 100, 900)) : 400;
      const italVal = config.italic ? getAttr(d, maxDist, 0, 1).toFixed(2) : "0";
      const alphaVal = config.alpha ? getAttr(d, maxDist, 0, 1).toFixed(2) : "1";

      const newSettings = config.width
        ? `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${italVal}`
        : `'wght' ${wght}, 'ital' ${italVal}`;

      if (span.style.fontVariationSettings !== newSettings) {
        span.style.fontVariationSettings = newSettings;
      }
      if (config.alpha && span.style.opacity !== alphaVal) {
        span.style.opacity = alphaVal;
      }
    });

    rafId = requestAnimationFrame(animate);
  };

  animate();

  window.addEventListener("beforeunload", () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", debouncedSetSize);
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("touchmove", handleTouchMove);
  });
}

// ─── Hero Canvas Particles ────────────────────────────────────────────────────

function initHeroCanvas(): void {
  const canvas = document.getElementById("heroCanvas") as HTMLCanvasElement | null;
  if (!canvas) return;

  const ctx = canvas.getContext("2d") as CanvasRenderingContext2D | null;
  if (!ctx) return;

  let width: number;
  let height: number;
  let particles: Particle[] = [];

  function resize(): void {
    width = canvas!.width = window.innerWidth;
    height = canvas!.height = window.innerHeight;
  }

  class Particle {
    x: number; y: number; vx: number; vy: number; size: number;
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.size = 1 + Math.random() * 3.5;
    }
    update(): void {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }
    draw(): void {
      ctx!.fillStyle = "rgba(59, 130, 246, 0.7)";
      ctx!.beginPath();
      ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx!.fill();
    }
  }

  function initParticles(): void {
    particles = [];
    const count = window.innerWidth < 768 ? 50 : 100;
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function animateCanvas(): void {
    ctx!.clearRect(0, 0, width, height);
    ctx!.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx!.lineWidth = 1;
    const gridSize = 50;
    for (let x = 0; x < width; x += gridSize) {
      ctx!.beginPath(); ctx!.moveTo(x, 0); ctx!.lineTo(x, height); ctx!.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx!.beginPath(); ctx!.moveTo(0, y); ctx!.lineTo(width, y); ctx!.stroke();
    }
    particles.forEach((p) => { p.update(); p.draw(); });
    particles.forEach((p1, i) => {
      particles.slice(i + 1).forEach((p2) => {
        const dx = p1.x - p2.x, dy = p1.y - p2.y;
        const distValue = Math.sqrt(dx * dx + dy * dy);
        if (distValue < 100) {
          ctx!.strokeStyle = `rgba(59, 130, 246, ${0.1 - distValue / 1000})`;
          ctx!.beginPath(); ctx!.moveTo(p1.x, p1.y); ctx!.lineTo(p2.x, p2.y); ctx!.stroke();
        }
      });
    });
    requestAnimationFrame(animateCanvas);
  }

  window.addEventListener("resize", () => { resize(); initParticles(); });
  resize();
  initParticles();
  animateCanvas();
}

// ─── Entry Point ──────────────────────────────────────────────────────────────

/**
 * Wait for fonts to be ready (guarantees correct text sizing for the
 * text-pressure effect), then init hero and reveal the page.
 * Does NOT wait for images — CDN icons / lazy assets are irrelevant here.
 */
document.fonts.ready.then(() => {
  initCursor();
  initTheme();
  initHeroTextPressure();
  initHeroCanvas();
  document.body.classList.add("loaded");
});
