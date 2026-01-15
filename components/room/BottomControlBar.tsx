"use client";

import React, { RefObject } from "react";
import { Button } from "@/components/ui/button";
import {
  Mic,
  Video,
  VideoOff,
  Headphones,
  Users,
  Hand,
  Grid3x3,
  MessageSquare,
  Settings,
  Copy,
  LogOut,
  MonitorUp,
  ClosedCaption,
  Orbit,
} from "lucide-react";
import { MobileSettingsMenu } from "./MobileSettingsMenu";

type BottomControlBarProps = {
  isMuted: boolean;
  isHeadphonesMuted: boolean;
  isVideoHidden: boolean;
  isParticipantsOpen: boolean;
  isTranscriptionOn: boolean;
  isChatOpen: boolean;
  isOrbitMenuOpen: boolean;
  onMuteToggle: () => void;
  onHeadphonesToggle: () => void;
  onVideoToggle: () => void;
  setIsParticipantsOpen: (open: boolean) => void;
  setIsTranscriptionOn: (on: boolean) => void;
  setIsChatOpen: (open: boolean) => void;
  setIsOrbitMenuOpen: (open: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  onCopyRoomUrl: () => void;
  onLeave: () => void;
  mobileMenuRef: RefObject<HTMLDivElement | null>;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
};

export const BottomControlBar: React.FC<BottomControlBarProps> = ({
  isMuted,
  isHeadphonesMuted,
  isVideoHidden,
  isParticipantsOpen,
  isTranscriptionOn,
  isChatOpen,
  isOrbitMenuOpen,
  onMuteToggle,
  onHeadphonesToggle,
  onVideoToggle,
  setIsParticipantsOpen,
  setIsTranscriptionOn,
  setIsChatOpen,
  setIsOrbitMenuOpen,
  isSettingsOpen,
  setIsSettingsOpen,
  onCopyRoomUrl,
  onLeave,
  mobileMenuRef,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}) => {
  return (
    <div className="h-20 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between px-6">
      {/* Left: Audio Status */}
      <div className="flex items-center gap-3">
        <Button
          className={`${
            isMuted
              ? "bg-red-500 hover:bg-red-600"
              : "bg-green-500 hover:bg-green-600"
          } text-white`}
          onClick={onMuteToggle}
        >
          <Mic className="w-4 h-4 mr-2" />
          SPEAK
        </Button>
        <Button
          className={`${
            isHeadphonesMuted
              ? "bg-red-500 hover:bg-red-600"
              : "bg-green-500 hover:bg-green-600"
          } text-white`}
          onClick={onHeadphonesToggle}
        >
          <Headphones className="w-4 h-4 mr-2" />
          LISTEN
        </Button>
      </div>

      {/* Middle: Control Icons - Hidden on small screens */}
      <div className="hidden md:flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className={`${isVideoHidden ? "text-red-400" : "text-zinc-400"}`}
          onClick={onVideoToggle}
          title="Webcam"
        >
          {isVideoHidden ? (
            <VideoOff className="w-5 h-5" />
          ) : (
            <Video className="w-5 h-5" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-400"
          onClick={() => console.log("Add screen")}
          title="Add screen"
        >
          <MonitorUp className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={`${
            isParticipantsOpen ? "bg-amber-300 text-black" : "text-zinc-400"
          }`}
          onClick={() => setIsParticipantsOpen(!isParticipantsOpen)}
          title="Participants"
        >
          <Users className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-400"
          onClick={() => console.log("Raise hand")}
          title="Raise hand"
        >
          <Hand className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={`${
            isTranscriptionOn ? "bg-amber-300 text-black" : "text-zinc-400"
          }`}
          onClick={() => setIsTranscriptionOn(!isTranscriptionOn)}
          title="Turn transcription on"
        >
          <ClosedCaption className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-400"
          onClick={() => console.log("Layout")}
          title="Layout"
        >
          <Grid3x3 className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={`${
            isChatOpen ? "bg-amber-300 text-black" : "text-zinc-400"
          }`}
          onClick={() => setIsChatOpen(!isChatOpen)}
          title="Turn chat on"
        >
          <MessageSquare className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={`${
            isOrbitMenuOpen ? "bg-amber-300 text-black" : "text-zinc-400"
          }`}
          onClick={() => setIsOrbitMenuOpen(!isOrbitMenuOpen)}
          title="Turn Orbit Menu on"
        >
          <Orbit className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-400"
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
          title="Audio Settings"
        >
          <Settings className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-400"
          onClick={onCopyRoomUrl}
          title="Copy room URL"
        >
          <Copy className="w-5 h-5" />
        </Button>
      </div>

      {/* Right: Leave Button */}
      <div className="flex items-center gap-2">
        <MobileSettingsMenu
        mobileMenuRef={mobileMenuRef}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        isSettingsOpen={isSettingsOpen}
          isVideoHidden={isVideoHidden}
          isParticipantsOpen={isParticipantsOpen}
          isTranscriptionOn={isTranscriptionOn}
          isChatOpen={isChatOpen}
          onVideoToggle={onVideoToggle}
          setIsParticipantsOpen={setIsParticipantsOpen}
          setIsTranscriptionOn={setIsTranscriptionOn}
          setIsChatOpen={setIsChatOpen}
          setIsSettingsOpen={setIsSettingsOpen}
          onCopyRoomUrl={onCopyRoomUrl}
        />
        <Button
          variant="ghost"
          size="icon"
          className={`flex md:hidden ${
            isOrbitMenuOpen ? "bg-amber-300 text-black" : "text-zinc-400"
          }`}
          onClick={() => setIsOrbitMenuOpen(!isOrbitMenuOpen)}
          title="Turn Orbit Menu on"
        >
          <Orbit className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-zinc-400 flex md:hidden"
          onClick={onCopyRoomUrl}
          title="Copy room URL"
        >
          <Copy className="w-5 h-5" />
        </Button>
        <Button
          className="bg-red-500 hover:bg-red-600 text-white"
          onClick={onLeave}
        >
          <LogOut className="w-4 h-4 mr-2" />
          LEAVE
        </Button>
      </div>
    </div>
  );
};

