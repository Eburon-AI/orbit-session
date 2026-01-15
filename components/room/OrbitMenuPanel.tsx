"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Select, type SelectOption } from "@/components/ui/select";
import { Mic, MicOff, Video, VideoOff, Volume2, Hand } from "lucide-react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Participant } from "./types";

export type OrbitMenuPanelProps = {
  roomId: string;
  activeTab: "source" | "receiver";
  setActiveTab: (tab: "source" | "receiver") => void;
  isBroadcastingSettingsOpen: boolean;
  setIsBroadcastingSettingsOpen: (open: boolean) => void;
  isManageUsersOpen: boolean;
  setIsManageUsersOpen: (open: boolean) => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  selectedMicrophone: string;
  setSelectedMicrophone: (mic: string) => void;
  audioDevices: MediaDeviceInfo[];
  isBroadcasting: boolean;
  setIsBroadcasting: (broadcasting: boolean) => void;
  transcriptionText: string;
  setTranscriptionText: (text: string) => void;
  participants: Participant[];
  onMuteParticipant: (id: string) => void;
  onDisableVideoParticipant: (id: string) => void;
  onMuteParticipantAudio: (id: string) => void;
  isMuted: boolean;
  // Receiver tab props
  isReceiverBroadcastingSettingsOpen: boolean;
  setIsReceiverBroadcastingSettingsOpen: (open: boolean) => void;
  roomCode: string;
  setRoomCode: (code: string) => void;
  selectedSpeaker: string;
  setSelectedSpeaker: (speaker: string) => void;
  voiceSpeed: number;
  setVoiceSpeed: (speed: number) => void;
  voiceVolume: number;
  setVoiceVolume: (volume: number) => void;
  receiverLanguage: string;
  setReceiverLanguage: (lang: string) => void;
  chatHistory: string;
  setChatHistory: (history: string) => void;
  isTeacherAllowingSpeak: boolean;
  setIsTeacherAllowingSpeak: (allow: boolean) => void;
  audioOutputDevices: MediaDeviceInfo[];
};

