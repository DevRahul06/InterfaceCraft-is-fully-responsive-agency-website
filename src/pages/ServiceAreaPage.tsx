import { usePageMeta } from "../hooks/usePageMeta";
import { ServiceAreaSection } from "../components/ServiceAreaSection";

export const ServiceAreaPage = () => {
  usePageMeta("Service area", "See where Scuff technicians work, and get notified when we reach your city.", "/service-area");
  return <ServiceAreaSection />;
};
