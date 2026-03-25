"use client";

import { useEffect, useState } from "react";
import DesignStudioOverlay from "./DesignStudioOverlay";

interface LiveEventsScreenProps {
  onJoinStudio?: () => void;
  hasJoinedStudio?: boolean;
}

export default function LiveEventsScreen({ onJoinStudio, hasJoinedStudio }: LiveEventsScreenProps) {
  const [animate, setAnimate] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex flex-col w-full h-full bg-[#F6E6DC]">
      {/* Status bar */}
      <div className="h-[44px] flex items-end justify-between px-6 pt-2">
        <span className="text-[14px] font-semibold text-venue-brown">9:41</span>
        <div className="flex gap-1 items-center">
          <StatusIcons />
        </div>
      </div>

      {/* Header bar */}
      <div className="flex items-center px-4 py-2 gap-2">
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-white/60">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="#654D4E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-white/60">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4H14M5 8H11M7 12H9" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Currency bar */}
        <div className="flex-1 flex items-center justify-center gap-3 bg-white/70 rounded-full px-3 py-1.5">
          <CurrencyItem icon="✦" color="#F59E4D" amount="200K" />
          <CurrencyItem icon="●" color="#FFC236" amount="150K" />
          <CurrencyItem icon="◆" color="#84C9C9" amount="150K" />
        </div>

        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-white/60">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M14 4H2L3 14H13L14 4Z" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5 4V2.5C5 1.67 5.67 1 6.5 1H9.5C10.33 1 11 1.67 11 2.5V4" stroke="#654D4E" strokeWidth="1.5"/>
          </svg>
        </button>
        <button className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-white/60">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="3" r="1.5" fill="#654D4E"/>
            <circle cx="7" cy="7" r="1.5" fill="#654D4E"/>
            <circle cx="7" cy="11" r="1.5" fill="#654D4E"/>
          </svg>
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-[140px]">
        {/* Promo cards carousel */}
        <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide">
          <PromoCard label="Design Pass" color="#E8D4F0" />
          <PromoCard label="Quests" subtitle="10/10" color="#F5DDD5" />
          <PromoCard label="Special Offer" color="#D4E8F0" />
          <PromoCard label="Quests" subtitle="10/10" color="#F0E8D4" />
          <PromoCard label="Special" color="#E0F0D4" />
        </div>

        {/* Design Studio banner */}
        <div
          className={`transition-all duration-700 ease-out ${
            animate ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
          }`}
        >
          {hasJoinedStudio ? (
            <CozyCollectiveBanner onTap={() => { if (onJoinStudio) onJoinStudio(); }} />
          ) : (
            <DesignStudioBanner onTap={() => setShowOverlay(true)} />
          )}
        </div>

        {/* Live Event Card */}
        <div className="mt-4">
          <LiveEventCard />
        </div>
      </div>

      {/* Chapters / Live tab bar */}
      <div className="absolute bottom-[80px] left-4 right-4">
        <div className="flex bg-white/80 rounded-full overflow-hidden backdrop-blur-sm">
          <button className="flex-1 py-3 text-center text-[14px] font-semibold text-venue-brown/60">
            Chapters
          </button>
          <button className="flex-1 py-3 text-center text-[14px] font-bold text-white bg-venue-coral rounded-full">
            Live
          </button>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center justify-around py-3 pb-6">
          <NavItem icon="camera" />
          <NavItem icon="heart" />
          <NavItem icon="home" active />
          <NavItem icon="trophy" />
          <NavItem icon="vip" />
        </div>
      </div>

      {/* Design Studio onboarding overlay */}
      {/* Design Studio onboarding overlay */}
      {showOverlay && (
        <DesignStudioOverlay
          onClose={() => setShowOverlay(false)}
          onSelectPace={(pace) => {
            setShowOverlay(false);
            if (onJoinStudio) setTimeout(onJoinStudio, 350);
          }}
        />
      )}
    </div>
  );
}

/* ——— Sub-components ——— */

function StatusIcons() {
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-[2px]">
        {[4, 6, 8, 10].map((h, i) => (
          <div key={i} className="w-[3px] rounded-sm bg-venue-brown" style={{ height: h }} />
        ))}
      </div>
      <svg width="14" height="10" viewBox="0 0 14 10" fill="#654D4E">
        <path d="M1 8C3.5 3 10.5 3 13 8" fill="none" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="7" cy="9" r="1" />
      </svg>
      <div className="w-[20px] h-[10px] rounded-[2px] border border-venue-brown/60 flex items-center p-[1px]">
        <div className="h-full w-[70%] bg-venue-brown rounded-[1px]" />
      </div>
    </div>
  );
}

