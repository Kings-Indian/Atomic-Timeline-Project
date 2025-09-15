import React, { useState } from 'react';

const timeline = [
  { name: 'Democritus', year: '400 BCE' },
  { name: 'John Dalton', year: '1803' },
  { name: 'J.J. Thomson', year: '1897' },
  { name: 'Ernest Rutherford', year: '1911' },
  { name: 'Niels Bohr', year: '1913' },
  { name: 'Erwin Schrödinger', year: '1926' },
  { name: 'James Chadwick', year: '1932' }
];

export default function AtomicTimelineVisual({ activeIdx, setActiveIdx }: { activeIdx: number, setActiveIdx: (idx: number) => void }) {
  // Calculate year positions for scaling
  const years = timeline.map(t => parseInt(t.year.replace(/[^\d]/g, '')));
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const totalSpan = maxYear - minYear;
  // Evenly space timeline entries
  const timelineWidth = 450; // px, 1/4 of previous width
  const positions = Array.from({length: timeline.length}, (_, idx) => (idx / (timeline.length - 5)) * timelineWidth);
  return (
    <div className="w-full flex flex-col items-center mt-12">
      <h2 className="text-2xl font-bold mb-6">Visual Timeline</h2>
      <div className="w-full pl-4" style={{minHeight: '220px'}}>
        <div className="relative" style={{width: timelineWidth + 'px', minHeight: '280px', left: '-160px'}}>
          {/* Horizontal timeline line, centered between timeline texts */}
          <div className="absolute top-1/2 left-1/2 h-2 bg-gradient-to-r from-blue-300 via-blue-400 to-blue-300 rounded-full" style={{width: '100vw', transform: 'translateX(-22.5%)', zIndex: 0}} />
          <div className="w-full" style={{position: 'relative', zIndex: 1}}>
          {timeline.map((item, idx) => (
            <div
              key={idx}
              className="absolute flex flex-col items-center"
              style={{left: positions[idx] + 'px', width: '140px', padding: '0 8px', top: idx % 2 === 0 ? '20px' : '120px'}}
            >
              {idx % 2 === 0 ? (
                <>
                  {/* Entry box above dot */}
                  <button
                    className="w-full focus:outline-none"
                    style={{width: '140px', padding: '0 8px', marginBottom: '8px'}}
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Highlight ${item.name}`}
                  >
                    <div className={`bg-white rounded-xl shadow-lg px-6 py-3 flex flex-col items-center justify-center text-center transition-colors ${activeIdx === idx ? 'border-4 border-yellow-400' : 'border-2 border-blue-200'}`}>
                      <span className={`font-bold text-lg ${activeIdx === idx ? 'text-yellow-700' : 'text-blue-700'} text-center`}>{item.name}</span>
                      <span className="block text-gray-500 text-base mt-1 text-center">{item.year}</span>
                    </div>
                  </button>
                  {/* Timeline dot */}
                  <button
                    className={`w-8 h-8 rounded-full shadow-lg focus:outline-none transition-colors ${activeIdx === idx ? 'bg-yellow-400 border-4 border-yellow-600' : 'bg-blue-500 border-4 border-blue-300'}`}
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Highlight ${item.name}`}
                  />
                </>
              ) : (
                <>
                  {/* Timeline dot */}
                  <button
                    className={`w-8 h-8 rounded-full mb-3 shadow-lg focus:outline-none transition-colors ${activeIdx === idx ? 'bg-yellow-400 border-4 border-yellow-600' : 'bg-blue-500 border-4 border-blue-300'}`}
                    style={{marginBottom: '8px'}}
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Highlight ${item.name}`}
                  />
                  {/* Entry box below dot */}
                  <button
                    className="w-full focus:outline-none"
                    style={{width: '140px', padding: '0 8px'}}
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Highlight ${item.name}`}
                  >
                    <div className={`bg-white rounded-xl shadow-lg px-6 py-3 flex flex-col items-center justify-center text-center transition-colors ${activeIdx === idx ? 'border-4 border-yellow-400' : 'border-2 border-blue-200'}`}>
                      <span className={`font-bold text-lg ${activeIdx === idx ? 'text-yellow-700' : 'text-blue-700'} text-center`}>{item.name}</span>
                      <span className="block text-gray-500 text-base mt-1 text-center">{item.year}</span>
                    </div>
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
