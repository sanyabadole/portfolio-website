"use client";

interface MicroscopeStageProps {
  isSlideLoaded: boolean;
  activeCategoryColor: string | null;
}

export function MicroscopeStage({ isSlideLoaded, activeCategoryColor }: MicroscopeStageProps) {
  const lensFill = isSlideLoaded ? "rgba(232,166,120,0.4)" : "rgba(60,50,80,0.6)";
  const lensStroke = isSlideLoaded ? "rgba(232,166,120,0.9)" : "rgba(210,190,155,0.2)";
  const bandFill = isSlideLoaded ? (activeCategoryColor ?? "rgba(232,166,120,0.8)") : "rgba(100,80,130,0.5)";
  const slideColor = activeCategoryColor ?? "#E8A678";

  return (
    <svg viewBox="0 0 200 360" width={200} height={360} className="flex-shrink-0" aria-hidden>
      {/* Eyepiece tube */}
      <rect x="85" y="10" width="30" height="12" rx="3" fill="rgba(50,38,70,0.95)" stroke="rgba(210,190,155,0.35)" strokeWidth="1.2" />
      <rect x="88" y="6" width="24" height="8" rx="2" fill="rgba(42,32,58,0.95)" stroke="rgba(210,190,155,0.3)" strokeWidth="1" />
      <ellipse cx="100" cy="9" rx="8" ry="4" fill="rgba(80,120,180,0.2)" stroke="rgba(210,190,155,0.25)" strokeWidth="1" />
      <ellipse cx="96" cy="7.5" rx="3" ry="1.5" fill="rgba(255,252,240,0.15)" />

      {/* Body tube */}
      <rect x="93" y="22" width="14" height="100" rx="3" fill="rgba(58,44,80,0.9)" stroke="rgba(210,190,155,0.25)" strokeWidth="1" />
      <rect x="95" y="22" width="4" height="100" rx="2" fill="rgba(255,255,255,0.04)" />

      {/* Arm */}
      <path d="M 93 118 C 93 140 70 155 60 175 L 60 220 L 75 220 L 75 175 C 85 158 107 142 107 118 Z" fill="rgba(52,40,72,0.9)" stroke="rgba(210,190,155,0.2)" strokeWidth="1" />
      <path d="M 95 120 C 95 142 72 157 62 177" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none" />

      {/* Coarse knobs */}
      <ellipse cx="115" cy="130" rx="14" ry="8" fill="rgba(72,56,96,0.95)" stroke="rgba(210,190,155,0.3)" strokeWidth="1.2" />
      <ellipse cx="111" cy="127" rx="4" ry="2.5" fill="rgba(255,252,240,0.08)" />
      <ellipse cx="85" cy="130" rx="14" ry="8" fill="rgba(65,50,88,0.95)" stroke="rgba(210,190,155,0.25)" strokeWidth="1" />

      {/* Fine knobs */}
      <ellipse cx="114" cy="150" rx="10" ry="6" fill="rgba(68,52,92,0.9)" stroke="rgba(210,190,155,0.22)" strokeWidth="1" />
      <ellipse cx="86" cy="150" rx="10" ry="6" fill="rgba(62,48,85,0.9)" stroke="rgba(210,190,155,0.2)" strokeWidth="1" />

      {/* Nosepiece */}
      <ellipse cx="100" cy="168" rx="20" ry="10" fill="rgba(48,36,65,0.95)" stroke="rgba(210,190,155,0.28)" strokeWidth="1.2" />
      <line x1="85" y1="168" x2="115" y2="168" stroke="rgba(210,190,155,0.1)" strokeWidth="0.5" />

      {/* Objective */}
      <rect x="93" y="176" width="14" height="32" rx="4" fill="rgba(42,30,60,0.95)" stroke="rgba(210,190,155,0.25)" strokeWidth="1" />
      <rect x="93" y="184" width="14" height="5" rx="0" fill={bandFill} />

      {/* Lens tip — glows when slide loaded */}
      <ellipse
        cx="100"
        cy="210"
        rx="9"
        ry="5.5"
        fill={lensFill}
        stroke={lensStroke}
        strokeWidth={isSlideLoaded ? 1.5 : 1}
        className={isSlideLoaded ? "lens-tip-glow" : ""}
      />
      <ellipse cx="100" cy="210" rx="5" ry="3" fill={isSlideLoaded ? "rgba(232,200,150,0.5)" : "rgba(80,120,180,0.15)"} />

      {/* Stage */}
      <rect x="42" y="218" width="116" height="12" rx="2" fill="rgba(62,48,84,0.9)" stroke="rgba(210,190,155,0.22)" strokeWidth="1" />
      <rect x="42" y="218" width="116" height="3" rx="2" fill="rgba(255,255,255,0.05)" />
      <rect x="55" y="214" width="18" height="8" rx="2" fill="rgba(75,58,100,0.95)" stroke="rgba(210,190,155,0.25)" strokeWidth="1" />
      <rect x="127" y="214" width="18" height="8" rx="2" fill="rgba(75,58,100,0.95)" stroke="rgba(210,190,155,0.25)" strokeWidth="1" />

      {/* Slide on stage */}
      {isSlideLoaded && (
        <g className="loaded-slide">
          <rect x="58" y="214" width="84" height="18" rx="1" fill={`${slideColor}22`} stroke={slideColor} strokeWidth="1" opacity="0.9" />
          <rect x="68" y="217" width="18" height="12" rx="1" fill={`${slideColor}55`} />
          <line x1="59" y1="215.5" x2="141" y2="215.5" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
        </g>
      )}

      {/* Condenser */}
      <rect x="86" y="232" width="28" height="16" rx="2" fill="rgba(52,40,72,0.85)" stroke="rgba(210,190,155,0.18)" strokeWidth="1" />
      {isSlideLoaded && <ellipse cx="100" cy="240" rx="10" ry="4" fill="rgba(232,220,180,0.08)" className="condenser-glow" />}

      {/* Base */}
      <rect x="82" y="248" width="36" height="20" rx="3" fill="rgba(48,36,65,0.9)" stroke="rgba(210,190,155,0.18)" strokeWidth="1" />
      <path d="M 45 268 L 45 285 Q 45 295 55 295 L 145 295 Q 155 295 155 285 L 155 268 Z" fill="rgba(42,32,58,0.95)" stroke="rgba(210,190,155,0.2)" strokeWidth="1" />
      <path d="M 50 270 L 150 270" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
      <path d="M 45 280 Q 100 290 155 280" stroke="rgba(255,255,255,0.03)" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
