import React from 'react';

const ChatMessage = ({name, message}) => {
  return (
    <div className="flex items-start gap-2 py-2 text-sm">
        <img
          className="profile-avatar h-8 w-8 shrink-0 rounded-full object-cover"
          src="https://www.pngitem.com/pimgs/m/146-1468479_my-profile-icon-blank-profile-picture-circle-hd.png"
          alt="Profile"
        />
        <span className="shrink-0 font-medium text-[#0f0f0f]">{name}</span>
        <span className="min-w-0 break-words text-[#0f0f0f]">{message}</span>
    </div>
  );
};

export default ChatMessage;
