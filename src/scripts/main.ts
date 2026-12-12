/**
 * main.ts — Deferred (non-critical) script.
 *
 * Runs on DOMContentLoaded — after the hero is already visible.
 * Handles everything that doesn't need to be ready before page reveal:
 *   1. Footer year
 *   2. GSAP scroll-triggered reveal animations
 *   3. Project stack animation
 *   4. Decrypt text hover effect
 *   5. Dock magnification
 *   6. Social cards animation
 *   7. Footer animation
 *   8. Contact form
 */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./contact-form";

function initDeferred(): void {
  gsap.registerPlugin(ScrollTrigger);

  // 1. Footer Year
  const currentYear = new Date().getFullYear().toString();
  document.querySelectorAll("#footer-year").forEach((el) => {
    el.textContent = currentYear;
  });

  // 2. Reveal Animations
  gsap.utils.toArray(".reveal-anim").forEach((elem) => {
    gsap.from(elem as Element, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.2,
    });
  });

  // 3. Project Stack Animation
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

  // Keep the original pinned 3D stack on desktop, but scale its geometry to the viewport.
  if (total > 0 && window.matchMedia("(min-width: 600px)").matches) {
    const skewAmount = 6;
    const getCardWidth = (): number => {
      const tabletOrCompactLaptop = window.innerWidth <= 1100;
      const widthRatio = tabletOrCompactLaptop ? 0.46 : 0.56;
      return Math.min(900, Math.max(280, window.innerWidth * widthRatio));
    };
    const getLayoutScale = (): number => Math.min(1, Math.max(0.55, getCardWidth() / 900));

    const syncCardGeometry = (): void => {
      const cardWidth = getCardWidth();
      const scale = cardWidth / 900;
      const rightGap = Math.max(8, Math.min(20, window.innerWidth * 0.01));
      document.documentElement.style.setProperty("--project-card-width", cardWidth + "px");
      document.documentElement.style.setProperty("--project-card-left", "calc(100% - " + (cardWidth / 2) + "px - " + rightGap + "px)");
      document.documentElement.style.setProperty("--project-card-scale", scale.toString());
    };

    const makeSlot = (i: number, totalCards: number): Slot => {
      const scale = getLayoutScale();
      const cardDistance = 60 * scale;
      const verticalDistance = 70 * scale;
      return {
        x: i * cardDistance,
        y: -i * verticalDistance,
        z: -i * cardDistance * 1.5,
        zIndex: totalCards - i,
        opacity: 1 - i * 0.25,
      };
    };

    syncCardGeometry();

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
          invalidateOnRefresh: true,
        },
      });

      for (let cycle = 0; cycle < total; cycle++) {
        const startTime = cycle;
        const frontIndex = cycle;
        const frontCard = projects[frontIndex];
        const nextIndex = (cycle + 1) % total;

        tl.to(
          frontCard,
          { y: () => window.innerHeight * 0.85, opacity: 0, duration: 0.4, ease: "power2.inOut" },
          startTime
        ).to(
          infoBlocks[frontIndex],
          { autoAlpha: 0, y: -6, duration: 0.8, ease: "power4.out" },
          startTime + 0.05
        );

        for (let i = 1; i < total; i++) {
          const targetIndex = (cycle + i) % total;
          const cardToMove = projects[targetIndex];
          const newSlot = makeSlot(i - 1, total);

          tl.to(
            cardToMove,
            {
              x: () => makeSlot(i - 1, total).x,
              y: () => makeSlot(i - 1, total).y,
              z: () => makeSlot(i - 1, total).z,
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
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power4.inOut" },
          startTime + 0.3
        );

        const backSlot = makeSlot(total - 1, total);
        tl.to(
          frontCard,
          {
            x: () => makeSlot(total - 1, total).x,
            y: () => makeSlot(total - 1, total).y,
            z: () => makeSlot(total - 1, total).z,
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

    let resizeFrame = 0;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        syncCardGeometry();
        projects.forEach((card, index) => applySlot(card, makeSlot(index, total), skewAmount));
        ScrollTrigger.refresh();
      });
    }, { passive: true });
  }

  // 4. Decrypt Text Effect
  interface DecryptableElement extends HTMLElement {
    dataset: DOMStringMap & { originalText?: string };
    decryptInterval?: ReturnType<typeof setInterval>;
  }

  function decryptText(element: DecryptableElement): void {
    if (!element.dataset.originalText) {
      element.dataset.originalText = element.innerText;
    }
    const originalText = element.dataset.originalText;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%&";

    if (element.decryptInterval) clearInterval(element.decryptInterval);

    let iterations = 0;
    element.decryptInterval = setInterval(() => {
      element.innerText = originalText
        .split("")
        .map((_, index) => {
          if (index < iterations) return originalText[index];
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
      title.addEventListener("mouseenter", () => decryptText(title));
    }
  });

  // 5. Dock Magnification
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

  // 6. Social Cards Animation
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

  // 7. Footer Animation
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

document.addEventListener("DOMContentLoaded", initDeferred);
