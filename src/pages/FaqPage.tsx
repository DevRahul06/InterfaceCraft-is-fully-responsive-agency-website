import { usePageMeta } from "../hooks/usePageMeta";
import { JsonLd } from "../components/JsonLd";
import { faqs } from "../data/site";
import { FaqSection } from "../components/FaqSection";
import { DownloadSection } from "../components/DownloadSection";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export const FaqPage = () => {
  usePageMeta("FAQ", "Answers about booking, cancelling, refunds, rescheduling, service area and what to do if you are not home.", "/faq");
  return (
    <>
      <JsonLd id="faq" data={faqSchema} />
      <FaqSection standalone />
      <DownloadSection />
    </>
  );
};
