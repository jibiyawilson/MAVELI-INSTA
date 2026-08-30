import React, { useState } from 'react';
import { profileAvatar } from '../assets/mediaRegistry';

export default function PostModal({ post, onClose }) {
  if (!post) return null;

  const [comments, setComments] = useState(post.commentsList || []);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 10000);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { user: "you", text: newComment }]);
    setNewComment('');
  };

  const toggleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikesCount(prev => prev - 1);
    } else {
      setIsLiked(true);
      setLikesCount(prev => prev + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 md:-top-10 md:-right-10 text-white bg-black/50 md:bg-transparent rounded-full p-1.5 z-30 hover:opacity-80 transition-opacity"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {/* Image Left Side */}
        <div className="md:w-3/5 bg-black flex items-center justify-center min-h-[300px] md:min-h-[500px]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-contain max-h-[75vh]"
          />
        </div>

        {/* Right Sidebar Details */}
        <div className="md:w-2/5 flex flex-col h-full justify-between bg-white border-l border-gray-200">
          
          {/* Top Author Bar */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-300">
                <img src={profileAvatar} alt="maveli_official" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center gap-1">
                <span className="font-semibold text-sm text-black">maveli_official</span>
                <span className="material-symbols-outlined text-blue-500 text-xs" data-weight="fill">verified</span>
              </div>
            </div>
            <button className="text-gray-500 hover:text-black">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>

          {/* Caption & Comments Container */}
          <div className="flex-1 p-4 overflow-y-auto max-h-[350px] space-y-4">
            {/* Caption */}
            <div className="flex gap-3 items-start">
              <img src={profileAvatar} alt="maveli_official" className="w-8 h-8 rounded-full object-cover shrink-0" />
              <div className="text-sm text-gray-900 leading-snug">
                <span className="font-semibold mr-1.5">maveli_official</span>
                <span className="whitespace-pre-line">{post.caption}</span>
                <div className="text-xs text-gray-400 mt-1">2 HOURS AGO</div>
              </div>
            </div>

            {/* Comments */}
            {comments.map((item, index) => (
              <div key={index} className="flex gap-3 items-start text-sm">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs shrink-0 uppercase">
                  {item.user[0]}
                </div>
                <div className="flex-1">
                  <span className="font-semibold text-gray-900 mr-1.5">{item.user}</span>
                  <span className="text-gray-800">{item.text}</span>
                  <div className="flex gap-3 text-xs text-gray-400 mt-1">
                    <span>1h</span>
                    <button className="font-semibold">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar */}
          <div className="border-t border-gray-200 p-4 bg-gray-50/50">
            <div className="flex items-center justify-between mb-3 text-2xl">
              <div className="flex items-center gap-4">
                <button onClick={toggleLike} className={isLiked ? "text-red-500 scale-110 transition-transform" : "text-gray-700 hover:text-gray-900"}>
                  <span className="material-symbols-outlined text-2xl" data-weight={isLiked ? "fill" : ""}>favorite</span>
                </button>
                <button className="text-gray-700 hover:text-gray-900">
                  <span className="material-symbols-outlined text-2xl">mode_comment</span>
                </button>
                <button className="text-gray-700 hover:text-gray-900">
                  <span className="material-symbols-outlined text-2xl">send</span>
                </button>
              </div>
              <button className="text-gray-700 hover:text-gray-900">
                <span className="material-symbols-outlined text-2xl">bookmark</span>
              </button>
            </div>

            <div className="font-semibold text-sm text-gray-900 mb-1">
              {likesCount.toLocaleString()} likes
            </div>

            {/* Add Comment Input */}
            <form onSubmit={handleAddComment} className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200">
              <span className="material-symbols-outlined text-gray-400 text-xl">sentiment_satisfied</span>
              <input
                type="text"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 text-sm bg-transparent border-none focus:ring-0 focus:outline-none placeholder-gray-400 text-black"
              />
              <button
                type="submit"
                disabled={!newComment.trim()}
                className="text-blue-500 font-semibold text-sm disabled:opacity-40 hover:text-blue-700"
              >
                Post
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
