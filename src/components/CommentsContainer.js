// import React from 'react'

// const commentData= [
//     {
//         name: "Sakshi More", 
//         text: "This is a comment",
//         replies: [{
//             name: "Madhura", 
//             text: "This is a comment",
//         }]
//     },
//     {
//         name: "Madhura More", 
//         text: "This is a comment",
//         replies: [{
//             name: "Madhura", 
//             text: "This is a comment",
//         }]
//     },
//     {
//         name: "Shiv Pawar", 
//         text: "This is a comment",
//         replies: [{
//             name: "Madhura", 
//             text: "This is a comment",
//             replies: [{
//             name: "Madhura", 
//             text: "This is a comment",
//         }],
//         }]
//     },
//     {
//         name: "Sayali More", 
//         text: "This is a comment",
//         replies: [{
//             name: "Madhura", 
//             text: "This is a comment",
//             replies: [{
//             name: "Amit", 
//             text: "This is a comment",
//             replies: [{
//             name: "Jaishree", 
//             text: "This is a comment",
//             replies: [{
//             name: "Madhukar", 
//             text: "This is a comment",
//         }]
//         }]
//         }]
//         }]
//     },
//     {
//         name: "Sandip More", 
//         text: "This is a comment",
//         replies: [{
//             name: "Madhura", 
//             text: "This is a comment",
//         }]
//     },
// ]

// const Comment = ({data}) =>{
//     const {name, text} = data;
// return(
//     <div className="flex gap-4 py-4">
//         <img
//           className="profile-avatar h-10 w-10 shrink-0 rounded-full object-cover"
//           src="https://www.pngitem.com/pimgs/m/146-1468479_my-profile-icon-blank-profile-picture-circle-hd.png"
//           alt={name}
//         />
//         <div className="min-w-0">
//             <h3 className="text-sm font-medium text-[#0f0f0f]">{name}</h3>
//             <p className="mt-1 text-sm leading-5 text-[#0f0f0f]">{text}</p>
//         </div>
//     </div> 
// )
// }

// const CommentsList = ({comments}) =>{
//     return  comments?.map((comment)=>{
//         return <div key={comment.name}>
//                 <Comment data={comment} key={comment.name}/>
//                 <div className="ml-5 border-l border-[#d9d9d9] pl-5 sm:ml-12">
//                     <CommentsList comments={comment.replies} />
//                 </div>
//             </div>
//     })
// }
// const CommentsContainer = () => {
//   return (
//     <div className="py-2">
//         <h1 className="mb-2 text-xl font-bold text-[#0f0f0f]">Comments:</h1>
//         <CommentsList comments={commentData}/>
//     </div>
//   )
// }

// export default CommentsContainer

import React, { useState } from "react";

