import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/Home";

// Everything except the home page is split into its own chunk.
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage").then((m) => ({ default: m.HowItWorksPage })));
const ServicesPage = lazy(() => import("./pages/ServicesPage").then((m) => ({ default: m.ServicesPage })));
const PricingPage = lazy(() => import("./pages/PricingPage").then((m) => ({ default: m.PricingPage })));
const FaqPage = lazy(() => import("./pages/FaqPage").then((m) => ({ default: m.FaqPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })));
const DownloadPage = lazy(() => import("./pages/DownloadPage").then((m) => ({ default: m.DownloadPage })));
const LegalPage = lazy(() => import("./pages/LegalPage").then((m) => ({ default: m.LegalPage })));
const ThanksPage = lazy(() => import("./pages/MessagePages").then((m) => ({ default: m.ThanksPage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const SafetyPage = lazy(() => import("./pages/SafetyPage").then((m) => ({ default: m.SafetyPage })));
const ServiceAreaPage = lazy(() => import("./pages/ServiceAreaPage").then((m) => ({ default: m.ServiceAreaPage })));
const QuotePage = lazy(() => import("./pages/QuotePage").then((m) => ({ default: m.QuotePage })));
const PartnersPage = lazy(() => import("./pages/PartnersPage").then((m) => ({ default: m.PartnersPage })));
const BlogPage = lazy(() => import("./pages/BlogPage").then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage").then((m) => ({ default: m.BlogPostPage })));
const NotFoundPage = lazy(() => import("./pages/MessagePages").then((m) => ({ default: m.NotFoundPage })));

const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="how-it-works" element={<HowItWorksPage />} />
      <Route path="services" element={<ServicesPage />} />
      <Route path="pricing" element={<PricingPage />} />
      <Route path="faq" element={<FaqPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="contact/thanks" element={<ThanksPage />} />
      <Route path="download" element={<DownloadPage />} />
      <Route path="legal/:policy" element={<LegalPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="safety" element={<SafetyPage />} />
      <Route path="service-area" element={<ServiceAreaPage />} />
      <Route path="quote" element={<QuotePage />} />
      <Route path="partners" element={<PartnersPage />} />
      <Route path="blog" element={<BlogPage />} />
      <Route path="blog/:slug" element={<BlogPostPage />} />
      <Route path="404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Route>
  </Routes>
);

export default App;
