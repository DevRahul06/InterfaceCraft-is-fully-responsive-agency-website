import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { sendLead } from "../lib/lead";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "Notify me when you reach my city" lead capture. */
export const NotifyForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!emailPattern.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (city.trim().length < 2) {
      setError("Tell us which city you are in.");
      return;
    }
    setError("");
    setSending(true);
    try {
      await sendLead("Notify me when Scuff reaches my city", { email, city });
      navigate("/contact/thanks");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="notify-form" onSubmit={submit} noValidate>
      <label>
        <span>Your city</span>
        <input value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" />
      </label>
      <label>
        <span>Email</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      </label>
      <button type="submit" className="cta-button" disabled={sending}>
        <Bell size={16} /> {sending ? "Sending…" : "Notify me"}
      </button>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
};
