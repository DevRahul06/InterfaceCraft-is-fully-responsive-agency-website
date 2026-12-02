import { usePageMeta } from "../hooks/usePageMeta";
import { QuoteForm } from "../components/QuoteForm";

export const QuotePage = () => {
  usePageMeta("Get a quote", "Choose a service, add your car and ZIP, and see the starting price. We email you a confirmed quote.", "/quote");
  return <QuoteForm />;
};
