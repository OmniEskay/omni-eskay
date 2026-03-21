import { useState } from "react";
import Button from "../components/ui/Button";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email format.";
    }

    if (!form.message.trim())
      newErrors.message = "Message cannot be empty.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    if (!validate()) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setApiError(data.message || "Something went wrong.");
        return;
      }

      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setApiError("Failed to send message. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="relative py-24 px-6">
      <div className="absolute inset-0 bg-nebula-glow opacity-30 pointer-events-none" />

      <div className="relative max-w-xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">
          Contact <span className="text-gold">Me</span>
        </h1>

        <p className="text-gray-300 mb-10">
          Have a project, idea, or security-focused collaboration in mind?
          Send a message — clean, professional, and confidential.
        </p>

        {submitted && (
          <div className="mb-6 p-4 rounded bg-green-900/30 border border-green-700 text-sm">
            Message sent successfully. I’ll get back to you soon.
          </div>
        )}

        {apiError && (
          <div className="mb-6 p-4 rounded bg-red-900/30 border border-red-700 text-sm text-red-300">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10
                focus:outline-none focus:ring-2 focus:ring-gold"
            />
            {errors.name && (
              <p className="text-xs text-red-400 mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10
                focus:outline-none focus:ring-2 focus:ring-gold"
            />
            {errors.email && (
              <p className="text-xs text-red-400 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-1">Message</label>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10
                focus:outline-none focus:ring-2 focus:ring-gold resize-none"
            />
            {errors.message && (
              <p className="text-xs text-red-400 mt-1">{errors.message}</p>
            )}
          </div>

          <Button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </section>
  );
}
