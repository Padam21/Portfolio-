"use client";

import { useEffect } from "react";
import { animate, type AnimationPlaybackControls } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const; // --ease-observatory
const SECTION_IDS = ["home", "work", "about", "contact"];
const WHEEL_THRESHOLD = 50; // accumulated px that commits a page turn
const LINE_PX = 20; // wheel deltaMode=1 (lines) normalization
const TOUCH_THRESHOLD = 60; // swipe px
const REARM_GAP_MS = 200; // wheel silence needed to re-arm after a commit
const ACC_STALE_MS = 300; // accumulator resets after this much silence
const COOLDOWN_MS = 200; // post-animation swallow-everything window
const EPS = 2; // px tolerance comparing scrollY to stops

/** ~0.9s for a one-viewport turn, sqrt-scaled for longer anchor jumps. */
function durationFor(dist: number): number {
  return Math.min(1.4, Math.max(0.7, 0.9 * Math.sqrt(dist / innerHeight)));
}

/**
 * Section stops, freshly measured per gesture so reload/resize can never
 * desync a cached index. Includes a bottom stop that reveals the footer, and
 * intermediate stops for any section taller than the viewport.
 */
function stops(): number[] {
  const out: number[] = [];
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    out.push(el.offsetTop);
    const overflow = el.offsetTop + el.offsetHeight - innerHeight;
    if (overflow > el.offsetTop + EPS) out.push(overflow);
  }
  out.push(document.documentElement.scrollHeight - innerHeight);
  return [...new Set(out)].sort((a, b) => a - b);
}

/**
 * Fullpage-style section pager (desktop ≥1024px, motion-safe users only):
 * one wheel/swipe/key gesture glides the page to the adjacent section stop.
 * The moon and orbit-label animations are pure functions of scrollY, so the
 * per-frame scroll drive carries them along. Renders nothing.
 */
export function ScrollPager() {
  useEffect(() => {
    const mqWide = matchMedia("(min-width: 1024px)");
    const mqReduced = matchMedia("(prefers-reduced-motion: reduce)");

    let phase: "idle" | "animating" | "cooldown" = "idle";
    let armed = true;
    let acc = 0;
    let lastDir = 0;
    let lastWheelT = 0;
    let touchX = 0;
    let touchY = 0;
    let controls: AnimationPlaybackControls | null = null;
    let cooldownTimer = 0;

    const animateTo = (target: number, after?: () => void) => {
      phase = "animating";
      acc = 0;
      armed = false;
      controls = animate(scrollY, target, {
        duration: durationFor(Math.abs(target - scrollY)),
        ease: EASE,
        onUpdate: (v) => scrollTo({ top: v, behavior: "instant" }),
        onComplete: () => {
          scrollTo({ top: target, behavior: "instant" });
          controls = null;
          phase = "cooldown";
          cooldownTimer = window.setTimeout(() => {
            phase = "idle";
          }, COOLDOWN_MS);
          after?.();
        },
      });
    };

    const commit = (dir: number) => {
      const all = stops();
      const target =
        dir > 0
          ? all.find((s) => s > scrollY + EPS)
          : all.findLast((s) => s < scrollY - EPS);
      if (target === undefined) {
        acc = 0;
        return;
      }
      lastDir = dir;
      animateTo(target);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault(); // the lock: wheel never free-scrolls
      if (phase !== "idle") return;
      const now = performance.now();
      const d =
        e.deltaY *
        (e.deltaMode === 1 ? LINE_PX : e.deltaMode === 2 ? innerHeight : 1);
      const dir = Math.sign(d);
      if (!armed) {
        // Same-direction events shortly after a commit are inertia — swallow.
        if (dir === lastDir && now - lastWheelT < REARM_GAP_MS) {
          lastWheelT = now;
          return;
        }
        armed = true;
      }
      if (dir !== Math.sign(acc) || now - lastWheelT > ACC_STALE_MS) acc = 0;
      acc += d;
      lastWheelT = now;
      if (Math.abs(acc) >= WHEEL_THRESHOLD) commit(dir);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchX = e.touches[0]!.clientX;
      touchY = e.touches[0]!.clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (phase !== "idle") return;
      const t = e.changedTouches[0];
      if (!t) return;
      const dy = touchY - t.clientY;
      if (
        Math.abs(dy) > TOUCH_THRESHOLD &&
        Math.abs(dy) > Math.abs(touchX - t.clientX)
      )
        commit(Math.sign(dy));
    };

    const PAGE_KEYS = [
      "ArrowDown",
      "ArrowUp",
      "PageDown",
      "PageUp",
      " ",
      "Home",
      "End",
    ];
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, button, [contenteditable]"))
        return;
      if (!PAGE_KEYS.includes(e.key)) return;
      e.preventDefault();
      if (phase !== "idle") return;
      if (e.key === "Home") animateTo(stops()[0] ?? 0);
      else if (e.key === "End") animateTo(stops().at(-1) ?? 0);
      else if (
        e.key === "ArrowUp" ||
        e.key === "PageUp" ||
        (e.key === " " && e.shiftKey)
      )
        commit(-1);
      else commit(1);
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!a) return;
      const href = a.getAttribute("href")!;
      if (href === "#") return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      controls?.stop();
      window.clearTimeout(cooldownTimer);
      history.replaceState(null, "", href);
      animateTo(target.offsetTop, () => {
        // Preserve native hash navigation's focus move (skip-link a11y).
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
          target.addEventListener(
            "blur",
            () => target.removeAttribute("tabindex"),
            { once: true },
          );
        }
        target.focus({ preventScroll: true });
      });
    };

    const onResize = () => {
      controls?.stop();
      controls = null;
      phase = "idle";
    };

    let attached = false;
    const attach = () => {
      if (attached) return;
      attached = true;
      // Snap off for the whole active life: the pager already locks resting
      // positions to stops, and proximity snap would tug the footer stop
      // (86px past Contact's snap point) back to the section top.
      document.documentElement.setAttribute("data-paging", "");
      addEventListener("wheel", onWheel, { passive: false });
      addEventListener("touchstart", onTouchStart, { passive: true });
      addEventListener("touchmove", onTouchMove, { passive: false });
      addEventListener("touchend", onTouchEnd, { passive: true });
      addEventListener("keydown", onKeyDown);
      document.addEventListener("click", onClick);
      addEventListener("resize", onResize);
    };
    const detach = () => {
      if (!attached) return;
      attached = false;
      document.documentElement.removeAttribute("data-paging");
      removeEventListener("wheel", onWheel);
      removeEventListener("touchstart", onTouchStart);
      removeEventListener("touchmove", onTouchMove);
      removeEventListener("touchend", onTouchEnd);
      removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
      removeEventListener("resize", onResize);
      controls?.stop();
      controls = null;
      window.clearTimeout(cooldownTimer);
      phase = "idle";
    };

    const sync = () => {
      if (mqWide.matches && !mqReduced.matches) attach();
      else detach();
    };
    sync();
    mqWide.addEventListener("change", sync);
    mqReduced.addEventListener("change", sync);
    return () => {
      mqWide.removeEventListener("change", sync);
      mqReduced.removeEventListener("change", sync);
      detach();
    };
  }, []);

  return null;
}
