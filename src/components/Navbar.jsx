import React from 'react';
import { profileAvatar } from '../assets/mediaRegistry';

export default function Navbar({ activeRoute, setActiveRoute, onUndevelopedClick }) {
  return (
    <aside className="hidden md:flex flex-col py-8 px-3 h-screen justify-between fixed left-0 top-0 w-[244px] border-r border-gray-300 bg-white z-40">
      <div>
        {/* Instagram Logo */}
        <div
          onClick={() => setActiveRoute('profile')}
          className="ig-logo mb-10 px-4 cursor-pointer font-insta-logo text-3xl text-black"
        >
          Instagram
        </div>

        {/* Sidebar Links */}
        <div className="flex flex-col gap-1">
          <button
            onClick={() => setActiveRoute('profile')}
            className={`flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group text-left w-full ${
              activeRoute === 'profile' ? 'font-bold bg-gray-100' : ''
            }`}
          >
            <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black" data-weight={activeRoute === 'profile' ? 'fill' : ''}>home</span>
            <span className="text-[16px] text-black">Home</span>
          </button>

          <button 
            className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group text-left w-full"
            onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
          >
            <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black">search</span>
            <span className="text-[16px] text-black">Search</span>
          </button>

          <button 
            className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group text-left w-full"
            onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
          >
            <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black">explore</span>
            <span className="text-[16px] text-black">Explore</span>
          </button>

          <button 
            className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group text-left w-full"
            onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
          >
            <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black">movie</span>
            <span className="text-[16px] text-black">Reels</span>
          </button>

          <button 
            className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group text-left w-full"
            onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
          >
            <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black">chat</span>
            <span className="text-[16px] text-black">Messages</span>
          </button>

          <button 
            className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group text-left w-full"
            onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
          >
            <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black">favorite</span>
            <span className="text-[16px] text-black">Notifications</span>
          </button>

          <button 
            className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group text-left w-full"
            onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
          >
            <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black">add_box</span>
            <span className="text-[16px] text-black">Create</span>
          </button>

          <button
            onClick={() => setActiveRoute('profile')}
            className={`flex items-center gap-4 px-4 py-3 rounded-lg text-left w-full mt-1 ${
              activeRoute === 'profile' ? 'font-bold bg-gray-100' : 'hover:bg-gray-100'
            }`}
          >
            <div className="w-7 h-7 rounded-full overflow-hidden border border-black shrink-0">
              <img alt="Profile" className="w-full h-full object-cover" src={profileAvatar} />
            </div>
            <span className="text-[16px] text-black">Profile</span>
          </button>
        </div>
      </div>

      <div>
        <button 
          className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors duration-200 group w-full text-left"
          onClick={(e) => { e.preventDefault(); onUndevelopedClick(); }}
        >
          <span className="material-symbols-outlined text-3xl group-hover:scale-105 transition-transform text-black">menu</span>
          <span className="text-[16px] text-black">More</span>
        </button>
      </div>
    </aside>
  );
}
