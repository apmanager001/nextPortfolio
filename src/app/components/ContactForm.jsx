"use client";
import React, { useEffect, useRef, useState } from "react";
import { Mail, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

const initialState = { name: "", email: "", message: "" };
const siteKey = process.env.NEXT_PUBLIC_CF_TURNSTILE_SITE_KEY;

const ContactForm = () => {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: "success" | "error", message: string }
  const [isTurnstileReady, setIsTurnstileReady] = useState(false);
  const widgetRef = useRef(null);
  const widgetIdRef = useRef(null);
  const tokenRef = useRef("");
  const resolveRef = useRef();
  const rejectRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return "Please fill in all required fields.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      return "Message should be at least 10 characters.";
    }
    return null;
  };

  const setTurnstileToken = (token) => {
    tokenRef.current = token;
    if (resolveRef.current) {
      resolveRef.current(token);
      resolveRef.current = undefined;
      rejectRef.current = undefined;
    }
  };

  const handleTurnstileError = (message = "Turnstile verification failed.") => {
    if (rejectRef.current) {
      rejectRef.current(new Error(message));
      resolveRef.current = undefined;
      rejectRef.current = undefined;
    }
  };

  const createWidget = () => {
    if (
      !siteKey ||
      !window.turnstile ||
      !widgetRef.current ||
      widgetIdRef.current !== null
    ) {
      return;
    }

    widgetIdRef.current = window.turnstile.render(widgetRef.current, {
      sitekey: siteKey,
      size: "invisible",
      callback: setTurnstileToken,
      "error-callback": () =>
        handleTurnstileError("Turnstile could not complete verification."),
      "expired-callback": () =>
        handleTurnstileError("Turnstile token expired."),
    });
    setIsTurnstileReady(true);
  };

  useEffect(() => {
    if (!siteKey) {
      console.warn("Cloudflare Turnstile site key is not configured.");
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]',
    );

    if (existingScript) {
      if (window.turnstile) {
        createWidget();
      } else {
        existingScript.addEventListener("load", createWidget, { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.addEventListener("load", createWidget, { once: true });
    document.head.appendChild(script);

    return () => {
      script.removeEventListener("load", createWidget);
    };
  }, []);

  const executeTurnstile = async () => {
    if (!siteKey) {
      throw new Error("Turnstile is not configured.");
    }
    if (!window.turnstile || widgetIdRef.current === null) {
      throw new Error("Turnstile is not ready. Please refresh the page.");
    }

    tokenRef.current = "";

    const token = await new Promise((resolve, reject) => {
      resolveRef.current = resolve;
      rejectRef.current = reject;
      window.turnstile.reset(widgetIdRef.current);
      window.turnstile.execute(widgetIdRef.current);
    });

    if (!token) {
      throw new Error("Turnstile validation failed. Please try again.");
    }

    return token;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    const error = validate();
    if (error) {
      setStatus({ type: "error", message: error });
      return;
    }

    try {
      setLoading(true);
      const token = await executeTurnstile();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, cfTurnstileResponse: token }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || "Failed to submit form");
      }

      setStatus({
        type: "success",
        message: "Thanks! I\'ll get back to you soon.",
      });
      setForm(initialState);
      tokenRef.current = "";
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err?.message || "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Name<span className="text-[#cfff04]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="input input-bordered w-full bg-base-100/80"
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email<span className="text-[#cfff04]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="input input-bordered w-full bg-base-100/80"
            autoComplete="email"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1">
          Message<span className="text-[#cfff04]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          value={form.message}
          onChange={handleChange}
          className="textarea textarea-bordered w-full min-h-32 bg-base-100/80"
        />
      </div>
      <div ref={widgetRef} className="hidden" />
      {status && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm ${
            status.type === "success"
              ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-200"
              : "border-red-500/60 bg-red-500/10 text-red-200"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          <p>{status.message}</p>
        </div>
      )}
      {!siteKey ? (
        <p className="text-xs text-red-300">
          Cloudflare Turnstile is not configured. Form submission is disabled.
        </p>
      ) : !isTurnstileReady ? (
        <p className="text-xs text-base-content/70">Loading verification...</p>
      ) : null}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <button
          type="submit"
          disabled={loading || !siteKey || !isTurnstileReady}
          className="btn rounded-full border-none bg-gradient-to-r from-[#cfff04] to-[#00ff88] text-black shadow-[0_0_28px_rgba(207,255,4,0.6)] hover:from-[#cfff04] hover:to-[#ff6b35] disabled:opacity-60 p-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Mail className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
        <p className="text-xs text-base-content/60">
          Or email me directly at
          <span className="ml-1 font-medium text-[#cfff04]">
            contact@robertfoley.us
          </span>
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
