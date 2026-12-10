import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Sparkles } from 'lucide-react';

const PROJECT_TRACKS = [
  'Custom Website (FORGE)',
  'Template + 72h Setup (KITS)',
  'Branding & Identity (MARK)',
  'Performance Ads & Growth (PULSE)',
  'Full Brand + Web + Ads Bundle',
];

const BUDGET_RANGES = ['< $1,500', '$1,500 – $5,000', '$5,000 – $15,000', '$15,000+'];

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');

  const [service, setService] = useState(
    initialService === 'custom-website' || initialService === 'forge'
      ? PROJECT_TRACKS[0]
      : initialService === 'mark'
        ? PROJECT_TRACKS[2]
        : initialService === 'pulse'
          ? PROJECT_TRACKS[3]
          : PROJECT_TRACKS[0]
  );
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; referenceId?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'custom-quote',
          name,
          email,
          company,
          service,
          budget,
          message,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        referenceId?: string;
      };
      setResult({
        ok: data.ok,
        message: data.message || data.error || 'Submitted successfully.',
        referenceId: data.referenceId,
      });
      if (data.ok) {
        setName('');
        setEmail('');
        setCompany('');
        setMessage('');
      }
    } catch {
      setResult({
        ok: false,
        message: 'Network error reaching Cloudflare Worker API. Please email hello@marcathinks.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#0A0A0E] pt-32 sm:pt-40 pb-24">
      <section className="yp-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Headline + Studio Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EB2B37]/40 bg-[#EB2B37]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#EB2B37] mb-5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>START A PROJECT</span>
              </span>
              <h1 className="fluid-heading text-[#0A0A0E]">
                YOUR CHALLENGE IS OUR PLAYGROUND
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#0A0A0E]/72">
                Looking for a custom website, a tailored launch from our Template Store, sharp
                branding, or high-ROAS paid acquisition? Tell us what you&apos;re building and
                we&apos;ll map out the sharpest path forward within 24 hours.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 rounded-2xl border border-black/10 bg-[#F6F7FB] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0475FC]/14 text-[#0475FC]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.14em] text-[#0A0A0E]/50">Direct Email</div>
                  <a
                    href="mailto:hello@marcathinks.com"
                    className="mt-0.5 block text-lg font-semibold text-[#0A0A0E] hover:text-[#0475FC] transition-colors"
                  >
                    hello@marcathinks.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-black/10 bg-[#F6F7FB] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EB2B37]/14 text-[#EB2B37]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.14em] text-[#0A0A0E]/50">Studio Hubs</div>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#0A0A0E]/75">
                    SCBD District 8, South Jakarta, Indonesia<br />
                    Serving global brands across APAC, UK &amp; US
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] border border-black/12 bg-[#F6F7FB] p-6 sm:p-10 space-y-6 shadow-[0_20px_50px_-24px_rgba(10,12,28,0.14)]"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0E]/60 mb-3">
                  What are we building together?
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TRACKS.map((track) => {
                    const active = service === track;
                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => setService(track)}
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0475FC] text-white border border-[#0475FC]'
                            : 'border border-black/15 bg-white text-[#0A0A0E]/75 hover:border-black/40'
                        }`}
                      >
                        {track}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0E]/60 mb-3">
                  Estimated Budget Range
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {BUDGET_RANGES.map((b) => {
                    const active = budget === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`rounded-xl py-2.5 px-3 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#EB2B37] text-white border border-[#EB2B37]'
                            : 'border border-black/14 bg-white text-[#0A0A0E]/75 hover:border-black/40'
                        }`}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0E]/60 mb-2">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Pratama"
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#0A0A0E] placeholder:text-[#0A0A0E]/35 focus:border-[#0475FC] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0E]/60 mb-2">
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@yourbrand.com"
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#0A0A0E] placeholder:text-[#0A0A0E]/35 focus:border-[#0475FC] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0E]/60 mb-2">
                  Brand / Company / Website URL
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your Brand Name or current URL"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#0A0A0E] placeholder:text-[#0A0A0E]/35 focus:border-[#0475FC] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0E]/60 mb-2">
                  Project Goals &amp; Timeline
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your target launch date, style inspiration, or what you want to achieve..."
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#0A0A0E] placeholder:text-[#0A0A0E]/35 focus:border-[#0475FC] focus:outline-none resize-none"
                />
              </div>

              {result && (
                <div
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                    result.ok
                      ? 'border-[#0475FC]/50 bg-[#0475FC]/10 text-[#0A0A0E]'
                      : 'border-[#EB2B37]/50 bg-[#EB2B37]/10 text-[#0A0A0E]'
                  }`}
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#0475FC]" />
                  <div>
                    <p className="font-medium">{result.message}</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="yp-pill-btn w-full justify-center !py-4 !text-sm !bg-[#0A0A0E] !text-white hover:!bg-[#0475FC] hover:!border-[#0475FC] disabled:opacity-60"
              >
                <span>{submitting ? 'SENDING BRIEF...' : 'SEND PROJECT BRIEF'}</span>
                <ArrowRight className="h-4 w-4 yp-arrow" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
