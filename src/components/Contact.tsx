"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MessageCircle,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import { notify } from "@/components/ToastNotify";

export interface ContactSelectOption {
  value: string;
  label: string;
}

export interface ContactProps {
  t?: {
    email?: string;
    whatsapp?: string;
    location?: string;
    timezone?: string;
    availability?: string;
    responseTime?: string;
    formTitle?: string;
    greeting?: string;
    badge?: string;
    title?: string;
    subtitle?: string;
    tabs?: {
      consulting?: string;
      general?: string;
    };
    labels?: {
      name?: string;
      email?: string;
      company?: string;
      topic?: string;
      budget?: string;
      timeline?: string;
      message?: string;
      submit?: string;
      whatsapp?: string;
      copyEmail?: string;
      copied?: string;
      chatWhatsapp?: string;
    };
    placeholders?: {
      name?: string;
      email?: string;
      company?: string;
      topic?: string;
      message?: string;
    };
    budgetOptions?: ContactSelectOption[];
    timelineOptions?: ContactSelectOption[];
    submittedNotice?: string;
  };
}

type InquiryType = "consulting" | "general";

const DEFAULT_BUDGET_OPTIONS: ContactSelectOption[] = [
  { value: "Not yet defined", label: "Not yet defined" },
  { value: "< $1,500", label: "< $1,500" },
  { value: "$1,500 – $3,500", label: "$1,500 – $3,500" },
  { value: "$3,500 – $7,500", label: "$3,500 – $7,500" },
  { value: "> $7,000", label: "> $7,000" },
];

const DEFAULT_TIMELINE_OPTIONS: ContactSelectOption[] = [
  { value: "Immediate (< 2 weeks)", label: "Immediate (< 2 weeks)" },
  { value: "1 month", label: "1 month" },
  { value: "1 – 3 months", label: "1 – 3 months" },
  { value: "Flexible", label: "Flexible" },
];

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  company: "",
  topic: "",
  budget: "Not yet defined",
  timeline: "Immediate (< 2 weeks)",
  message: "",
};

