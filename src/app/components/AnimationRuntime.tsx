"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

type LoaderPhase = "playing" | "revealing" | "exiting" | "hidden";
const LOADER_DURATION_MS = 4400;
const HOLD_AT_COMPLETE_MS = 500;
const REVEAL_DURATION_MS = 520;
const EXIT_DURATION_MS = 660;
const LOADER_SEEN_STORAGE_KEY = "anmay-tech-loader-seen";

const loaderStages = [
  { at: 0, label: "Initializing Experience", message: "Initializing Experience..." },
  { at: 34, label: "Loading Components", message: "Loading Components..." },
  { at: 68, label: "Loading Assets", message: "Loading Assets..." },
  { at: 92, label: "Preparing Experience", message: "Preparing Experience..." },
  { at: 101, label: "Logo Reveal", message: "Your Success, That's Our Business" },
];

export function AnimationRuntime() {
  const [progress, setProgress] = useState(0);
  const [loaderPhase, setLoaderPhase] = useState<LoaderPhase>("hidden");

  useEffect(() => {
    [
      "/techspiderhunter-loader-logo.png",
      "/techspiderhunter-header-logo.png",
      "/techspiderhunter-logo.png",
    ].forEach((src) => {
      const image = new window.Image();
      image.src = src;
    });
  }, []);

  useEffect(() => {
    let showLoaderTimer = 0;

    try {
      if (window.localStorage.getItem(LOADER_SEEN_STORAGE_KEY) !== "true") {
        window.localStorage.setItem(LOADER_SEEN_STORAGE_KEY, "true");
        showLoaderTimer = window.setTimeout(() => setLoaderPhase("playing"), 0);
      }
    } catch {
      showLoaderTimer = window.setTimeout(() => setLoaderPhase("playing"), 0);
    }

    return () => window.clearTimeout(showLoaderTimer);
  }, []);

  useEffect(() => {
    if (loaderPhase === "hidden") {
      document.documentElement.classList.remove("experience-loading");
      document.documentElement.classList.add("experience-ready");
      document.body.style.overflow = "";
      return;
    }

    document.documentElement.classList.add("experience-loading");
    document.documentElement.classList.toggle("experience-ready", loaderPhase === "exiting");
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [loaderPhase]);

  useEffect(() => {
    if (loaderPhase !== "playing") {
      return;
    }

    const start = performance.now();
    let progressTimer = 0;
    let holdTimer = 0;

    progressTimer = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const rawProgress = Math.min(1, elapsed / LOADER_DURATION_MS);
      const easedProgress = 1 - Math.pow(1 - rawProgress, 2.2);
      const nextProgress = rawProgress >= 1 ? 100 : Math.min(99, Math.floor(easedProgress * 100));

      setProgress(nextProgress);

      if (rawProgress >= 1) {
        window.clearInterval(progressTimer);
        holdTimer = window.setTimeout(() => {
          setLoaderPhase("revealing");
        }, HOLD_AT_COMPLETE_MS);
      }
    }, 40);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(holdTimer);
    };
  }, [loaderPhase]);

  useEffect(() => {
    if (loaderPhase !== "revealing") {
      return;
    }

    const revealTimer = window.setTimeout(() => {
      setLoaderPhase("exiting");
    }, REVEAL_DURATION_MS);

    return () => window.clearTimeout(revealTimer);
  }, [loaderPhase]);

  useEffect(() => {
    if (loaderPhase !== "exiting") {
      return;
    }

    const exitTimer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(LOADER_SEEN_STORAGE_KEY, "true");
      } catch {
        // Storage can be unavailable in strict privacy modes; skip persistence there.
      }
      setLoaderPhase("hidden");
    }, EXIT_DURATION_MS);

    return () => window.clearTimeout(exitTimer);
  }, [loaderPhase]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const sectionTargets = Array.from(document.querySelectorAll<HTMLElement>(".page-shell > section, .page-shell > footer"));
    const statTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const heroVisual = document.querySelector<HTMLElement>("[data-hero-visual]");
    const cinematicHero = document.querySelector<HTMLElement>("[data-cinematic-hero]");
    const cursorGlow = document.querySelector<HTMLElement>("[data-cursor-glow]");
    const magneticTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));

    const onScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 16);

      if (cinematicHero) {
        const rect = cinematicHero.getBoundingClientRect();
        const travel = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
        cinematicHero.style.setProperty("--hero-scroll", travel.toFixed(4));
      }

      sectionTargets.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const viewportHeight = window.innerHeight || 1;
        const sectionCenter = rect.top + rect.height / 2;
        const distanceFromCenter = Math.abs(sectionCenter - viewportHeight / 2);
        const activeRange = (viewportHeight + rect.height) / 2;
        const progress = Math.min(1, Math.max(0, 1 - distanceFromCenter / Math.max(activeRange, 1)));

        section.style.setProperty("--section-scroll", progress.toFixed(4));
        section.style.setProperty("--section-lift", `${((1 - progress) * 18).toFixed(2)}px`);
        section.style.setProperty("--section-divider-scale", (0.78 + progress * 0.22).toFixed(4));
        section.style.setProperty("--section-divider-opacity", (0.28 + progress * 0.58).toFixed(4));
        section.classList.toggle("is-section-active", progress > 0.32);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduceMotion) {
      revealTargets.forEach((target) => target.classList.add("is-visible"));
      sectionTargets.forEach((target) => target.classList.add("is-section-active"));
      statTargets.forEach((target) => {
        target.textContent = target.dataset.countDisplay ?? target.textContent;
      });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );

    revealTargets.forEach((target) => revealObserver.observe(target));

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const target = entry.target as HTMLElement;
          const end = Number(target.dataset.count ?? "0");
          const suffix = target.dataset.suffix ?? "";
          const decimals = Number.isInteger(end) ? 0 : 2;
          const duration = 1300;
          const start = performance.now();

          const animateCount = (now: number) => {
            const progressValue = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progressValue, 3);
            target.textContent = `${decimals ? (end * eased).toFixed(decimals) : Math.round(end * eased)}${suffix}`;

            if (progressValue < 1) {
              requestAnimationFrame(animateCount);
            }
          };

          requestAnimationFrame(animateCount);
          countObserver.unobserve(target);
        });
      },
      { threshold: 0.45 },
    );

    statTargets.forEach((target) => countObserver.observe(target));

    const onPointerMove = (event: PointerEvent) => {
      if (cursorGlow) {
        cursorGlow.style.setProperty("--cursor-x", `${event.clientX}px`);
        cursorGlow.style.setProperty("--cursor-y", `${event.clientY}px`);
      }

      if (heroVisual) {
        const rect = heroVisual.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        heroVisual.style.setProperty("--hero-tilt-x", `${Math.max(-1, Math.min(1, y)) * -3}deg`);
        heroVisual.style.setProperty("--hero-tilt-y", `${Math.max(-1, Math.min(1, x)) * 4}deg`);
        cinematicHero?.style.setProperty("--hero-pointer-x", `${Math.max(-1, Math.min(1, x))}`);
        cinematicHero?.style.setProperty("--hero-pointer-y", `${Math.max(-1, Math.min(1, y))}`);
      }
    };

    const resetHeroTilt = () => {
      heroVisual?.style.setProperty("--hero-tilt-x", "0deg");
      heroVisual?.style.setProperty("--hero-tilt-y", "0deg");
    };

    const attachMagneticTarget = (target: HTMLElement) => {
      const move = (event: PointerEvent) => {
        const rect = target.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
        target.style.setProperty("--magnet-x", `${x}px`);
        target.style.setProperty("--magnet-y", `${y}px`);
      };
      const leave = () => {
        target.style.setProperty("--magnet-x", "0px");
        target.style.setProperty("--magnet-y", "0px");
      };

      target.addEventListener("pointermove", move);
      target.addEventListener("pointerleave", leave);
      return () => {
        target.removeEventListener("pointermove", move);
        target.removeEventListener("pointerleave", leave);
      };
    };

    const cleanupMagnetic = magneticTargets.map(attachMagneticTarget);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    heroVisual?.addEventListener("pointerleave", resetHeroTilt);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      heroVisual?.removeEventListener("pointerleave", resetHeroTilt);
      revealObserver.disconnect();
      countObserver.disconnect();
      cleanupMagnetic.forEach((cleanup) => cleanup());
    };
  }, []);

  const activeStageIndex =
    loaderPhase === "revealing" || loaderPhase === "exiting"
      ? 4
      : loaderStages.slice(0, 4).reduce(
          (activeIndex, stage, index) => (progress >= stage.at ? index : activeIndex),
          0,
        );
  const activeStage = loaderStages[activeStageIndex];
  const isLogoReveal = activeStageIndex === 4;

  return (
    <>
      <div aria-hidden="true" className="cursor-glow" data-cursor-glow />
      {loaderPhase !== "hidden" ? (
        <div
          className={`premium-loader is-${loaderPhase} stage-${activeStageIndex + 1}`}
          role="status"
          aria-live="polite"
          style={
            {
              "--loader-angle": `${progress * 3.6}deg`,
              "--loader-progress": `${progress}%`,
            } as CSSProperties
          }
        >
          <div className="loader-soft-grid" aria-hidden="true" />
          <div className="loader-ambient-depth" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="loader-brand-orbit">
            <div className="loader-glass-disc" aria-hidden="true" />
            <div className="loader-orbit-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="loader-ring" aria-hidden="true" />
            <Image
              alt="TechSpiderHunter"
              className="loader-logo-image"
              height={515}
              unoptimized
              priority
              src="/techspiderhunter-loader-logo.png"
              width={960}
            />
          </div>
          <div className="loader-copy">
            {isLogoReveal ? (
              <>
                <strong>TechSpiderHunter</strong>
                <p>
                  Your Success, <span>That&apos;s Our Business</span>
                </p>
              </>
            ) : (
              <>
                <p>{activeStage.message}</p>
                <strong>{progress}%</strong>
              </>
            )}
          </div>
          <div className="loader-progress" aria-hidden={isLogoReveal}>
            <span />
          </div>
          <div className="loader-stage">
            <span>{activeStageIndex + 1}</span>
            {activeStage.label}
          </div>
          <div className="loader-stage-rail" aria-hidden="true">
            {loaderStages.map((stage, index) => (
              <span
                className={index <= activeStageIndex ? "is-active" : ""}
                key={stage.label}
              />
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
