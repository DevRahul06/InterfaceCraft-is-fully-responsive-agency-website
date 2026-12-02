import { usePageMeta } from "../hooks/usePageMeta";
import { ContactForm } from "../components/ContactForm";

export const ContactPage = () => {
  usePageMeta("Contact", "Contact Scuff support by form or email, or chat with us in the app.", "/contact");
  return <ContactForm />;
};
