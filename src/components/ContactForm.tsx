import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { site } from "../data/site";
import { sendLead } from "../lib/lead";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

type Fields = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const topics = ["Booking help", "Refund or cancellation", "Become a partner", "Something else"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values: Fields): Errors => {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(values.email)) errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
};

export const ContactForm = () => {
  const navigate = useNavigate();
  const [values, setValues] = useState<Fields>({ name: "", email: "", topic: topics[0], message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const update = (key: keyof Fields) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setFailed(false);
    setSending(true);
    try {
      await sendLead(`${values.topic} — ${site.name}`, {
        name: values.name,
        email: values.email,
        topic: values.topic,
        message: values.message,
      });
      navigate("/contact/thanks");
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="page-section" aria-labelledby="contact-title">
      <SectionHeading
        as="h1"
        eyebrow="Contact & support"
        title="We are here to *help*."
        lead="Questions about a booking, a refund or becoming a partner? Send us a message, or chat with us in the app."
      />
      <div className="contact-layout">
        <Reveal>
          <form className="contact-form" onSubmit={submit} noValidate>
            <label>
              <span>Name</span>
              <input value={values.name} onChange={update("name")} autoComplete="name" aria-invalid={!!errors.name} aria-describedby="err-name" />
              {errors.name && <em id="err-name" role="alert">{errors.name}</em>}
            </label>
            <label>
              <span>Email</span>
              <input type="email" value={values.email} onChange={update("email")} autoComplete="email" aria-invalid={!!errors.email} aria-describedby="err-email" />
              {errors.email && <em id="err-email" role="alert">{errors.email}</em>}
            </label>
            <label>
              <span>Topic</span>
              <select value={values.topic} onChange={update("topic")}>
                {topics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Message</span>
              <textarea rows={5} value={values.message} onChange={update("message")} aria-invalid={!!errors.message} aria-describedby="err-message" />
              {errors.message && <em id="err-message" role="alert">{errors.message}</em>}
            </label>
            {failed && <p className="form-error" role="alert">Something went wrong. Please try again, or email us directly.</p>}
            <button type="submit" className="cta-button" disabled={sending}>
              {sending ? "Sending…" : "Send message"} <Send size={16} />
            </button>
          </form>
        </Reveal>
        <Reveal delay={0.12}>
          <SpotlightCard className="support-card">
            <h2>Support</h2>
            <ul>
              <li>
                <Mail size={18} />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
              {site.contact.phone && (
                <li>
                  <Phone size={18} />
                  <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a>
                </li>
              )}
              {site.contact.hours && (
                <li>
                  <Clock size={18} />
                  <span>{site.contact.hours}</span>
                </li>
              )}
              <li>
                <MessageCircle size={18} />
                <span>Booked a service? Use in-app chat for the fastest help.</span>
              </li>
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
