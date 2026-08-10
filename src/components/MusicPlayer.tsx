import React, { useState } from 'react';
import { Music, X, Minus, Disc } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isOpen) {
    return (
      <div className="absolute bottom-4 left-4 z-40 pointer-events-auto font-sans">
        <button
          onClick={() => setIsOpen(true)}
          className="p-3 rounded-full bg-[#c29b62] border-4 border-[#6e3c15] hover:bg-[#d6af75] active:bg-[#a67c48] text-white shadow-lg active:scale-95 transition-all flex items-center justify-center group"
          aria-label="Open Music Player"
          style={{ textShadow: '1px 1px 0 #000' }}
        >
          <Music className="w-6 h-6 text-[#fff9e6] group-hover:animate-pulse" />
        </button>
      </div>
    );
  }

  return (
    <div className={`absolute bottom-4 left-4 z-40 pointer-events-auto font-sans transition-all duration-300 ease-in-out ${isMinimized ? 'w-48 h-14' : 'w-[340px] h-[240px]'}`}>
      <div className="w-full h-full bg-[#c29b62] border-4 border-[#6e3c15] rounded shadow-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#8b5a2b] p-2 flex items-center justify-between border-b-2 border-[#6e3c15]">
          <div className="flex items-center gap-2 text-white font-bold text-xs" style={{ textShadow: '1px 1px 0 #000' }}>
            <Disc className="w-4 h-4 animate-spin" />
            <span>Audio Alchemy Radio</span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-[#6e3c15] rounded text-white transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-[#6e3c15] rounded text-red-300 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Player Container */}
        <div className={`flex-1 bg-black w-full ${isMinimized ? 'hidden' : 'block'}`}>
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/videoseries?list=UUrm9fv9BuElMyI8rL5vAdDA&autoplay=1" 
            title="YouTube video player" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};
