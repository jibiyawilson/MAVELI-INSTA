import React, { useState } from 'react';
import {
  profileAvatar,
  storyHighlights,
  instagramPosts,
  instagramReels
} from '../assets/mediaRegistry';
import StoryModal from '../components/StoryModal';
import PostModal from '../components/PostModal';

export default function InstagramProfile({ setActiveRoute, onUndevelopedClick }) {
  const [activeTab, setActiveTab] = useState('posts');
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="bg-white text-black min-h-screen font-sans pb-20 md:pb-8">
      {/* Mobile Top Header Navigation */}
      <nav className="w-full h-14 md:hidden flex items-center justify-between px-4 sticky top-0 z-30 bg-white border-b border-gray-300">
        <div className="text-lg font-semibold flex items-center gap-1 cursor-pointer">
          <span>maveli_official</span>
          <span className="material-symbols-outlined text-blue-500 text-sm" data-weight="fill">verified</span>
          <span className="material-symbols-outlined">expand_more</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onUndevelopedClick} className="p-1 hover:opacity-80">
            <span className="material-symbols-outlined">alternate_email</span>
          </button>
          <button onClick={onUndevelopedClick} className="p-1 hover:opacity-80">
            <span className="material-symbols-outlined">add_box</span>
          </button>
          <button onClick={onUndevelopedClick} className="p-1 hover:opacity-80">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="w-full md:ml-[244px] min-h-screen flex justify-center pt-6 px-4 md:px-8">
        <div className="w-full max-w-[935px]">
          
          {/* Profile Header */}
          <header className="flex flex-col md:flex-row gap-8 mb-10 items-start md:px-4">
            
            {/* Story Ring Avatar */}
            <div className="flex justify-center md:justify-start md:mr-6 shrink-0 w-full md:w-auto">
              <div
                onClick={() => setSelectedStoryIndex(0)}
                className="story-ring w-[140px] h-[140px] md:w-[150px] md:h-[150px] cursor-pointer hover:scale-105 transition-transform"
                title="View Stories"
              >
                <img
                  alt="Profile Picture"
                  className="w-full h-full rounded-full border-4 border-white object-cover"
                  src={profileAvatar}
                />
              </div>
            </div>

            {/* Profile Information & Actions */}
            <div className="flex flex-col gap-5 w-full pt-1">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-2 cursor-pointer">
                  <h2 className="text-xl md:text-[20px] font-normal">maveli_official</h2>
                  <span className="material-symbols-outlined text-[#0095F6] text-[18px]" data-weight="fill" title="Verified">verified</span>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                      isFollowing
                        ? 'bg-gray-200 text-black hover:bg-gray-300'
                        : 'bg-[#0095F6] text-white hover:bg-[#1877F2]'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>

                  <button 
                    onClick={onUndevelopedClick}
                    className="bg-[#EFEFEF] text-black px-5 py-1.5 rounded-lg text-sm font-semibold hover:bg-[#DBDBDB] transition-colors"
                  >
                    Message
                  </button>

                  <button 
                    onClick={onUndevelopedClick}
                    className="p-1 hover:opacity-80"
                  >
                    <span className="material-symbols-outlined">more_horiz</span>
                  </button>
                </div>
              </div>

              {/* Stats Desktop */}
              <ul className="hidden md:flex gap-10 text-[16px]">
                <li><span className="font-semibold">369</span> posts</li>
                <li className="cursor-pointer"><span className="font-semibold">10.8M</span> followers</li>
                <li className="cursor-pointer"><span className="font-semibold">1</span> following</li>
              </ul>

              {/* Bio Details */}
              <div className="text-[14px] leading-snug">
                <h1 className="font-semibold text-base">King Mahabali 👑</h1>
                <p className="whitespace-pre-line mt-1 text-gray-800">
                  King of the Golden Era 👑{"\n"}
                  Annual Kerala visitor 🌴{"\n"}
                  Sadya &gt; Everything 🍚{"\n"}
                  Trying to understand Gen-Z since 2026 💀{"\n"}
                  👇 Ask Maveli anything
                </p>
                <div className="mt-1 font-semibold">
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); if (setActiveRoute) setActiveRoute('lie-detector'); }}
                    className="text-[#00376B] hover:underline inline-flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[14px]">link</span>
                    maveli.liedetector.com
                  </a>
                </div>
              </div>

            </div>
          </header>

          {/* Stats Mobile */}
          <ul className="flex md:hidden justify-around border-t border-gray-200 py-3 text-[14px] text-center mb-4">
            <li className="flex flex-col"><span className="font-semibold">369</span> <span className="text-gray-500 text-xs">posts</span></li>
            <li className="flex flex-col"><span className="font-semibold">10.8M</span> <span className="text-gray-500 text-xs">followers</span></li>
            <li className="flex flex-col"><span className="font-semibold">1</span> <span className="text-gray-500 text-xs">following</span></li>
          </ul>

          {/* Story Highlights Bar */}
          <div className="flex gap-4 md:gap-8 overflow-x-auto pb-6 mb-6 scrollbar-hide px-1">
            {storyHighlights.map((story, idx) => (
              <div
                key={story.id}
                onClick={() => setSelectedStoryIndex(idx)}
                className="flex flex-col items-center gap-2 cursor-pointer group shrink-0 w-[72px] md:w-[85px]"
              >
                <div className="w-[64px] h-[64px] md:w-[77px] md:h-[77px] story-ring-highlight group-hover:scale-105 transition-transform">
                  <img
                    alt={story.title}
                    className="w-full h-full rounded-full object-cover border-[3px] border-white"
                    src={story.image}
                  />
                </div>
                <span className="text-xs font-semibold text-center truncate w-full">{story.title}</span>
              </div>
            ))}
          </div>

          {/* Navigation Tabs */}
          <div className="flex justify-center border-t border-gray-300 text-[12px] font-semibold tracking-widest text-gray-500 uppercase">
            <div className="flex gap-12 md:gap-16">
              <button
                onClick={() => setActiveTab('posts')}
                className={`flex items-center gap-1.5 h-[52px] border-t-2 transition-colors ${
                  activeTab === 'posts' ? 'border-black text-black' : 'border-transparent hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">grid_on</span>
                <span className="hidden md:inline">POSTS</span>
              </button>

              <button
                onClick={() => setActiveTab('reels')}
                className={`flex items-center gap-1.5 h-[52px] border-t-2 transition-colors ${
                  activeTab === 'reels' ? 'border-black text-black' : 'border-transparent hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">movie</span>
                <span className="hidden md:inline">REELS</span>
              </button>

              <button
                onClick={() => setActiveTab('saved')}
                className={`flex items-center gap-1.5 h-[52px] border-t-2 transition-colors ${
                  activeTab === 'saved' ? 'border-black text-black' : 'border-transparent hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">bookmark</span>
                <span className="hidden md:inline">SAVED</span>
              </button>

              <button
                onClick={() => setActiveTab('tagged')}
                className={`flex items-center gap-1.5 h-[52px] border-t-2 transition-colors ${
                  activeTab === 'tagged' ? 'border-black text-black' : 'border-transparent hover:text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">assignment_ind</span>
                <span className="hidden md:inline">TAGGED</span>
              </button>
            </div>
          </div>

          {/* Tab Content 1: Posts Grid */}
          {activeTab === 'posts' && (
            <div className="grid grid-cols-3 gap-1 md:gap-4 pb-12">
              {instagramPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="aspect-square relative group cursor-pointer overflow-hidden bg-gray-100 rounded-sm md:rounded-md shadow-xs"
                >
                  <img
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    src={post.image}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-6 text-white font-semibold">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-xl" data-weight="fill">favorite</span>
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-xl" data-weight="fill">mode_comment</span>
                      <span>{post.comments}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab Content 2: Reels Grid */}
          {activeTab === 'reels' && (
            <div className="grid grid-cols-3 gap-2 md:gap-4 pb-12">
              {instagramReels.map((reel) => (
                <div
                  key={reel.id}
                  onClick={() => setSelectedPost({ ...reel, commentsList: [] })}
                  className="aspect-[9/16] relative group cursor-pointer overflow-hidden bg-black rounded-lg shadow-md"
                >
                  <img
                    alt={reel.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                    src={reel.image}
                  />
                  <div className="absolute top-2 right-2 text-white">
                    <span className="material-symbols-outlined text-2xl">movie</span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white text-xs flex justify-between items-end">
                    <div>
                      <div className="font-semibold line-clamp-1">{reel.title}</div>
                      <div className="flex items-center gap-2 mt-1 text-white/80">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">play_arrow</span>
                          {reel.views}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab Content 3 & 4: Saved / Tagged Placeholders */}
          {(activeTab === 'saved' || activeTab === 'tagged') && (
            <div className="py-20 text-center text-gray-500">
              <div className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center mx-auto mb-3 text-3xl">
                <span className="material-symbols-outlined">{activeTab === 'saved' ? 'bookmark' : 'assignment_ind'}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                {activeTab === 'saved' ? 'Saved Posts' : 'Photos of you'}
              </h3>
              <p className="text-sm mt-1">
                {activeTab === 'saved' ? 'Only you can see what you have saved' : 'When people tag you in photos, they will appear here.'}
              </p>
            </div>
          )}

          {/* Footer */}
          <footer className="flex flex-col items-center gap-4 py-8 border-t border-gray-200 text-gray-500 text-[12px]">
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              {["Meta", "About", "Blog", "Jobs", "Help", "API", "Privacy", "Terms", "Locations", "Instagram Lite", "Threads"].map((link) => (
                <button
                  key={link}
                  onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
                  className="hover:underline cursor-pointer"
                >
                  {link}
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <span>English</span>
              <span>© 2026 Instagram from Meta</span>
            </div>
          </footer>

        </div>
      </main>

      {/* Connected Story Viewer Modal */}
      {selectedStoryIndex !== null && (
        <StoryModal
          stories={storyHighlights}
          initialStoryIndex={selectedStoryIndex}
          onClose={() => setSelectedStoryIndex(null)}
        />
      )}

      {/* Post Detail Lightbox Modal */}
      {selectedPost && (
        <PostModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="w-full h-12 md:hidden flex items-center justify-around fixed bottom-0 z-50 bg-white border-t border-gray-300">
        <button onClick={() => setActiveRoute('profile')} className="p-2 text-black hover:opacity-80">
          <span className="material-symbols-outlined text-2xl">home</span>
        </button>
        <button onClick={onUndevelopedClick} className="p-2 text-black hover:opacity-80">
          <span className="material-symbols-outlined text-2xl">search</span>
        </button>
        <button onClick={() => setActiveTab('reels')} className="p-2 text-black hover:opacity-80">
          <span className="material-symbols-outlined text-2xl">movie</span>
        </button>
        <button onClick={onUndevelopedClick} className="p-2 text-black hover:opacity-80">
          <span className="material-symbols-outlined text-2xl">add_box</span>
        </button>
        <button onClick={() => setSelectedStoryIndex(0)} className="p-1 rounded-full overflow-hidden w-7 h-7 border border-black">
          <img alt="Profile" className="w-full h-full object-cover" src={profileAvatar} />
        </button>
      </nav>

    </div>
  );
}
