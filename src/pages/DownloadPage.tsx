import { usePageMeta } from "../hooks/usePageMeta";
import { DownloadSection } from "../components/DownloadSection";
import { HowItWorks } from "../components/HowItWorks";

export const DownloadPage = () => {
  usePageMeta("Download the app", "Download the Scuff app for iPhone and Android and book a technician who comes to you.", "/download");
  return (
    <>
      <DownloadSection standalone />
      <HowItWorks />
    </>
  );
};
