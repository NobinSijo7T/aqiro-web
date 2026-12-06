"use client";

import { KageLandingPage } from "@/src/shaders/landing-pages/LandingPages";
import "@/src/shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <KageLandingPage
        headingFont="instrument-serif"
        bodyFont="archivo"
        headingWeight="400"
        bodyWeight="400"
        primaryColor="#CE5E3E"
        headingSize={46}
        bodySize={17}
        headingLetterSpacing={-0.012}
      />
    </div>
  );
}
