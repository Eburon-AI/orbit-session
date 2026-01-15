"use client";

import React, { RefObject } from "react";
import { Button } from "@/components/ui/button";
import {
  Video,
  VideoOff,
  MonitorUp,
  Users,
  Hand,
  ClosedCaption,
  Grid3x3,
  MessageSquare,
  Settings,
} from "lucide-react";

type MobileSettingsMenuProps = {
  mobileMenuRef: RefObject<HTMLDivElement | null>;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  isVideoHidden: boolean;
  isParticipantsOpen: boolean;
  isTranscriptionOn: boolean;
  isChatOpen: boolean;
  onVideoToggle: () => void;
  setIsParticipantsOpen: (open: boolean) => void;
  setIsTranscriptionOn: (on: boolean) => void;
  setIsChatOpen: (open: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  onCopyRoomUrl: () => void;
};

export const MobileSettingsMenu: React.FC<MobileSettingsMenuProps> = ({
  mobileMenuRef,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  isVideoHidden,
  isParticipantsOpen,
  isTranscriptionOn,
  isChatOpen,
  onVideoToggle,
  setIsParticipantsOpen,
  setIsTranscriptionOn,
  setIsChatOpen,
  isSettingsOpen,
  setIsSettingsOpen,
  onCopyRoomUrl,
}) => {
  return (
    <div className="md:hidden relative" ref={mobileMenuRef}>
      <Button
        variant="ghost"
        size="icon"
        className={`${
          isMobileMenuOpen ? "bg-amber-300 text-black" : "text-zinc-400"
        }`}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        title="Settings"
      >
        <Settings className="w-5 h-5" />
      </Button>

      {/* Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="absolute bottom-full right-0 mb-2 bg-zinc-800 border border-zinc-700 rounded-lg shadow-lg p-2 min-w-[200px] z-50">
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={`${isVideoHidden ? "text-red-400" : "text-zinc-400"}`}
              onClick={() => {
                onVideoToggle();
                setIsMobileMenuOpen(false);
              }}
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
              onClick={() => {
                console.log("Add screen");
                setIsMobileMenuOpen(false);
              }}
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
              onClick={() => {
                setIsParticipantsOpen(!isParticipantsOpen);
                setIsMobileMenuOpen(false);
              }}
              title="Participants"
            >
              <Users className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-zinc-400"
              onClick={() => {
                console.log("Raise hand");
                setIsMobileMenuOpen(false);
              }}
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
              onClick={() => {
                setIsTranscriptionOn(!isTranscriptionOn);
                setIsMobileMenuOpen(false);
              }}
              title="Turn transcription on"
            >
              <ClosedCaption className="size-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-zinc-400"
              onClick={() => {
                console.log("Layout");
                setIsMobileMenuOpen(false);
              }}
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
              onClick={() => {
                setIsChatOpen(!isChatOpen);
                setIsMobileMenuOpen(false);
              }}
              title="Turn chat on"
            >
              <MessageSquare className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-zinc-400"
              onClick={() => {
                setIsSettingsOpen(!isSettingsOpen);
                setIsMobileMenuOpen(false);
              }}
              title="Audio Settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

