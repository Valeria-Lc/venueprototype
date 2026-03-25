"use client";

import { useEffect, useState } from "react";

interface FindStudioOverlayProps {
  onClose: () => void;
  onSelect: (pace: string) => void;
}

export default function FindStudioOverlay({
  onClose,
  onSelect,
}: FindStudioOverlayProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 300);
  }

  function handleSelect(pace: string) {
    setVisible(false);
    setTimeout(() => onSelect(pace), 300);
  }

  const paces = [
    {
      label: "Flexible",
      color: "#84C9C9",
      description: "Casual designers",
    },
    {
      label: "Active",
      color: "#F59E4D",
      description: "Steady designers",
    },
    {
      label: "Sprint",
      color: "#EF9180",
      description: "Competitive designers",
    },
  ];

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Card */}
      <div
        className={`relative w-full mx-4 mb-[120px] transition-all duration-400 ease-out ${
          visible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-95"
        }`}
      >
        <div className="bg-white rounded-[24px] border-2 border-venue-teal/30 shadow-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-1">
            <h2 className="text-[20px] font-bold text-venue-coral">
              Find Your Studio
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

          {/* Content */}
          <div className="px-6 pb-6">
            <h3 className="text-[18px] font-bold text-venue-brown leading-snug mt-3">
              Choose your pace
            </h3>
            <p className="text-[14px] text-venue-brown/60 mt-1">
              Design studios can be:
            </p>

            {/* Pace options */}
            <div className="mt-4 space-y-3">
              {paces.map((pace) => (
                <button
                  key={pace.label}
                  onClick={() => handleSelect(pace.label)}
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
        </div>
      </div>
    </div>
  );
}
