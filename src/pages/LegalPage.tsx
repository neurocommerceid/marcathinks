import React from 'react';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <main className="min-h-screen bg-white text-[#0A0A0E] pt-32 sm:pt-40 pb-24">
      <section className="yp-container max-w-4xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0475FC]">
          LEGAL DOCUMENTATION
        </span>
        <h1 className="fluid-heading mt-3 text-[#0A0A0E]">
          {isPrivacy ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
        </h1>
        <p className="mt-4 text-sm text-[#0A0A0E]/55">Last Updated: December 2026 • Marcathinks Studio</p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#0A0A0E]/75">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0E] mb-2">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit a project inquiry or purchase a website template license through
                  Marcathinks, we collect only the contact details you provide—such as your name,
                  email address, brand name, and project brief—to fulfill your request and deliver
                  repository access or project proposals.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0E] mb-2">
                  2. Edge Infrastructure &amp; Security
                </h2>
                <p>
                  This website runs globally on Cloudflare Workers with encrypted HTTPS transport.
                  We never sell, rent, or trade your personal information to third-party data brokers.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0E] mb-2">
                  3. Contact &amp; Data Requests
                </h2>
                <p>
                  You may request deletion or export of any inquiry records at any time by emailing{' '}
                  <a href="mailto:hello@marcathinks.com" className="text-[#0475FC] underline">
                    hello@marcathinks.com
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0E] mb-2">
                  1. Website Template Licenses (KITS)
                </h2>
                <p>
                  Personal Licenses grant usage for one commercial or personal brand website.
                  Commercial / Agency Licenses permit building unlimited client end-products.
                  Redistributing or reselling raw Marcathinks template source code as a competing
                  template marketplace item is prohibited.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold uppercase text-[#0A0A0E] mb-2">
                  2. Custom Studio Engagements (FORGE, MARK, PULSE)
                </h2>
                <p>
                  Custom website, branding, and paid media engagements are governed by mutually
                  approved statements of work specifying deliverables, milestone timelines, and full
                  IP transfer upon final payment.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
};
