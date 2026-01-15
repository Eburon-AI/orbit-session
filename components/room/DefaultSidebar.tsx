"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Video, VideoOff, Bell } from "lucide-react";
import type { Participant } from "./types";

type DefaultSidebarProps = {
  roomId: string;
  participants: Participant[];
  isParticipantsOpen: boolean;
  setIsParticipantsOpen: (open: boolean) => void;
  onMuteParticipant: (id: string) => void;
  onDisableVideoParticipant: (id: string) => void;
  onMuteParticipantAudio: (id: string) => void;
};

export const DefaultSidebar: React.FC<DefaultSidebarProps> = ({
  roomId,
  participants,
  isParticipantsOpen,
  setIsParticipantsOpen,
  onMuteParticipant,
  onDisableVideoParticipant,
  onMuteParticipantAudio,
}) => {
  return (
    <div className="rounded-2xl overflow-y-scroll bg-zinc-900 border-l border-zinc-800 flex flex-col">
      {/* Room Info */}
      <div className="p-4 border-b border-zinc-800">
        <h2 className="text-lg font-semibold text-white">
          Room id: <span className="text-amber-300">{roomId}</span>
        </h2>
        <p className="text-sm text-zinc-400 mt-2">
          Participants:{" "}
          <span className="text-white">{participants.length} online</span>
        </p>
      </div>

      {/* Global Controls */}
      <div className="p-4 border-b border-zinc-800 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => console.log("Waiting Room")}
        >
          Waiting Room
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => setIsParticipantsOpen(!isParticipantsOpen)}
        >
          Video List
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => console.log("Mute All")}
        >
          Mute All
        </Button>
      </div>

      {/* Orbit Translator Section */}
      <div className="p-4 border-b border-zinc-800">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-amber-300 flex items-center justify-center">
            <span className="text-xl">😊</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">
              Orbit Translator AGENT
            </h3>
            <p className="text-xs text-zinc-400">PAUSED</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Auto Detect"
            className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded text-sm text-white placeholder-zinc-400"
          />
          <button className="p-2 text-zinc-400 hover:text-white">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 002 2 2 2 0 002-2v-1a2 2 0 012-2h1.945M12 3v7m0 0v7m0-7h7m-7 0H5"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Participants List */}
      <div className="flex-1 overflow-y-auto p-4">
        <h3 className="text-sm font-semibold text-white mb-3">Participants</h3>
        <div className="space-y-3">
          {participants.map((participant) => (
            <div
              key={participant.id}
              className="flex items-center justify-between p-2 rounded hover:bg-zinc-800"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {participant.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm text-white">
                  {participant.username}
                  {participant.isYou && (
                    <span className="text-zinc-400 ml-1">(You)</span>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="p-1.5 hover:bg-zinc-700 rounded"
                  onClick={() => onMuteParticipantAudio(participant.id)}
                  title="Don't hear"
                >
                  <Bell className="w-4 h-4 text-zinc-400" />
                </button>
                <button
                  className="p-1.5 hover:bg-zinc-700 rounded"
                  onClick={() => onMuteParticipant(participant.id)}
                  title="Mute"
                >
                  {participant.isMuted ? (
                    <MicOff className="w-4 h-4 text-red-400" />
                  ) : (
                    <Mic className="w-4 h-4 text-zinc-400" />
                  )}
                </button>
                <button
                  className="p-1.5 hover:bg-zinc-700 rounded"
                  onClick={() => onDisableVideoParticipant(participant.id)}
                  title="Disable video"
                >
                  {participant.isVideoOff ? (
                    <VideoOff className="w-4 h-4 text-red-400" />
                  ) : (
                    <Video className="w-4 h-4 text-zinc-400" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

