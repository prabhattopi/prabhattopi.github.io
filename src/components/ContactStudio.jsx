import { useState } from 'react';
import { m } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle, Send, FileDown, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubMark, LinkedInMark, DevpostMark, LeetCodeMark, PayPalMark } from './BrandIcons';

export default function ContactStudio() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | activation | error
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  // 100% FREE direct Gmail delivery via FormSubmit — zero signup, zero API keys, zero dashboard!
  // On the very first submission, FormSubmit sends one confirmation email to topi9864@gmail.com.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio Message from ${form.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      const msg = String(data.message || '');
      if (data.success === 'false' || msg.toLowerCase().includes('activat')) {
        setStatus('activation');
        setFeedback(
          msg ||
            `One-time step: open ${PROFILE.email} (check Spam too) and click "Activate Form". After that, every message lands straight in your inbox!`
        );
        return;
      }
      if (!res.ok) throw new Error(msg || 'send failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5500);
    } catch {
      setStatus('error');
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Hello Prabhat — from ${form.name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(form.message || '')}`;

  const footerLinks = [
    { label: 'GitHub', href: PROFILE.links.github, icon: GitHubMark },
    { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: LinkedInMark },
    { label: 'Devpost', href: PROFILE.links.devpost, icon: DevpostMark },
    { label: 'LeetCode', href: PROFILE.links.leetcode, icon: LeetCodeMark },
    { label: 'PayPal', href: PROFILE.links.paypal, icon: PayPalMark },
  ];

  return (
    <section id="contact" className="relative pt-16 pb-10 sm:pt-24 sm:pb-14">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">Start a Conversation</span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
            Let&apos;s build something <span className="text-gradient-hero">unforgettable.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Open to senior full-stack roles, mobile app builds, AI engineering collaborations, and hackathon teams.
          </p>
        </m.div>

        <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
          {/* Quick Direct Channels */}
          <div className="flex flex-col gap-3">
            <div className="glass rounded-3xl p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-400">Direct Email</div>
                    <div className="truncate text-sm font-semibold text-white">{PROFILE.email}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email"
                  className="glass inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-300 hover:text-white active:scale-95"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <a
              href={PROFILE.links.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="glass flex items-center gap-3 rounded-3xl p-5 transition-all hover:border-emerald-400/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-medium text-slate-400">WhatsApp</div>
                <div className="text-sm font-semibold text-white">{PROFILE.phone}</div>
              </div>
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Prabhat_Ranjan_Singh_Resume.pdf"
              className="glass flex items-center gap-3 rounded-3xl p-5 transition-all hover:border-amber-400/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                <FileDown className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-medium text-slate-400">Updated 2026 Resume</div>
                <div className="text-sm font-semibold text-white">Download PDF (1 Page)</div>
              </div>
            </a>
          </div>

          {/* Contact Form (100% Free Direct Inbox Delivery) */}
          <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 space-y-3.5">
            <input
              type="text"
              name="name"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/60"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/60"
            />
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Tell me about the idea, role, or project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full resize-none rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/60"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition-all hover:scale-[1.01] active:scale-[0.98] disabled:opacity-70"
            >
              {status === 'sent' ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Delivered! I&apos;ll reply soon.</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </>
              )}
            </button>
            {status === 'activation' && (
              <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-xs leading-relaxed text-cyan-100">
                <strong className="text-cyan-300">Almost done!</strong> {feedback}
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2 text-xs text-amber-200">
                <span>Couldn&apos;t send automatically — open your mail app:</span>
                <a href={mailtoFallback} className="inline-flex shrink-0 items-center gap-1 font-semibold underline">
                  <span>Email</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </form>
        </div>

        {/* Sleek Footer */}
        <footer className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="font-display text-sm font-bold text-white">{PROFILE.fullName}</div>
              <div className="text-xs text-slate-500">Built with React 19 · Vite 8 · Tailwind v4 · Framer Motion</div>
            </div>
            <div className="flex items-center gap-2">
              {footerLinks.map((l) => {
                const Icon = l.icon;
                return (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={l.label}
                    title={l.label}
                    className="glass flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 sm:justify-between">
            <span>© {new Date().getFullYear()} Prabhat Ranjan Singh · Guwahati, India</span>
            <div className="flex gap-4">
              <a href="/privacy.html" className="hover:text-slate-300">Privacy</a>
              <a href="/terms.html" className="hover:text-slate-300">Terms</a>
              <a href="/refund.html" className="hover:text-slate-300">Refunds</a>
              <a href="/contact.html" className="hover:text-slate-300">Legal</a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
