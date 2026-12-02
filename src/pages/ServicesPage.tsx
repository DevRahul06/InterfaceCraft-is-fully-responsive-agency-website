import { usePageMeta } from "../hooks/usePageMeta";
import { ServicesCatalog } from "../components/ServicesSection";
import { VehicleHelp } from "../components/VehicleHelp";
import { DownloadSection } from "../components/DownloadSection";

export const ServicesPage = () => {
  usePageMeta("Services", "Wheel repair, windshield, scratch repair, car wash, window tint and tire services, all done at your location. See what is included and the starting price.", "/services");
  return (
    <>
      <ServicesCatalog />
      <VehicleHelp />
      <DownloadSection />
    </>
  );
};
