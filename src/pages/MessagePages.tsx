import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, SearchX } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";

type MessageProps = { icon: React.ReactNode; title: string; body: string; action: string; to: string };

const Message = ({ icon, title, body, action, to }: MessageProps) => (
  <section className="page-section message-page">
    <motion.div
      className="message-icon"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {icon}
    </motion.div>
    <h1 className="section-title">{title}</h1>
    <p className="section-lead">{body}</p>
    <Link className="cta-button" to={to}>
      {action} <ArrowRight size={16} />
    </Link>
  </section>
);

export const ThanksPage = () => {
  usePageMeta("Thank you", "Thanks for contacting Scuff.", "/contact/thanks");
  return (
    <Message
      icon={<CheckCircle2 size={44} />}
      title="Thank you. We got your message."
      body="Our team will reply by email. For an active booking, chat with your technician or support in the app."
      action="Back to home"
      to="/"
    />
  );
};

export const NotFoundPage = () => {
  usePageMeta("Page not found", "This page does not exist.", "/404");
  return (
    <Message
      icon={<SearchX size={44} />}
      title="That page took a wrong turn."
      body="The page you are looking for does not exist or has moved."
      action="Back to home"
      to="/"
    />
  );
};
