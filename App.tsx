
import React, { useState } from 'react';
import JoinRoom from './components/JoinRoom';
import MeetingRoom from './components/MeetingRoom';
import { ViewMode } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('JOIN');
  const [meetingId, setMeetingId] = useState('');

  const handleJoin = (id: string) => {
    setMeetingId(id);
    setView('MEETING');
  };

  const handleLeave = () => {
    setView('JOIN');
    setMeetingId('');
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center">
      {view === 'JOIN' ? (
        <JoinRoom onJoin={handleJoin} />
      ) : (
        <MeetingRoom meetingId={meetingId} onLeave={handleLeave} />
      )}
    </div>
  );
};

export default App;