const initialComments = [
  {
    id: 1,
    name: "CodeWithHarry",
    time: "2 hours ago",
    text: "This explanation of closures finally made it click. Thanks a ton!",
    likes: 254,
    repliesCount: 5,
    replies: [
      {
        id: 2,
        name: "ChaiAurCode",
        time: "1 hour ago",
        text: "Same here, that counter example was 🔥",
        likes: 72,
        repliesCount: 2,
        replies: [
          {
            id: 3,
            name: "TechNinja",
            time: "45 minutes ago",
            text: "I paused and rewound that part like 3 times 😂",
            likes: 19,
            repliesCount: 0,
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 4,
    name: "Dev Roadmap",
    time: "5 hours ago",
    text: "Imagine having this quality of content when we were starting out.",
    likes: 601,
    repliesCount: 12,
    replies: [],
  },
  {
    id: 5,
    name: "PixelPerfect_UI",
    time: "1 day ago",
    text: "The timestamps in the description are a lifesaver, thank you!",
    likes: 143,
    repliesCount: 3,
    replies: [],
  },
];

// Single comment (YouTube-like)
const Comment = ({ data, onToggleReplies, isRepliesOpen }) => {
  const { id, name, text, time, likes, repliesCount, replies } = data;

  return (
    <div className="flex gap-3 py-3">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="w-9 h-9 rounded-full bg-gray-300 overflow-hidden">
          <img
            src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Body */}
      <div className="flex-1">
        {/* Name + time */}
        <div className="flex items-center gap-2 text-[13px]">
          <span className="font-semibold">{name}</span>
          {time && <span className="text-xs text-gray-500">{time}</span>}
        </div>

        {/* Text */}
        <p className="text-sm mt-1">{text}</p>

        {/* Actions row */}
        <div className="flex items-center gap-4 mt-2 text-xs text-gray-600">
          <button className="flex items-center gap-1 hover:text-black">
            <span>👍</span>
            {likes ? <span>{likes}</span> : null}
          </button>
          <button className="hover:text-black">Reply</button>
        </div>

        {/* View / hide replies */}
        {replies && replies.length > 0 && (
          <button
            onClick={() => onToggleReplies(id)}
            className="mt-2 flex items-center gap-1 text-xs text-blue-600"
          >
            <span className="text-sm">{isRepliesOpen ? "▴" : "▾"}</span>
            <span>
              {isRepliesOpen ? "Hide" : "View"} {repliesCount || replies.length}{" "}
              {repliesCount === 1 ? "reply" : "replies"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

// Recursive list
const CommentsList = ({ comments, openMap, onToggleReplies }) => {
  if (!comments || comments.length === 0) return null;

  return (
    <div>
      {comments.map((comment) => {
        const isRepliesOpen = !!openMap[comment.id];

        return (
          <div key={comment.id}>
            <Comment
              data={comment}
              isRepliesOpen={isRepliesOpen}
              onToggleReplies={onToggleReplies}
            />

            {/* Nested replies when open */}
            {comment.replies && comment.replies.length > 0 && isRepliesOpen && (
              <div className="pl-6 border-l border-gray-200 ml-4">
                <CommentsList
                  comments={comment.replies}
                  openMap={openMap}
                  onToggleReplies={onToggleReplies}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const CommentsContainer = () => {
  const [comments, setComments] = useState(initialComments);
  // which comment ids have their replies open
  const [openReplies, setOpenReplies] = useState({});
  const [newComment, setNewComment] = useState("");

  // toggle “View replies / Hide replies”
  const handleToggleReplies = (id) => {
    setOpenReplies((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // add a new top-level comment
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      name: "You",
      time: "Just now",
      text: newComment.trim(),
      likes: 0,
      repliesCount: 0,
      replies: [],
    };

    // prepend like YouTube (newest on top)
    setComments((prev) => [comment, ...prev]);
    setNewComment("");
  };

  return (
    <section className="mt-6">
      <h2 className="text-lg font-semibold mb-4">
        Comments{" "}
        <span className="text-sm text-gray-500">({comments.length})</span>
      </h2>

      {/* Add comment input */}
      <form onSubmit={handleAddComment} className="flex gap-3 items-start mb-4">
        <div className="w-9 h-9 rounded-full bg-gray-300 overflow-hidden flex-shrink-0">
          <img
            src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
            alt="You"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            rows={1}
            className="w-full border-b border-gray-300 focus:border-gray-500 outline-none text-sm resize-none pb-1"
          />
          <div className="flex justify-end gap-2 mt-2 text-sm">
            <button
              type="button"
              onClick={() => setNewComment("")}
              className="px-3 py-1 rounded-full hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="px-4 py-1 rounded-full bg-blue-600 text-white disabled:bg-blue-300"
            >
              Comment
            </button>
          </div>
        </div>
      </form>

      {/* Recursive comments list */}
      <CommentsList
        comments={comments}
        openMap={openReplies}
        onToggleReplies={handleToggleReplies}
      />
    </section>
  );
};

export default CommentsContainer;