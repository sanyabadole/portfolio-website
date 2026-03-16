"use client";

/**
 * Lenis, fixed background + spotlight, loading, scroll animations, cursor.
 */

import { LenisProvider } from "@/lib/scroll-context";
import { CustomCursorProvider } from "@/components/effects/CustomCursor";
import { FixedBackground } from "@/components/effects/FixedBackground";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { ScrollAnimations } from "@/components/effects/ScrollAnimations";
import { LenisScrollToHash } from "@/components/effects/LenisScrollToHash";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LenisProvider>
      <FixedBackground />
      <LoadingScreen />
      <ScrollAnimations />
      <LenisScrollToHash />
      <CustomCursorProvider>
        {children}
      </CustomCursorProvider>
    </LenisProvider>
  );
}
