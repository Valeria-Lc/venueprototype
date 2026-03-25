"use client";

import { useEffect, useState } from "react";

interface DesignStudioOverlayProps {
  onClose: () => void;
  onSelectPace: (pace: string) => void;
}

type Step = "intro" | "pace" | "studios" | "detail";

export default function DesignStudioOverlay({
  onClose,
  onSelectPace,
}: DesignStudioOverlayProps) {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<Step>("intro");
  const [selectedPace, setSelectedPace] = useState("Flexible");
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 300);
  }

  function transitionTo(next: Step) {
    setTransitioning(true);
    setTimeout(() => {
      setStep(next);
      setTransitioning(false);
    }, 250);
  }

  function handleGetStarted() {
    transitionTo("pace");
  }

  function handleSelectPace(pace: string) {
    setSelectedPace(pace);
    transitionTo("studios");
  }

  function handleSelectStudio() {
    transitionTo("detail");
  }

  function handleJoin() {
    setVisible(false);
    setTimeout(() => onSelectPace(selectedPace), 300);
  }

  const paces = [
    { label: "Flexible", color: "#84C9C9", description: "Casual designers" },
    { label: "Active", color: "#F59E4D", description: "Steady designers" },
    { label: "Sprint", color: "#EF9180", description: "Competitive designers" },
  ];

  const studios = [
    {
      name: "Minimalist Muses",
      members: 6,
      maxMembers: 10,
      points: 50,
      maxPoints: 100,
      photo: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=200&h=200&fit=crop",
    },
    {
      name: "Cozy Collective",
      members: 8,
      maxMembers: 10,
      points: 10,
      maxPoints: 100,
      photo: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=200&h=200&fit=crop",
    },
    {
      name: "Colourful Crew",
      members: 4,
      maxMembers: 10,
      points: 80,
      maxPoints: 100,
      photo: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=200&h=200&fit=crop",
    },
  ];

  const members = [
    { name: "Sophia", title: "Minimalist Mind", level: 10, role: "Founder", avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Sophia&baseColor=f9c9b6&earringsProbability=50&glassesProbability=80&hair=fonze,full,pixie&hairColor=724133&mouth=smile" },
    { name: "Olivia", title: "Boho Brain", level: 5, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Olivia&baseColor=ac6651&hair=full,dannyPhantom&hairColor=2c1b18&earringsProbability=80&mouth=smile" },
    { name: "Emma", title: "Boho Brain", level: 7, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Emma5&baseColor=f9c9b6&hair=pixie,fonze&hairColor=b58143&glassesProbability=100&mouth=smile" },
    { name: "Ava", title: "Color Guru", level: 4, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Ava3&baseColor=d08b5b&hair=full,dannyPhantom&hairColor=1c1c1c&earringsProbability=100&mouth=smile" },
    { name: "Mia", title: "Cozy Crafter", level: 6, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Mia7&baseColor=edb98a&hair=fonze,pixie&hairColor=724133&mouth=smile" },
    { name: "Luna", title: "Style Scout", level: 3, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Luna2&baseColor=c68642&hair=full&hairColor=2c1b18&glassesProbability=100&earringsProbability=80&mouth=smile" },
    { name: "Isla", title: "Dream Weaver", level: 8, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Isla4&baseColor=f9c9b6&hair=dannyPhantom,fonze&hairColor=d6b370&earringsProbability=60&mouth=smile" },
    { name: "Zoe", title: "Trend Setter", level: 5, role: null, avatar: "https://api.dicebear.com/7.x/micah/svg?seed=Zoe2&baseColor=614335&hair=full,pixie&hairColor=1c1c1c&glassesProbability=80&earringsProbability=100&mouth=smile" },
  ];

  // Detail step uses a taller card
  const isDetail = step === "detail";

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Overlay card */}
      <div
        className={`relative w-full mx-4 transition-all duration-400 ease-out ${
          isDetail ? "mb-[60px]" : "mb-[120px]"
        } ${
          visible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        <div className={`bg-white rounded-[24px] border-2 border-venue-teal/30 shadow-xl overflow-hidden ${
          isDetail ? "max-h-[70vh] flex flex-col" : ""
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-1 flex-shrink-0">
            {isDetail ? (
              <button
                onClick={() => transitionTo("studios")}
                className="w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 4L6 8L10 12" stroke="#654D4E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : null}
            <h2 className={`text-[20px] font-bold text-venue-coral ${isDetail ? "flex-1 text-center" : ""}`}>
              {step === "intro" ? "Design Studios" : "Find Your Studio"}
            </h2>
            <button
              onClick={handleClose}
              className="w-[32px] h-[32px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M4 4L12 12M12 4L4 12"
                  stroke="#654D4E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Content — crossfade between steps */}
          <div className={`transition-opacity duration-250 ${transitioning ? "opacity-0" : "opacity-100"} ${
            isDetail ? "overflow-y-auto flex-1 min-h-0" : ""
          }`}>
            {/* Step 1: Intro */}
            {step === "intro" && (
              <div className="px-6 pb-6">
                <h3 className="text-[20px] font-bold text-venue-brown leading-snug mt-2">
                  Design with other designers toward shared goals!
                </h3>

                <ul className="mt-5 space-y-4">
                  <BulletPoint>
                    Your participation earns points for everyone 🌟{" "}
                    Unlock rewards <span className="font-bold">together</span>
                  </BulletPoint>
                  <BulletPoint>
                    Unlock avatars, titles and more!
                  </BulletPoint>
                  <BulletPoint>
                    Connect with fellow designers
                  </BulletPoint>
                  <BulletPoint>
                    Share your designs, and inspire yourself with others&apos;
                  </BulletPoint>
                </ul>

                <button
                  onClick={handleGetStarted}
                  className="mt-6 w-full max-w-[260px] mx-auto block h-[52px] rounded-full text-white font-bold text-[16px] active:scale-95 transition-transform"
                  style={{
                    backgroundImage: "linear-gradient(171deg, #FFC226 20%, #F59E4D 99%)",
                    boxShadow: "0px 3px 4px rgba(242, 160, 59, 0.3), 0px 3px 4px rgba(101, 77, 78, 0.1), inset 0px -4px 0px rgba(225, 127, 54, 0.3)",
                  }}
                >
                  Let&apos;s get started!
                </button>
              </div>
            )}

            {/* Step 2: Choose pace */}
            {step === "pace" && (
              <div className="px-6 pb-6">
                <h3 className="text-[18px] font-bold text-venue-brown leading-snug mt-3">
                  Choose your pace
                </h3>
                <p className="text-[14px] text-venue-brown/60 mt-1">
                  Design studios can be:
                </p>

                <div className="mt-4 space-y-3">
                  {paces.map((pace) => (
                    <button
                      key={pace.label}
                      onClick={() => handleSelectPace(pace.label)}
                      className="w-full flex items-center justify-between px-5 py-4 rounded-[16px] border-2 border-venue-brown/10 hover:border-venue-teal/40 active:scale-[0.98] transition-all cursor-pointer bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-[8px] h-[8px] rounded-full flex-shrink-0"
                          style={{ background: pace.color }}
                        />
                        <p className="text-[15px] text-venue-brown leading-snug text-left">
                          <span className="font-bold" style={{ color: pace.color }}>
                            {pace.label}
                          </span>
                          <span className="text-venue-brown"> – {pace.description}</span>
                        </p>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 ml-2">
                        <path d="M6 4L10 8L6 12" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Browse studios */}
            {step === "studios" && (
              <div className="px-6 pb-5">
                <div className="flex items-center justify-between mt-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[14px] font-semibold text-venue-teal">{selectedPace}</span>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2.5 4L5 6.5L7.5 4" stroke="#84C9C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-[14px] text-venue-brown/50 ml-1">Studios for you:</span>
                  </div>
                  <button className="w-[28px] h-[28px] flex items-center justify-center rounded-full hover:bg-venue-brown/5 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8C2 4.7 4.7 2 8 2C10.4 2 12.4 3.5 13.3 5.5" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M14 8C14 11.3 11.3 14 8 14C5.6 14 3.6 12.5 2.7 10.5" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M13 3V6H10" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M3 13V10H6" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <div className="space-y-3">
                  {studios.map((studio) => (
                    <button
                      key={studio.name}
                      onClick={handleSelectStudio}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-[16px] border-2 border-venue-teal/30 hover:border-venue-teal/50 active:scale-[0.98] transition-all cursor-pointer bg-white"
                    >
                      <div className="w-[52px] h-[52px] flex-shrink-0 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={studio.photo} alt={studio.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[15px] font-bold leading-tight text-venue-teal">
                          {studio.name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[11px] text-venue-brown/60">
                            Members {studio.members}/{studio.maxMembers}
                          </span>
                          <div className="flex -space-x-1.5">
                            {Array.from({ length: 3 }).map((_, i) => (
                              <div
                                key={i}
                                className="w-[16px] h-[16px] rounded-full border border-white"
                                style={{ background: ["#F5C9C0", "#C9E4E4", "#F5D9A0"][i] }}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-venue-brown/40">+</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <div className="flex-1 h-[8px] bg-venue-brown/8 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${(studio.points / studio.maxPoints) * 100}%`,
                                backgroundImage: "linear-gradient(90deg, #FFC226, #F59E4D)",
                              }}
                            />
                          </div>
                          <span className="text-[10px] font-semibold text-venue-brown/50">
                            {studio.points}/{studio.maxPoints}
                          </span>
                          <span className="text-[14px]">🎁</span>
                        </div>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0">
                        <path d="M6 4L10 8L6 12" stroke="#654D4E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.3"/>
                      </svg>
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSelectStudio}
                  className="mt-4 w-full h-[48px] rounded-full text-white font-bold text-[15px] active:scale-95 transition-transform"
                  style={{
                    backgroundImage: "linear-gradient(171deg, #FFC226 20%, #F59E4D 99%)",
                    boxShadow: "0px 3px 4px rgba(242, 160, 59, 0.3), 0px 3px 4px rgba(101, 77, 78, 0.1), inset 0px -4px 0px rgba(225, 127, 54, 0.3)",
                  }}
                >
                  Create Your Own
                </button>
              </div>
            )}

            {/* Step 4: Studio detail — Cozy Collective */}
            {step === "detail" && (
              <div className="px-6 pb-6">
                {/* Studio photo */}
                <div className="flex justify-center mt-3">
                  <div className="w-[100px] h-[100px] rounded-full overflow-hidden border-3 border-venue-teal/30 shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop"
                      alt="Cozy Collective"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Studio name + type */}
                <div className="text-center mt-3">
                  <h3 className="text-[20px] font-bold text-venue-teal">Cozy Collective</h3>
                  <p className="text-[13px] text-venue-brown/50 mt-0.5">Flexible Studio</p>
                </div>

                {/* Progress bar */}
                <div className="flex items-center gap-2 mt-3 px-4">
                  <div className="flex-1 h-[10px] bg-venue-brown/8 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: "10%",
                        backgroundImage: "linear-gradient(90deg, #FFC226, #F59E4D)",
                      }}
                    />
                  </div>
                  <span className="text-[12px] font-semibold text-venue-brown/50">10/100</span>
                  <span className="text-[16px]">🎁</span>
                </div>

                {/* Members count + Join button */}
                <div className="flex items-center justify-between mt-5 px-2">
                  <div>
                    <p className="text-[18px] font-bold text-venue-brown">Members</p>
                    <p className="text-[14px] text-venue-brown/50">8/10</p>
                  </div>
                  <button
                    onClick={handleJoin}
                    className="h-[44px] px-8 rounded-full text-white font-bold text-[15px] active:scale-95 transition-transform"
                    style={{
                      backgroundImage: "linear-gradient(171deg, #FFC226 20%, #F59E4D 99%)",
                      boxShadow: "0px 3px 4px rgba(242, 160, 59, 0.3), 0px 3px 4px rgba(101, 77, 78, 0.1), inset 0px -4px 0px rgba(225, 127, 54, 0.3)",
                    }}
                  >
                    Join
                  </button>
                </div>

                {/* Divider */}
                <div className="h-px bg-venue-brown/10 mt-4 mb-3" />

                {/* Member list */}
                <div className="space-y-3">
                  {members.map((member, i) => (
                    <div key={i} className="flex items-center gap-3">
                      {/* Avatar */}
                      <div className="w-[44px] h-[44px] flex-shrink-0 rounded-full overflow-hidden border-2 border-venue-coral/20 bg-venue-cream">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={member.avatar} alt={member.name} className="w-full h-full" />
                      </div>

                      {/* Name + title */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-bold text-venue-coral">{member.name}</p>
                        <p className="text-[12px] text-venue-brown/50">{member.title}</p>
                      </div>

                      {/* Role + level badge */}
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {member.role && (
                          <span className="text-[10px] font-semibold text-venue-brown/40">{member.role}</span>
                        )}
                        <div className="w-[26px] h-[26px] rounded-full bg-venue-teal/20 flex items-center justify-center">
                          <span className="text-[11px] font-bold text-venue-teal">{member.level}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function BulletPoint({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-[15px] text-venue-brown leading-snug">
      <span className="text-venue-brown/40 mt-1 flex-shrink-0">•</span>
      <span>{children}</span>
    </li>
  );
}
