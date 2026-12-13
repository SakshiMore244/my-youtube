import React from "react";
import ButtonList from "./ButtonList";
import VideoContainer from "./VideoContainer";
const MainContainer = () => {
  return (
    <main className="min-w-0 flex-1 bg-white pb-16 sm:pb-0">
      <div className="mx-auto w-full max-w-[2200px] px-4 sm:px-6">
        <ButtonList />
        <VideoContainer />
      </div>
    </main>
  );
};

export default MainContainer;
