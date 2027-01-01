import { useState } from "react";
import { apiRequest } from "../api";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setBusy(true);

    try {
      const result = await apiRequest("/contact", "POST", formData);
      setSuccess(result.message);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err.message || "Could not send the message.");
    }

    setBusy(false);
  }

  return (
    <main className="contact-page">
      <h1>Contact Us</h1>
      <p>Have a suggestion for MC Golden Era? Send us a message!</p>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} minLength="2" maxLength="80" required />
        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} maxLength="100" required />
        <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} minLength="3" maxLength="140" required />
        <textarea name="message" placeholder="Write your message..." value={formData.message} onChange={handleChange} minLength="10" maxLength="3000" required />
        <button type="submit" disabled={busy}>{busy ? "Sending..." : "Send Message"}</button>
        {error && <p className="error-message" role="alert">{error}</p>}
        {success && <p className="success-message" role="status">{success}</p>}
      </form>
    </main>
  );
}

export default Contact;
