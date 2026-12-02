import { usePageMeta } from "../hooks/usePageMeta";
import { HowItWorks } from "../components/HowItWorks";
import { TrackingSection } from "../components/TrackingSection";
import { DownloadSection } from "../components/DownloadSection";

export const HowItWorksPage = () => {
  usePageMeta("How it works", "Choose a service, add your car, pick a time, pay up front, and a vetted technician comes to you. No technician found in 3 minutes means an automatic refund.", "/how-it-works");
  return (
    <>
      <HowItWorks standalone />
      <TrackingSection />
      <DownloadSection />
    </>
  );
};
