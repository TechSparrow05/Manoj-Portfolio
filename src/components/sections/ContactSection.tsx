import { FormEvent, useState } from 'react';
import { Mail, Send, Download, CheckCircle2, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function ContactSection() {
  const { email, location, githubUrl, githubUsername, linkedinUrl, linkedinLabel, resumeUrl, resumeFileName } =
    portfolioData.profile;
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const formData = new URLSearchParams({
        'form-name': 'contact',
        name,
        email: senderEmail,
        message,
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });

      if (response.ok) {
        setStatus('success');
        setName('');
        setSenderEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="glass-card p-6 sm:p-8 lg:col-span-5">
          <span className="badge-pill mb-4">Get In Touch</span>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Open to entry-level web development, Python, project support, and website management
            opportunities.
          </p>

          <div className="mt-6 space-y-3">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100 transition hover:bg-cyan-400/20"
            >
              <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
              <span className="truncate">{email}</span>
            </a>
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
              <MapPin className="h-4 w-4 shrink-0 text-purple-300" />
              <span>{location}</span>
            </div>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/40"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Github className="h-4 w-4 shrink-0 text-cyan-300" />
                <span className="truncate">github.com/{githubUsername}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-purple-400/40"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Linkedin className="h-4 w-4 shrink-0 text-purple-300" />
                <span className="truncate">{linkedinLabel}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </a>
          </div>

          <a
            href={resumeUrl}
            download={resumeFileName}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/15 px-5 py-3 text-sm font-semibold text-purple-100 transition hover:bg-purple-500/25"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>

        <div className="glass-card-violet p-6 sm:p-8 lg:col-span-7">
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
              </label>
            </p>

            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-200">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-200">
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-neon transition hover:brightness-110 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>

            {status === 'success' && (
              <p className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Thank you! Your message has been sent.</span>
              </p>
            )}

            {status === 'error' && (
              <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                Could not submit form here (Netlify Forms activates when deployed). You can also email{' '}
                <a href={`mailto:${email}`} className="underline">
                  {email}
                </a>
                .
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