export const OrbitMenuPanel: React.FC<OrbitMenuPanelProps> = ({
  roomId,
  activeTab,
  setActiveTab,
  isBroadcastingSettingsOpen,
  setIsBroadcastingSettingsOpen,
  isManageUsersOpen,
  setIsManageUsersOpen,
  selectedLanguage,
  setSelectedLanguage,
  selectedMicrophone,
  setSelectedMicrophone,
  audioDevices,
  isBroadcasting,
  setIsBroadcasting,
  transcriptionText,
  setTranscriptionText,
  participants,
  onMuteParticipant,
  onDisableVideoParticipant,
  onMuteParticipantAudio,
  isMuted,
  // Receiver tab props
  isReceiverBroadcastingSettingsOpen,
  setIsReceiverBroadcastingSettingsOpen,
  roomCode,
  setRoomCode,
  selectedSpeaker,
  setSelectedSpeaker,
  voiceSpeed,
  setVoiceSpeed,
  voiceVolume,
  setVoiceVolume,
  receiverLanguage,
  setReceiverLanguage,
  chatHistory,
  setChatHistory,
  isTeacherAllowingSpeak,
  setIsTeacherAllowingSpeak,
  audioOutputDevices,
}) => {
  const microphoneOptions: SelectOption[] = [
    { label: "Select microphone…", value: "" },
    ...audioDevices.map((d) => ({
      label: d.label || `Microphone ${d.deviceId.slice(0, 6)}`,
      value: d.deviceId,
    })),
  ];

  const languageOptions: SelectOption[] = [
    { label: "Select language…", value: "" },
    { label: "English", value: "en" },
    { label: "Spanish", value: "es" },
    { label: "French", value: "fr" },
    { label: "German", value: "de" },
    { label: "Dutch", value: "nl" },
    { label: "Italian", value: "it" },
    { label: "Portuguese", value: "pt" },
    { label: "Arabic", value: "ar" },
    { label: "Chinese (Mandarin)", value: "zh" },
  ];

  // Mock audio level for sound wave visualization
  const audioLevels: number[] = [
    0.3, 0.5, 0.7, 0.4, 0.6, 0.8, 0.5, 0.3, 0.4, 0.6,
  ];

  return (
    <div className="w-full md:w-[60%] rounded-2xl overflow-y-auto bg-zinc-900 border-l border-zinc-800 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-zinc-800">
        <h2 className="text-lg font-semibold text-white">
          Success Class translator
        </h2>
        <p className="text-sm text-white mt-1">
          MY CLASS ID: <span className="text-amber-300">{roomId}</span>
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-800">
        <button
          onClick={() => setActiveTab("source")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "source"
              ? "text-white border-b-2 border-amber-300"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          SOURCE (MIC)
        </button>
        <button
          onClick={() => setActiveTab("receiver")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "receiver"
              ? "text-white border-b-2 border-amber-300"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          RECEIVER (SPEAKER)
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "source" && (
          <div className="space-y-4">
            {/* Broadcasting Settings - Collapsible */}
            <div className="border border-zinc-800 rounded-lg">
              <button
                onClick={() =>
                  setIsBroadcastingSettingsOpen(!isBroadcastingSettingsOpen)
                }
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="text-sm font-semibold text-white">
                  Broadcasting Settings
                </span>
                {isBroadcastingSettingsOpen ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400" />
                )}
              </button>
              {isBroadcastingSettingsOpen && (
                <div className="px-4 pb-4 space-y-3 border-t border-zinc-800">
                  <div className="flex flex-col gap-2">
                    <label className="my-2 text-xs font-medium text-zinc-400">
                      Language
                    </label>
                    <Select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      options={languageOptions}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-medium text-zinc-400">
                      Microphone Input
                    </label>
                    <Select
                      value={selectedMicrophone}
                      onChange={(e) => setSelectedMicrophone(e.target.value)}
                      options={microphoneOptions}
                      disabled={!audioDevices.length}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Manage Users - Collapsible */}
            <div className="border border-zinc-800 rounded-lg">
              <button
                onClick={() => setIsManageUsersOpen(!isManageUsersOpen)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="text-sm font-semibold text-white">
                  Manage Users
                </span>
                {isManageUsersOpen ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400" />
                )}
              </button>
              {isManageUsersOpen && (
                <div className="border-t border-zinc-800">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-zinc-800">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-zinc-400">
                            User
                          </th>
                          <th className="px-4 py-2 text-center text-xs font-medium text-zinc-400">
                            Controls
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {participants.map((participant) => (
                          <tr
                            key={participant.id}
                            className="border-b border-zinc-800 hover:bg-zinc-800/50"
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                                  <span className="text-xs font-semibold text-white">
                                    {participant.username
                                      .charAt(0)
                                      .toUpperCase()}
                                  </span>
                                </div>
                                <span className="text-sm text-white">
                                  {participant.username}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() =>
                                    onMuteParticipant(participant.id)
                                  }
                                  className="p-1.5 hover:bg-zinc-700 rounded"
                                  title="Mute"
                                >
                                  {participant.isMuted ? (
                                    <MicOff className="w-4 h-4 text-red-400" />
                                  ) : (
                                    <Mic className="w-4 h-4 text-zinc-400" />
                                  )}
                                </button>
                                <button
                                  onClick={() =>
                                    onDisableVideoParticipant(participant.id)
                                  }
                                  className="p-1.5 hover:bg-zinc-700 rounded"
                                  title="Disable video"
                                >
                                  {participant.isVideoOff ? (
                                    <VideoOff className="w-4 h-4 text-red-400" />
                                  ) : (
                                    <Video className="w-4 h-4 text-zinc-400" />
                                  )}
                                </button>
                                <button
                                  onClick={() =>
                                    onMuteParticipantAudio(participant.id)
                                  }
                                  className="p-1.5 hover:bg-zinc-700 rounded"
                                  title="Mute audio"
                                >
                                  <Volume2 className="w-4 h-4 text-zinc-400" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Broadcaster Status */}
            <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-white mb-3">
                BROADCASTER STATUS
              </h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center">
                  {isMuted ? (
                    <MicOff className="w-4 h-4 text-red-400" />
                  ) : (
                    <Mic className="w-4 h-4 text-zinc-400" />
                  )}
                </div>
                <span className="text-sm text-zinc-400">
                  {isMuted ? "Mic Off" : "Mic On"}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="ml-auto text-xs"
                  onClick={() => console.log("Admin")}
                >
                  Admin
                </Button>
              </div>
              {/* Sound Wave Visualization */}
              <div className="flex items-end gap-1 h-12">
                {audioLevels.map((level, index) => (
                  <div
                    key={index}
                    className="flex-1 bg-green-500 rounded-t transition-all"
                    style={{
                      height: `${level * 100}%`,
                      minHeight: "4px",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Start Broadcasting Button */}
            <Button
              className={`w-full ${
                isBroadcasting
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-green-500 hover:bg-green-600"
              } text-white`}
              onClick={() => setIsBroadcasting(!isBroadcasting)}
            >
              {isBroadcasting ? "Stop Broadcasting" : "Start Broadcasting"}
            </Button>

            {/* Transcription */}
            <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 min-h-[100px]">
              <p className="text-sm text-amber-300 whitespace-pre-wrap">
                {transcriptionText || "Transcription will appear here..."}
              </p>
            </div>
          </div>
        )}

        {activeTab === "receiver" && (
          <div className="space-y-4">
            {/* Broadcasting Settings - Collapsible */}
            <div className="border border-zinc-800 rounded-lg">
              <button
                onClick={() =>
                  setIsReceiverBroadcastingSettingsOpen(
                    !isReceiverBroadcastingSettingsOpen
                  )
                }
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="text-sm font-semibold text-white">
                  Broadcasting Settings
                </span>
                {isReceiverBroadcastingSettingsOpen ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400" />
                )}
              </button>
              {isReceiverBroadcastingSettingsOpen && (
                <div className="px-4 pb-4 space-y-3 border-t border-zinc-800">
                  {/* Room Code Input */}
                  <div className="flex flex-col gap-2">
                    <label className="my-2 text-xs font-medium text-zinc-400">
                      Room Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter room code"
                        value={roomCode}
                        onChange={(e) => setRoomCode(e.target.value)}
                        className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded text-sm text-white placeholder-zinc-400"
                      />
                      <Button
                        onClick={() => console.log("Join Room", roomCode)}
                        className="bg-green-500 hover:bg-green-600 text-white"
                      >
                        Join Room
                      </Button>
                    </div>
                  </div>

                  {/* Speaker Selection */}
                  <div className="flex flex-col gap-2">
                    <label className="my-2 text-xs font-medium text-zinc-400">
                      Speaker / Output
                    </label>
                    <Select
                      value={selectedSpeaker}
                      onChange={(e) => setSelectedSpeaker(e.target.value)}
                      options={[
                        { label: "Select speaker…", value: "" },
                        ...audioOutputDevices.map((d) => ({
                          label: d.label || `Speaker ${d.deviceId.slice(0, 6)}`,
                          value: d.deviceId,
                        })),
                      ]}
                      disabled={!audioOutputDevices.length}
                    />
                  </div>

                  {/* AI Voice Controls */}
                  <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-white mb-4">
                      AI Voice Controls
                    </h4>
                    <div className="space-y-4">
                      {/* Speed Control */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs font-medium text-zinc-400">
                            Speed
                          </label>
                          <span className="text-xs text-zinc-400">
                            {voiceSpeed}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={voiceSpeed}
                          onChange={(e) =>
                            setVoiceSpeed(Number(e.target.value))
                          }
                          className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                        />
                      </div>

                      {/* Volume Control */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs font-medium text-zinc-400">
                            Volume
                          </label>
                          <span className="text-xs text-zinc-400">
                            {voiceVolume}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={voiceVolume}
                          onChange={(e) =>
                            setVoiceVolume(Number(e.target.value))
                          }
                          className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Translation Language Selection */}
                  <div className="flex flex-col gap-2">
                    <label className="my-2 text-xs font-medium text-zinc-400">
                      Translation Language
                    </label>
                    <Select
                      value={receiverLanguage}
                      onChange={(e) => setReceiverLanguage(e.target.value)}
                      options={languageOptions}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Chat History */}
            <div className="bg-black border border-zinc-800 rounded-lg p-4 min-h-[300px] flex flex-col">
              <h3 className="text-sm font-semibold text-white mb-3">
                Chat history
              </h3>
              <div className="flex-1 overflow-y-auto bg-black rounded p-4 min-h-[250px]">
                <p className="text-sm text-zinc-300 whitespace-pre-wrap">
                  {chatHistory || "Translated messages will appear here..."}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="w-12 h-12 rounded-full border border-zinc-700 hover:bg-zinc-800"
                onClick={() => console.log("Raise hand")}
                title="Raise hand"
              >
                <Hand className="w-5 h-5 text-white" />
              </Button>
              <Button
                className={`flex-1 ${
                  isTeacherAllowingSpeak
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-zinc-700 hover:bg-zinc-600 cursor-not-allowed"
                } text-white h-12`}
                onClick={() => {
                  if (isTeacherAllowingSpeak) {
                    console.log("Speak");
                  }
                }}
                disabled={!isTeacherAllowingSpeak}
              >
                Speak
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

