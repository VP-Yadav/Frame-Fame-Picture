import React, { useState } from "react";
import { contactInfo, socialLinks, sessionOptions } from "../data/siteData";
import { useScrollReveal } from "../hooks/useAnimations";

const WHATSAPP_NUMBER = "918097851342";

export default function Contact() {
  const [r1, v1] = useScrollReveal();
  const [r2, v2] = useScrollReveal();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    session: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    try {
      const msg = `Hi Frame Fame Picture! I'd like to enquire about a session.
- Name: ${form.name}
- Phone: ${form.phone}
- Email: ${form.email}
- Session: ${form.session}
- Message: ${form.message}`;

      const encodedMsg = encodeURIComponent(msg);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

      setSent(true);
      setForm({ name: "", phone: "", email: "", session: "", message: "" });
      setTimeout(() => setSent(false), 5000);

      // Direct redirect to WhatsApp
      window.location.href = whatsappUrl;
    } catch (err) {
      console.error("WhatsApp redirect error:", err);
      setError(true);
      setSending(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container contact-grid">
        <div className={`contact-info fade-in${v1 ? " visible" : ""}`} ref={r1}>
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">
            Let's Create <span className="highlight">Memories</span>
          </h2>
          <p>
            We'd love to hear from you! Sessions fill up fast, so don't wait too
            long.
          </p>
          <div className="contact-details">
            {contactInfo.map((c) => (
              <div className="contact-item" key={c.title}>
                <i className={`fas ${c.icon}`} />
                <div>
                  <h5>{c.title}</h5>
                  <p>{c.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="social-links">
            {socialLinks.map((l, i) => (
              <a href={l.url} key={i}>
                <i className={l.icon} />
              </a>
            ))}
          </div>
        </div>
        <div
          className={`contact-form-wrapper fade-in${v2 ? " visible" : ""}`}
          ref={r2}
        >
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="e.g. Priya Sharma"
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="priya@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Session Type</label>
              <select
                name="session"
                value={form.session}
                onChange={onChange}
                required
              >
                <option value="" disabled>
                  Choose a session…
                </option>
                {sessionOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Tell Us About Your Little One</label>
              <textarea
                name="message"
                rows="4"
                value={form.message}
                onChange={onChange}
                placeholder="Baby's name, age, any theme ideas…"
              />
            </div>
            {error && (
              <p
                style={{
                  color: "var(--coral)",
                  marginBottom: "0.5rem",
                  fontSize: "0.9rem",
                }}
              >
                <i className="fas fa-exclamation-circle" /> Something went
                wrong. Please try again or email us directly.
              </p>
            )}
            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={sent || sending}
              style={
                sent
                  ? { background: "var(--mint)", borderColor: "var(--mint)" }
                  : {}
              }
            >
              {sent ? (
                <>
                  <i className="fas fa-check" /> Sent! We'll be in touch.
                </>
              ) : sending ? (
                <>
                  <i className="fas fa-spinner fa-spin" /> Sending…
                </>
              ) : (
                <>
                  Send Enquiry <i className="fas fa-paper-plane" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
