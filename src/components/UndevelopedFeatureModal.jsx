import React, { useEffect } from 'react';
import { profileAvatar } from '../assets/mediaRegistry';

export default function UndevelopedFeatureModal({ isOpen, onClose }) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop with strong blur and dimming */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-300 ease-out"
        onClick={onClose}
      />
      
      {/* Royal Card Container */}
      <div className="relative w-full max-w-md bg-white border-2 border-[#d4af37] rounded-3xl overflow-hidden shadow-2xl z-10 transform scale-100 transition-all duration-300 animate-[bounce_0.5s_ease-out_1]">
        
        {/* Top gold bar pattern */}
        <div className="h-3 inst-gradient" />
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition-colors p-1.5 rounded-full hover:bg-gray-100"
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined text-2xl font-bold">close</span>
        </button>

        {/* Content Section */}
        <div className="p-8 text-center flex flex-col items-center">
          
          {/* Avatar Ring */}
          <div className="relative mb-6">
            <div className="story-ring w-24 h-24 p-[3px] hover:scale-105 transition-transform duration-300">
              <img
                src={profileAvatar}
                alt="King Mahabali"
                className="w-full h-full rounded-full border-4 border-white object-cover shadow-md"
              />
            </div>
            {/* Crown icon badge overlay */}
            <div className="absolute -top-3 -right-2 bg-amber-400 text-black border border-white rounded-full p-1 shadow-md flex items-center justify-center animate-bounce">
              <span className="material-symbols-outlined text-xl" data-weight="fill">workspace_premium</span>
            </div>
          </div>

          {/* Heading with golden style */}
          <div className="inline-block bg-amber-50 text-amber-800 border border-amber-200 text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-sm">
            👑 King's Decree
          </div>
          
          <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 leading-tight mb-4 tracking-tight px-2">
            "Look at my profile first then look for others!"
          </h2>
          
          <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed mb-8 px-4 font-sans">
            His Majesty King Mahabali has proclaimed that you must witness the golden majesty of his profile, stories, and the 
            <span className="text-[#00376B] font-semibold"> Lie Detector</span> before exploring other lands.
          </p>

          {/* Buttons */}
          <div className="w-full flex flex-col gap-2 font-sans">
            <button
              onClick={onClose}
              className="w-full inst-gradient hover:opacity-95 text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-lg active:scale-[0.98] text-sm tracking-wide"
            >
              AS YOU WISH, YOUR MAJESTY 🙇‍♂️
            </button>
            
            <button
              onClick={onClose}
              className="w-full bg-gray-50 hover:bg-gray-100 text-gray-500 font-semibold py-2.5 px-6 rounded-xl transition-all text-xs"
            >
              Close
            </button>
          </div>
          
        </div>

        {/* Decorative pattern at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 opacity-20 pointer-events-none" />
      </div>
    </div>
  );
}
