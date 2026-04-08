import React, { useState, useEffect } from "react";
import { sessionOptions, popupImage } from "../data/siteData";

const WHATSAPP_NUMBER = "918097851342";

export default function Popup() {
  const [show, setShow] = useState(false);
  const [closing, setClosing] = useState(false);
  const [form, setForm] = useState({
    parentName: "",
    phone: "",
    childAge: "",
    session: "",
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("lw_popup")) return;
    const t = setTimeout(() => {
      setShow(true);
      document.body.style.overflow = "hidden";
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setClosing(true);
    setTimeout(() => {
      setShow(false);
      setClosing(false);
      document.body.style.overflow = "";
      sessionStorage.setItem("lw_popup", "1");
    }, 350);
  };

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const msg = `Hi Frame Fame Picture! I'd like to book a free consultation.
- Parent Name: ${form.parentName}
- Phone Number: ${form.phone}
- Child's Age: ${form.childAge}
- Session Type: ${form.session}`;

      const encodedMsg = encodeURIComponent(msg);
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

      setSent(true);
      close();

      // Direct redirect to WhatsApp
      window.location.href = whatsappUrl;
    } catch (err) {
      console.error("WhatsApp redirect error:", err);
      setSending(false);
    }
  };

  if (!show) return null;

  return (
    <div
      className={`popup-overlay${closing ? " popup-closing" : ""}`}
      onClick={close}
    >
      <div
        className={`popup-modal${closing ? " popup-modal-closing" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="popup-close" onClick={close}>
          <i className="fas fa-times" />
        </button>

        <div className="popup-visual">
          <div
            className="popup-visual-bg"
            style={{ backgroundImage: `url(${popupImage})` }}
          />
          <div className="popup-visual-overlay" />
          <div className="popup-visual-content">
            <span className="popup-badge"><i className="fas fa-camera" /> Limited Slots</span>
            <h3>Book Your Dream Session</h3>
            <p>
              Capture your little one's most precious moments before they grow
              up!
            </p>
            <div className="popup-highlights">
              {[
                ["fa-camera", "Professional Setup"],
                ["fa-images", "25+ Edited Photos"],
                ["fa-heart", "Kid-Friendly Studio"],
              ].map(([icon, text]) => (
                <div className="popup-highlight-item" key={text}>
                  <i className={`fas ${icon}`} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="popup-form-side">
          {!sent ? (
            <>
              <div className="popup-form-header">
                <p className="popup-form-label">Get Started Today</p>
                <h2>
                  Book a Free
                  <br />
                  Consultation
                </h2>
                <p className="popup-form-desc">
                  Fill in your details and we'll call you within 24 hours.
                </p>
              </div>
              <form className="popup-form" onSubmit={submit}>
                <div className="popup-form-group">
                  <label>Parent's Name</label>
                  <div className="popup-input-wrap">
                    <i className="fas fa-user" />
                    <input
                      name="parentName"
                      value={form.parentName}
                      onChange={onChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                </div>
                <div className="popup-form-group">
                  <label>Phone Number</label>
                  <div className="popup-input-wrap">
                    <i className="fas fa-phone" />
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
                <div className="popup-form-row">
                  <div className="popup-form-group">
                    <label>Child's Age</label>
                    <div className="popup-input-wrap">
                      <i className="fas fa-baby" />
                      <select
                        name="childAge"
                        value={form.childAge}
                        onChange={onChange}
                        required
                      >
                        <option value="" disabled>
                          Age
                        </option>
                        <option>0–3 months</option>
                        <option>3–6 months</option>
                        <option>6–12 months</option>
                        <option>1–2 years</option>
                        <option>2–5 years</option>
                        <option>5+ years</option>
                      </select>
                    </div>
                  </div>
                  <div className="popup-form-group">
                    <label>Session Type</label>
                    <div className="popup-input-wrap">
                      <i className="fas fa-camera-retro" />
                      <select
                        name="session"
                        value={form.session}
                        onChange={onChange}
                        required
                      >
                        <option value="" disabled>
                          Select
                        </option>
                        {sessionOptions.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  className="popup-submit-btn"
                  disabled={sending}
                >
                  {sending ? (
                    "Sending..."
                  ) : (
                    <>
                      Book Free Consultation{" "}
                      <i className="fas fa-arrow-right" />
                    </>
                  )}
                </button>
                <p className="popup-disclaimer">
                  <i className="fas fa-lock" /> No spam. No obligations. 100%
                  free.
                </p>
              </form>
            </>
          ) : (
            <div className="popup-success">
              <div className="popup-success-icon">
                <i className="fas fa-check-circle" />
              </div>
              <h3>Thank You! 🎉</h3>
              <p>
                Our team will call you within 24 hours to plan the perfect
                session.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
