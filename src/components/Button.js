import React from 'react';

const Button = ({ name, isActive = false }) => {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
        isActive
          ? "bg-[#0f0f0f] text-white"
          : "bg-[#f2f2f2] text-[#0f0f0f] hover:bg-[#e5e5e5]"
      }`}
    >
      {name}
    </button>
  );
};

export default Button;
