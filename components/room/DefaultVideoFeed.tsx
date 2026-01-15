"use client";

import React, { RefObject } from "react";

type DefaultVideoFeedProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  username: string;
  isVideoHidden: boolean;
};

export const DefaultVideoFeed: React.FC<DefaultVideoFeedProps> = ({
  videoRef,
  username,
  isVideoHidden,
}) => {
  return (
    <div className="mb-4 md:mb-0 rounded-2xl flex-1 flex items-center justify-center bg-zinc-900 relative">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className={`w-full h-full object-cover rounded-2xl ${
          isVideoHidden ? "opacity-0" : "opacity-100"
        }`}
      />
      {isVideoHidden && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full bg-zinc-800 flex items-center justify-center">
            <span className="text-4xl text-zinc-400">
              {username.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

