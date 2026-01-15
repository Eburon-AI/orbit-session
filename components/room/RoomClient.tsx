"use client";

import React, { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, type SelectOption } from "@/components/ui/select";
import Link from "next/link";
import Mic from "@/public/mic.svg";
import Camera from "@/public/camera.svg";
import MicOff from "@/public/micoff.svg";
import CameraOff from "@/public/cameraoff.svg";
import Image from "next/image";
import { JoinedRoomView } from "./JoinedRoomView";

type DeviceState = {
  videoInputs: MediaDeviceInfo[];
  audioInputs: MediaDeviceInfo[];
  audioOutputs: MediaDeviceInfo[];
};

type RoomClientProps = {
  roomId: string;
};

const translatorLanguageOptions: SelectOption[] = [
  { label: "Select language…", value: "" },
  { label: "English ", value: "en" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Dutch", value: "nl" },
  { label: "Italian", value: "it" },
  { label: "Portuguese", value: "pt" },
  { label: "Arabic", value: "ar" },
  { label: "Chinese (Mandarin)", value: "zh" },
];

export const RoomClient: React.FC<RoomClientProps> = ({ roomId }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const [devices, setDevices] = useState<DeviceState>({
    videoInputs: [],
    audioInputs: [],
    audioOutputs: [],
  });
  const [selectedVideoInput, setSelectedVideoInput] = useState<string>("");
  const [selectedAudioInput, setSelectedAudioInput] = useState<string>("");
  const [selectedAudioOutput, setSelectedAudioOutput] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isRequestingMedia, setIsRequestingMedia] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoHidden, setIsVideoHidden] = useState(false);
  const [isJoined, setIsJoined] = useState(false);

  useEffect(() => {
    let active = true;

    async function initMedia() {
      if (typeof navigator === "undefined" || !navigator.mediaDevices) {
        setError("Media devices are not supported in this browser.");
        return;
      }

      setIsRequestingMedia(true);
      setError(null);

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        setMediaStream(stream);

        const deviceInfos = await navigator.mediaDevices.enumerateDevices();

        const videoInputs = deviceInfos.filter((d) => d.kind === "videoinput");
        const audioInputs = deviceInfos.filter((d) => d.kind === "audioinput");
        const audioOutputs = deviceInfos.filter(
          (d) => d.kind === "audiooutput"
        );

        setDevices({ videoInputs, audioInputs, audioOutputs });

        // Set defaults
        if (videoInputs.length && !selectedVideoInput) {
          setSelectedVideoInput(videoInputs[0].deviceId);
        }
        if (audioInputs.length && !selectedAudioInput) {
          setSelectedAudioInput(audioInputs[0].deviceId);
        }
        if (audioOutputs.length && !selectedAudioOutput) {
          setSelectedAudioOutput(audioOutputs[0].deviceId);
        }
      } catch (err) {
        console.error(err);
        setError(
          "Unable to access camera or microphone. Please check permissions."
        );
      } finally {
        if (active) {
          setIsRequestingMedia(false);
        }
      }
    }

    void initMedia();
    return () => {
      active = false;
      if (mediaStream) {
        mediaStream.getTracks().forEach((t) => t.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream;
    }
  }, [mediaStream]);

  // Sync mute state with media tracks
  useEffect(() => {
    if (!mediaStream) return;
    mediaStream.getAudioTracks().forEach((track) => {
      track.enabled = !isMuted;
    });
  }, [isMuted, mediaStream]);

  // Sync video hidden state with video tracks
  useEffect(() => {
    if (!mediaStream) return;
    mediaStream.getVideoTracks().forEach((track) => {
      track.enabled = !isVideoHidden;
    });
  }, [isVideoHidden, mediaStream]);

  const deviceOptionsFromList = (
    list: MediaDeviceInfo[],
    placeholder: string
  ): SelectOption[] => {
    return [
      { label: placeholder, value: "" },
      ...list.map((d) => ({
        label: d.label || `${d.kind} (${d.deviceId.slice(0, 6)}…)`,
        value: d.deviceId,
      })),
    ];
  };

  const handleJoinRoom = () => {
    if (!username.trim()) {
      setError("Please enter your username");
      return;
    }
    console.log("JOIN ROOM", {
      roomId,
      username,
      selectedVideoInput,
      selectedAudioInput,
      selectedAudioOutput,
      selectedLanguage,
    });
    setIsJoined(true);
    // TODO: integrate with actual room join logic
  };

  const handleLeaveRoom = () => {
    setIsJoined(false);
    // TODO: cleanup room connection
  };

  // Show joined room view if user has joined
  if (isJoined) {
    return (
      <JoinedRoomView
        roomId={roomId}
        username={username}
        mediaStream={mediaStream}
        isMuted={isMuted}
        isVideoHidden={isVideoHidden}
        onMuteToggle={() => setIsMuted((prev) => !prev)}
        onVideoToggle={() => setIsVideoHidden((prev) => !prev)}
        onLeave={handleLeaveRoom}
      />
    );
  }

  // Show setup form before joining
  return (
    <main className="mt-8 flex flex-col items-center lg:flex-row gap-8 w-full max-w-5xl">
      {/* Left: Camera preview */}
      <section className="flex-1 flex flex-col gap-3">
        <h2 className="text-sm font-semibold uppercase opacity-60 tracking-wide">
          Camera Preview
        </h2>

        <div className="relative w-full aspect-video rounded-xl border border-zinc-800 bg-zinc-900/60 overflow-hidden flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className={`w-full h-full object-cover transition-opacity ${
              isVideoHidden ? "opacity-0" : "opacity-100"
            }`}
          />

          {!mediaStream && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-zinc-400">
              {isRequestingMedia
                ? "Requesting access to camera and microphone..."
                : "No camera preview available"}
            </div>
          )}

          {/* Controls overlay */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-3">
            <button
              className={`p-4 rounded-full ${
                isMuted ? "bg-red-500 text-white hover:bg-red-600" : "bg-white"
              }`}
              onClick={() => setIsMuted((prev) => !prev)}
            >
              {isMuted ? (
                <Image src={MicOff} alt="microphone icon" />
              ) : (
                <Image src={Mic} alt="microphone icon" />
              )}
            </button>
            <button
              className={`p-4 rounded-full ${
                isVideoHidden
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-white"
              }`}
              onClick={() => setIsVideoHidden((prev) => !prev)}
            >
              {isVideoHidden ? (
                <Image src={CameraOff} alt="videocam icon" />
              ) : (
                <Image src={Camera} alt="videocam icon" />
              )}
            </button>
          </div>
        </div>

        {error && <p className="text-xs text-red-400 mt-1 max-w-md">{error}</p>}
      </section>

      {/* Right: Controls */}
      <section className="w-full max-w-md flex flex-col gap-5 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
        <h2 className="text-base font-semibold">Setup your devices</h2>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wide opacity-70">
            Username
          </label>
          <Input
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wide opacity-70">
            Camera
          </label>
          <Select
            value={selectedVideoInput}
            onChange={(e) => setSelectedVideoInput(e.target.value)}
            options={deviceOptionsFromList(
              devices.videoInputs,
              devices.videoInputs.length ? "Select camera…" : "No cameras found"
            )}
            disabled={!devices.videoInputs.length}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wide opacity-70">
            Microphone
          </label>
          <Select
            value={selectedAudioInput}
            onChange={(e) => setSelectedAudioInput(e.target.value)}
            options={deviceOptionsFromList(
              devices.audioInputs,
              devices.audioInputs.length
                ? "Select microphone…"
                : "No microphones found"
            )}
            disabled={!devices.audioInputs.length}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wide opacity-70">
            Speaker / Output
          </label>
          <Select
            value={selectedAudioOutput}
            onChange={(e) => setSelectedAudioOutput(e.target.value)}
            options={deviceOptionsFromList(
              devices.audioOutputs,
              devices.audioOutputs.length
                ? "Select speaker…"
                : "No speakers found"
            )}
            disabled={!devices.audioOutputs.length}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wide opacity-70">
            Translator Language
          </label>
          <Select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            options={translatorLanguageOptions}
          />
        </div>

        <Button
          className="mt-2 bg-amber-300 text-black hover:bg-amber-400"
          onClick={handleJoinRoom}
        >
          JOIN ROOM
        </Button>

        <Link href={"/"}>
          <Button className="w-full" variant="outline">
            Back to Main menu
          </Button>
        </Link>
      </section>
    </main>
  );
};
