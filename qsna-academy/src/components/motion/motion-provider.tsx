"use client";

import { useEffect } from "react";

const revealSelector = [
  "#main-content [data-reveal]",
  "#main-content .surface",
  "footer[data-reveal]",
].join(", ");

function revealEverything() {
  document.documentElement.classList.remove("motion-ready");
  document
    .querySelectorAll<HTMLElement>("[data-reveal], #main-content .surface")
    .forEach((element) => element.classList.add("is-revealed"));
}

export function MotionProvider() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      revealEverything();
      return;
    }

    document.documentElement.classList.add("motion-ready");

    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    let frame = 0;

    const scan = () => {
      frame = 0;

      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);

        if (!element.hasAttribute("data-reveal")) {
          element.dataset.reveal = "up";
        }

        const siblings = element.parentElement
          ? Array.from(element.parentElement.children).filter(
              (sibling): sibling is HTMLElement =>
                sibling instanceof HTMLElement &&
                (sibling.hasAttribute("data-reveal") || sibling.classList.contains("surface"))
            )
          : [];
        const index = siblings.indexOf(element);

        if (index > 0) {
          element.style.setProperty("--reveal-delay", `${Math.min(index * 80, 320)}ms`);
        }

        observer.observe(element);
      });
    };

    const scheduleScan = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(scan);
    };

    scheduleScan();

    const mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) revealEverything();
    };

    reduceMotion.addEventListener("change", handleMotionChange);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      mutationObserver.disconnect();
      reduceMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return null;
}
