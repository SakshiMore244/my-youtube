import React from "react";

const VideoCard = ({info}) => {

const{snippet, statistics} = info;
const{channelTitle, title, thumbnails} = snippet;

  return (
<article className="min-w-0">
    <div className="aspect-video overflow-hidden rounded-xl bg-[#f2f2f2]">
      <img className="h-full w-full object-cover" alt="Video thumbnail" src={thumbnails.medium.url}/>
    </div>
    <ul className="px-3 pt-3 sm:px-0">
        <li className="overflow-hidden text-ellipsis font-semibold leading-6 text-[#0f0f0f] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
            {title}
        </li>
        <li className="mt-1 truncate text-sm text-[#606060]">
            {channelTitle}
        </li>
        <li className="mt-1 text-sm text-[#606060]">
            {statistics?.viewCount || "Views unavailable"} views
        </li>
    </ul>
  </article>
   )
};

export default VideoCard;
