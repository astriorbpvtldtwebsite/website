import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, ShieldCheck, RefreshCw, AlertCircle, MessageSquare } from 'lucide-react';
import SpotlightCard from '../SpotlightCard';
import { sanitizeEmail, escapeTags } from '../../utils/sanitize';
import { openMailDraft } from '../../utils/mailDraft';
import { EMAIL_CONFIG } from '../../utils/constants';
import emailjs from '@emailjs/browser';

// Initialize EmailJS with public key if available
if (import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
  emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
}

import CustomSelect from '../CustomSelect';

const inquiryTypes = [
  {
    value: 'investor_tastory',
    label: 'Investor Relations (Project Tastory)',
    shortLabel: 'Investor (Tastory)',
    title: 'Investor Relations',
    subtitle: 'Project Tastory • Seed Round Due Diligence',
    badge: 'Tastory Seed',
  },
  {
    value: 'client_docco',
    label: 'Clinics & Healthcare (DocCo)',
    shortLabel: 'Clinical (DocCo)',
    title: 'Clinics & Healthcare',
    subtitle: 'DocCo • Clinic & Hospital Partnerships',
    badge: 'DocCo Clinical',
  },
  {
    value: 'row_feedback',
    label: 'Ride On Watch (ROW) Feedback',
    shortLabel: 'Ride On Watch',
    title: 'Ride On Watch & Riders',
    subtitle: 'ROW • Feedback, Watch Compatibility & Open Source',
    badge: 'Ride On Watch',
  },
  {
    value: 'fisclok_support',
    label: 'FISCLOK Product & Play Store Feedback',
    shortLabel: 'FISCLOK Support',
    title: 'FISCLOK Support & Feedback',
    subtitle: 'Google Play Store • Privacy & MMKV Vault Help',
    badge: 'Play Store App',
  },
  {
    value: 'continuum_beta',
    label: 'Continuum OS Early Access',
    shortLabel: 'Continuum OS',
    title: 'Continuum OS Early Access',
    subtitle: 'Next-Gen Mobile OS Architecture • Developer Beta',
    badge: 'OS Beta',
  },
  {
    value: 'general_partnership',
    label: 'General Venture & Architecture Collab',
    shortLabel: 'General Venture',
    title: 'General Venture & Architecture',
    subtitle: 'Founder Direct • Strategic Partnerships & Synergies',
    badge: 'Founding Studio',
  },
];

const EMPTY_FORM = {
  from_name: '',
  from_email: '',
  company: '',
  inquiry_type: 'investor_tastory',
  message: '',
};