export function Contact({ t }: ContactProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>("consulting");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const emailAddress = t?.email ?? "dhymasnandayusuf@gmail.com";
  const whatsappNumber = t?.whatsapp ?? "+62 859-2539-5074";
  const whatsappClean = whatsappNumber.replace(/[^0-9]/g, "");

  const budgetOptions = t?.budgetOptions?.length
    ? t.budgetOptions
    : DEFAULT_BUDGET_OPTIONS;
  const timelineOptions = t?.timelineOptions?.length
    ? t.timelineOptions
    : DEFAULT_TIMELINE_OPTIONS;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      await notify.error("Gagal menyalin alamat email.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const payload =
        inquiryType === "general"
          ? {
              inquiry_type: "general",
              name: formData.name.trim(),
              email: formData.email.trim(),
              subject: "General Inquiry",
              message: formData.message.trim(),
            }
          : {
              inquiry_type: "consulting",
              name: formData.name.trim(),
              email: formData.email.trim(),
              company: formData.company.trim(),
              subject: formData.topic.trim() || "Consulting / Project",
              budget: formData.budget,
              timeline: formData.timeline,
              message: formData.message.trim(),
            };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const rawText = await res.text();
      let data: { error?: string; message?: string } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as { error?: string; message?: string };
        } catch {
          data = { error: `Respons server tidak valid (HTTP ${res.status}).` };
        }
      }

      if (!res.ok) {
        await notify.error(data.error || `Validasi gagal (HTTP ${res.status}).`);
        return;
      }

      // Reset seluruh state form & paksa remount field agar autofill/browser state ikut bersih
      setFormData({
        ...INITIAL_FORM_DATA,
        budget: budgetOptions[0]?.value ?? INITIAL_FORM_DATA.budget,
        timeline: timelineOptions[0]?.value ?? INITIAL_FORM_DATA.timeline,
      });
      setFormKey((prev) => prev + 1);
      setSubmitted(true);

      // Beri sinyal ke AdminDashboardClient agar ikut refresh
      try {
        localStorage.setItem("contact_submitted_at", String(Date.now()));
        if (typeof BroadcastChannel !== "undefined") {
          const bc = new BroadcastChannel("admin_sync");
          bc.postMessage({ type: "contact_created" });
          bc.close();
        }
      } catch {
        // Abaikan jika storage/BroadcastChannel dibatasi browser
      }

      await notify.success(data.message || "Pesan berhasil dikirim.");
      setTimeout(() => setSubmitted(false), 3500);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        await notify.error("Permintaan timeout. Silakan coba lagi.");
      } else {
        await notify.error("Terjadi gangguan jaringan saat mengirim pesan.");
      }
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  const handleSendWhatsApp = () => {
    const typeLabel =
      inquiryType === "consulting"
        ? t?.tabs?.consulting ?? "Consulting / Project"
        : t?.tabs?.general ?? "General Inquiry";

    const text =
      inquiryType === "general"
        ? [
            `Hi, I'm ${formData.name || "interested in connecting"}.`,
            `Topic: ${typeLabel}`,
            formData.message ? `\n${formData.message}` : "",
          ]
            .filter(Boolean)
            .join("\n")
        : [
            `Hi, I'm ${formData.name || "interested in connecting"}.`,
            `Topic: ${typeLabel}`,
            formData.company ? `Company: ${formData.company}` : "",
            formData.topic ? `Role/Subject: ${formData.topic}` : "",
            `Budget: ${formData.budget} | Timeline: ${formData.timeline}`,
            formData.message ? `\n${formData.message}` : "",
          ]
            .filter(Boolean)
            .join("\n");

    window.open(
      `https://wa.me/${whatsappClean}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const tabs: { id: InquiryType; label: string }[] = [
    { id: "consulting", label: t?.tabs?.consulting ?? "Consulting / Project" },
    { id: "general", label: t?.tabs?.general ?? "General Inquiry" },
  ];

  return (
    <section
      id="contact"
      className="px-6 py-28 max-w-[1200px] mx-auto border-t border-white/5"
    >
      {/* Header Label */}
      <div className="flex items-center gap-4 mb-8">
        <span className="font-serif text-sm md:text-base font-bold italic uppercase tracking-[0.15em] text-white transition-colors duration-300 shrink-0">
          {t?.greeting ?? t?.badge}
        </span>
        <hr className="flex-1 border-0 border-t border-white/80 dark:border-white/75 transition-colors duration-300 mt-3" />
      </div>

      {/* Subtitle */}
      <div className="mb-12 max-w-2xl">
        <h3 className="font-serif text-xl md:text-2xl font-bold text-white tracking-tight mb-2.5">
          {t?.title}
        </h3>
        <p className="font-serif text-zinc-400 text-xs sm:text-sm leading-relaxed">
          {t?.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column — Contact Info & Actions (col-span-5) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col space-y-6"
        >
          {/* Info Card */}
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] divide-y divide-white/5 overflow-hidden">
            <div className="px-6 py-5 flex items-start gap-4">
              <Mail className="w-5 h-5 text-zinc-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1.5">
                  Email
                </span>
                <a
                  href={`mailto:${emailAddress}`}
                  className="font-serif text-sm sm:text-base text-zinc-200 hover:text-white transition-colors break-all"
                >
                  {emailAddress}
                </a>
              </div>
            </div>

            <div className="px-6 py-5 flex items-start gap-4">
              <MessageCircle className="w-5 h-5 text-zinc-400 mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1.5">
                  WhatsApp
                </span>
                <a
                  href={`https://wa.me/${whatsappClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-sm sm:text-base text-zinc-200 hover:text-white transition-colors"
                >
                  {whatsappNumber}
                </a>
              </div>
            </div>

            <div className="px-6 py-5 flex items-start gap-4">
              <MapPin className="w-5 h-5 text-zinc-400 mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-1.5">
                  Location
                </span>
                <p className="font-serif text-sm sm:text-base text-zinc-200">
                  {t?.location ?? "Bekasi, Indonesia"}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              data-hover="true"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-serif font-medium text-zinc-200 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 rounded-xl px-4 py-2.5 transition-all duration-300 cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>{t?.labels?.copied ?? "Copied!"}</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{t?.labels?.copyEmail ?? "Copy email"}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href={`https://wa.me/${whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              data-hover="true"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-serif font-medium text-emerald-400 bg-emerald-500/[0.06] hover:bg-emerald-500/[0.12] border border-emerald-500/20 rounded-xl px-4 py-2.5 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t?.labels?.chatWhatsapp ?? "Chat WhatsApp"}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Availability Card */}
          <div className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-6 space-y-2.5">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Availability
            </span>
            <p className="font-serif text-sm sm:text-base text-zinc-200 leading-relaxed">
              {t?.availability ??
                "Available for immediate full-time remote engagement and technical consulting."}
            </p>
            <p className="font-mono text-xs text-zinc-500">
              {t?.responseTime ??
                "Standard response window is 24 hours (UTC+7)."}
            </p>
          </div>
        </motion.div>

        {/* Right Column — Fixed Interactive Form Card (col-span-7) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 sm:p-8 shadow-[0_0_30px_rgba(255,255,255,0.02)] lg:sticky lg:top-28"
        >
          <h2 className="font-serif text-2xl sm:text-3xl text-white tracking-tight mb-6">
            {t?.formTitle ?? "Send a message"}
          </h2>

          {/* Segmented Tabs (2 columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#111111] border border-white/10 mb-7">
            {tabs.map((tab) => {
              const isActive = inquiryType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setInquiryType(tab.id);
                    setSubmitted(false);
                  }}
                  aria-pressed={isActive}
                  data-hover="true"
                  className={`relative py-2.5 px-3 rounded-lg font-mono text-[11px] sm:text-xs transition-colors duration-300 cursor-pointer whitespace-nowrap isolate ${
                    isActive
                      ? "text-black font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeInquiryTab"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-lg bg-white z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <form key={formKey} onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
                >
                  {t?.labels?.name ?? "Name"}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t?.placeholders?.name ?? "Your name"}
                  autoComplete="name"
                  className="w-full rounded-xl bg-[#111111] border border-white/10 focus:border-white/30 px-4 py-3 text-xs sm:text-sm font-serif text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
                >
                  {t?.labels?.email ?? "Email"}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t?.placeholders?.email ?? "you@company.com"}
                  autoComplete="email"
                  className="w-full rounded-xl bg-[#111111] border border-white/10 focus:border-white/30 px-4 py-3 text-xs sm:text-sm font-serif text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Consulting / Project Fields (Company, Topic, Budget & Timeline) */}
            <AnimatePresence initial={false} mode="popLayout">
              {inquiryType === "consulting" && (
                <motion.div
                  key="consulting-fields"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden space-y-5"
                >
                  {/* Row 2: Company & Topic */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-0.5">
                    <div className="space-y-2">
                      <label
                        htmlFor="company"
                        className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
                      >
                        {t?.labels?.company ?? "Company / Organization"}
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder={
                          t?.placeholders?.company ??
                          "Company or studio (optional)"
                        }
                        autoComplete="organization"
                        className="w-full rounded-xl bg-[#111111] border border-white/10 focus:border-white/30 px-4 py-3 text-xs sm:text-sm font-serif text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="topic"
                        className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
                      >
                        {t?.labels?.topic ?? "Topic / Subject"}
                      </label>
                      <input
                        id="topic"
                        name="topic"
                        type="text"
                        value={formData.topic}
                        onChange={handleChange}
                        placeholder={
                          t?.placeholders?.topic ??
                          "e.g. Software Engineer / System Architecture"
                        }
                        className="w-full rounded-xl bg-[#111111] border border-white/10 focus:border-white/30 px-4 py-3 text-xs sm:text-sm font-serif text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 3: Budget & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="budget"
                        className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
                      >
                        {t?.labels?.budget ?? "Estimated Budget"}
                      </label>
                      <div className="relative">
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-xl bg-[#111111] border border-white/10 focus:border-white/30 px-4 py-3 pr-10 text-xs sm:text-sm font-serif text-white focus:outline-none transition-colors cursor-pointer"
                        >
                          {budgetOptions.map((opt) => (
                            <option
                              key={opt.value}
                              value={opt.value}
                              className="bg-[#111111]"
                            >
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-zinc-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="timeline"
                        className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
                      >
                        {t?.labels?.timeline ?? "Target Timeline"}
                      </label>
                      <div className="relative">
                        <select
                          id="timeline"
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-xl bg-[#111111] border border-white/10 focus:border-white/30 px-4 py-3 pr-10 text-xs sm:text-sm font-serif text-white focus:outline-none transition-colors cursor-pointer"
                        >
                          {timelineOptions.map((opt) => (
                            <option
                              key={opt.value}
                              value={opt.value}
                              className="bg-[#111111]"
                            >
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-zinc-500 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Message Textarea */}
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500"
              >
                {t?.labels?.message ?? "Message"}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder={
                  t?.placeholders?.message ??
                  "Share your system constraints, role scope, or what you'd like to build."
                }
                className="w-full rounded-xl bg-[#111111] border border-white/10 focus:border-white/30 px-4 py-3 text-xs sm:text-sm font-serif text-white placeholder:text-zinc-600 focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Submit Status Banner with AnimatePresence */}
            <AnimatePresence initial={false}>
              {submitted && (
                <motion.div
                  key="submitted-banner"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.08] px-4 py-3 text-xs sm:text-sm font-serif text-emerald-300 flex items-center gap-2.5">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>
                      Pesan berhasil dikirim.
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                data-hover="true"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black hover:bg-zinc-200 disabled:opacity-60 font-serif text-xs sm:text-sm font-medium py-3 px-5 transition-all duration-300 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>
                  {submitting
                    ? "Sending..."
                    : t?.labels?.submit ?? "Send message"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                data-hover="true"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/[0.06] hover:bg-emerald-500/[0.12] border border-emerald-500/20 text-emerald-400 font-serif text-xs sm:text-sm font-medium py-3 px-5 transition-all duration-300 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t?.labels?.whatsapp ?? "Send via WhatsApp"}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}