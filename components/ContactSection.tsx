"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Loader2,
  Mail,
  RefreshCw,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_INFO, PERSONAL_INFO } from "@/data/portfolio";

const CLIENT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [otp, setOtp] = useState("");
  const [otpToken, setOtpToken] = useState("");
  const [otpSentTo, setOtpSentTo] = useState("");
  const [sendingOtp, setSendingOtp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const otpInputRef = useRef<HTMLInputElement>(null);

  const isOtpReadyForCurrentEmail =
    Boolean(otpToken) && otpSentTo === email.trim().toLowerCase();

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = PERSONAL_INFO.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }

  async function requestOtp() {
    const trimmedEmail = email.trim();
    setError("");
    setInfo("");
    setSubmitted(false);

    if (!trimmedEmail || !CLIENT_EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSendingOtp(true);
    try {
      const response = await fetch("/api/contact/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: trimmedEmail,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        otpToken?: string;
        error?: string;
        retryAfterSeconds?: number;
      };

      if (!response.ok || !data.ok) {
        if (typeof data.retryAfterSeconds === "number" && data.retryAfterSeconds > 0) {
          setResendCooldown(data.retryAfterSeconds);
        }
        setError(
          data.error ||
            "Failed to send verification code. Please check your email address."
        );
        return;
      }

      setOtpToken(data.otpToken || "");
      setOtpSentTo(trimmedEmail.toLowerCase());
      setOtp("");
      setResendCooldown(60);
      setInfo(
        `We sent a 6-digit verification code to ${trimmedEmail}. Enter it below to send your message.`
      );
      window.setTimeout(() => otpInputRef.current?.focus(), 50);
    } catch {
      setError(
        "Network error while sending verification code. Please try again."
      );
    } finally {
      setSendingOtp(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    if (!CLIENT_EMAIL_REGEX.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Step 1: Send 6-digit OTP first if email hasn't been sent a code yet
    if (!isOtpReadyForCurrentEmail) {
      await requestOtp();
      return;
    }

    // Step 2: Verify 6-digit OTP and send the message
    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Please enter the 6-digit verification code sent to your email.");
      otpInputRef.current?.focus();
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
          otp: otp.trim(),
          otpToken,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Failed to send message. Please try again or copy the email address."
        );
        return;
      }

      setSubmitted(true);
      setInfo("");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setOtp("");
      setOtpToken("");
      setOtpSentTo("");
      setResendCooldown(0);
    } catch {
      setError(
        "Network error while sending message. Please try again or copy the email address."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24"
    >
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-400">
          04 // Contact
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {CONTACT_INFO.heading}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {CONTACT_INFO.subheading}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Direct Contact & Social Links */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md lg:col-span-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Direct Email
            </p>
            <div className="mt-3 flex items-center gap-2.5 text-slate-100">
              <Mail
                className="h-4 w-4 shrink-0 text-cyan-400"
                aria-hidden="true"
              />
              <span className="break-all font-mono text-sm">
                {PERSONAL_INFO.email}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                copied
                  ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-300"
                  : "border-cyan-400/35 bg-cyan-400/10 text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-400/20 hover:text-white"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="border-t border-white/10 pt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Connect Online
            </p>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-cyan-400/40 hover:bg-slate-900 hover:text-white"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md lg:col-span-3"
        >
          {/* Honeypot field for spam protection */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Jane Doe"
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/50"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Email
                </label>
                {!isOtpReadyForCurrentEmail && (
                  <button
                    type="button"
                    onClick={requestOtp}
                    disabled={sendingOtp || sending || !email.trim()}
                    className="font-mono text-[11px] font-medium text-cyan-400 transition-colors hover:text-cyan-300 disabled:cursor-not-allowed disabled:text-slate-600"
                  >
                    {sendingOtp ? "Sending code..." : "Send code"}
                  </button>
                )}
              </div>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  const nextEmail = e.target.value;
                  setEmail(nextEmail);
                  if (submitted) setSubmitted(false);
                  if (
                    otpSentTo &&
                    nextEmail.trim().toLowerCase() !== otpSentTo
                  ) {
                    setOtpToken("");
                    setOtpSentTo("");
                    setOtp("");
                    setInfo("");
                  }
                }}
                placeholder="jane@company.com"
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/50"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-message"
              className="block font-mono text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Tell me about your role, project, or collaboration idea..."
              className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/50"
            />
          </div>

          {/* 6-Digit Email Verification Code Step */}
          {isOtpReadyForCurrentEmail && (
            <div className="mt-5 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.06] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="contact-otp"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>6-Digit Verification Code</span>
                </label>

                <button
                  type="button"
                  onClick={requestOtp}
                  disabled={sendingOtp || resendCooldown > 0 || sending}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 transition-colors hover:text-cyan-200 disabled:cursor-not-allowed disabled:text-slate-500"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${sendingOtp ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  <span>
                    {sendingOtp
                      ? "Sending..."
                      : resendCooldown > 0
                        ? `Resend in ${resendCooldown}s`
                        : "Resend code"}
                  </span>
                </button>
              </div>

              <p className="mt-1.5 text-xs text-slate-300">
                Enter the 6-digit code sent to{" "}
                <span className="font-mono text-cyan-200">{otpSentTo}</span>{" "}
                (expires in 10 minutes; check spam if not visible).
              </p>

              <input
                ref={otpInputRef}
                id="contact-otp"
                name="otp"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 6);
                  setOtp(digitsOnly);
                  if (error) setError("");
                }}
                placeholder="000000"
                className="mt-3 w-full rounded-xl border border-cyan-400/35 bg-slate-950/85 px-4 py-2.5 text-center font-mono text-lg font-semibold tracking-[0.5em] text-white placeholder-slate-600 outline-none transition-colors focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 sm:w-56"
              />
            </div>
          )}

          {info && !error && !submitted && (
            <p
              role="status"
              className="mt-4 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs text-cyan-200"
            >
              {info}
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-300"
            >
              {error}
            </p>
          )}

          {submitted && (
            <p
              role="status"
              className="mt-4 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-2 text-xs text-emerald-300"
            >
              Email verified &amp; message sent successfully! Thank you for
              reaching out — I&apos;ll get back to you soon.
            </p>
          )}

          <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-cyan-400/80"
                aria-hidden="true"
              />
              <span>
                {isOtpReadyForCurrentEmail
                  ? "Enter your 6-digit code to verify and send."
                  : "Email verified via a quick 6-digit code before sending."}
              </span>
            </p>

            <button
              type="submit"
              disabled={sending || sendingOtp}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.22)] transition-all hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
            >
              {sendingOtp ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending Code...</span>
                </>
              ) : sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Verifying &amp; Sending...</span>
                </>
              ) : isOtpReadyForCurrentEmail ? (
                <>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Verify &amp; Send</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
