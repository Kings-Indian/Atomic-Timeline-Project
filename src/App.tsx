
import React, { useState } from 'react';
import './App.css';
import AtomicTimelineTabs from './components/AtomicTimelineTabs';
import AtomicTimelineVisual from './components/AtomicTimelineVisual';

export default function App() {
  const [activeIdx, setActiveIdx] = useState(0);
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-center mb-10">Atomic Timeline</h1>
      <AtomicTimelineTabs activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
      <AtomicTimelineVisual activeIdx={activeIdx} setActiveIdx={setActiveIdx} />
    </div>
  );
}
