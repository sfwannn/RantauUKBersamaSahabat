"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

/**
 * Edge autoscroll for a sideways scroll strip: resting the mouse near either end
 * rolls the strip that way, slowly at the start of the zone and faster towards the
 * very edge. When the mouse leaves the zone it glides on to the next item (matched
 * by `itemSelector`) in the same direction and turns snapping back on.
 *
 * Put `ref` and `handlers` on the strip. `edge` says which way it is rolling (-1, 0, 1),
 * for a direction cue. Mouse only, and off for reduced motion.
 */
export function useEdgeRoll<T extends HTMLElement = HTMLDivElement>(itemSelector: string) {
  const strip = useRef<T>(null);
  const speed = useRef(0);
  const frame = useRef(0);
  const [edge, setEdge] = useState<-1 | 0 | 1>(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const roll = () => {
    const el = strip.current;
    if (!el || speed.current === 0) {
      frame.current = 0;
      return;
    }
    el.scrollLeft += speed.current;
    const atEnd = speed.current > 0 ? el.scrollLeft >= el.scrollWidth - el.clientWidth - 1 : el.scrollLeft <= 0;
    if (atEnd) {
      setSpeed(0);
      frame.current = 0;
      return;
    }
    frame.current = requestAnimationFrame(roll);
  };

  // After rolling, glide on to the next item in the same direction, then turn
  // snapping back on (turning it on mid-item would yank the strip backwards).
  const settle = (dir: number) => {
    const el = strip.current;
    if (!el) return;
    const base = el.getBoundingClientRect().left - el.scrollLeft;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const starts = Array.from(el.querySelectorAll(itemSelector), (it) => it.getBoundingClientRect().left - base - pad);
    const target = dir > 0 ? starts.find((x) => x > el.scrollLeft + 1) : starts.reverse().find((x) => x < el.scrollLeft - 1);
    el.scrollTo({ left: target ?? el.scrollLeft, behavior: "smooth" });
    window.setTimeout(() => {
      if (speed.current === 0) el.style.scrollSnapType = "";
    }, 700);
  };

  const setSpeed = (s: number) => {
    const was = speed.current;
    speed.current = s;
    setEdge(s > 0 ? 1 : s < 0 ? -1 : 0);
    if (s) {
      // mandatory snapping fights a continuous scroll
      if (strip.current) strip.current.style.scrollSnapType = "none";
      if (!frame.current) frame.current = requestAnimationFrame(roll);
    } else if (was) {
      settle(was);
    }
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const zone = Math.min(180, r.width * 0.22);
    const x = e.clientX - r.left;
    let t = x > r.width - zone ? (x - (r.width - zone)) / zone : x < zone ? -(zone - x) / zone : 0;
    // nothing left to unroll that way
    if ((t < 0 && el.scrollLeft <= 0) || (t > 0 && el.scrollLeft >= el.scrollWidth - el.clientWidth - 1)) t = 0;
    setSpeed(t * Math.abs(t) * 9);
  };

  return { ref: strip, edge, handlers: { onPointerMove, onPointerLeave: () => setSpeed(0) } };
}
