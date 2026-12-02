import { usePageMeta } from "../hooks/usePageMeta";
import { PricingSection } from "../components/PricingSection";
import { DownloadSection } from "../components/DownloadSection";

export const PricingPage = () => {
  usePageMeta("Pricing", "Up-front pricing, paid in the app. Promo codes, automatic refunds and no surprises after the work starts.", "/pricing");
  return (
    <>
      <PricingSection standalone />
      <DownloadSection />
    </>
  );
};
