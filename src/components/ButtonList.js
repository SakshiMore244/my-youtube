import React from 'react';
import Button from './Button';

const list = ["All", "Music", "Sports", "Gaming", "News", "Cooking"];
const ButtonList = () => {
  return (
    <div className="sticky top-14 z-10 -mx-4 flex gap-3 overflow-x-auto bg-white px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6">
      {list.map((item) => (
        <Button key={item} name={item} isActive={item === "All"} />
      ))}
    </div>
  );
};

export default ButtonList;

