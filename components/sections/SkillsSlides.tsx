"use client";

import { useState } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import { skillCategories } from "@/lib/skillsData";
import { SlideBox } from "@/components/sections/SlideBox";
import { MicroscopeStage } from "@/components/sections/MicroscopeStage";
import { LensView } from "@/components/sections/LensView";

type Phase = "idle" | "flying" | "loading" | "viewing";

const CATEGORY_COLORS: Record<string, string> = {
  singlecell: "#A34054",
  coretools: "#903249",
  frameworks: "#B06070",
  programming: "#E8A678",
  immunology: "#C4785A",
  workflow: "#7B8CDE",
  cloudml: "#7868A8",
  webviz: "#D4A0B8",
  healthinformatics: "#4DB8A0",
  wetlab: "#6B8E6B",
};

export function SkillsSlides() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideAnimationPhase, setSlideAnimationPhase] = useState<Phase>("idle");
  const [isExitingLens, setIsExitingLens] = useState(false);
  const headingRef = useFadeIn<HTMLHeadingElement>(0.2);

  const skillCounts: Record<string, number> = {};
  skillCategories.forEach((cat) => {
    skillCounts[cat.id] = cat.skills.length;
  });

  const handleSlideClick = (categoryId: string) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveCategory(categoryId);
    setSlideAnimationPhase("flying");

    setTimeout(() => {
      setSlideAnimationPhase("loading");
    }, 400);

    setTimeout(() => {
      setSlideAnimationPhase("viewing");
      setIsAnimating(false);
    }, 900);
  };

  const handleBack = () => {
    setIsAnimating(true);
    setIsExitingLens(true);
    setTimeout(() => {
      setSlideAnimationPhase("idle");
      setActiveCategory(null);
      setIsExitingLens(false);
      setIsAnimating(false);
    }, 320);
  };

  const category = activeCategory ? skillCategories.find((c) => c.id === activeCategory) ?? null : null;
  const activeColor = activeCategory ? CATEGORY_COLORS[activeCategory] ?? "#E8A678" : null;
  const isSlideLoaded = slideAnimationPhase === "loading" || slideAnimationPhase === "viewing";

  return (
    <section id="skills" className="relative scroll-mt-20 overflow-hidden py-24 px-4">
      <div className="relative mx-auto max-w-6xl">
        <h2 ref={headingRef} className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-light italic text-offwhite">
          Skills{" "}
          <span
            style={{
              fontFamily: "DM Mono",
              fontSize: "0.45em",
              letterSpacing: "0.15em",
              color: "rgba(232,166,120,0.5)",
              verticalAlign: "middle",
            }}
          >
            · Slides
          </span>
        </h2>
        <p className="mt-2 font-mono text-[0.7rem] tracking-[0.1em] text-amber">
          Click any slide to examine under the lens
        </p>

        {(slideAnimationPhase === "viewing" || isExitingLens) && category ? (
          <div className="mt-12">
            <LensView
              category={category}
              color={activeColor ?? "#E8A678"}
              onBack={handleBack}
              isExiting={isExitingLens}
            />
          </div>
        ) : (
          <div
            className="skills-bench mt-12 flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-8 md:gap-12 lg:gap-[60px]"
            style={{ marginTop: 48 }}
          >
            <SlideBox
              skillCounts={skillCounts}
              selectedCategoryId={slideAnimationPhase === "flying" ? activeCategory : null}
              onSlideClick={handleSlideClick}
            />
            <MicroscopeStage isSlideLoaded={isSlideLoaded} activeCategoryColor={activeColor} />
          </div>
        )}
      </div>
    </section>
  );
}
