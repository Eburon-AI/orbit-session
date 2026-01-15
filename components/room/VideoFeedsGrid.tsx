"use client";

import React, { RefObject } from "react";
import type { Participant } from "./types";

type VideoFeedsGridProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  username: string;
  isVideoHidden: boolean;
  participants: Participant[];
};

export const VideoFeedsGrid: React.FC<VideoFeedsGridProps> = ({
  videoRef,
  username,
  isVideoHidden,
  participants,
}) => {
  return (
    <div className="hidden md:flex flex-col gap-2 w-full md:w-[40%] rounded-2xl overflow-y-auto bg-zinc-900">
      <div className="grid grid-cols-1 gap-2 p-2">
        {/* User's own video - First */}
        <div className="aspect-video rounded-lg bg-zinc-800 border border-zinc-700 relative overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className={`absolute inset-0 w-full h-full object-cover ${
              isVideoHidden ? "opacity-0" : "opacity-100"
            }`}
          />
          {isVideoHidden && (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-800">
              <div className="w-16 h-16 rounded-full bg-zinc-700 flex items-center justify-center">
                <span className="text-2xl text-zinc-400">
                  {username.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          )}
          <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 rounded text-xs text-white z-10">
            {username} (You)
          </div>
        </div>

        {/* Other participants' videos */}
        {participants
          .filter((p) => !p.isYou)
          .map((participant) => (
            <div
              key={participant.id}
              className="aspect-video rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center relative"
            >
              {participant.isVideoOff ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-purple-500 flex items-center justify-center">
                    <span className="text-2xl text-white font-semibold">
                      {participant.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-400 text-sm">
                  Video Feed
                </div>
              )}
              <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 rounded text-xs text-white">
                {participant.username}
              </div>
            </div>
          ))}
        {participants.filter((p) => !p.isYou).length === 0 && (
          <div className="aspect-video rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center">
            <p className="text-zinc-400 text-sm">No other participants</p>
          </div>
        )}
      </div>
    </div>
  );
};

