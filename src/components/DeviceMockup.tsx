import React from 'react';
import type { AccentSide } from '../data/brandData';

interface DeviceMockupProps {
  accent: AccentSide;
  image?: string;
  mockupType: 'photo' | 'laptop-ui' | 'phones-ui' | 'duo-ui';
  uiTheme: {
    brandMark: string;
    headline: string;
    subline: string;
    cta: string;
    stat1: string;
    stat2: string;
    accentHex: string;
  };
  compact?: boolean;
}

export const DeviceMockup: React.FC<DeviceMockupProps> = ({
  accent,
  image,
  mockupType,
  uiTheme,
  compact = false,
}) => {
  const glowColor = accent === 'blue' ? 'rgba(4, 117, 252, 0.42)' : 'rgba(235, 43, 55, 0.42)';
  const accentHex = accent === 'blue' ? '#0475FC' : '#EB2B37';

  if (mockupType === 'photo' && image) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={image}
          alt={uiTheme.brandMark}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,8,10,0.68) 0%, rgba(8,8,10,0.08) 34%, rgba(8,8,10,0.18) 64%, rgba(5,5,7,0.94) 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0D]">
      {/* Studio Ambient Backlight matching Yellow Panther dark card spotlight */}
      <div
        className="pointer-events-none absolute left-1/2 top-[44%] h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[68px] transition-opacity duration-500 group-hover:opacity-100 opacity-80"
        style={{ background: glowColor }}
      />
      {/* Subtle Architectural Floor Pedestal */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%]"
        style={{
          background: 'linear-gradient(180deg, rgba(16,16,20,0) 0%, rgba(16,16,22,0.92) 45%, #050507 100%)',
        }}
      />

      {mockupType === 'phones-ui' && (
        <div className={`relative z-10 flex items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 ${compact ? 'scale-[0.82]' : 'scale-95 sm:scale-100'}`}>
          {/* Left Tilted Phone */}
          <div className="w-[116px] h-[222px] -rotate-6 rounded-[22px] border border-white/20 bg-[#0D0D11] p-2 shadow-[0_24px_50px_rgba(0,0,0,0.85)]">
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/15" />
            <div className="flex h-[196px] flex-col justify-between rounded-[14px] bg-gradient-to-b from-[#17171D] to-[#09090C] p-2.5 overflow-hidden relative">
              <div
                className="absolute -right-6 -top-6 h-20 w-20 rounded-full blur-xl opacity-55"
                style={{ backgroundColor: accentHex }}
              />
              <div className="relative">
                <span className="text-[7px] font-semibold tracking-[0.16em] text-white/60 uppercase">
                  {uiTheme.brandMark}
                </span>
                <p className="mt-1.5 font-display text-[15px] leading-[0.95] font-bold uppercase text-white">
                  {uiTheme.headline}
                </p>
                <p className="mt-1 text-[8px] leading-tight text-white/60">{uiTheme.subline}</p>
              </div>
              <div className="relative space-y-1.5">
                <div className="grid grid-cols-2 gap-1">
                  <div className="rounded-md bg-white/5 border border-white/10 p-1.5">
                    <div className="text-[9px] font-bold text-white">{uiTheme.stat1}</div>
                    <div className="text-[6px] text-white/45 uppercase">Verified</div>
                  </div>
                  <div className="rounded-md bg-white/5 border border-white/10 p-1.5">
                    <div className="text-[9px] font-bold text-white">{uiTheme.stat2}</div>
                    <div className="text-[6px] text-white/45 uppercase">Edge Speed</div>
                  </div>
                </div>
                <div
                  className="rounded-full py-1.5 text-center text-[7px] font-bold tracking-wider uppercase text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  {uiTheme.cta}
                </div>
              </div>
            </div>
          </div>

          {/* Right Tilted Phone */}
          <div className="mt-8 w-[112px] h-[214px] rotate-6 rounded-[22px] border border-white/18 bg-[#111116] p-2 shadow-[0_24px_50px_rgba(0,0,0,0.85)]">
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/15" />
            <div className="flex h-[188px] flex-col justify-between rounded-[14px] bg-[#09090C] p-2.5">
              <div className="flex items-center justify-between">
                <span className="h-2 w-8 rounded bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accentHex }} />
              </div>
              <div
                className="h-20 rounded-xl border border-white/10 p-2 flex flex-col justify-end"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.06), ${accentHex}55)`,
                }}
              >
                <span className="font-display text-[11px] font-bold uppercase text-white">PRO BUNDLE</span>
                <span className="text-[7px] text-white/70">Save 30% Today</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-white/12" />
                <div className="h-2 w-3/4 rounded bg-white/8" />
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[9px] font-bold text-white">$89</span>
                  <span className="rounded-full border border-white/30 px-2 py-0.5 text-[6px] uppercase text-white">
                    Add +
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mockupType === 'laptop-ui' && (
        <div className={`relative z-10 w-[86%] max-w-[290px] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 ${compact ? 'scale-90' : ''}`}>
          {/* MacBook Lid */}
          <div className="rounded-t-[14px] border border-white/22 bg-[#141418] p-[7px] shadow-[0_26px_55px_rgba(0,0,0,0.9)]">
            <div className="relative h-[168px] overflow-hidden rounded-[8px] bg-[#08080B] p-3.5 flex flex-col justify-between">
              <div
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl opacity-45"
                style={{ backgroundColor: accentHex }}
              />
              {/* Fake Mini Top Nav */}
              <div className="relative flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-[8px] font-bold tracking-[0.18em] text-white uppercase">
                  {uiTheme.brandMark}
                </span>
                <div className="flex gap-2">
                  <span className="h-1 w-5 rounded bg-white/25" />
                  <span className="h-1 w-5 rounded bg-white/25" />
                  <span className="h-1 w-5 rounded bg-white/25" />
                </div>
                <span
                  className="rounded-full px-2 py-0.5 text-[6px] font-bold uppercase text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  Start
                </span>
              </div>

              {/* Hero Inside Screen */}
              <div className="relative grid grid-cols-12 gap-2 items-end py-1">
                <div className="col-span-7">
                  <div className="font-display text-[17px] leading-[0.95] font-bold uppercase text-white">
                    {uiTheme.headline}
                  </div>
                  <p className="mt-1 text-[8px] text-white/60 leading-snug">{uiTheme.subline}</p>
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-white/30 px-2.5 py-1 text-[6.5px] font-semibold uppercase text-white">
                    {uiTheme.cta} →
                  </div>
                </div>
                <div className="col-span-5 space-y-1.5">
                  <div className="rounded-lg border border-white/12 bg-white/[0.04] p-2">
                    <div className="text-[10px] font-bold text-white">{uiTheme.stat1}</div>
                    <div className="mt-1 h-1 w-full rounded bg-white/10 overflow-hidden">
                      <div className="h-full w-4/5 rounded" style={{ backgroundColor: accentHex }} />
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/12 bg-white/[0.04] p-2">
                    <div className="text-[10px] font-bold text-white">{uiTheme.stat2}</div>
                    <div className="text-[6px] uppercase text-white/50">Live Performance</div>
                  </div>
                </div>
              </div>

              {/* Bottom Feature Strip */}
              <div className="relative grid grid-cols-3 gap-1.5 pt-1">
                {[0, 1, 2].map((b) => (
                  <div key={b} className="h-4 rounded bg-white/[0.06] border border-white/8" />
                ))}
              </div>
            </div>
          </div>
          {/* MacBook Base */}
          <div className="mx-[-6%] h-[11px] rounded-b-[12px] bg-gradient-to-b from-[#3A3A42] to-[#1A1A20] border-t border-white/25 relative">
            <div className="mx-auto h-[3px] w-14 rounded-b bg-black/50" />
          </div>
        </div>
      )}

      {mockupType === 'duo-ui' && (
        <div className={`relative z-10 w-[88%] max-w-[295px] flex items-end justify-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 ${compact ? 'scale-90' : ''}`}>
          {/* Background Laptop */}
          <div className="w-[88%] ml-auto">
            <div className="rounded-t-[13px] border border-white/20 bg-[#15151A] p-[6px] shadow-[0_24px_50px_rgba(0,0,0,0.88)]">
              <div className="relative h-[152px] overflow-hidden rounded-[7px] bg-[#09090D] p-3 flex flex-col justify-between">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, ${accentHex}, transparent 60%)`,
                  }}
                />
                <div className="relative flex justify-between items-center">
                  <span className="text-[7px] font-bold tracking-[0.2em] uppercase text-white/80">
                    {uiTheme.brandMark}
                  </span>
                  <span className="h-1.5 w-12 rounded-full bg-white/20" />
                </div>
                <div className="relative my-auto">
                  <div className="font-display text-[19px] leading-[0.92] font-bold uppercase text-white">
                    {uiTheme.headline}
                  </div>
                  <p className="mt-1 text-[8px] text-white/60">{uiTheme.subline}</p>
                </div>
                <div className="relative flex items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[6.5px] font-bold uppercase text-white"
                    style={{ backgroundColor: accentHex }}
                  >
                    {uiTheme.cta}
                  </span>
                  <span className="text-[7px] text-white/50">{uiTheme.stat1}</span>
                </div>
              </div>
            </div>
            <div className="mx-[-4%] h-[9px] rounded-b-[10px] bg-gradient-to-b from-[#3B3B44] to-[#19191F]" />
          </div>

          {/* Foreground Overlapping Phone */}
          <div className="absolute left-0 -bottom-2 w-[82px] h-[146px] rounded-[16px] border border-white/25 bg-[#101014] p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.95)]">
            <div className="h-full w-full rounded-[11px] bg-[#08080B] p-2 flex flex-col justify-between">
              <div className="h-1 w-7 mx-auto rounded-full bg-white/20" />
              <div>
                <div className="font-display text-[10px] font-bold uppercase leading-tight text-white">
                  {uiTheme.stat1}
                </div>
                <div className="mt-0.5 text-[6.5px] text-white/55">{uiTheme.stat2}</div>
              </div>
              <div
                className="h-10 rounded-lg border border-white/10"
                style={{ background: `linear-gradient(135deg, ${accentHex}66, #111116)` }}
              />
              <div className="h-3.5 rounded-full bg-white text-[6px] font-bold text-black flex items-center justify-center uppercase">
                Explore
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom dark fade for crisp card title legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(5,5,7,0.88) 65%, #050507 100%)',
        }}
      />
    </div>
  );
};
