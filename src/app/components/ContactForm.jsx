"use client";
import React, { useState } from "react";
import { Mail, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

const initialState = { name: "", email: "", message: "" };

const ContactForm = () => {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: "success" | "error", message: string }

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to submit form");
      }

      setStatus({
        type: "success",
        message: "Thanks! I\'ll get back to you soon.",
      });
      setForm(initialState);
    } catch (err) {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again later.",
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
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <button
          type="submit"
          disabled={loading}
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
