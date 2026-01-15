"use client";

import React, { useRef, useEffect, useState } from "react";
import { toast } from "sonner";
import { VideoFeedsGrid } from "./VideoFeedsGrid";
import { DefaultVideoFeed } from "./DefaultVideoFeed";
import { DefaultSidebar } from "./DefaultSidebar";
import { BottomControlBar } from "./BottomControlBar";
import { OrbitMenuPanel } from "./OrbitMenuPanel";
import type { Participant } from "./types";

type JoinedRoomViewProps = {
  roomId: string;
  username: string;
  mediaStream: MediaStream | null;
  isMuted: boolean;
  isVideoHidden: boolean;
  onMuteToggle: () => void;
  onVideoToggle: () => void;
  onLeave: () => void;
};

export const JoinedRoomView: React.FC<JoinedRoomViewProps> = ({
  roomId,
  username,
  mediaStream,
  isMuted,
  isVideoHidden,
  onMuteToggle,
  onVideoToggle,
  onLeave,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const [isHeadphonesMuted, setIsHeadphonesMuted] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [isTranscriptionOn, setIsTranscriptionOn] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isOrbitMenuOpen, setIsOrbitMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Orbit menu states
  const [activeTab, setActiveTab] = useState<"source" | "receiver">("source");
  const [isBroadcastingSettingsOpen, setIsBroadcastingSettingsOpen] =
    useState(false);
  const [isManageUsersOpen, setIsManageUsersOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [selectedMicrophone, setSelectedMicrophone] = useState<string>("");
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [transcriptionText, setTranscriptionText] = useState<string>("");
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);

  // Receiver tab states
  const [
    isReceiverBroadcastingSettingsOpen,
    setIsReceiverBroadcastingSettingsOpen,
  ] = useState(false);
  const [roomCode, setRoomCode] = useState<string>("");
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>("");
  const [voiceSpeed, setVoiceSpeed] = useState<number>(50);
  const [voiceVolume, setVoiceVolume] = useState<number>(50);
  const [receiverLanguage, setReceiverLanguage] = useState<string>("");
  const [chatHistory, setChatHistory] = useState<string>("");
  const [isTeacherAllowingSpeak, setIsTeacherAllowingSpeak] = useState(false);
  const [audioOutputDevices, setAudioOutputDevices] = useState<
    MediaDeviceInfo[]
  >([]);

  // Mock participants - in real app, this would come from a state management system
  const [participants] = useState<Participant[]>([
    {
      id: "1",
      username: username || "You",
      isMuted: isMuted,
      isVideoOff: isVideoHidden,
      isYou: true,
    },
  ]);

  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream;
      void videoRef.current.play().catch(() => {});
    }
  }, [mediaStream, isOrbitMenuOpen]);

  // Load audio devices for Orbit menu
  useEffect(() => {
    const loadAudioDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter((d) => d.kind === "audioinput");
        const audioOutputs = devices.filter((d) => d.kind === "audiooutput");
        setAudioDevices(audioInputs);
        setAudioOutputDevices(audioOutputs);
        if (audioInputs.length > 0 && !selectedMicrophone) {
          setSelectedMicrophone(audioInputs[0].deviceId);
        }
        if (audioOutputs.length > 0 && !selectedSpeaker) {
          setSelectedSpeaker(audioOutputs[0].deviceId);
        }
      } catch (err) {
        console.error("Error loading audio devices:", err);
      }
    };
    if (isOrbitMenuOpen) {
      void loadAudioDevices();
    }
  }, [isOrbitMenuOpen, selectedMicrophone, selectedSpeaker]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const handleCopyRoomUrl = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    toast.success("Room URL is succesfully copied!");
  };

  const handleMuteParticipant = (participantId: string) => {
    // TODO: Implement mute participant logic
    console.log("Mute participant", participantId);
  };

  const handleDisableVideoParticipant = (participantId: string) => {
    // TODO: Implement disable video logic
    console.log("Disable video for participant", participantId);
  };

  const handleMuteParticipantAudio = (participantId: string) => {
    // TODO: Implement mute participant audio (don't hear them)
    console.log("Mute audio for participant", participantId);
  };

  return (
    <div className="fixed inset-0 flex flex-col h-screen w-full bg-zinc-950 z-50">
      <div className="flex flex-col md:flex-row md:gap-2 flex-1 overflow-hidden p-2">
        {/* Left: Video Feeds - User's video + Other participants */}
        {isOrbitMenuOpen ? (
          <VideoFeedsGrid
            videoRef={videoRef}
            username={username}
            isVideoHidden={isVideoHidden}
            participants={participants}
          />
        ) : (
          <DefaultVideoFeed
            videoRef={videoRef}
            username={username}
            isVideoHidden={isVideoHidden}
          />
        )}

        {/* Right Sidebar - Orbit Menu or Default */}
        {isOrbitMenuOpen ? (
          <>
            {/* Orbit Menu Panel - Takes ~60% width on desktop */}
            <OrbitMenuPanel
              roomId={roomId}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              isBroadcastingSettingsOpen={isBroadcastingSettingsOpen}
              setIsBroadcastingSettingsOpen={setIsBroadcastingSettingsOpen}
              isManageUsersOpen={isManageUsersOpen}
              setIsManageUsersOpen={setIsManageUsersOpen}
              selectedLanguage={selectedLanguage}
              setSelectedLanguage={setSelectedLanguage}
              selectedMicrophone={selectedMicrophone}
              setSelectedMicrophone={setSelectedMicrophone}
              audioDevices={audioDevices}
              isBroadcasting={isBroadcasting}
              setIsBroadcasting={setIsBroadcasting}
              transcriptionText={transcriptionText}
              setTranscriptionText={setTranscriptionText}
              participants={participants}
              onMuteParticipant={handleMuteParticipant}
              onDisableVideoParticipant={handleDisableVideoParticipant}
              onMuteParticipantAudio={handleMuteParticipantAudio}
              isMuted={isMuted}
              // Receiver tab props
              isReceiverBroadcastingSettingsOpen={
                isReceiverBroadcastingSettingsOpen
              }
              setIsReceiverBroadcastingSettingsOpen={
                setIsReceiverBroadcastingSettingsOpen
              }
              roomCode={roomCode}
              setRoomCode={setRoomCode}
              selectedSpeaker={selectedSpeaker}
              setSelectedSpeaker={setSelectedSpeaker}
              voiceSpeed={voiceSpeed}
              setVoiceSpeed={setVoiceSpeed}
              voiceVolume={voiceVolume}
              setVoiceVolume={setVoiceVolume}
              receiverLanguage={receiverLanguage}
              setReceiverLanguage={setReceiverLanguage}
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              isTeacherAllowingSpeak={isTeacherAllowingSpeak}
              setIsTeacherAllowingSpeak={setIsTeacherAllowingSpeak}
              audioOutputDevices={audioOutputDevices}
            />
            {/* User Webcams Grid - Shows other users' videos */}
            <div className="hidden md:flex flex-col gap-2 w-full md:w-[40%] rounded-2xl overflow-y-auto">
              <div className="grid grid-cols-1 gap-2 p-2">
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
                    <p className="text-zinc-400 text-sm">
                      No other participants
                    </p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <DefaultSidebar
            roomId={roomId}
            participants={participants}
            isParticipantsOpen={isParticipantsOpen}
            setIsParticipantsOpen={setIsParticipantsOpen}
            onMuteParticipant={handleMuteParticipant}
            onDisableVideoParticipant={handleDisableVideoParticipant}
            onMuteParticipantAudio={handleMuteParticipantAudio}
          />
        )}
      </div>

      {/* Bottom Control Bar */}
      <BottomControlBar
        isMuted={isMuted}
        isHeadphonesMuted={isHeadphonesMuted}
        isVideoHidden={isVideoHidden}
        isParticipantsOpen={isParticipantsOpen}
        isTranscriptionOn={isTranscriptionOn}
        isChatOpen={isChatOpen}
        isOrbitMenuOpen={isOrbitMenuOpen}
        onMuteToggle={onMuteToggle}
        onHeadphonesToggle={() => setIsHeadphonesMuted(!isHeadphonesMuted)}
        onVideoToggle={onVideoToggle}
        setIsParticipantsOpen={setIsParticipantsOpen}
        setIsTranscriptionOn={setIsTranscriptionOn}
        setIsChatOpen={setIsChatOpen}
        setIsOrbitMenuOpen={setIsOrbitMenuOpen}
        isSettingsOpen={isSettingsOpen}
        setIsSettingsOpen={setIsSettingsOpen}
        onCopyRoomUrl={handleCopyRoomUrl}
        onLeave={onLeave}
        mobileMenuRef={mobileMenuRef}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
    </div>
  );
};
