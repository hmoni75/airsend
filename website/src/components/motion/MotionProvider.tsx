"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = "[data-reveal]";
const STAGGER_SELECTOR = "[data-stagger]";

/**
 * AirSend Global Motion Orchestrator
 * - Progressive enhancement: SSR HTML stays 100% visible until `html.motion-ready` activates.
 * - Skips reveal hiding if `prefers-reduced-motion: reduce` or `#figmacapture` is active.
 * - Plays each scroll reveal ONCE (`IntersectionObserver` unobserve on enter — zero upward-scroll flicker).
 * - Batch-staggers sibling cards entering in the same scroll frame (80ms step, capped at 320ms)
 *   unless an explicit `data-delay` is provided.
 * - Releases transition overrides via `data-reveal-done="true"` right after entrance finishes
 *   so 200ms hover physics respond immediately with 0ms lag.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFigmaCapture = window.location.hash.includes("figmacapture");

    const root = document.documentElement;
    if (prefersReduced || isFigmaCapture) {
      root.classList.remove("motion-ready");
      return;
    }

    const doneTimers = new Set<number>();

    // Expand [data-stagger] containers onto their direct children before observing
    const applyStaggerChildren = () => {
      const groups = document.querySelectorAll<HTMLElement>(STAGGER_SELECTOR);
      groups.forEach((group) => {
        const defaultVariant = group.dataset.staggerVariant || "card";
        Array.from(group.children).forEach((child) => {
          if (!(child instanceof HTMLElement)) return;
          if (!child.hasAttribute("data-reveal")) {
            child.setAttribute("data-reveal", defaultVariant);
          }
          if (
            group.dataset.staggerStep &&
            !child.hasAttribute("data-stagger-step")
          ) {
            child.setAttribute("data-stagger-step", group.dataset.staggerStep);
          }
        });
      });
    };

    const markRevealed = (el: HTMLElement, delayMs: number) => {
      if (el.dataset.revealed === "true") return;
      el.style.setProperty("--reveal-delay", `${delayMs}ms`);
      el.dataset.revealed = "true";

      const durationMs =
        el.dataset.reveal === "showcase"
          ? 760
          : el.dataset.reveal === "left" || el.dataset.reveal === "right"
            ? 680
            : 650;

      const timer = window.setTimeout(() => {
        el.dataset.revealDone = "true";
        el.style.removeProperty("--reveal-delay");
        doneTimers.delete(timer);
      }, delayMs + durationMs + 60);

      doneTimers.add(timer);
    };

    applyStaggerChildren();
    root.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .filter((el) => el.dataset.revealed !== "true");

        entering.forEach((el, batchIdx) => {
          observer.unobserve(el);
          const explicitDelay = el.dataset.delay
            ? Number.parseInt(el.dataset.delay, 10)
            : null;
          const step = el.dataset.staggerStep
            ? Number.parseInt(el.dataset.staggerStep, 10)
            : 80;
          const computedDelay =
            explicitDelay !== null && !Number.isNaN(explicitDelay)
              ? explicitDelay
              : Math.min(batchIdx * step, 320);

          markRevealed(el, computedDelay);
        });
      },
      {
        rootMargin: "0px 0px -7% 0px",
        threshold: 0.06,
      }
    );

    const registerElements = () => {
      applyStaggerChildren();
      const targets = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
      const viewportCutoff = window.innerHeight * 0.92;
      const initialVisible: HTMLElement[] = [];

      targets.forEach((el) => {
        if (el.dataset.revealed === "true" || el.dataset.observed === "true") {
          return;
        }
        el.dataset.observed = "true";
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportCutoff && rect.bottom > 0) {
          initialVisible.push(el);
        } else {
          observer.observe(el);
        }
      });

      if (initialVisible.length > 0) {
        // Double rAF guarantees initial pre-reveal style paints cleanly for 1 frame before gliding in
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            initialVisible.forEach((el, idx) => {
              const explicitDelay = el.dataset.delay
                ? Number.parseInt(el.dataset.delay, 10)
                : null;
              const step = el.dataset.staggerStep
                ? Number.parseInt(el.dataset.staggerStep, 10)
                : 75;
              const delay =
                explicitDelay !== null && !Number.isNaN(explicitDelay)
                  ? explicitDelay
                  : Math.min(idx * step, 340);
              markRevealed(el, delay);
            });
          });
        });
      }
    };

    registerElements();

    // Fast-scroll / anchor-jump safeguard: any element the user has scrolled to or past
    // (rect.top < 93% viewport height) is guaranteed never to be skipped by large jumps.
    let scrollRaf = 0;
    const handleScrollSweep = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const cutoff = window.innerHeight * 0.93;
        const unrevealed = document.querySelectorAll<HTMLElement>(
          `${REVEAL_SELECTOR}:not([data-revealed="true"])`
        );
        let batchIdx = 0;
        unrevealed.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < cutoff) {
            observer.unobserve(el);
            const explicitDelay = el.dataset.delay
              ? Number.parseInt(el.dataset.delay, 10)
              : null;
            const delay =
              explicitDelay !== null && !Number.isNaN(explicitDelay)
                ? explicitDelay
                : rect.bottom < 0
                  ? 0
                  : Math.min(batchIdx++ * 80, 320);
            markRevealed(el, delay);
          }
        });
      });
    };

    window.addEventListener("scroll", handleScrollSweep, { passive: true });

    // Catch dynamically mounted elements (e.g. filtered matrix rows or conditional blocks)
    const mutationObserver = new MutationObserver(() => {
      registerElements();
    });
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", handleScrollSweep);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      doneTimers.forEach((t) => window.clearTimeout(t));
      doneTimers.clear();
    };
  }, [pathname]);

  return null;
}
