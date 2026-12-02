"use client";

import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  Mail,
  MessageSquare,
  Send,
  User,
} from "lucide-react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus =
  | { type: "success"; message: string }
  | { type: "error"; message: string }
  | null;

const initialForm: FormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const MAX_LENGTHS = {
  name: 80,
  email: 254,
  subject: 120,
  message: 1000,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBMISSION_COOLDOWN = 10_000;

function validateForm(values: FormData): FormErrors {
  const errors: FormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = "Please enter at least 2 characters.";
  } else if (name.length > MAX_LENGTHS.name) {
    errors.name = "Name is too long.";
  }

  if (!EMAIL_REGEX.test(email) || email.length > MAX_LENGTHS.email) {
    errors.email = "Please enter a valid email address.";
  }

  if (subject.length < 3) {
    errors.subject = "Please enter a meaningful subject.";
  } else if (subject.length > MAX_LENGTHS.subject) {
    errors.subject = "Subject is too long.";
  }

  if (message.length < 10) {
    errors.message = "Message must contain at least 10 characters.";
  } else if (message.length > MAX_LENGTHS.message) {
    errors.message = "Message cannot exceed 1000 characters.";
  }

  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const lastAttemptRef = useRef(0);

  const updateField = (field: keyof FormData, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (field !== "website") {
      setErrors((previous) => ({
        ...previous,
        [field]: undefined,
      }));
    }

    setStatus(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    // Honeypot: legitimate visitors should leave this field empty.
    if (form.website.trim()) {
      setForm(initialForm);
      setStatus({
        type: "success",
        message: "Your message has been submitted successfully.",
      });
      return;
    }

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields.",
      });
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is incomplete.");

      setStatus({
        type: "error",
        message:
          "The contact service is temporarily unavailable. Please try again later.",
      });
      return;
    }

    const now = Date.now();
    const timeSinceLastAttempt = now - lastAttemptRef.current;

    if (timeSinceLastAttempt < SUBMISSION_COOLDOWN) {
      const remainingSeconds = Math.ceil(
        (SUBMISSION_COOLDOWN - timeSinceLastAttempt) / 1000,
      );

      setStatus({
        type: "error",
        message: `Please wait ${remainingSeconds} seconds before sending another message.`,
      });
      return;
    }

    lastAttemptRef.current = now;
    setIsSubmitting(true);
    setStatus(null);

    try {
      const templateParams = {
        from_name: form.name.trim(),
        from_email: form.email.trim(),
        reply_to: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        submitted_at: new Date().toLocaleString(),
      };

      await emailjs.send(serviceId, templateId, templateParams, {
        publicKey,
        blockHeadless: true,
        limitRate: {
          id: "portfolio-contact-form",
          throttle: SUBMISSION_COOLDOWN,
        },
      });

      setForm(initialForm);
      setErrors({});

      setStatus({
        type: "success",
        message:
          "Your message has been sent successfully. I'll get back to you soon!",
      });
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      setStatus({
        type: "error",
        message:
          "Unable to send your message right now. Please try again later or contact me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#080D18] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass =
    "mb-2 block text-xs font-semibold tracking-wide text-slate-300";

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101C30]/80 p-5 shadow-2xl shadow-black/10 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/10 blur-[90px]" />

      <div className="relative z-10">
        <div className="mb-8">
          <span className="text-xs font-semibold tracking-[0.2em] text-blue-400">
            SEND A MESSAGE
          </span>

          <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Let&apos;s start a conversation.
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Have a project idea, collaboration opportunity, or just want to
            connect? Send me a message.
          </p>
        </div>

        {/* Honeypot spam protection */}
        <div
          className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Name */}
          <div>
            <label htmlFor="contact-name" className={labelClass}>
              Your Name
            </label>

            <div className="relative">
              <User
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="John Doe"
                maxLength={MAX_LENGTHS.name}
                disabled={isSubmitting}
                className={inputClass}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "contact-name-error" : undefined
                }
                required
              />
            </div>

            {errors.name && (
              <p id="contact-name-error" className="mt-2 text-xs text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="john@example.com"
                maxLength={MAX_LENGTHS.email}
                disabled={isSubmitting}
                className={inputClass}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                required
              />
            </div>

            {errors.email && (
              <p id="contact-email-error" className="mt-2 text-xs text-red-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div className="mt-5">
          <label htmlFor="contact-subject" className={labelClass}>
            Subject
          </label>

          <div className="relative">
            <MessageSquare
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={(event) => updateField("subject", event.target.value)}
              placeholder="Project collaboration"
              maxLength={MAX_LENGTHS.subject}
              disabled={isSubmitting}
              className={inputClass}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "contact-subject-error" : undefined
              }
              required
            />
          </div>

          {errors.subject && (
            <p id="contact-subject-error" className="mt-2 text-xs text-red-400">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="contact-message"
              className={labelClass.replace("mb-2 ", "")}
            >
              Your Message
            </label>

            <span className="text-[10px] text-slate-500">
              {form.message.length}/{MAX_LENGTHS.message}
            </span>
          </div>

          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Tell me about your idea..."
            rows={5}
            maxLength={MAX_LENGTHS.message}
            disabled={isSubmitting}
            className="w-full resize-none rounded-xl border border-white/10 bg-[#080D18] px-4 py-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-blue-400/50 focus:ring-2 focus:ring-blue-400/10 disabled:cursor-not-allowed disabled:opacity-60"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            required
          />

          {errors.message && (
            <p id="contact-message-error" className="mt-2 text-xs text-red-400">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submission status */}
        <AnimatePresence mode="wait">
          {status && (
            <motion.div
              key={`${status.type}-${status.message}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              role="status"
              aria-live="polite"
              className={`mt-5 flex items-start gap-3 rounded-xl border p-4 ${
                status.type === "success"
                  ? "border-emerald-400/20 bg-emerald-400/5"
                  : "border-red-400/20 bg-red-400/5"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-emerald-400"
                />
              ) : (
                <AlertCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-red-400"
                />
              )}

              <p
                className={`text-xs leading-6 ${
                  status.type === "success"
                    ? "text-emerald-300"
                    : "text-red-300"
                }`}
              >
                {status.message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              Send Message
              <Send
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </>
          )}
        </button>

        <p className="mt-4 text-center text-[10px] leading-5 text-slate-500">
          Your information will only be used to respond to your inquiry.
        </p>
      </div>
    </motion.form>
  );
}
