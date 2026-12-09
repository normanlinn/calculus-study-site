"use client";
import { MotionConfig } from "motion/react";
import AuthProvider from "./AuthProvider";
import SmoothScroll from "./SmoothScroll";
import Spotlight from "./Spotlight";
import BackToTop from "./BackToTop";

// Honors the viewer's "reduce motion" setting for every animation.
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>{children}</AuthProvider>
      <Spotlight />
      <SmoothScroll />
      <BackToTop />
    </MotionConfig>
  );
}
