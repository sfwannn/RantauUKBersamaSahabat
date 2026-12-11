"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const easeOutQuart = (t: number) => 1 - (1 - t) ** 4;

/** Counts "5,800+" up from 0, keeping any prefix/suffix. */
function countUp(el: HTMLElement) {
  const m = (el.textContent ?? "").match(/^(\D*)([\d,]+)(.*)$/);
  if (!m) return;
  const [, pre, digits, post] = m;
  const target = Number(digits.replace(/,/g, ""));
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min((now - start) / 1600, 1);
    el.textContent = pre + Math.round(target * easeOutQuart(p)).toLocaleString("en-GB") + post;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Page-wide scroll motion. Marks [data-reveal] and [data-stagger] elements with
 * .is-in as they enter the viewport (CSS in globals.css does the animating),
 * counts up [data-count] numbers, and shows a back-to-top button.
 */
export function ScrollMotion() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger]");

    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) =>
      Array.from(parent.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--d", `${i * 90}ms`))
    );

    const show = (el: Element) => {
      el.classList.add("is-in");
      if (!reduce) el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
    };
    if (reduce) {
      targets.forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          show(e.target);
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!showTop) return null;
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className="group fixed right-5 bottom-5 z-40 grid size-14 place-items-center animate-in fade-in-0 zoom-in-75 duration-300 focus-visible:outline-none sm:right-8 sm:bottom-8"
    >
      <span
        aria-hidden="true"
        className="absolute inset-2 rotate-45 rounded-[3px] bg-ink shadow-[inset_0_0_0_2px_var(--ink-primary),inset_0_0_0_3.5px_var(--accent-gold),0_10px_20px_-8px_rgba(0,0,0,0.5)] transition-colors group-hover:bg-crimson group-focus-visible:bg-crimson"
      />
      <ArrowUp className="pointer-events-none relative size-5 text-gold" aria-hidden="true" />
    </a>
  );
}
