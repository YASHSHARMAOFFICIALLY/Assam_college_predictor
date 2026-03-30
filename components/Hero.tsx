// app/page.tsx  (Next.js 14 App Router)
// ──────────────────────────────────────────────────────────────────────────────
// OR if you're on Pages Router: pages/index.tsx
// ──────────────────────────────────────────────────────────────────────────────

import HeroSection from "@/components/HeroSection";

// If you want dark mode detection server-side via cookies or headers,
// pass isDark as a prop from here. Otherwise the component defaults to light.
export function Hero() {
  return (
    <main>
      <HeroSection
        visitorCount={7128}
        siteName="College-Predictor"
        isDark={true} // flip to true or wire to your theme provider
      />

      {/* Rest of your page sections */}
      {/* <FeaturesSection /> */}
      {/* <HowItWorksSection /> */}
    </main>
  );
}