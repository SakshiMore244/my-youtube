import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
  if (!isMenuOpen) return null;

  const itemClass =
    "flex h-10 items-center gap-6 rounded-lg px-3 text-sm text-[#0f0f0f] hover:bg-[#f2f2f2] max-md:h-16 max-md:flex-1 max-md:flex-col max-md:justify-center max-md:gap-1 max-md:rounded-none max-md:px-0 max-md:text-[10px]";
  const sectionClass = "border-b border-[#e5e5e5] py-3";
  const iconClass = "h-6 w-6 shrink-0";

  return (
    <aside className="sticky top-14 h-[calc(100vh-56px)] w-60 shrink-0 overflow-y-auto bg-white px-3 text-[#0f0f0f] max-md:fixed max-md:bottom-0 max-md:left-0 max-md:right-0 max-md:top-auto max-md:z-30 max-md:h-16 max-md:w-full max-md:overflow-hidden max-md:border-t max-md:border-[#e5e5e5] max-md:px-0">
      <nav aria-label="Sidebar" className="max-md:flex max-md:h-full max-md:items-stretch">
        <div className={`${sectionClass} max-md:flex max-md:flex-1 max-md:items-stretch max-md:justify-around max-md:border-0 max-md:py-0`}>
          <Link to="/" className={`${itemClass} bg-[#f2f2f2] font-medium`}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z" />
            </svg>
            <span>Home</span>
          </Link>
          <div className={itemClass}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="m15.5 3 2.2 4.1-3.1 1.7L12.4 4.7zM9.8 6.2l2.2 4.1-3.1 1.7-2.2-4.1zM4 9.5l4.3 2.3-1.7 3.1L2.3 12.6zM10 10.5l8 4.5-8 4.5z"
              />
            </svg>
            <span>Shorts</span>
          </div>
          <div className={itemClass}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
              <path fill="currentColor" d="m10 9 5 3-5 3z" />
            </svg>
            <span>Videos</span>
          </div>
          <div className={itemClass}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="7" width="13" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="m16 10 5-3v10l-5-3z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span>Live</span>
          </div>
        </div>

        <div className={`${sectionClass} max-md:hidden`}>
          <h2 className="px-3 pb-2 text-base font-semibold">Subscriptions</h2>
          <div className={itemClass}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M12 3v12.2a3.5 3.5 0 1 1-2-3.2V6l10-2v9.2a3.5 3.5 0 1 1-2-3.2V3z" />
            </svg>
            <span>Musics</span>
          </div>
          <div className={itemClass}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="m8 5 4 7 4-7M3.5 9h8.5m4.5 0h4.5M7 19l5-7 5 7" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>Sports</span>
          </div>
          <div className={itemClass}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 8h10a4 4 0 0 1 3.8 2.8l1 3.2a2 2 0 0 1-3.2 2.1L16 14H8l-2.6 2.1a2 2 0 0 1-3.2-2.1l1-3.2A4 4 0 0 1 7 8Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
              <path d="M7 10v4m-2-2h4m7-1h.01M18 13h.01" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            </svg>
            <span>Gaming</span>
          </div>
          <div className={itemClass}>
            <svg className={iconClass} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M7 8h10M7 12h10M7 16h6" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            </svg>
            <span>News</span>
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
