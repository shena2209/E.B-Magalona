import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Safe on every page: each block only runs when its elements exist.
function initAnimations() {
  const mm = gsap.matchMedia();

  // Motion only for visitors who have not asked for reduced motion.
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Home page intro timeline
    const hero = document.querySelector("[data-hero]");
    if (hero) {
      const items = hero.querySelectorAll("[data-hero-item]");
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(items, { opacity: 0, y: 36, duration: 0.8, stagger: 0.14 }, 0.15);
    }

    // Inner page header reveal
    const header = document.querySelector("[data-page-header]");
    if (header) {
      gsap.from(header.querySelectorAll("[data-header-item]"), {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      });
    }

    const homeHighlights = document.querySelector("[data-home-highlights]");
    const homeHighlightCards = homeHighlights
      ? Array.from(homeHighlights.querySelectorAll(".reveal"))
      : [];

    if (homeHighlights && homeHighlightCards.length) {
      gsap.from(homeHighlightCards, {
        opacity: 0,
        y: 32,
        scale: 0.97,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: homeHighlights, start: "top 82%", once: true },
      });
    }

    // Scroll reveal for every other .reveal element
    gsap.utils.toArray(".reveal").filter((el) => !homeHighlightCards.includes(el)).forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    // Scrub progress bar linked to page scroll
    const bar = document.querySelector("#scroll-progress");
    if (bar) {
      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
    }
  });

  // Reduced motion: leave everything visible and still.
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(".reveal, [data-hero-item], [data-header-item]", { clearProps: "all" });
  });

  // Fonts change layout height, so recalculate trigger positions.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

initAnimations();
