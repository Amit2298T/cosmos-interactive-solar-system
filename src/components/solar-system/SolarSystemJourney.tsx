"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { JourneyUI } from "@/components/solar-system/JourneyUI";
import { SolarSystemJourneyScene } from "@/components/solar-system/SolarSystemJourneyScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  gsap,
  registerSolarJourneyAnimation,
  ScrollTrigger,
  SOLAR_JOURNEY_LAST_INDEX,
  type JourneyRigState,
} from "@/lib/animations/solarJourney";

export function SolarSystemJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const rigRef = useRef<JourneyRigState>({ progress: 0 });
  const activeStageRef = useRef(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    registerSolarJourneyAnimation();

    const syncActiveStage = (progress: number) => {
      const nextStage = Math.min(
        SOLAR_JOURNEY_LAST_INDEX,
        Math.max(0, Math.round(progress)),
      );

      if (nextStage !== activeStageRef.current) {
        activeStageRef.current = nextStage;
        setActiveStageIndex(nextStage);
      }
    };

    const context = gsap.context(() => {
      if (reducedMotion) {
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const stageProgress = Math.round(
              self.progress * SOLAR_JOURNEY_LAST_INDEX,
            );
            rigRef.current.progress = stageProgress;
            syncActiveStage(stageProgress);
          },
        });

        return;
      }

      gsap.to(rigRef.current, {
        progress: SOLAR_JOURNEY_LAST_INDEX,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: () => syncActiveStage(rigRef.current.progress),
        },
      });
    }, section);

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      context.revert();
    };
  }, [reducedMotion]);

  const handleStageSelect = (stageIndex: number) => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const scrollRange = section.offsetHeight - window.innerHeight;

    window.scrollTo({
      top:
        sectionTop +
        scrollRange * (stageIndex / SOLAR_JOURNEY_LAST_INDEX),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="relative h-[900svh] bg-[#030407]"
      id="solar-system-journey"
      ref={sectionRef}
      aria-label="Scroll-driven journey through the solar system"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          className="absolute inset-0"
          aria-label="Animated three-dimensional solar system journey"
          role="img"
        >
          <SolarSystemJourneyScene
            activeStageIndex={activeStageIndex}
            reducedMotion={reducedMotion}
            rig={rigRef}
          />
        </div>
        <JourneyUI
          activeStageIndex={activeStageIndex}
          onStageSelect={handleStageSelect}
          reducedMotion={reducedMotion}
        />
      </div>
    </section>
  );
}
