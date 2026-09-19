import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./contact-form";

function initApp() {
  // 1. Custom Cursor
  const cursorDot = document.querySelector(".cursor-dot") as HTMLElement | null;
  const cursorOutline = document.querySelector(".cursor-outline") as HTMLElement | null;

  window.addEventListener("mousemove", (e: MouseEvent) => {
    if (!cursorDot || !cursorOutline) return;

    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate(
      {
        left: `${posX}px`,
        top: `${posY}px`,
      },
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

  // 2. Footer Year
  const currentYear = new Date().getFullYear().toString();
  document.querySelectorAll("#footer-year").forEach((el) => {
    el.textContent = currentYear;
  });

  // 3. GSAP Register
  gsap.registerPlugin(ScrollTrigger);

  // 4. Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const themeLabel = document.getElementById("themeLabel");
  const root = document.documentElement;

  const applyTheme = (mode: string): void => {
    const isLight = mode === "light";
    root.classList.toggle("light", isLight);
    root.classList.toggle("dark", !isLight);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
    }
    if (themeIconSun && themeIconMoon) {
      themeIconSun.classList.toggle("hidden", !isLight);
      themeIconMoon.classList.toggle("hidden", isLight);
    }
    if (themeLabel) {
      themeLabel.textContent = isLight ? "Light" : "Dark";
    }
    localStorage.setItem("theme", mode);
  };

  const savedTheme = localStorage.getItem("theme");
  applyTheme(savedTheme || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.classList.contains("light") ? "dark" : "light";
      applyTheme(nextTheme);
    });
  }

  // 5. Hero Text Pressure
  interface TextPressureConfig {
    text: string;
    fontFamily: string;
    fontUrl: string;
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

  const textPressure: TextPressureConfig = {
    text: "A Quantum Leap in Digital Solutions.",
    fontFamily: '"Inter", sans-serif',
    fontUrl: "",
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

  interface Point {
    x: number;
    y: number;
  }

  const dist = (a: Point, b: Point): number => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const getAttr = (distance: number, maxDist: number, minVal: number, maxVal: number): number => {
    const val = maxVal - Math.abs((maxVal * distance) / maxDist);
    return Math.max(minVal, val + minVal);
  };

  const debounce = <T extends (...args: unknown[]) => void>(func: T, delay: number): ((...args: Parameters<T>) => void) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const initHeroTextPressure = (): void => {
    const el = document.getElementById("heroTagline") as HTMLElement | null;
    if (!el) return;

    const container = el.parentElement as HTMLElement | null;
    if (!container) return;

    const text = el.textContent || textPressure.text;

    container.classList.add("text-pressure-container");
    container.style.position = "relative";
    container.style.width = "100%";
    container.style.overflow = "hidden";

    el.classList.add("text-pressure");
    el.style.display = "flex";
    el.style.justifyContent = "space-between";
    el.style.textTransform = "uppercase";
    el.style.textAlign = "center";
    el.style.fontFamily = textPressure.fontFamily;
    el.style.fontWeight = "100";
    el.style.color = textPressure.stroke
      ? "transparent"
      : textPressure.textColor;
    el.style.margin = "0";

    el.textContent = "";
    const chars = text.split("");
    const spans: HTMLSpanElement[] = [];

    chars.forEach((char, i) => {
      const span = document.createElement("span");
      span.className = "inline-block";
      span.style.fontFamily = '"Inter", sans-serif';
      span.style.fontOpticalSizing = "auto";
      span.dataset.char = char;
      // Use non-breaking space so flex doesn't collapse whitespace
      span.textContent = char === " " ? "\u00A0" : char;
      el.appendChild(span);
      spans[i] = span;
    });

    const mouse: Point = { x: 0, y: 0 };
    const cursor: Point = { x: 0, y: 0 };

    const setSize = (): void => {
      const containerRect = container.getBoundingClientRect();
      let newFontSize = containerRect.width / (chars.length / 2);
      newFontSize = Math.max(newFontSize, textPressure.minFontSize);
      el.style.fontSize = `${newFontSize}px`;
      el.style.transform = "scale(1, 1)";
      el.style.transformOrigin = "center top";
      el.style.lineHeight = "1";

      if (textPressure.scale) {
        const textRect = el.getBoundingClientRect();
        if (textRect.height > 0) {
          const yRatio = containerRect.height / textRect.height;
          el.style.transform = `scale(1, ${yRatio})`;
          el.style.lineHeight = `${yRatio}`;
        }
      }
    };

    const debouncedSetSize = debounce(setSize, 100);
    debouncedSetSize();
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
    window.addEventListener("touchmove", handleTouchMove, {
      passive: true,
    });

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
        const wdth = textPressure.width
          ? Math.floor(getAttr(d, maxDist, 5, 200))
          : 100;
        const wght = textPressure.weight
          ? Math.floor(getAttr(d, maxDist, 100, 900))
          : 400;
        const italVal = textPressure.italic
          ? getAttr(d, maxDist, 0, 1).toFixed(2)
          : "0";
        const alphaVal = textPressure.alpha
          ? getAttr(d, maxDist, 0, 1).toFixed(2)
          : "1";

        const newSettings = textPressure.width
          ? `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${italVal}`
          : `'wght' ${wght}, 'ital' ${italVal}`;
        if (span.style.fontVariationSettings !== newSettings) {
          span.style.fontVariationSettings = newSettings;
        }
        if (textPressure.alpha && span.style.opacity !== alphaVal) {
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
  };

  initHeroTextPressure();

  // 6. Reveal Animations
  gsap.utils.toArray(".reveal-anim").forEach((elem) => {
    gsap.from(elem as Element, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.2,
    });
  });

  // 7. Project Stack Animation
  interface Slot {
    x: number;
    y: number;
    z: number;
    zIndex: number;
    opacity: number;
  }

  const projects = document.querySelectorAll(".project-card") as NodeListOf<HTMLElement>;
  const infoBlocks = document.querySelectorAll(".project-info") as NodeListOf<HTMLElement>;
  const total = projects.length;

  if (total > 0) {
    const cardDistance = 60;
    const verticalDistance = 70;
    const skewAmount = 6;

    const makeSlot = (i: number, totalCards: number): Slot => ({
      x: i * cardDistance,
      y: -i * verticalDistance,
      z: -i * cardDistance * 1.5,
      zIndex: totalCards - i,
      opacity: 1 - i * 0.25,
    });

    const applySlot = (card: HTMLElement, slot: Slot, skew: number): void => {
      gsap.set(card, {
        x: slot.x,
        y: slot.y,
        z: slot.z,
        xPercent: -50,
        yPercent: -50,
        skewY: skew,
        transformOrigin: "center center",
        zIndex: slot.zIndex,
        opacity: slot.opacity,
        force3D: true,
      });
    };

    projects.forEach((card, i) => {
      applySlot(card, makeSlot(i, total), skewAmount);
    });

    if (infoBlocks[0]) {
      gsap.set(infoBlocks[0], { opacity: 1, visibility: "visible", y: 0 });
    }

    const projectSection = document.getElementById("projects");
    if (projectSection) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#projects",
          start: "top top",
          end: "+=400%",
          scrub: 1,
          pin: true,
        },
      });

      for (let cycle = 0; cycle < total; cycle++) {
        const startTime = cycle;
        const frontIndex = cycle;
        const frontCard = projects[frontIndex];
        const nextIndex = (cycle + 1) % total;

        tl.to(
          frontCard,
          {
            y: "+=600",
            opacity: 0,
            duration: 0.4,
            ease: "power2.inOut",
          },
          startTime
        ).to(
          infoBlocks[frontIndex],
          {
            autoAlpha: 0,
            y: -6,
            duration: 0.8,
            ease: "power4.out",
          },
          startTime + 0.05
        );

        for (let i = 1; i < total; i++) {
          const targetIndex = (cycle + i) % total;
          const cardToMove = projects[targetIndex];
          const newSlot = makeSlot(i - 1, total);

          tl.to(
            cardToMove,
            {
              x: newSlot.x,
              y: newSlot.y,
              z: newSlot.z,
              zIndex: newSlot.zIndex,
              opacity: newSlot.opacity,
              duration: 0.6,
              ease: "power2.inOut",
            },
            startTime + 0.1
          );
        }

        tl.to(
          infoBlocks[nextIndex],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power4.inOut",
          },
          startTime + 0.3
        );

        const backSlot = makeSlot(total - 1, total);
        tl.to(
          frontCard,
          {
            x: backSlot.x,
            y: backSlot.y,
            z: backSlot.z,
            zIndex: backSlot.zIndex,
            opacity: backSlot.opacity,
            duration: 0.4,
            ease: "power2.inOut",
          },
          startTime + 0.6
        );

        tl.to({}, { duration: 0.2 }, startTime + 0.8);
      }
    }
  }

  // 8. Decrypt Text Effect
  interface DecryptableElement extends HTMLElement {
    dataset: DOMStringMap & {
      originalText?: string;
    };
    decryptInterval?: ReturnType<typeof setInterval>;
  }

  function decryptText(element: DecryptableElement): void {
    if (!element.dataset.originalText) {
      element.dataset.originalText = element.innerText;
    }

    const originalText = element.dataset.originalText;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%&";

    if (element.decryptInterval) {
      clearInterval(element.decryptInterval);
    }

    let iterations = 0;

    element.decryptInterval = setInterval(() => {
      element.innerText = originalText
        .split("")
        .map((_, index) => {
          if (index < iterations) {
            return originalText[index];
          }
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      if (iterations >= originalText.length) {
        clearInterval(element.decryptInterval);
        element.decryptInterval = undefined;
        element.innerText = originalText;
      }

      iterations += 0.5;
    }, 30);
  }

  infoBlocks.forEach((block) => {
    const title = block.querySelector("h3") as DecryptableElement | null;
    if (title) {
      title.dataset.originalText = title.innerText;
      title.addEventListener("mouseenter", () => {
        decryptText(title);
      });
    }
  });

  // 9. Dock Magnification
  const dock = document.getElementById("dockNav");
  if (dock) {
    const dockItems = Array.from(dock.querySelectorAll(".dock-item")) as HTMLElement[];
    const baseSize = 58;
    const magnified = 82;
    const influence = 150;

    const resetDock = (): void => {
      dockItems.forEach((item) => {
        item.style.width = `${baseSize}px`;
        item.style.height = `${baseSize}px`;
        item.style.transform = "translateY(0px)";
      });
    };

    dock.addEventListener("mousemove", (e: MouseEvent) => {
      const mouseX = e.clientX;

      dockItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const distValue = Math.abs(mouseX - center);
        const t = Math.max(0, 1 - distValue / influence);
        const size = baseSize + (magnified - baseSize) * t;
        const lift = -8 * t;

        item.style.width = `${size}px`;
        item.style.height = `${size}px`;
        item.style.transform = `translateY(${lift}px)`;
      });
    });

    dock.addEventListener("mouseleave", resetDock);

    dockItems.forEach((item) => {
      item.addEventListener("click", () => {
        const target = item.getAttribute("data-target");
        if (target && document.querySelector(target)) {
          document.querySelector(target)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });

    resetDock();
  }

  // 10. Hero Canvas Particles
  const canvas = document.getElementById("heroCanvas") as HTMLCanvasElement | null;
  if (canvas) {
    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D | null;

    let width: number;
    let height: number;
    let particles: Particle[] = [];

    function resize(): void {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = 1 + Math.random() * 3.5;
      }

      update(): void {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw(): void {
        if (!ctx) return;
        ctx.fillStyle = "rgba(59, 130, 246, 0.7)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles(): void {
      particles = [];
      const count = window.innerWidth < 768 ? 50 : 100;
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function animateCanvas(): void {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 50;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distValue = Math.sqrt(dx * dx + dy * dy);

          if (distValue < 100) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 - distValue / 1000})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animateCanvas);
    }

    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    resize();
    initParticles();
    animateCanvas();
  }

  // 11. Social Cards Animation
  gsap.utils.toArray(".social-card").forEach((card, index) => {
    gsap.from(card as Element, {
      scrollTrigger: {
        trigger: "#socials",
        start: "top 80%",
      },
      xPercent: -200,
      opacity: 0,
      delay: 0.5 + 0.1 * index,
      ease: "power4.out",
      duration: 1.2,
    });
  });

  // 12. Footer Animation
  gsap.from("footer", {
    scrollTrigger: {
      trigger: "footer",
      start: "top 90%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
