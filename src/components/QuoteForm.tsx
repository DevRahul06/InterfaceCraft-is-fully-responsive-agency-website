import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Send } from "lucide-react";
import { catalog } from "../data/site";
import { sendLead } from "../lib/lead";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const zipPattern = /^[A-Za-z0-9 -]{3,10}$/;

const options = catalog.flatMap((category) =>
  category.items.map((item) => ({ key: `${category.slug}:${item.name}`, category: category.name, item })),
);

export const QuoteForm = () => {
  const navigate = useNavigate();
  const [serviceKey, setServiceKey] = useState(options[0].key);
  const [car, setCar] = useState("");
  const [zip, setZip] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const selected = useMemo(() => options.find((option) => option.key === serviceKey) ?? options[0], [serviceKey]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found: Record<string, string> = {};
    if (car.trim().length < 3) found.car = "Add your car's make, model and year.";
    if (!zipPattern.test(zip)) found.zip = "Enter your ZIP or postal code.";
    if (!emailPattern.test(email)) found.email = "Enter a valid email address.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setFailed(false);
    setSending(true);
    try {
      await sendLead("Quote request", {
        service: `${selected.category} · ${selected.item.name}`,
        startingFrom: `$${selected.item.from.toFixed(2)}`,
        car,
        zip,
        email,
      });
      navigate("/contact/thanks");
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="page-section" aria-labelledby="quote-title">
      <SectionHeading
        as="h1"
        eyebrow="Get a quote"
        title="See the price *before you book*."
        lead="Pick a service to see its starting price. Add your car and ZIP and we will email you a confirmed quote."
      />
      <div className="contact-layout">
        <Reveal>
          <form className="contact-form" onSubmit={submit} noValidate>
            <label>
              <span>Service</span>
              <select value={serviceKey} onChange={(e) => setServiceKey(e.target.value)}>
                {catalog.map((category) => (
                  <optgroup key={category.slug} label={category.name}>
                    {category.items.map((item) => (
                      <option key={item.name} value={`${category.slug}:${item.name}`}>
                        {item.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label>
              <span>Your car</span>
              <input value={car} onChange={(e) => setCar(e.target.value)} placeholder="e.g. Honda Civic 2021" aria-invalid={!!errors.car} />
              {errors.car && <em role="alert">{errors.car}</em>}
            </label>
            <label>
              <span>ZIP / postal code</span>
              <input value={zip} onChange={(e) => setZip(e.target.value)} autoComplete="postal-code" aria-invalid={!!errors.zip} />
              {errors.zip && <em role="alert">{errors.zip}</em>}
            </label>
            <label>
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={!!errors.email} />
              {errors.email && <em role="alert">{errors.email}</em>}
            </label>
            {failed && <p className="form-error" role="alert">Something went wrong. Please try again.</p>}
            <button type="submit" className="cta-button" disabled={sending}>
              {sending ? "Sending…" : "Email me my quote"} <Send size={16} />
            </button>
          </form>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="estimate" aria-live="polite">
            <span className="receipt-tag">ESTIMATE</span>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.key}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h2>{selected.item.name}</h2>
                <p className="estimate-price">
                  <small>from</small> ${selected.item.from.toFixed(2)}
                </p>
                <p className="estimate-meta">
                  <Clock size={14} /> {selected.item.duration}
                </p>
                <p className="estimate-note">
                  Starting price. The final price for your car is shown in the app before you pay.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
