import { usePageMeta } from "../hooks/usePageMeta";
import { SafetySection } from "../components/SafetySection";
import { ReviewsSection } from "../components/ReviewsSection";
import { DownloadSection } from "../components/DownloadSection";

export const SafetyPage = () => {
  usePageMeta("Safety & trust", "Vetted and verified technicians, ratings and reviews, secure in-app payments and satisfaction protection on every Scuff job.", "/safety");
  return (
    <>
      <SafetySection standalone />
      <ReviewsSection />
      <DownloadSection />
    </>
  );
};
