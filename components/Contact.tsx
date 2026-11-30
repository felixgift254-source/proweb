import React, { useState, useEffect, FormEvent } from 'react';
import { 
  EmailIcon, 
  PhoneIcon, 
  LocationIcon, 
  WhatsAppIcon, 
  CopyIcon, 
  CheckIcon, 
  ClockIcon, 
  GithubIcon, 
  LinkedInIcon 
} from './Icons';

// --- GOOGLE FORM CONFIGURATION ---
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeO7Ch-n0pv9J_YfRTPBu22SaIHfTXlTdpzSXsBBl10Kf4LhQ/formResponse';
// Verified entry IDs from the "Portfolio Contact Messages" form:
const NAME_ENTRY_ID = 'entry.2005620554';
const EMAIL_ENTRY_ID = 'entry.1045781291';
const MESSAGE_ENTRY_ID = 'entry.839337160';

const INQUIRY_TYPES = [
  { id: 'Full-Time Role', label: '💼 Full-Time Role' },
  { id: 'Network & Infrastructure', label: '🌐 Network & Infra' },
  { id: 'Full-Stack Development', label: '💻 Full-Stack App' },
  { id: 'Consulting & Advisory', label: '☕ Consulting / Advisory' },
];

type Status = {
  type: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
};

const Contact: React.FC = () => {
  const [selectedInquiry, setSelectedInquiry] = useState<string>('Full-Time Role');
  const [nairobiTime, setNairobiTime] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' });

  // Live Nairobi local clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Nairobi',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now);
      setNairobiTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: 'submitting', message: 'Sending message...' });

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const rawMessage = formData.get('message') as string;
    const taggedMessage = selectedInquiry 
      ? `[Inquiry: ${selectedInquiry}]\n\n${rawMessage}` 
      : rawMessage;

    const body = new URLSearchParams();
    body.append(NAME_ENTRY_ID, formData.get('name') as string);
    body.append(EMAIL_ENTRY_ID, formData.get('email') as string);
    body.append(MESSAGE_ENTRY_ID, taggedMessage);

    try {
      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        body,
        mode: 'no-cors',
      });
      
      setStatus({ 
        type: 'success', 
        message: 'Thank you for reaching out! Your message was delivered successfully. I will get back to you shortly.' 
      });
      form.reset();
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setStatus({ 
        type: 'error', 
        message: 'Unable to deliver message right now. Please email directly or connect on WhatsApp.' 
      });
    } finally {
      setTimeout(() => setStatus({ type: 'idle', message: '' }), 6000);
    }
  };

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
      <div className="text-center mb-12">
        <p className="text-emerald-400 font-semibold uppercase tracking-wider text-sm mb-2">Initiate Contact</p>
        <h2 className="text-4xl font-bold text-white">Get In Touch</h2>
        <p className="text-stone-400 max-w-2xl mx-auto mt-2 text-base">
          Have an engineering opportunity, network challenge, or project in mind? Let's connect.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Bento Column: Telemetry, Availability & Direct Channels (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live Telemetry Card */}
          <div className="bg-stone-800 p-6 rounded-2xl border border-stone-700/80 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Current Availability</span>
              </div>
              <span className="text-xs text-stone-400 bg-stone-700/60 px-2.5 py-1 rounded-full border border-stone-600/60">
                EAT (UTC+3)
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-3">
              <div className="flex items-center gap-2 text-stone-300">
                <ClockIcon className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-xs font-medium text-stone-400">Nairobi Local Time:</span>
              </div>
              <span className="text-xl font-bold font-mono text-white tracking-wide">
                {nairobiTime || 'Loading...'}
              </span>
            </div>

            <div className="space-y-2 pt-2 border-t border-stone-700/60 text-xs text-stone-300">
              <div className="flex items-center justify-between">
                <span className="text-stone-400">Status:</span>
                <span className="font-medium text-white">Open to Full-Time & Contract Roles</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-stone-400">Response Speed:</span>
                <span className="font-medium text-emerald-400">⚡ Typically within 2–4 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-stone-400">Work Mode:</span>
                <span className="font-medium text-white">Remote (Global) or Nairobi On-Site</span>
              </div>
            </div>
          </div>

          {/* Quick Direct Channels */}
          <div className="space-y-3">
            {/* WhatsApp Direct Action */}
            <a
              href="https://wa.me/254794020096?text=Hi%20Felix,%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-800/80 hover:border-emerald-500 rounded-xl transition-all duration-300 shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center text-white flex-shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Chat on WhatsApp</h4>
                  <p className="text-xs text-emerald-300/80">Direct mobile communication</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-400 group-hover:translate-x-1 transition-transform">
                Open Chat →
              </span>
            </a>

            {/* Email Card with Copy button */}
            <div className="flex items-center justify-between p-4 bg-stone-800 border border-stone-700/80 rounded-xl hover:border-stone-600 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-stone-700 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <EmailIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-stone-400 font-medium">Direct Email</p>
                  <a 
                    href="mailto:felixachayoonyango@gmail.com" 
                    className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors truncate block"
                  >
                    felixachayoonyango@gmail.com
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('felixachayoonyango@gmail.com', 'email')}
                className="p-2 text-stone-400 hover:text-white hover:bg-stone-700 rounded-lg transition-colors relative"
                title="Copy email to clipboard"
                aria-label="Copy email"
              >
                {copiedKey === 'email' ? (
                  <CheckIcon className="w-5 h-5 text-emerald-400" />
                ) : (
                  <CopyIcon className="w-5 h-5" />
                )}
                {copiedKey === 'email' && (
                  <span className="absolute -top-7 right-0 text-xs bg-emerald-500 text-white px-2 py-0.5 rounded shadow whitespace-nowrap animate-fade-in">
                    Copied!
                  </span>
                )}
              </button>
            </div>

            {/* Phone Card with Copy button */}
            <div className="flex items-center justify-between p-4 bg-stone-800 border border-stone-700/80 rounded-xl hover:border-stone-600 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-stone-700 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <PhoneIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-stone-400 font-medium">Phone & SMS</p>
                  <a 
                    href="tel:+254794020096" 
                    className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors block"
                  >
                    +254 794-020-096
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('+254794020096', 'phone')}
                className="p-2 text-stone-400 hover:text-white hover:bg-stone-700 rounded-lg transition-colors relative"
                title="Copy phone number to clipboard"
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? (
                  <CheckIcon className="w-5 h-5 text-emerald-400" />
                ) : (
                  <CopyIcon className="w-5 h-5" />
                )}
                {copiedKey === 'phone' && (
                  <span className="absolute -top-7 right-0 text-xs bg-emerald-500 text-white px-2 py-0.5 rounded shadow whitespace-nowrap animate-fade-in">
                    Copied!
                  </span>
                )}
              </button>
            </div>

            {/* Location & Social Pills */}
            <div className="p-4 bg-stone-800 border border-stone-700/80 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-stone-300">
                <LocationIcon className="w-4 h-4 text-emerald-400" />
                <span>Nairobi, Kenya</span>
              </div>
              <div className="flex items-center gap-3">
                <a 
                  href="https://github.com/felixgift254-source" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-stone-400 hover:text-white hover:bg-stone-700 rounded-lg transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/felixonyango" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-stone-400 hover:text-white hover:bg-stone-700 rounded-lg transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Bento Column: Interactive Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-stone-800 p-8 rounded-2xl border border-stone-700/80 shadow-2xl relative">
          <h3 className="text-2xl font-bold text-white mb-2">Send a Direct Message</h3>
          <p className="text-sm text-stone-400 mb-6">
            Fill out the details below. Selecting an inquiry topic helps me route and respond to your request faster.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Inquiry Topic Chips */}
            <div>
              <label className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-2.5">
                What would you like to discuss?
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {INQUIRY_TYPES.map((chip) => {
                  const isSelected = selectedInquiry === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setSelectedInquiry(chip.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all duration-200 border flex items-center justify-between ${
                        isSelected
                          ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 shadow-sm'
                          : 'bg-stone-700/50 border-stone-600/70 text-stone-300 hover:bg-stone-700 hover:text-white'
                      }`}
                    >
                      <span>{chip.label}</span>
                      {isSelected && <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name & Email inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-stone-300 mb-1.5">
                  Your Name <span className="text-emerald-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. Alex Johnson"
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-stone-300 mb-1.5">
                  Your Email <span className="text-emerald-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="alex@example.com"
                  className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                />
              </div>
            </div>

            {/* Message input */}
            <div>
              <label htmlFor="message" className="block text-xs font-medium text-stone-300 mb-1.5">
                Message Details <span className="text-emerald-400">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder={
                  selectedInquiry === 'Full-Time Role'
                    ? "Tell me about the role, team, and tech stack..."
                    : selectedInquiry === 'Network & Infrastructure'
                    ? "Describe your network architecture, PPPoE setup, or security requirements..."
                    : selectedInquiry === 'Full-Stack Development'
                    ? "Share your project goals, timelines, and preferred technologies..."
                    : "What would you like to chat about?"
                }
                className="w-full bg-stone-900 border border-stone-700 rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors resize-none"
              ></textarea>
            </div>

            {/* Submit Button & Status Alerts */}
            <div>
              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-stone-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.01] shadow-lg shadow-emerald-500/25 disabled:cursor-wait flex items-center justify-center gap-2"
              >
                {status.type === 'submitting' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Delivering Message...</span>
                  </>
                ) : (
                  <span>Send Message →</span>
                )}
              </button>

              {status.type !== 'idle' && status.message && (
                <div
                  className={`mt-4 p-4 rounded-xl text-sm font-medium animate-fade-in ${
                    status.type === 'success'
                      ? 'bg-emerald-950/80 border border-emerald-800 text-emerald-300'
                      : status.type === 'error'
                      ? 'bg-red-950/80 border border-red-800 text-red-300'
                      : 'bg-stone-700 text-stone-300'
                  }`}
                >
                  {status.message}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
