"use client";

const BOX_SLIDES = [
  { id: "singlecell", label: "Single-Cell", color: "#A34054" },
  { id: "coretools", label: "Core Tools", color: "#903249" },
  { id: "frameworks", label: "Frameworks", color: "#B06070" },
  { id: "programming", label: "Programming", color: "#E8A678" },
  { id: "immunology", label: "Immunology", color: "#C4785A" },
  { id: "workflow", label: "Workflow", color: "#7B8CDE" },
  { id: "cloudml", label: "Cloud & ML", color: "#7868A8" },
  { id: "webviz", label: "Web & Viz", color: "#D4A0B8" },
  { id: "healthinformatics", label: "Health IT", color: "#4DB8A0" },
  { id: "wetlab", label: "Wet Lab", color: "#6B8E6B" },
] as const;

interface SlideBoxProps {
  skillCounts: Record<string, number>;
  selectedCategoryId: string | null;
  onSlideClick: (categoryId: string) => void;
}

export function SlideBox({ skillCounts, selectedCategoryId, onSlideClick }: SlideBoxProps) {
  return (
    <div
      className="slide-box-outer relative rounded-lg border p-5"
      style={{
        width: 340,
        minHeight: 420,
        background: "linear-gradient(160deg, rgba(185,155,110,0.18) 0%, rgba(145,118,80,0.14) 40%, rgba(110,88,58,0.18) 100%)",
        borderColor: "rgba(185,155,110,0.25)",
        boxShadow: "inset 0 1px 0 rgba(220,190,140,0.12), inset 0 -2px 6px rgba(0,0,0,0.3), 0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      <p
        className="mb-4 text-center font-mono text-[0.55rem]"
        style={{ letterSpacing: "0.2em", color: "rgba(220,190,140,0.4)" }}
      >
        SPECIMEN SLIDES
      </p>
      <div className="grid max-h-[380px] grid-cols-2 gap-2 overflow-y-auto">
        {BOX_SLIDES.map((slide) => {
          const count = skillCounts[slide.id] ?? 0;
          const isSelected = selectedCategoryId === slide.id;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSlideClick(slide.id)}
              className="slide-card group relative flex cursor-pointer items-center rounded-[3px] transition-all duration-250"
              style={{
                width: 140,
                height: 52,
                background: `linear-gradient(135deg, ${slide.color}2E 0%, ${slide.color}14 45%, ${slide.color}26 100%)`,
                border: `1px solid ${slide.color}73`,
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.3)",
                transform: isSelected ? "scale(0.95)" : undefined,
                opacity: isSelected ? 0.4 : 1,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.transform = "translateY(-5px) scale(1.03)";
                  e.currentTarget.style.borderColor = slide.color;
                  e.currentTarget.style.boxShadow = `0 8px 24px ${slide.color}4D, inset 0 1px 0 rgba(255,255,255,0.18)`;
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.borderColor = `${slide.color}73`;
                  e.currentTarget.style.boxShadow = "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.3)";
                }
              }}
              aria-label={`Examine ${slide.label} skills`}
            >
              {/* Glass glint */}
              <span
                className="absolute left-2 right-2 top-[3px] h-px rounded-full"
                style={{ background: "rgba(255,255,255,0.1)" }}
              />
              {/* Stain mark */}
              <span
                className="absolute left-2.5 top-1.5 rounded-[2px] border"
                style={{
                  width: 28,
                  height: 40,
                  background: `${slide.color}8C`,
                  borderColor: `${slide.color}4D`,
                }}
              />
              {/* Label */}
              <div
                className="absolute left-[46px] right-2 top-1/2 flex -translate-y-1/2 flex-col"
                style={{ gap: 2 }}
              >
                <span className="font-sans text-[0.78rem] font-medium" style={{ color: "rgba(255,255,255,0.9)" }}>
                  {slide.label}
                </span>
                <span className="font-mono text-[0.58rem]" style={{ color: `${slide.color}CC` }}>
                  {count} skills
                </span>
              </div>
              {/* Tooltip on hover */}
              {!isSelected && (
                <span
                  className="pointer-events-none absolute bottom-full left-1/2 mb-1 hidden -translate-x-1/2 whitespace-nowrap font-mono text-[0.58rem] group-hover:block"
                  style={{ color: "rgba(232,166,120,0.8)" }}
                >
                  Click to examine →
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
