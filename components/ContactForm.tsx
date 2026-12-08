"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Loader2, Send } from "lucide-react";
import { services } from "@/data/services";
import { portfolio } from "@/data/portfolio";

type Status = "idle" | "sending" | "sent" | "error" | "fallback";
const MAX = 2000;

export default function ContactForm() {
  const pre = useSearchParams().get("service") ?? "";
  const options = [...services.map((s) => s.title), "Something else"];
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [len, setLen] = useState(0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? "").trim(),
      website: String(fd.get("website") ?? ""),
    };
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        setLen(0);
        return;
      }
      if (res.status === 503) {
        // Email service not set up yet: open the visitor's email app with the message ready.
        const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
        window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent("Portfolio message: " + (data.service || "General"))}&body=${encodeURIComponent(body)}`;
        setStatus("fallback");
        return;
      }
      const j = await res.json().catch(() => ({}));
      setError(
        j.error === "rate_limited"
          ? "You have sent several messages already. Please try again in a few minutes."
          : j.message ||
              "Something went wrong. Please try again, or reach me on WhatsApp or email.",
      );
      setStatus("error");
    } catch {
      setError("Network problem. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="x-card cform sent" role="status">
        <svg
          className="tick"
          viewBox="0 0 84 84"
          fill="none"
          stroke="#34e39a"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="42" cy="42" r="38" />
          <path d="M26 43l11 11 21-23" />
        </svg>
        <h2>Message sent!</h2>
        <p>
          Thank you for reaching out. I will read your message and reply to you
          by email as soon as I can.
        </p>
        <button
          className="x-btn ghost"
          type="button"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="x-card cform" onSubmit={onSubmit} noValidate={false}>
      <h2>Send me a message</h2>
      <p className="sub">
        Tell me about your project or idea. I usually reply within a day or two.
      </p>
      <div className="two">
        <div className="fld">
          <label htmlFor="cf-name">Your name</label>
          <input
            id="cf-name"
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Your full name"
          />
        </div>
        <div className="fld">
          <label htmlFor="cf-email">Your email</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div className="fld">
        <label htmlFor="cf-service">I am interested in</label>
        <select
          id="cf-service"
          name="service"
          defaultValue={options.includes(pre) ? pre : ""}
        >
          <option value="">Choose a service (optional)</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <div className="fld">
        <label htmlFor="cf-message">
          Your message{" "}
          <small>
            {len}/{MAX}
          </small>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          minLength={10}
          maxLength={MAX}
          rows={6}
          placeholder="Tell me what you would like to build, your timeline and any ideas you have."
          onChange={(e) => setLen(e.target.value.length)}
        />
      </div>
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button
        className="x-btn primary"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <>
            <Loader2 size={17} className="spin" /> Sending…
          </>
        ) : (
          <>
            Send message <Send size={16} />
          </>
        )}
      </button>
      <div aria-live="polite">
        {status === "error" && (
          <p className="cmsg err">
            <AlertCircle size={18} /> {error}
          </p>
        )}
        {status === "fallback" && (
          <p className="cmsg info">
            Your email app should open with the message ready. If it did not,
            email me directly at {portfolio.email}.
          </p>
        )}
      </div>
    </form>
  );
}
