"use client";

/**
 * GSAP ScrollTrigger: section heading text reveal, project card stagger,
 * timeline alternate slide, skill badge pop. Kills triggers on unmount.
 */

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollAnimations() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const run = () => {
    const cardContainer = document.querySelector("[data-animate=cards-container]");
    const cardEls = document.querySelectorAll("[data-animate=card]");
    if (cardEls?.length > 0 && cardContainer) {
      gsap.fromTo(
        cardEls,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardContainer,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    const timelineEls = document.querySelectorAll("[data-animate=timeline]");
    if (timelineEls?.length > 0) {
      timelineEls.forEach((el, i) => {
      const dir = i % 2 === 0 ? -1 : 1;
      gsap.fromTo(
        el,
        { x: 80 * dir, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
        },
      }
    );
    });
    }

    const skillContainer = document.querySelector("[data-animate=skills-container]");
    const skillEls = document.querySelectorAll("[data-animate=skill]");
    if (skillEls?.length > 0 && skillContainer) {
      gsap.fromTo(
        skillEls,
        { scale: 0 },
        {
          scale: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: skillContainer,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }
    };

    const id = requestAnimationFrame(() => {
      requestAnimationFrame(run);
    });
    return () => {
      cancelAnimationFrame(id);
      const triggers = ScrollTrigger.getAll();
      if (triggers?.length) triggers.forEach((t) => t.kill());
    };
  }, []);

  return null;
}
