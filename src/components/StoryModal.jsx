import React, { useState, useEffect, useCallback } from 'react';
import { profileAvatar } from '../assets/mediaRegistry';

export default function StoryModal({ stories, initialStoryIndex = 0, onClose }) {
  if (!stories || stories.length === 0) return null;

  const [storyIndex, setStoryIndex] = useState(initialStoryIndex);
  const [frameIndex, setFrameIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const currentStory = stories[storyIndex] || stories[0];
  const frames = currentStory.storyImages || [currentStory.image];

  const handleNext = useCallback(() => {
    if (frameIndex < frames.length - 1) {
      setFrameIndex((prev) => prev + 1);
      setProgress(0);
    } else if (storyIndex < stories.length - 1) {
      setStoryIndex((prev) => prev + 1);
      setFrameIndex(0);
      setProgress(0);
    } else {
      onClose();
    }
  }, [frameIndex, frames.length, storyIndex, stories.length, onClose]);

  const handlePrev = useCallback(() => {
    if (frameIndex > 0) {
      setFrameIndex((prev) => prev - 1);
      setProgress(0);
    } else if (storyIndex > 0) {
      const prevStoryIndex = storyIndex - 1;
      const prevFrames = stories[prevStoryIndex].storyImages || [stories[prevStoryIndex].image];
      setStoryIndex(prevStoryIndex);
      setFrameIndex(prevFrames.length - 1);
      setProgress(0);
    }
  }, [frameIndex, storyIndex, stories]);

  // Progress Timer
  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + 2.5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [frameIndex, storyIndex, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  const prevStory = storyIndex > 0 ? stories[storyIndex - 1] : null;
  const nextStory = storyIndex < stories.length - 1 ? stories[storyIndex + 1] : null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center backdrop-blur-md p-2 md:p-4 select-none">
      
      {/* Close Button Top Right */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-50"
        title="Close (Esc)"
      >
        <span className="material-symbols-outlined text-3xl">close</span>
      </button>

      {/* Main Container with Connected Stories */}
      <div className="relative w-full max-w-6xl flex items-center justify-center gap-4 md:gap-8">
        
        {/* Desktop Left Connected Story Preview Card */}
        {prevStory ? (
          <div
            onClick={handlePrev}
            className="hidden lg:flex flex-col items-center justify-center w-[180px] h-[320px] rounded-xl overflow-hidden bg-zinc-900 border border-white/10 opacity-50 hover:opacity-80 transition-opacity cursor-pointer relative shrink-0 shadow-lg group"
          >
            <img src={prevStory.image} alt={prevStory.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-3 text-center">
              <div className="story-ring w-12 h-12 p-0.5 mb-2">
                <img src={profileAvatar} alt="avatar" className="w-full h-full rounded-full object-cover border border-white" />
              </div>
              <span className="text-white text-xs font-bold truncate w-full">{prevStory.title}</span>
              <span className="text-white/60 text-[10px] mt-1 group-hover:underline">← Previous Story</span>
            </div>
          </div>
        ) : (
          <div className="hidden lg:block w-[180px]" />
        )}

        {/* Previous Navigation Chevron */}
        <button
          onClick={handlePrev}
          disabled={storyIndex === 0 && frameIndex === 0}
          className="text-white/80 hover:text-white p-2 rounded-full bg-black/40 hover:bg-black/80 transition-all border border-white/10 disabled:opacity-20 disabled:pointer-events-none z-30"
          title="Previous"
        >
          <span className="material-symbols-outlined text-3xl">chevron_left</span>
        </button>

        {/* ACTIVE STORY PLAYER CARD */}
        <div className="relative w-full max-w-[420px] h-[85vh] max-h-[750px] bg-black rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xl border border-gray-800 shrink-0">
          
          {/* Top Header & Segmented Progress Bars */}
          <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/85 via-black/50 to-transparent">
            {/* Progress Segmented Bar */}
            <div className="flex gap-1.5 mb-3">
              {frames.map((_, idx) => (
                <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-100 ease-linear"
                    style={{
                      width: idx < frameIndex ? '100%' : idx === frameIndex ? `${progress}%` : '0%'
                    }}
                  />
                </div>
              ))}
            </div>

            {/* User Info Header & Story Title */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="story-ring w-9 h-9 p-0.5 shrink-0">
                  <img src={profileAvatar} alt="maveli_official" className="w-full h-full rounded-full object-cover border border-white" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="text-white font-semibold text-sm">maveli_official</span>
                    <span className="material-symbols-outlined text-blue-500 text-xs" data-weight="fill">verified</span>
                  </div>
                  <span className="text-amber-400 font-semibold text-xs flex items-center gap-1">
                    <span>{currentStory.title}</span>
                    <span className="text-white/50 text-[10px]">({storyIndex + 1}/{stories.length})</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Story Frame Image */}
          <div className="relative w-full h-full flex items-center justify-center bg-zinc-950">
            <img
              src={frames[frameIndex]}
              alt={currentStory.title}
              className="w-full h-full object-contain"
            />

            {/* Left / Right Click Tap Areas */}
            <div className="absolute inset-0 flex">
              <div className="w-1/2 h-full cursor-pointer" onClick={handlePrev} title="Previous Frame/Story" />
              <div className="w-1/2 h-full cursor-pointer" onClick={handleNext} title="Next Frame/Story" />
            </div>
          </div>

          {/* Bottom Interactive Bar */}
          <div className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder={`Reply to ${currentStory.title}...`}
                className="w-full bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/60 focus:outline-none focus:border-primary-container"
              />
            </div>
            <button className="text-white hover:text-red-500 transition-colors">
              <span className="material-symbols-outlined text-2xl" data-weight="fill">favorite</span>
            </button>
            <button className="text-white hover:text-blue-400 transition-colors">
              <span className="material-symbols-outlined text-2xl">send</span>
            </button>
          </div>

        </div>

        {/* Next Navigation Chevron */}
        <button
          onClick={handleNext}
          disabled={storyIndex === stories.length - 1 && frameIndex === frames.length - 1}
          className="text-white/80 hover:text-white p-2 rounded-full bg-black/40 hover:bg-black/80 transition-all border border-white/10 disabled:opacity-20 disabled:pointer-events-none z-30"
          title="Next"
        >
          <span className="material-symbols-outlined text-3xl">chevron_right</span>
        </button>

        {/* Desktop Right Connected Story Preview Card */}
        {nextStory ? (
          <div
            onClick={handleNext}
            className="hidden lg:flex flex-col items-center justify-center w-[180px] h-[320px] rounded-xl overflow-hidden bg-zinc-900 border border-white/10 opacity-50 hover:opacity-80 transition-opacity cursor-pointer relative shrink-0 shadow-lg group"
          >
            <img src={nextStory.image} alt={nextStory.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-3 text-center">
              <div className="story-ring w-12 h-12 p-0.5 mb-2">
                <img src={profileAvatar} alt="avatar" className="w-full h-full rounded-full object-cover border border-white" />
              </div>
              <span className="text-white text-xs font-bold truncate w-full">{nextStory.title}</span>
              <span className="text-white/60 text-[10px] mt-1 group-hover:underline">Next Story →</span>
            </div>
          </div>
        ) : (
          <div className="hidden lg:block w-[180px]" />
        )}

      </div>
    </div>
  );
}
