
import React, { useState } from 'react';
import { 
  ChevronDown, ChevronUp, Mic, X, Check, Users, Globe, Settings, 
  Volume2, FastForward, PlayCircle, MessageSquare, Hand
} from 'lucide-react';
import { User, OrbitRole, ChatMessage } from '../types';

interface OrbitMenuProps {
  users: User[];
  onClose: () => void;
  onAllow: (userId: string) => void;
  onDeny: (userId: string) => void;
}

const OrbitMenu: React.FC<OrbitMenuProps> = ({ users, onClose, onAllow, onDeny }) => {
  const [role, setRole] = useState<OrbitRole>('SOURCE');
  const [broadcastingExpanded, setBroadcastingExpanded] = useState(true);
  const [usersExpanded, setUsersExpanded] = useState(true);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [messages] = useState<ChatMessage[]>([
    { id: '1', sender: 'Teacher', text: 'Welcome to the class everyone.', timestamp: '10:00' },
    { id: '2', sender: 'Student 1', text: 'Hello! I have a question about the homework.', timestamp: '10:01' },
    { id: '3', sender: 'Teacher', text: 'Sure, let\'s discuss it after the lecture.', timestamp: '10:02' },
  ]);

  const raisedHandUsers = users.filter(u => u.hasRaisedHand);

  return (
    <div className="flex flex-col h-full bg-[#16181c] border-l border-white/10">
      {/* Header */}
      <div className="p-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">Success Class translator</h2>
            <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">My Class ID: <span className="text-gray-300 font-mono">LWPAAE</span></p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button 
            onClick={() => setRole('SOURCE')}
            className={`flex-1 py-3 text-xs font-bold tracking-widest uppercase transition-all ${role === 'SOURCE' ? 'text-white border-b-2 border-yellow-500' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Source (Mic)
          </button>
          <button 
            onClick={() => setRole('RECEIVER')}
            className={`flex-1 py-3 text-xs font-bold tracking-widest uppercase transition-all ${role === 'RECEIVER' ? 'text-white border-b-2 border-yellow-500' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Receiver (Speaker)
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
        {/* Accordion 1: Broadcasting Settings */}
        <div className="space-y-4">
          <button 
            onClick={() => setBroadcastingExpanded(!broadcastingExpanded)}
            className="w-full flex items-center justify-between text-white font-bold hover:text-yellow-500 transition-colors"
          >
            <span className="flex items-center">
               <Settings className="w-4 h-4 mr-2" />
               Broadcasting Settings
            </span>
            {broadcastingExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
          
          {broadcastingExpanded && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              {role === 'SOURCE' ? (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase">My Language (Speaking)</label>
                    <div className="relative">
                      <select className="w-full bg-[#0a0a0c] border border-gray-800 rounded-lg p-3 text-white appearance-none focus:outline-none focus:border-yellow-500/50">
                        <option>🇺🇸 English (US)</option>
                        <option>🇪🇸 Spanish</option>
                        <option>🇫🇷 French</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase">Microphone Input</label>
                    <div className="relative">
                      <select className="w-full bg-[#0a0a0c] border border-gray-800 rounded-lg p-3 text-white appearance-none focus:outline-none focus:border-yellow-500/50">
                        <option>Default Microphone (Auto)</option>
                        <option>Internal Mic</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    </div>
                  </div>
                </>
              ) : (
                <>
                   <div className="space-y-4">
                     <div className="flex space-x-2">
                        <input placeholder="Enter code here" className="flex-1 bg-[#0a0a0c] border border-gray-800 rounded-lg p-2 text-white" />
                        <button className="bg-white/10 px-4 rounded-lg font-bold text-sm">JOIN</button>
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Speaker Output</label>
                        <select className="w-full bg-[#0a0a0c] border border-gray-800 rounded-lg p-2 text-white"><option>Default Speaker</option></select>
                     </div>
                     <div className="bg-[#1a1c20] p-4 rounded-xl border border-white/5 space-y-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase">AI Voice Controls</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-gray-500"><span>Speed</span><span>1.0x</span></div>
                          <input type="range" className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-yellow-500" />
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-gray-500"><span>Volume</span><span>1.0x</span></div>
                          <input type="range" className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-yellow-500" />
                        </div>
                     </div>
                   </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Accordion 2: Manage Users (Source) / Chat History (Receiver) */}
        <div className="space-y-4">
          <button 
            onClick={() => setUsersExpanded(!usersExpanded)}
            className="w-full flex items-center justify-between text-white font-bold hover:text-yellow-500 transition-colors"
          >
            <span className="flex items-center">
               {role === 'SOURCE' ? <Users className="w-4 h-4 mr-2" /> : <MessageSquare className="w-4 h-4 mr-2" />}
               {role === 'SOURCE' ? 'Manage Users' : 'Chat history'}
            </span>
            {usersExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {usersExpanded && (
            <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
              {role === 'SOURCE' ? (
                <>
                  {/* Hand Raised Notifications */}
                  {raisedHandUsers.map(user => (
                    <div key={user.id} className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3 flex items-center justify-between">
                      <div className="text-xs font-medium text-yellow-500">
                         User {user.name} raised a hand. Allow Speaking?
                      </div>
                      <div className="flex space-x-1">
                        <button onClick={() => onAllow(user.id)} className="p-1 bg-green-500 text-black rounded hover:bg-green-400"><Check className="w-3 h-3" /></button>
                        <button onClick={() => onDeny(user.id)} className="p-1 bg-red-500 text-white rounded hover:bg-red-400"><X className="w-3 h-3" /></button>
                      </div>
                    </div>
                  ))}

                  {/* Users List */}
                  <div className="space-y-2">
                    {users.map(user => (
                      <div key={user.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <span className="text-sm font-medium">{user.name}</span>
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Volume2 className="w-4 h-4 cursor-pointer hover:text-white" />
                          <Mic className="w-4 h-4 cursor-pointer hover:text-white" />
                          <PlayCircle className="w-4 h-4 cursor-pointer hover:text-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="bg-[#0a0a0c] rounded-xl border border-gray-800 p-4 h-[300px] flex flex-col">
                  <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
                    {messages.map(msg => (
                      <div key={msg.id} className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest">{msg.sender}</span>
                          <span className="text-[10px] text-gray-600">{msg.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed">{msg.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Status Indicator (Source Only) */}
        {role === 'SOURCE' && (
           <div className="bg-[#1a1c20] p-4 rounded-xl border border-white/5 space-y-4 mt-auto">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-gray-400 uppercase">Broadcaster Status</h4>
                <div className="px-2 py-1 bg-black/40 rounded text-[10px] font-bold text-gray-500 border border-white/5">Admin</div>
              </div>
              <div className="flex items-center space-x-3">
                 <div className={`w-2 h-2 rounded-full ${isBroadcasting ? 'bg-green-500' : 'bg-gray-600'}`}></div>
                 <span className="text-xs text-gray-400">Mic {isBroadcasting ? 'Active' : 'Off'}</span>
              </div>
              {/* Fake Audio Level Visualizer */}
              <div className="flex items-end space-x-1 h-12 overflow-hidden">
                {[4, 8, 3, 10, 6, 2, 9, 5, 7, 3].map((h, i) => (
                  <div 
                    key={i} 
                    className={`flex-1 bg-green-500/40 rounded-t-sm transition-all duration-300 ${isBroadcasting ? 'animate-bounce' : ''}`}
                    style={{ height: isBroadcasting ? `${h * 10}%` : '10%', animationDelay: `${i * 100}ms` }}
                  ></div>
                ))}
              </div>
           </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-white/10 space-y-4">
        {role === 'SOURCE' ? (
          <button 
            onClick={() => setIsBroadcasting(!isBroadcasting)}
            className={`w-full py-4 rounded-xl font-bold transition-all ${isBroadcasting ? 'bg-red-600 hover:bg-red-500' : 'bg-green-600 hover:bg-green-500'}`}
          >
            {isBroadcasting ? 'Stop Broadcasting' : 'Start Broadcasting'}
          </button>
        ) : (
          <div className="flex space-x-3">
            <button className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <Hand className="w-5 h-5 text-yellow-500" />
            </button>
            <button className="flex-1 py-4 bg-green-600 hover:bg-green-500 rounded-xl font-bold transition-all">
              Speak
            </button>
          </div>
        )}
        <div className="text-center">
          <span className="text-xs text-yellow-500 font-medium">hello world!</span>
        </div>
      </div>
    </div>
  );
};

export default OrbitMenu;
