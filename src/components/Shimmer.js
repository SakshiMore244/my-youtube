
import React from "react";

const Shimmer = () => {
  return (
    <div className="animate-pulse">
      <div className="w-full aspect-video bg-gray-300 rounded-xl"></div>

      <div className="flex gap-3 mt-3">
        <div className="w-10 h-10 rounded-full bg-gray-300 shrink-0"></div>

        <div className="flex-1 space-y-3">
          <div className="h-4 bg-gray-300 rounded w-full"></div>
          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default Shimmer;