const InquiryConsole = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | draft
  const isSubmitting = status === 'sending';
  const [error, setError] = useState('');
  const formRef = useRef();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectChannelPill = (val) => {
    setFormData((prev) => ({
      ...prev,
      inquiry_type: val,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const email = sanitizeEmail(formData.from_email);
    if (!email) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    const name = formData.from_name.trim();
    const company = formData.company.trim() || 'Not specified';
    const message = formData.message.trim();
    const { inquiry_type: inquiryType } = formData;

    // The visitor still has to press send in their own email app, so this is never
    // reported as sent, and the form keeps what they typed.
    const fallBackToDraft = () => {
      const toFounder = inquiryType === 'investor_tastory' || inquiryType === 'general_partnership';
      openMailDraft({
        to: toFounder ? EMAIL_CONFIG.founderEmail : EMAIL_CONFIG.supportEmail,
        subject: `[AstriOrb Inquiry] ${inquiryType} - ${name}`,
        body: `From: ${name} (${email})\nCompany: ${company}\nInquiry: ${inquiryType}\n\n${message}`,
      });
      setStatus('draft');
    };

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    if (!serviceId || !templateId) {
      fallBackToDraft();
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, {
        to_name: `${EMAIL_CONFIG.companyName} Team`,
        to_email: EMAIL_CONFIG.companyEmail,
        from_name: escapeTags(name),
        from_email: email,
        company: escapeTags(company),
        inquiry_type: inquiryType,
        message: escapeTags(message),
        reply_to: email,
        website_url: 'https://astriorb.com',
        company_logo: 'https://astriorb.com/logo.png',
        linkedin_url: 'https://linkedin.com/company/astriorb',
      });
      setStatus('sent');
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error('Failed to send message:', err);
      fallBackToDraft();
    }
  };

  return (
    <section className="mb-14 sm:mb-20">
      <SpotlightCard className="p-4 sm:p-10 lg:p-12 relative overflow-hidden rounded-xl sm:rounded-2xl" withCorners>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 mb-6 sm:mb-8 border-b dark:border-white/10 border-sand-border">
            <div>
              <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-citron uppercase tracking-wider font-bold mb-1">
                <MessageSquare size={14} />
                <span>CONTACT FORM</span>
              </div>
              <h3 className="text-xl sm:text-3xl font-extrabold font-mono dark:text-white text-sand-charcoal">
                Send us a message
              </h3>
            </div>

            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono text-emerald-400 dark:bg-emerald-500/10 bg-emerald-500/20 px-2.5 sm:px-3 py-1 rounded-full border border-emerald-500/30 self-start sm:self-auto">
              <ShieldCheck size={13} />
              <span>Your details stay private</span>
            </div>
          </div>

          {/* Quick Select Channel Pills (swipeable horizontal row on mobile) */}
          <div className="mb-6 sm:mb-8">
            <label className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider dark:text-titanium-400 text-sand-charcoal/70 block mb-2 sm:mb-2.5">
              1. What is this about?
            </label>
            <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 sm:gap-2 pb-1 -mx-4 sm:mx-0 px-4 sm:px-0">
              {inquiryTypes.map((type) => {
                const isSelected = formData.inquiry_type === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => handleSelectChannelPill(type.value)}
                    className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${isSelected
                        ? 'bg-citron text-obsidian font-bold shadow-md shadow-citron/25'
                        : 'dark:bg-titanium-900/80 bg-sand-border/50 dark:text-titanium-300 text-sand-charcoal/80 border dark:border-white/5 border-sand-border hover:border-citron/40 hover:text-citron'
                      }`}
                  >
                    <span className="hidden sm:inline">{type.label}</span>
                    <span className="sm:hidden">{type.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <label className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider dark:text-titanium-400 text-sand-charcoal/70 block">
              2. Your details
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <input
                  type="text"
                  name="from_name"
                  value={formData.from_name}
                  onChange={handleChange}
                  required
                  placeholder="Your name *"
                  aria-label="Your name"
                  autoComplete="name"
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-mono dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal placeholder:text-sand-charcoal/40 dark:placeholder:text-titanium-500 focus:outline-none focus:border-citron shadow-sm"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="from_email"
                  value={formData.from_email}
                  onChange={handleChange}
                  required
                  placeholder="Email address *"
                  aria-label="Email address"
                  autoComplete="email"
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-mono dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal placeholder:text-sand-charcoal/40 dark:placeholder:text-titanium-500 focus:outline-none focus:border-citron shadow-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company (optional)"
                  aria-label="Company"
                  autoComplete="organization"
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-mono dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal placeholder:text-sand-charcoal/40 dark:placeholder:text-titanium-500 focus:outline-none focus:border-citron shadow-sm"
                />
              </div>

              <div>
                <CustomSelect
                  name="inquiry_type"
                  required
                  value={formData.inquiry_type}
                  onChange={(val) => setFormData((p) => ({ ...p, inquiry_type: val }))}
                  options={inquiryTypes}
                  modalTitle="What is this about?"
                  modalIcon={MessageSquare}
                  placeholder="Select Area of Inquiry"
                />
              </div>
            </div>

            <div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="How can we help?"
                aria-label="Message"
                className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-mono dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal placeholder:text-sand-charcoal/40 dark:placeholder:text-titanium-500 focus:outline-none focus:border-citron shadow-sm custom-scrollbar"
              />
            </div>

            {error && (
              <div role="alert" className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-mono flex items-center gap-2">
                <AlertCircle size={15} />
                <span>{error}</span>
              </div>
            )}

            {status === 'draft' && (
              <div role="alert" className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/30 dark:text-amber-300 text-amber-800 text-xs sm:text-sm flex items-start gap-2">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>
                  Your message has not been sent yet. We opened a draft in your email app: press send there, or write to{' '}
                  <a href={`mailto:${EMAIL_CONFIG.supportEmail}`} className="underline">{EMAIL_CONFIG.supportEmail}</a>.
                </span>
              </div>
            )}

            {status === 'sent' && (
              <div role="status" className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center justify-center gap-2">
                <CheckCircle2 size={16} />
                <span>Message sent. We usually reply within 24 hours.</span>
              </div>
            )}

            <div className="pt-2.5 sm:pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
              <span className="text-[10px] sm:text-[11px] font-mono dark:text-titanium-400 text-sand-charcoal/60 text-center sm:text-left">
                We only use your details to reply to you.
              </span>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs font-mono font-bold bg-citron text-obsidian shadow-lg shadow-citron/25 hover:bg-citron-light disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </SpotlightCard>
    </section>
  );
};

export default React.memo(InquiryConsole);
