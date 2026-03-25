"use client";

import { useEffect, useRef, useState } from "react";

interface StudioFeedScreenProps {
  onBack: () => void;
}

type OnboardingStep = "title" | "progress" | "points" | "shop" | "chat" | "done";

interface MemberData {
  name: string;
  title: string;
  level: number;
  role: string | null;
  avatar: string;
  stars: number;
  events: number;
  likes: number;
  designs: string[];
}

export default function StudioFeedScreen({ onBack }: StudioFeedScreenProps) {
  const [animate, setAnimate] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>("title");
  const [showDetails, setShowDetails] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [showChatOptions, setShowChatOptions] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ text: string; isUser: boolean; sender?: string }[]>([]);
  const [showShop, setShowShop] = useState(false);
  const [selectedMember, setSelectedMember] = useState<MemberData | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setAnimate(true), 100);
    const t2 = setTimeout(() => setTooltipVisible(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  function handleStudioTap() {
    setTooltipVisible(false);
    setShowDetails(true);
  }

  function handleCloseDetails() {
    setShowDetails(false);
    // Advance to progress step after closing details
    if (onboardingStep === "title") {
      setTimeout(() => {
        setOnboardingStep("progress");
        setTooltipVisible(true);
      }, 400);
    }
  }

  function handleDismissTooltip() {
    setTooltipVisible(false);
    if (onboardingStep === "title") {
      // If they dismiss without opening details, advance anyway
      setTimeout(() => {
        setOnboardingStep("progress");
        setTooltipVisible(true);
      }, 400);
    } else if (onboardingStep === "progress") {
      setTimeout(() => {
        setOnboardingStep("points");
        setTooltipVisible(true);
      }, 400);
    } else if (onboardingStep === "points") {
      setTimeout(() => {
        setOnboardingStep("shop");
      }, 400);
    }
  }

  function handleCopyLink() {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const members: MemberData[] = [
    { name: "Sophia", title: "Minimalist Mind", level: 10, role: "Founder", avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Sophia&baseColor=f9c9b6&mouth=smile", stars: 100, events: 1345, likes: 10, designs: ["photo-1600210492486-724fe5c67fb0", "photo-1618221195710-dd6b41faaea6", "photo-1616486338812-3dadae4b4ace", "photo-1600607687939-ce8a6c25118c"] },
    { name: "Olivia", title: "Boho Brain", level: 5, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Olivia&baseColor=ac6651&mouth=smile", stars: 45, events: 320, likes: 6, designs: ["photo-1617806118233-18e1de247200", "photo-1615529328331-f8917597711f", "photo-1600607687939-ce8a6c25118c", "photo-1618221195710-dd6b41faaea6"] },
    { name: "Emma", title: "Boho Brain", level: 7, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Emma5&baseColor=f9c9b6&mouth=smile", stars: 72, events: 890, likes: 8, designs: ["photo-1616486338812-3dadae4b4ace", "photo-1600210492486-724fe5c67fb0", "photo-1617806118233-18e1de247200", "photo-1615529328331-f8917597711f"] },
    { name: "Ava", title: "Color Guru", level: 4, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Ava3&baseColor=d08b5b&mouth=smile", stars: 30, events: 210, likes: 4, designs: ["photo-1615529328331-f8917597711f", "photo-1600607687939-ce8a6c25118c", "photo-1618221195710-dd6b41faaea6", "photo-1600210492486-724fe5c67fb0"] },
    { name: "Mia", title: "Cozy Crafter", level: 6, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Mia7&baseColor=edb98a&mouth=smile", stars: 58, events: 540, likes: 7, designs: ["photo-1600607687939-ce8a6c25118c", "photo-1616486338812-3dadae4b4ace", "photo-1600210492486-724fe5c67fb0", "photo-1617806118233-18e1de247200"] },
    { name: "Luna", title: "Style Scout", level: 3, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Luna2&baseColor=c68642&mouth=smile", stars: 18, events: 150, likes: 3, designs: ["photo-1618221195710-dd6b41faaea6", "photo-1617806118233-18e1de247200", "photo-1615529328331-f8917597711f", "photo-1600607687939-ce8a6c25118c"] },
    { name: "Isla", title: "Dream Weaver", level: 8, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Isla4&baseColor=f9c9b6&mouth=smile", stars: 85, events: 1100, likes: 9, designs: ["photo-1600210492486-724fe5c67fb0", "photo-1615529328331-f8917597711f", "photo-1616486338812-3dadae4b4ace", "photo-1618221195710-dd6b41faaea6"] },
    { name: "Zoe", title: "Trend Setter", level: 5, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Zoe2&baseColor=614335&mouth=smile", stars: 40, events: 410, likes: 5, designs: ["photo-1617806118233-18e1de247200", "photo-1600607687939-ce8a6c25118c", "photo-1600210492486-724fe5c67fb0", "photo-1616486338812-3dadae4b4ace"] },
  ];

  const headerAvatars = ["Sophia", "Olivia", "Emma", "Ava", "Mia"];
  const headerColors = ["f9c9b6", "ac6651", "f9c9b6", "d08b5b", "edb98a"];

  const showTitleTooltip = onboardingStep === "title" && tooltipVisible;
  const showProgressTooltip = onboardingStep === "progress" && tooltipVisible;
  const showPointsTooltip = onboardingStep === "points" && tooltipVisible;
  const showChatTooltip = onboardingStep === "chat" && tooltipVisible && !showChatOptions;
  const showBackdrop = showTitleTooltip || showProgressTooltip || showPointsTooltip || showChatTooltip || showChatOptions;

  return (
    <div className="relative flex flex-col w-full h-full bg-venue-brown overflow-hidden">
      {/* Status bar */}
      <div className="h-[44px] flex items-end justify-between px-6 pt-2">
        <span className="text-[14px] font-semibold text-white/80">9:41</span>
        <div className="flex gap-1 items-center">
          <StatusIconsLight />
        </div>
      </div>

      {/* Header row */}
      <div className={`relative flex items-center justify-between px-4 py-2 ${showTitleTooltip ? "z-[15]" : "z-[2]"}`}>
        <button
          onClick={onBack}
          className="w-[36px] h-[36px] flex items-center justify-center rounded-full hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M11 4L6 9L11 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Studio name + avatars */}
        <button
          onClick={handleStudioTap}
          className="relative flex flex-col items-center gap-1.5 active:scale-[0.97] transition-transform z-10"
        >
          <div className="bg-white/15 rounded-full px-5 py-2">
            <h1 className="text-[17px] font-bold text-white">Cozy Collective</h1>
          </div>
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {headerAvatars.map((name, i) => (
                <div key={name} className="w-[26px] h-[26px] rounded-full border-2 border-venue-brown overflow-hidden bg-venue-cream">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://api.dicebear.com/7.x/micah/svg?seed=${name}&baseColor=${headerColors[i]}&mouth=smile`} alt={name} className="w-full h-full" />
                </div>
              ))}
            </div>
            <div className="w-[26px] h-[26px] rounded-full bg-white/20 flex items-center justify-center ml-1 border-2 border-venue-brown">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1.5V8.5M1.5 5H8.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Title tooltip */}
          {showTitleTooltip && (
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-[220px] z-30">
              <div className="relative bg-white rounded-[16px] border-2 border-venue-teal/40 px-4 py-3 shadow-lg">
                <div className="absolute -top-[9px] left-1/2 -translate-x-1/2">
                  <div className="w-[16px] h-[9px] overflow-hidden">
                    <div className="w-[12px] h-[12px] bg-white border-2 border-venue-teal/40 rotate-45 transform origin-bottom-left translate-x-[2px]" />
                  </div>
                </div>
                <p className="text-[13px] text-venue-brown leading-snug">
                  Check out your Studio, all members and other details.
                </p>
              </div>
            </div>
          )}
        </button>

        {/* Info button */}
        <button onClick={() => setShowInfo(true)} className="w-[36px] h-[36px] flex items-center justify-center rounded-full bg-white/15 flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6.5" stroke="white" strokeWidth="1.5"/>
            <path d="M8 7V11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="8" cy="5" r="0.75" fill="white"/>
          </svg>
        </button>
      </div>

      {/* Onboarding backdrop */}
      {showBackdrop && (
        <div
          className="absolute inset-0 z-[10]"
          style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={() => {
            if (showChatOptions) {
              setShowChatOptions(false);
              if (onboardingStep === "chat") setOnboardingStep("done");
            } else {
              handleDismissTooltip();
            }
          }}
        />
      )}

      {/* Theme / Progress card */}
      <div className={`relative px-4 mt-2 mb-3 ${(showProgressTooltip || showPointsTooltip) ? "z-[15]" : "z-[2]"}`}>
        <div className={`rounded-[20px] border-2 border-venue-teal/40 p-4 transition-all duration-500 ${
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
          onClick={showProgressTooltip ? handleDismissTooltip : undefined}
          style={{ background: "linear-gradient(135deg, #7A6364 0%, #6D5658 100%)" }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-[16px] font-bold text-venue-coral">Japanese Harmonies</h3>
              <div className="flex items-center gap-1.5 mt-1.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1.2" opacity="0.6"/>
                  <path d="M7 4V7L9 8.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6"/>
                </svg>
                <span className="text-[13px] text-white/60 font-semibold">5d 12h</span>
              </div>
            </div>
            {/* Purple star currency + Store button */}
            <button onClick={() => setShowShop(true)} className={`flex items-center gap-2 ml-3 flex-shrink-0 active:scale-95 transition-transform ${showPointsTooltip ? "relative z-[15]" : ""}`}>
              {/* Star currency */}
              <div className="flex items-center gap-1">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="#A78BDA" stroke="#8B6FC0" strokeWidth="0.5"/>
                </svg>
                <span className="text-[14px] font-bold text-white">0</span>
              </div>
              {/* Store button — purple */}
              <div className="w-[40px] h-[40px] rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #A78BDA, #8B6FC0)" }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M6 6H17L15 13H8L6 6Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M6 6L5 3H3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="16" r="1.5" stroke="white" strokeWidth="1.2"/>
                  <circle cx="14" cy="16" r="1.5" stroke="white" strokeWidth="1.2"/>
                </svg>
              </div>
            </button>
          </div>

          {/* Scrollable milestone progress bar */}
          <div className="relative mt-4 -mx-1">
            <div ref={scrollRef} className="overflow-x-auto scrollbar-hide" onScroll={() => { if (showRewards) setShowRewards(false); }}>
              <div className="flex items-center gap-0 min-w-[600px] px-1 py-1">
                {/* Milestone 1: 1st (current) */}
                <div className="flex items-center">
                  <div className="w-[140px] h-[14px] bg-white/15 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: "40%", backgroundImage: "linear-gradient(90deg, #84C9C9, #9DD8D8)" }} />
                  </div>
                </div>
                {/* Gift 1 */}
                <span className="text-[11px] text-white/50 font-bold whitespace-nowrap ml-2">1st</span>
                <button onClick={() => setShowRewards(!showRewards)} className="flex-shrink-0 active:scale-90 transition-transform mx-1">
                  <span className="text-[24px]">🎁</span>
                </button>
                {/* Milestone 2: 2nd */}
                <div className="flex items-center">
                  <div className="w-[120px] h-[14px] bg-white/15 rounded-full overflow-hidden" />
                </div>
                <span className="text-[11px] text-white/50 font-bold whitespace-nowrap ml-2">2nd</span>
                <button onClick={() => setShowRewards(!showRewards)} className="flex-shrink-0 active:scale-90 transition-transform mx-1">
                  <span className="text-[24px]">🎁</span>
                </button>
                {/* Milestone 3: 3rd */}
                <div className="flex items-center">
                  <div className="w-[120px] h-[14px] bg-white/15 rounded-full overflow-hidden" />
                </div>
                <span className="text-[11px] text-white/50 font-bold whitespace-nowrap ml-2">3rd</span>
                <button onClick={() => setShowRewards(!showRewards)} className="flex-shrink-0 active:scale-90 transition-transform mx-1">
                  <span className="text-[24px]">🎁</span>
                </button>
                {/* Milestone 4: 4th */}
                <div className="flex items-center">
                  <div className="w-[120px] h-[14px] bg-white/15 rounded-full overflow-hidden" />
                </div>
                <span className="text-[11px] text-white/50 font-bold whitespace-nowrap ml-2">4th</span>
                <button onClick={() => setShowRewards(!showRewards)} className="flex-shrink-0 active:scale-90 transition-transform mx-1">
                  <span className="text-[26px]">🏆</span>
                </button>
              </div>
            </div>
            {/* Right fade affordance — hints at scroll */}
            <div className="absolute right-0 top-0 bottom-0 w-[48px] pointer-events-none" style={{ background: "linear-gradient(to right, transparent, #6D5658)" }} />
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="text-[12px] font-bold text-white/60">10/100 points</span>
            {/* Scroll hint */}
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-white/40 font-semibold">swipe</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M5 3L9 7L5 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4"/>
              </svg>
            </div>
          </div>
        </div>


        {/* Rewards tooltip — small, appears above the first gift icon */}
        {showRewards && (
          <div className="absolute z-[25]" style={{ top: "8px", left: "216px", transform: "translateX(-50%)", width: "180px" }}>
            <div className="relative bg-white rounded-[12px] border-2 border-venue-teal/30 shadow-lg px-3 py-2">
              <p className="text-[11px] font-bold text-venue-brown mb-1.5 text-center">Next Rewards</p>
              <div className="flex justify-center gap-2">
                <div className="flex items-center gap-1 bg-venue-cream rounded-[8px] px-2 py-1">
                  <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                    <path d="M10 10L16 6L22 10L25 16L16 25L7 16L10 10Z" fill="#8BADE8"/>
                    <path d="M16 6L22 10L16 25L10 10L16 6Z" fill="#A8C4F0"/>
                  </svg>
                  <span className="text-[12px] font-bold text-venue-brown">600</span>
                </div>
                <div className="flex items-center gap-1 bg-venue-cream rounded-[8px] px-2 py-1">
                  <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                    <ellipse cx="16" cy="12" rx="10" ry="4" fill="#F0C840"/>
                    <ellipse cx="16" cy="10" rx="10" ry="4" fill="#F8D850"/>
                  </svg>
                  <span className="text-[12px] font-bold text-venue-brown">20k</span>
                </div>
              </div>
              {/* Arrow pointing down */}
              <div className="absolute -bottom-[8px] left-1/2 -translate-x-1/2">
                <div className="w-[14px] h-[8px] overflow-hidden">
                  <div className="w-[10px] h-[10px] bg-white border-2 border-venue-teal/30 rotate-45 transform origin-top-left translate-x-[2px] -translate-y-[1px]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress tooltip */}
        {showProgressTooltip && (
          <div className="absolute left-4 right-4 top-full mt-2 z-[20]">
            <div className="relative bg-white rounded-[16px] border-2 border-venue-teal/40 px-5 py-4 shadow-lg">
              <div className="absolute -top-[9px] left-1/3 -translate-x-1/2">
                <div className="w-[16px] h-[9px] overflow-hidden">
                  <div className="w-[12px] h-[12px] bg-white border-2 border-venue-teal/40 rotate-45 transform origin-bottom-left translate-x-[2px]" />
                </div>
              </div>
              <p className="text-[14px] text-venue-brown leading-snug">
                The progress bar shows how much until the next milestone, and the rewards that come after.
              </p>
            </div>
          </div>
        )}

        {/* Points / Shop tooltip */}
        {showPointsTooltip && (
          <div className="absolute right-5 z-[20]" style={{ width: "220px", top: "52px" }}>
            <div className="relative bg-white rounded-[16px] border-2 border-venue-teal/40 px-5 py-4 shadow-lg">
              {/* Arrow pointing up */}
              <div className="absolute -top-[9px] right-[28px]">
                <div className="w-[16px] h-[9px] overflow-hidden">
                  <div className="w-[12px] h-[12px] bg-white border-2 border-venue-teal/40 rotate-45 transform origin-bottom-left translate-x-[2px]" />
                </div>
              </div>
              <p className="text-[14px] text-venue-brown leading-snug">
                Gain <span className="font-bold text-[#A78BDA]">Studio Points</span> for designing or voting, and unlock exclusive rewards
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Chat / Feed area */}
      <div className={`flex-1 mx-4 mb-4 rounded-[24px] ${(showChatTooltip || showChatOptions) ? "" : "overflow-hidden"} flex flex-col transition-all duration-700 ${(showChatTooltip || showChatOptions) ? "z-[15]" : "z-[2]"} ${
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
        style={{
          background: "linear-gradient(180deg, rgba(101,77,78,0.3) 0%, rgba(101,77,78,0.15) 100%)",
          backdropFilter: "blur(4px)",
        }}
      >
        <div className="flex-1 flex flex-col justify-start pt-4 px-4 overflow-y-auto">
          {/* System message */}
          <div className={`flex items-center justify-center gap-2 mb-3 transition-all duration-500 delay-500 ${
            animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            <div className="bg-white/90 rounded-full px-4 py-2 shadow-sm">
              <span className="text-[13px] text-venue-brown">Lauren_10 joined. Welcome!</span>
            </div>
            <span className="text-[16px]">👋</span>
          </div>

          {/* Chat messages */}
          {chatMessages.map((msg, i) => (
            <div key={i} className={`flex mb-2 ${msg.isUser ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[75%] rounded-[16px] px-4 py-2.5 shadow-sm ${
                msg.isUser
                  ? "bg-venue-teal/90 rounded-br-[4px]"
                  : "bg-white/90 rounded-bl-[4px]"
              }`}>
                {!msg.isUser && msg.sender && (
                  <p className="text-[11px] font-bold text-venue-coral mb-0.5">{msg.sender}</p>
                )}
                <p className={`text-[14px] ${msg.isUser ? "text-white" : "text-venue-brown"}`}>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`relative flex justify-end p-4 ${(showChatTooltip || showChatOptions) ? "z-[15]" : ""}`}>
          {/* Chat tooltip */}
          {showChatTooltip && (
            <div className="absolute right-[70px] bottom-[16px] z-[20]" style={{ width: "160px" }}>
              <div className="relative bg-white rounded-[14px] border-2 border-venue-brown/20 px-4 py-3 shadow-lg">
                <p className="text-[14px] font-bold text-venue-brown text-center">Share your thoughts!</p>
                {/* Arrow pointing right */}
                <div className="absolute top-1/2 -translate-y-1/2 -right-[9px]">
                  <div className="w-[9px] h-[16px] overflow-hidden">
                    <div className="w-[12px] h-[12px] bg-white border-2 border-venue-brown/20 rotate-45 transform origin-top-left translate-y-[2px]" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Chat options bubble */}
          {showChatOptions && (
            <div className="absolute right-[12px] bottom-[68px] z-[20]" style={{ width: "220px" }}>
              <div className="relative bg-white rounded-[18px] border-2 border-venue-brown/15 shadow-xl py-2">
                {["Hello!", "Have a nice day!", "Thank you", "Lovely", "Awesome", "Good job!", "Keep it up!"].map((msg, i) => (
                  <button
                    key={msg}
                    onClick={() => {
                      setChatMessages(prev => [...prev, { text: msg, isUser: true }]);
                      setShowChatOptions(false);
                      if (onboardingStep === "chat") setOnboardingStep("done");
                    }}
                    className="w-full text-left px-5 py-2.5 text-[15px] font-semibold text-venue-brown hover:bg-venue-cream/50 active:bg-venue-cream transition-colors"
                  >
                    {msg}
                    {i < 6 && <div className="mt-2.5 h-px bg-venue-brown/10" />}
                  </button>
                ))}
                {/* Arrow pointing down-right */}
                <div className="absolute -bottom-[9px] right-[20px]">
                  <div className="w-[16px] h-[9px] overflow-hidden">
                    <div className="w-[12px] h-[12px] bg-white border-2 border-venue-brown/15 rotate-45 transform origin-top-left translate-x-[2px] -translate-y-[1px]" />
                  </div>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => {
              if (onboardingStep === "chat") {
                setTooltipVisible(false);
              }
              setShowChatOptions(true);
            }}
            className="w-[48px] h-[48px] rounded-full bg-white/80 shadow-md flex items-center justify-center active:scale-95 transition-transform"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M4 4H18V15C18 15.5 17.5 16 17 16H7L4 19V4Z" stroke="#654D4E" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="8" cy="10" r="1" fill="#654D4E"/>
              <circle cx="11" cy="10" r="1" fill="#654D4E"/>
              <circle cx="14" cy="10" r="1" fill="#654D4E"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Studio Details Overlay */}
      {showDetails && (
        <StudioDetailsOverlay
          members={members}
          onClose={handleCloseDetails}
          onInvite={() => setShowInvite(true)}
          onMemberTap={(member) => setSelectedMember(member)}
        />
      )}

      {/* Member Profile Overlay */}
      {selectedMember && (
        <MemberProfileOverlay member={selectedMember} onClose={() => setSelectedMember(null)} />
      )}

      {/* Info Overlay */}
      {showInfo && (
        <DesignStudiosInfoOverlay onClose={() => setShowInfo(false)} />
      )}

      {/* Invite Overlay */}
      {showInvite && (
        <InviteOverlay
          onClose={() => { setShowInvite(false); handleCloseDetails(); }}
          onBack={() => setShowInvite(false)}
          copied={copied}
          onCopyLink={handleCopyLink}
        />
      )}

      {/* Studio Shop Overlay — onboarding */}
      {onboardingStep === "shop" && (
        <StudioShopOverlay onClose={() => {
          setOnboardingStep("chat");
          setTimeout(() => setTooltipVisible(true), 400);
        }} />
      )}

      {/* Studio Shop Overlay — manual open */}
      {showShop && onboardingStep !== "shop" && (
        <StudioShopOverlay onClose={() => setShowShop(false)} />
      )}
    </div>
  );
}

/* ——— Studio Details Overlay ——— */
function StudioDetailsOverlay({
  members,
  onClose,
  onInvite,
  onMemberTap,
}: {
  members: MemberData[];
  onClose: () => void;
  onInvite: () => void;
  onMemberTap: (member: MemberData) => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 300);
  }

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
        onClick={handleClose}
      />
      <div className={`relative w-full mx-0 transition-all duration-400 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}>
        <div className="bg-white rounded-t-[28px] shadow-xl overflow-hidden max-h-[85vh] flex flex-col">
          <div className="flex justify-center pt-4 flex-shrink-0">
            <div className="w-[90px] h-[90px] rounded-full overflow-hidden border-4 border-white shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop" alt="Cozy Collective" className="w-full h-full object-cover" />
            </div>
          </div>
          <button onClick={handleClose} className="absolute top-4 right-5 w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4L12 12M12 4L4 12" stroke="#654D4E" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="text-center mt-2 px-6 flex-shrink-0">
            <h2 className="text-[22px] font-bold text-venue-coral">Cozy Collective</h2>
            <p className="text-[14px] text-venue-brown/50 mt-0.5">Flexible Studio</p>
            <p className="text-[13px] text-venue-brown/40">Open to all</p>
          </div>
          <div className="flex items-center justify-between px-8 mt-5 flex-shrink-0">
            <div>
              <p className="text-[20px] font-bold text-venue-brown">Members</p>
              <p className="text-[14px] text-venue-brown/50">8/10</p>
            </div>
            <button onClick={onInvite} className="h-[42px] px-6 rounded-full text-white font-bold text-[14px] flex items-center gap-2 active:scale-95 transition-transform"
              style={{ backgroundImage: "linear-gradient(171deg, #FFC226 20%, #F59E4D 99%)", boxShadow: "0px 3px 4px rgba(242, 160, 59, 0.3), 0px 3px 4px rgba(101, 77, 78, 0.1), inset 0px -4px 0px rgba(225, 127, 54, 0.3)" }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 12L12 2M12 2H5M12 2V9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Invite
            </button>
          </div>
          <div className="h-px bg-venue-brown/10 mx-6 mt-4 mb-2 flex-shrink-0" />
          <div className="overflow-y-auto flex-1 min-h-0 px-6 pb-8">
            <div className="space-y-4 pt-2">
              {members.map((member, i) => (
                <button key={i} onClick={() => onMemberTap(member)} className="flex items-center gap-3 w-full text-left active:bg-venue-cream/50 rounded-[12px] -mx-2 px-2 py-1 transition-colors">
                  <div className="w-[48px] h-[48px] flex-shrink-0 rounded-full overflow-hidden border-2 border-venue-coral/20 bg-venue-cream">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={member.avatar} alt={member.name} className="w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-bold text-venue-coral">{member.name}</p>
                    <p className="text-[12px] text-venue-brown/50">{member.title}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {member.role && <span className="text-[10px] font-semibold text-venue-brown/40">{member.role}</span>}
                    <div className="w-[28px] h-[28px] rounded-full bg-venue-teal/20 flex items-center justify-center">
                      <span className="text-[12px] font-bold text-venue-teal">{member.level}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ——— Member Profile Overlay ——— */
function MemberProfileOverlay({ member, onClose }: { member: MemberData; onClose: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 300);
  }

  const designRatings = [4.8, 4.6, 4.9, 4.7];
  const designLikes = [2, 1, 3, 1];

  return (
    <div className="absolute inset-0 z-[55] flex items-center justify-center px-5">
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
        onClick={handleClose}
      />
      <div className={`relative w-full max-w-[340px] transition-all duration-400 ease-out ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}>
        <div className="bg-white rounded-[28px] shadow-xl overflow-hidden pb-6">
          {/* Avatar + Level */}
          <div className="flex flex-col items-center pt-6 pb-3">
            <div className="relative">
              <div className="w-[80px] h-[80px] rounded-full overflow-hidden border-3 border-venue-coral/20 bg-venue-cream">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={member.avatar} alt={member.name} className="w-full h-full" />
              </div>
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[26px] h-[26px] rounded-full bg-venue-teal flex items-center justify-center border-2 border-white">
                <span className="text-[11px] font-bold text-white">{member.level}</span>
              </div>
            </div>
            <h3 className="text-[18px] font-bold text-venue-brown mt-3">{member.name}</h3>
          </div>

          {/* Close button */}
          <button onClick={handleClose} className="absolute top-4 right-5 w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4L12 12M12 4L4 12" stroke="#654D4E" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>

          {/* Stats row */}
          <div className="flex justify-center gap-3 px-6 mb-5">
            <div className="flex-1 rounded-[14px] border border-venue-brown/10 py-2.5 flex flex-col items-center">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="#F0C840" stroke="#E8B830" strokeWidth="0.5"/>
              </svg>
              <span className="text-[16px] font-bold text-venue-brown mt-0.5">{member.stars}</span>
              <span className="text-[10px] text-venue-brown/40 font-semibold">5-stars</span>
            </div>
            <div className="flex-1 rounded-[14px] border border-venue-brown/10 py-2.5 flex flex-col items-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="4" width="14" height="10" rx="2" stroke="#E8A090" strokeWidth="1.5" fill="#E8A090" fillOpacity="0.2"/>
                <path d="M2 7H16" stroke="#E8A090" strokeWidth="1.5"/>
              </svg>
              <span className="text-[16px] font-bold text-venue-brown mt-0.5">{member.events.toLocaleString()}</span>
              <span className="text-[10px] text-venue-brown/40 font-semibold">Events</span>
            </div>
            <div className="flex-1 rounded-[14px] border border-venue-brown/10 py-2.5 flex flex-col items-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M5 8L9 4L13 8L9 12L5 8Z" fill="#84C9C9" fillOpacity="0.3"/>
                <path d="M3 9C3 5 6 3 9 3C12 3 15 5 15 9C15 12 12 15 9 15C6 15 3 12 3 9Z" stroke="#84C9C9" strokeWidth="1.5" fill="none"/>
                <path d="M6 9L8 11L12 7" stroke="#84C9C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-[16px] font-bold text-venue-brown mt-0.5">{member.likes}</span>
              <span className="text-[10px] text-venue-brown/40 font-semibold">Likes</span>
            </div>
          </div>

          {/* Top Designs */}
          <div className="px-5">
            <p className="text-[14px] font-bold text-venue-brown text-center mb-3">Top Designs</p>
            <div className="grid grid-cols-2 gap-2">
              {member.designs.map((id, i) => (
                <div key={i} className="relative rounded-[12px] overflow-hidden aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://images.unsplash.com/${id}?w=200&h=200&fit=crop`}
                    alt={`Design ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1.5 left-1.5 flex items-center gap-1 bg-black/40 rounded-full px-1.5 py-0.5">
                    <svg width="10" height="10" viewBox="0 0 20 20" fill="none">
                      <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="#F0C840"/>
                    </svg>
                    <span className="text-[10px] font-bold text-white">{designRatings[i]}</span>
                  </div>
                  <div className="absolute bottom-1.5 right-1.5 flex items-center gap-0.5 bg-black/40 rounded-full px-1.5 py-0.5">
                    <svg width="10" height="10" viewBox="0 0 18 18" fill="none">
                      <path d="M3 9C3 5 6 3 9 3C12 3 15 5 15 9C15 12 12 15 9 15C6 15 3 12 3 9Z" stroke="white" strokeWidth="1.5" fill="none"/>
                      <path d="M6 9L8 11L12 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-[10px] font-bold text-white">{designLikes[i]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ——— Invite Overlay ——— */
function InviteOverlay({ onClose, onBack, copied, onCopyLink }: { onClose: () => void; onBack: () => void; copied: boolean; onCopyLink: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleClose() { setVisible(false); setTimeout(onClose, 300); }
  function handleBack() { setVisible(false); setTimeout(onBack, 300); }

  const shareOptions = [
    { label: "Instagram", color: "#E4405F", icon: "M12 2.2h-4C4.5 2.2 2.2 4.5 2.2 8v4c0 3.5 2.3 5.8 5.8 5.8h4c3.5 0 5.8-2.3 5.8-5.8V8c0-3.5-2.3-5.8-5.8-5.8zM10 13.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7zm4-6.5a1 1 0 110-2 1 1 0 010 2z" },
    { label: "WhatsApp", color: "#25D366", icon: "M10 2a8 8 0 00-6.9 12L2 18l4.1-1.1A8 8 0 1010 2zm0 14.4a6.3 6.3 0 01-3.3-.9l-.2-.1-2.4.6.7-2.4-.2-.2A6.4 6.4 0 1010 16.4z" },
    { label: "X", color: "#000000", icon: "M3 3l6.5 8L3 17h1.5l5.5-5.1L14.5 17H18l-7-8.5L17 3h-1.5L10.5 7.6 6.5 3H3z" },
    { label: "Facebook", color: "#1877F2", icon: "M14 2H6a4 4 0 00-4 4v8a4 4 0 004 4h4v-6H8V10h2V8.5C10 6.6 11.1 5 13 5h2v2.5h-1.5c-.6 0-1 .2-1 .8V10h2.5l-.5 2H12.5v6H14a4 4 0 004-4V6a4 4 0 00-4-4z" },
  ];

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`} onClick={handleClose} />
      <div className={`relative w-full mx-0 transition-all duration-400 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <div className="bg-white rounded-t-[28px] shadow-xl overflow-hidden px-6 pb-10 pt-5">
          <div className="flex items-center justify-between mb-5">
            <button onClick={handleBack} className="w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4L6 8L10 12" stroke="#654D4E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <h2 className="text-[20px] font-bold text-venue-coral">Invite Members</h2>
            <button onClick={handleClose} className="w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="#654D4E" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
          <p className="text-[14px] text-venue-brown/60 text-center mb-6">Share with friends to join Cozy Collective!</p>
          <div className="flex justify-center gap-5 mb-8">
            {shareOptions.map((opt) => (
              <button key={opt.label} className="flex flex-col items-center gap-2 active:scale-95 transition-transform">
                <div className="w-[52px] h-[52px] rounded-full flex items-center justify-center" style={{ background: opt.color }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="white"><path d={opt.icon} /></svg>
                </div>
                <span className="text-[11px] font-semibold text-venue-brown/60">{opt.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-venue-brown/10" />
            <span className="text-[12px] text-venue-brown/40 font-semibold">OR</span>
            <div className="flex-1 h-px bg-venue-brown/10" />
          </div>
          <div className="flex items-center gap-2 bg-venue-cream rounded-[16px] p-3">
            <div className="flex-1 overflow-hidden">
              <p className="text-[12px] text-venue-brown/50 truncate">venue.app/studio/cozy-collective/invite</p>
            </div>
            <button onClick={onCopyLink} className="h-[38px] px-5 rounded-full text-white font-bold text-[13px] flex-shrink-0 active:scale-95 transition-transform"
              style={{ backgroundImage: copied ? "linear-gradient(135deg, #84C9C9, #72DA8E)" : "linear-gradient(171deg, #FFC226 20%, #F59E4D 99%)", boxShadow: "0px 2px 4px rgba(101, 77, 78, 0.15)" }}>
              {copied ? "Copied!" : "Copy Link"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ——— Studio Shop Overlay ——— */
function StudioShopOverlay({ onClose }: { onClose: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 300);
  }

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center px-6">
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
        onClick={handleClose}
      />
      <div className={`relative w-full max-w-[320px] transition-all duration-400 ease-out ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}>
        <div className="bg-white rounded-[24px] shadow-xl overflow-hidden p-6"
          style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #F3EEFF 100%)" }}
        >
          {/* Close button */}
          <button onClick={handleClose} className="absolute top-4 right-5 w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4L12 12M12 4L4 12" stroke="#654D4E" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>

          {/* Title + currency */}
          <div className="text-center mb-4">
            <h2 className="text-[22px] font-bold text-[#8B6FC0]">Studio Shop</h2>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="#A78BDA" stroke="#8B6FC0" strokeWidth="0.5"/>
              </svg>
              <span className="text-[16px] font-bold text-venue-brown">0</span>
            </div>
          </div>

          {/* Shop items */}
          <div className="flex gap-3">
            {/* Wabi-Sabi Avatar */}
            <div className="flex-1 rounded-[16px] border-2 border-[#A78BDA]/30 p-3 flex flex-col items-center bg-white">
              <h3 className="text-[13px] font-bold text-[#8B6FC0] mb-1">Wabi-Sabi Avatar</h3>
              <div className="flex items-center gap-1 mb-3">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="#A78BDA" stroke="#8B6FC0" strokeWidth="0.5"/>
                </svg>
                <span className="text-[13px] font-bold text-[#8B6FC0]">20</span>
              </div>
              {/* Sakura-themed avatar */}
              <div className="w-[72px] h-[72px] rounded-full overflow-hidden bg-[#FFF0F5] border-2 border-[#A78BDA]/20 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://api.dicebear.com/7.x/micah/svg?seed=Sakura&baseColor=f9c9b6&mouth=smile&hair=dannyPhantom&hairColor=FF69B4,FFB6C1&backgroundColor=FFDDF4"
                  alt="Wabi-Sabi Avatar"
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Japandi Title */}
            <div className="flex-1 rounded-[16px] border-2 border-[#A78BDA]/30 p-3 flex flex-col items-center bg-white">
              <h3 className="text-[13px] font-bold text-[#8B6FC0] mb-1">Japandi Title</h3>
              <div className="flex items-center gap-1 mb-3">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="#A78BDA" stroke="#8B6FC0" strokeWidth="0.5"/>
                </svg>
                <span className="text-[13px] font-bold text-[#8B6FC0]">10</span>
              </div>
              {/* Title display */}
              <div className="flex-1 flex items-center justify-center">
                <p className="text-[16px] font-bold text-[#8B6FC0]/70 text-center leading-tight">Japandi<br/>Fan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ——— Design Studios Info Overlay ——— */
function DesignStudiosInfoOverlay({ onClose }: { onClose: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 300);
  }

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center px-6">
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
        onClick={handleClose}
      />
      <div className={`relative w-full max-w-[340px] transition-all duration-400 ease-out ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}>
        <div className="bg-white rounded-[28px] shadow-xl overflow-hidden px-7 py-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[22px] font-bold text-venue-coral">Design Studios</h2>
            <button onClick={handleClose} className="w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 4L12 12M12 4L4 12" stroke="#654D4E" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <p className="text-[16px] font-bold text-venue-brown mb-4">
            Design with other designers toward shared goals!
          </p>

          <div className="space-y-3 mb-6">
            <div className="flex gap-2">
              <span className="text-venue-brown/30 mt-0.5">•</span>
              <p className="text-[14px] text-venue-brown/70 leading-snug">Your participation earns points for everyone 🌟 Unlock rewards <strong className="text-venue-brown">together</strong></p>
            </div>
            <div className="flex gap-2">
              <span className="text-venue-brown/30 mt-0.5">•</span>
              <p className="text-[14px] text-venue-brown/70 leading-snug">Unlock avatars, titles and more!</p>
            </div>
            <div className="flex gap-2">
              <span className="text-venue-brown/30 mt-0.5">•</span>
              <p className="text-[14px] text-venue-brown/70 leading-snug">Connect with fellow designers</p>
            </div>
            <div className="flex gap-2">
              <span className="text-venue-brown/30 mt-0.5">•</span>
              <p className="text-[14px] text-venue-brown/70 leading-snug">Share your designs, and inspire yourself with others&apos;</p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full h-[48px] rounded-full text-white font-bold text-[16px] active:scale-[0.97] transition-transform"
            style={{ backgroundImage: "linear-gradient(171deg, #FFC226 20%, #F59E4D 99%)", boxShadow: "0px 3px 4px rgba(242, 160, 59, 0.3), inset 0px -4px 0px rgba(225, 127, 54, 0.3)" }}
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}

function StatusIconsLight() {
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-[2px]">
        {[4, 6, 8, 10].map((h, i) => (
          <div key={i} className="w-[3px] rounded-sm bg-white/70" style={{ height: h }} />
        ))}
      </div>
      <svg width="14" height="10" viewBox="0 0 14 10" fill="white" fillOpacity="0.7">
        <path d="M1 8C3.5 3 10.5 3 13 8" fill="none" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="7" cy="9" r="1" />
      </svg>
      <div className="w-[20px] h-[10px] rounded-[2px] border border-white/50 flex items-center p-[1px]">
        <div className="h-full w-[70%] bg-white/70 rounded-[1px]" />
      </div>
    </div>
  );
}
