"use client";

import { useState } from "react";
import LevelUpScreen from "@/components/LevelUpScreen";
import LiveEventsScreen from "@/components/LiveEventsScreen";
import StudioFeedScreen from "@/components/StudioFeedScreen";

export default function Home() {
  const [screen, setScreen] = useState<"levelup" | "live" | "studio">("levelup");
  const [hasJoinedStudio, setHasJoinedStudio] = useState(false);

  return (
    <div className="w-full h-screen overflow-hidden">
      {screen === "levelup" && (
        <LevelUpScreen onContinue={() => setScreen("live")} />
      )}
      {screen === "live" && (
        <LiveEventsScreen
          onJoinStudio={() => {
            setHasJoinedStudio(true);
            setScreen("studio");
          }}
          hasJoinedStudio={hasJoinedStudio}
        />
      )}
      {screen === "studio" && (
        <StudioFeedScreen onBack={() => setScreen("live")} />
      )}
    </div>
  );
}
