
import React, { useState } from 'react';
import { 
  Mic, MicOff, Camera, CameraOff, Monitor, Layout, 
  MessageSquare, Settings, LogOut, Hand, Users, MoreVertical,
  ChevronDown, X, Play, Volume2
} from 'lucide-react';
import OrbitMenu from './OrbitMenu';
import { User } from '../types';

interface MeetingRoomProps {
  meetingId: string;
  onLeave: () => void;
}

const MeetingRoom: React.FC<MeetingRoomProps> = ({ meetingId, onLeave }) => {
  const [orbitOpen, setOrbitOpen] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [raisedHand, setRaisedHand] = useState(false);
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Alex (You)', isMe: true, isTeacher: true },
    { id: '2', name: 'John Doe' },
    { id: '3', name: 'Joe Biden', hasRaisedHand: true },
    { id: '4', name: 'Someone' },
  ]);

  const handleAllowSpeaking = (userId: string) => {
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, hasRaisedHand: false, isSpeaking: true } : u
    ));
  };

  const handleDenySpeaking = (userId: string) => {
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, hasRaisedHand: false } : u
    ));
  };

  return (
    <div className="relative h-screen w-full bg-[#0f1115] flex flex-col overflow-hidden">
      {/* Top Header - Meeting ID always visible */}
      <div className="absolute top-6 right-6 z-20">
        <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center space-x-3">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Room ID:</span>
          <span className="text-lg font-mono font-bold text-white">{meetingId || 'PAA60W'}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Grid */}
        <div className="flex-1 p-6 grid grid-cols-2 gap-4 auto-rows-fr">
          {users.slice(0, 4).map((user) => (
            <div key={user.id} className="relative rounded-2xl bg-[#1a1c20] border border-white/5 overflow-hidden flex items-center justify-center group">
              <div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center">
                 <Users className="w-10 h-10 text-gray-600" />
              </div>
              <div className="absolute bottom-4 left-4 flex items-center space-x-2 px-3 py-1 bg-black/50 rounded-lg text-sm">
                <span>{user.name}</span>
                {user.isSpeaking && <Volume2 className="w-3 h-3 text-green-400 animate-pulse" />}
              </div>
              {user.hasRaisedHand && (
                 <div className="absolute top-4 left-4 p-2 bg-yellow-500 rounded-lg">
                    <Hand className="w-5 h-5 text-black" />
                 </div>
              )}
            </div>
          ))}
        </div>

        {/* Orbit Sidebar Overlay-like integration */}
        {orbitOpen && (
          <div className="w-[400px] h-full z-30 transition-all duration-300">
            <OrbitMenu 
              users={users} 
              onClose={() => setOrbitOpen(false)} 
              onAllow={handleAllowSpeaking}
              onDeny={handleDenySpeaking}
            />
          </div>
        )}
      </div>

      {/* Bottom Control Bar */}
      <div className="h-20 bg-[#0f1115] border-t border-white/5 flex items-center justify-between px-6 z-40">
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-bold uppercase tracking-widest">
            <Mic className="w-3 h-3" />
            <span>Success Speak</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-bold uppercase tracking-widest">
            <Volume2 className="w-3 h-3" />
            <span>Success Listen</span>
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <button onClick={() => setMicOn(!micOn)} className={`p-3 rounded-xl border transition-all ${micOn ? 'bg-[#1a1c20] border-white/10' : 'bg-red-500/20 border-red-500/50 text-red-500'}`}>
            {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>
          <button onClick={() => setCamOn(!camOn)} className={`p-3 rounded-xl border transition-all ${camOn ? 'bg-[#1a1c20] border-white/10' : 'bg-red-500/20 border-red-500/50 text-red-500'}`}>
            {camOn ? <Camera className="w-5 h-5" /> : <CameraOff className="w-5 h-5" />}
          </button>
          <div className="w-[1px] h-8 bg-white/10 mx-1"></div>
          <button className="p-3 rounded-xl bg-[#1a1c20] border border-white/10 hover:bg-[#25282e]"><Monitor className="w-5 h-5" /></button>
          <button className="p-3 rounded-xl bg-[#1a1c20] border border-white/10 hover:bg-[#25282e]"><Play className="w-5 h-5" /></button>
          <button className="p-3 rounded-xl bg-[#1a1c20] border border-white/10 hover:bg-[#25282e]"><Layout className="w-5 h-5" /></button>
          <button className="p-3 rounded-xl bg-[#1a1c20] border border-white/10 hover:bg-[#25282e]"><MessageSquare className="w-5 h-5" /></button>
          <button 
            onClick={() => setOrbitOpen(!orbitOpen)}
            className={`p-3 rounded-xl border transition-all ${orbitOpen ? 'bg-yellow-500 border-yellow-500 text-black' : 'bg-[#1a1c20] border-white/10 hover:bg-[#25282e]'}`}
          >
            <Settings className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-xl bg-[#1a1c20] border border-white/10 hover:bg-[#25282e]"><MoreVertical className="w-5 h-5" /></button>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setRaisedHand(!raisedHand)}
            className={`p-3 rounded-xl border transition-all ${raisedHand ? 'bg-yellow-500 border-yellow-500 text-black' : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500'}`}
          >
            <Hand className="w-5 h-5" />
          </button>
          <button 
            onClick={onLeave}
            className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>LEAVE</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MeetingRoom;
