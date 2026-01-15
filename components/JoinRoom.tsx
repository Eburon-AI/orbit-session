
import React, { useState } from 'react';
import { Zap, Lock, Calendar, Globe } from 'lucide-react';

interface JoinRoomProps {
  onJoin: (id: string) => void;
}

const JoinRoom: React.FC<JoinRoomProps> = ({ onJoin }) => {
  const [code, setCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) {
      onJoin(`MEET-${code.toUpperCase()}`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 w-full max-w-lg px-4">
      <div className="text-center space-y-1">
        <h1 className="text-4xl font-bold tracking-tight text-white flex items-center justify-center">
          SUCCESS <span className="text-yellow-500 ml-2">CLASS</span>
        </h1>
      </div>

      <div className="w-full space-y-4">
        {/* Instant Class Card */}
        <button className="w-full p-6 rounded-2xl bg-[#1a1c20] border border-white/5 hover:bg-[#25282e] transition-all group">
          <div className="flex flex-col items-center space-y-2">
            <Zap className="text-yellow-400 w-8 h-8 group-hover:scale-110 transition-transform" />
            <h2 className="text-lg font-semibold">Start Instant Class</h2>
            <p className="text-sm text-gray-500">Create Room & Take Floor</p>
          </div>
        </button>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#1a1c20] border border-white/5 hover:bg-[#25282e] transition-all">
            <Lock className="w-6 h-6 text-gray-400 mb-2" />
            <span className="text-sm font-medium">Join</span>
          </button>
          <button className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#1a1c20] border border-white/5 hover:bg-[#25282e] transition-all">
            <Calendar className="w-6 h-6 text-gray-400 mb-2" />
            <span className="text-sm font-medium">Schedule</span>
          </button>
        </div>

        {/* Improved Join Flow */}
        <form onSubmit={handleSubmit} className="space-y-4 mt-8">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <span className="text-gray-500 font-medium">MEET-</span>
            </div>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="XXXXX"
              className="w-full bg-[#0a0a0c] border border-gray-800 rounded-xl py-4 pl-[70px] pr-4 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all font-mono tracking-widest text-lg"
              maxLength={10}
            />
          </div>
          
          <button
            type="submit"
            disabled={!code.trim()}
            className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 disabled:bg-yellow-800 disabled:text-yellow-900 text-black font-bold rounded-xl transition-all uppercase tracking-wider"
          >
            Connect to Orbit
          </button>
        </form>
      </div>

      <div className="flex items-center space-x-2 text-xs text-green-500">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        <span>ONLINE ID: E8305556</span>
      </div>
    </div>
  );
};

export default JoinRoom;