function CurrencyItem({ icon, color, amount }: { icon: string; color: string; amount: string }) {
  return (
    <div className="flex items-center gap-1">
      <span style={{ color }} className="text-[12px]">{icon}</span>
      <span className="text-[11px] font-bold text-venue-brown">{amount}</span>
    </div>
  );
}

function PromoCard({ label, subtitle, color }: { label: string; subtitle?: string; color: string }) {
  return (
    <div className="flex-shrink-0 w-[76px]">
      <div
        className="w-[76px] h-[76px] rounded-[16px] mb-1 relative overflow-hidden"
        style={{ background: color }}
      >
        <div className="absolute top-1 right-1 bg-white/70 rounded-full px-1.5 py-0.5 text-[8px] font-bold text-venue-brown">
          00d
        </div>
        {/* Decorative shapes */}
        <div className="absolute bottom-2 left-2 w-8 h-8 rounded-lg bg-white/30" />
        <div className="absolute top-4 right-3 w-5 h-5 rounded-full bg-white/20" />
      </div>
      <p className="text-[10px] font-semibold text-venue-brown text-center leading-tight">{label}</p>
      {subtitle && (
        <p className="text-[9px] text-venue-brown/50 text-center">{subtitle}</p>
      )}
    </div>
  );
}

function DesignStudioBanner({ onTap }: { onTap: () => void }) {
  const [glowing, setGlowing] = useState(true);

  useEffect(() => {
    // Fade out the golden halo after a few seconds
    const timer = setTimeout(() => setGlowing(false), 10000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative mt-3" style={{ zIndex: 1 }} onClick={onTap}>
      {/* Golden halo glow — "new feature" highlight */}
      <div
        className={`absolute -inset-[4px] rounded-[23px] transition-opacity duration-[3000ms] ease-out pointer-events-none ${
          glowing ? "opacity-100 animate-pulse" : "opacity-0"
        }`}
        style={{
          boxShadow: "0 0 8px 3px rgba(255,223,100,0.8), 0 0 18px 6px rgba(255,210,60,0.5), 0 0 30px 10px rgba(255,200,40,0.25)",
          border: "2px solid rgba(255,220,80,0.6)",
          background: "rgba(255,230,100,0.08)",
        }}
      />

      <button className="w-full bg-white rounded-[20px] p-4 flex items-center gap-3 border-2 border-venue-teal/40 shadow-sm active:scale-[0.98] transition-transform cursor-pointer relative overflow-hidden">
        {/* Room preview thumbnail */}
        <div className="w-[72px] h-[72px] flex-shrink-0 rounded-full overflow-hidden border-2 border-white shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=200&h=200&fit=crop"
            alt="Design studio preview"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-[17px] font-bold text-venue-coral leading-tight">
            Join a Design Studio
          </h3>
          <p className="text-[12px] text-venue-brown/70 mt-0.5 leading-snug">
            Cooperate with others, share, earn rewards!
          </p>

          {/* Progress bar */}
          <div className="flex items-center gap-2 mt-2.5">
            <div className="w-[24px] h-[24px] rounded-full bg-venue-brown/10 flex items-center justify-center flex-shrink-0">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <rect x="3.5" y="6" width="6" height="5" rx="1" stroke="#654D4E" strokeWidth="1.2" opacity="0.5"/>
                <path d="M4.5 6V4.5C4.5 3.12 5.62 2 7 2V2C8.38 2 9.5 3.12 9.5 4.5V6" stroke="#654D4E" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
              </svg>
            </div>
            <div className="flex-1 h-[10px] bg-venue-brown/10 rounded-full overflow-hidden">
              <div className="h-full w-[15%] bg-venue-teal/50 rounded-full" />
            </div>
            <span className="text-[20px]">🎁</span>
          </div>
        </div>

        {/* Arrow */}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
          <path d="M8 5L13 10L8 15" stroke="#84C9C9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

function CozyCollectiveBanner({ onTap }: { onTap: () => void }) {
  return (
    <div className="relative mt-3" style={{ zIndex: 1 }} onClick={onTap}>
      <button className="w-full bg-white rounded-[20px] p-4 flex items-center gap-3 border-2 border-venue-teal/40 shadow-sm active:scale-[0.98] transition-transform cursor-pointer relative overflow-hidden">
        {/* Studio avatar */}
        <div className="w-[56px] h-[56px] flex-shrink-0 rounded-full overflow-hidden border-2 border-white shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=200&h=200&fit=crop"
            alt="Cozy Collective"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text + progress */}
        <div className="flex-1 min-w-0">
          <h3 className="text-[16px] font-bold text-venue-brown leading-tight">
            Cozy Collective
          </h3>
          <p className="text-[11px] text-venue-brown/60 mt-0.5">
            Weekly Reward path:
          </p>

          {/* Progress bar */}
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex-1 h-[10px] bg-venue-brown/10 rounded-full overflow-hidden">
              <div className="h-full w-[10%] bg-venue-teal rounded-full" />
            </div>
            <span className="text-[11px] font-semibold text-venue-brown/70">10/100</span>
            <span className="text-[18px]">🎁</span>
          </div>
        </div>

        {/* Arrow */}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
          <path d="M8 5L13 10L8 15" stroke="#84C9C9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

function LiveEventCard() {
  return (
    <div className="rounded-[24px] overflow-hidden shadow-lg bg-white">
      {/* Event image */}
      <div className="relative h-[260px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"
          alt="The Chainsmokers event"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay at top */}
        <div className="absolute top-0 left-0 right-0 h-[48px] bg-gradient-to-b from-black/60 to-transparent" />

        {/* Timer + Event name */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-black/70 rounded-full px-3 py-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="5" stroke="white" strokeWidth="1.5"/>
              <path d="M6 3V6L8 7.5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span className="text-[12px] font-bold text-white">00d 00h</span>
          </div>
          <span className="text-[13px] font-semibold text-white drop-shadow-md">The Chainsmokers</span>
        </div>

        {/* Progress dots at bottom */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center">
          <div className="flex items-center gap-0">
            {/* Node 1 — completed */}
            <div className="w-[28px] h-[28px] rounded-full bg-venue-teal flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="w-[40px] h-[3px] bg-venue-teal" />
            {/* Node 2 — current */}
            <div className="w-[28px] h-[28px] rounded-full border-3 border-venue-teal bg-white" />
            <div className="w-[40px] h-[3px] bg-white/40" />
            {/* Node 3 — locked */}
            <div className="w-[28px] h-[28px] rounded-full bg-white/40" />
            <div className="w-[40px] h-[3px] bg-white/40" />
            {/* Node 4 — reward */}
            <div className="w-[28px] h-[28px] rounded-full bg-white/40 flex items-center justify-center">
              <span className="text-[14px]">🎁</span>
            </div>
          </div>
        </div>
      </div>

      {/* Event info below image */}
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="w-[44px] h-[44px] rounded-full bg-venue-brown/10 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop"
            alt="Artist"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-[14px] font-bold text-venue-coral">The Chainsmokers</p>
          <p className="text-[12px] text-venue-brown/60">Artful Lounging</p>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, active }: { icon: string; active?: boolean }) {
  const icons: Record<string, React.ReactNode> = {
    camera: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="5" width="18" height="14" rx="3" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
        <circle cx="11" cy="12" r="3" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
        <path d="M7 5L8 2H14L15 5" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
      </svg>
    ),
    heart: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 18S3 13 3 8C3 5.5 5 3 7.5 3C9 3 10.5 4 11 5C11.5 4 13 3 14.5 3C17 3 19 5.5 19 8C19 13 11 18 11 18Z" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
      </svg>
    ),
    home: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "#EF9180" : "none"}>
        <path d="M3 10L12 3L21 10V20C21 20.5 20.5 21 20 21H4C3.5 21 3 20.5 3 20V10Z" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
      </svg>
    ),
    trophy: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M6 3H16V9C16 12 14 14 11 14C8 14 6 12 6 9V3Z" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
        <path d="M6 5H3V8C3 9.5 4 10 5 10H6" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
        <path d="M16 5H19V8C19 9.5 18 10 17 10H16" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
        <path d="M8 19H14" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 14V19" stroke={active ? "#EF9180" : "#654D4E"} strokeWidth="1.5"/>
      </svg>
    ),
    vip: (
      <div className="flex flex-col items-center">
        <span className="text-[10px]">👑</span>
        <span className={`text-[9px] font-bold ${active ? "text-venue-coral" : "text-venue-brown/60"}`}>VIP</span>
      </div>
    ),
  };

  return (
    <button className="flex flex-col items-center gap-0.5 min-w-[44px]">
      {icons[icon]}
    </button>
  );
}
