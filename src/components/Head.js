
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utilis/appSlice";
import "./Head.css";
import { cacheResults, setSearchResults } from "../utilis/searchSlice";

const Head = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const searchCache = useSelector((store) => store.search);
  const dispatch = useDispatch();

  const getSearchSuggestions = useCallback(async () => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      const data = await fetch(
        `/api/suggestions?q=${encodeURIComponent(searchQuery)}`
      );

      if (!data.ok) {
        throw new Error("Unable to fetch suggestions");
      }

      const json = await data.json();

      setSuggestions(json[1] || []);

      dispatch(
        cacheResults({
          [searchQuery]: json[1] || [],
        })
      );
    } catch (error) {
      console.error("Suggestions error:", error);
      setSuggestions([]);
    }
  }, [searchQuery, dispatch]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(() => {
      if (searchCache.cache[searchQuery]) {
        setSuggestions(searchCache.cache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchQuery, searchCache.cache, getSearchSuggestions]);

  const handleSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();

    if (!query) return;

    dispatch(setSearchResults(query));
    setShowSuggestions(false);
    setIsMobileSearchOpen(false);
  };

  return (
    <header className={`youtube-header${isMobileSearchOpen ? " mobile-search-active" : ""}`}>
      <div className="header-start">
        <button
          className="header-icon-button menu-button"
          type="button"
          aria-label="Toggle menu"
          onClick={() => dispatch(toggleMenu())}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <a className="youtube-brand" href="/" aria-label="YouTube home">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            alt="YouTube"
          />
          <span className="brand-region">IN</span>
        </a>
      </div>

      <div className="header-search">
        <form className="search-field" onSubmit={handleSearch}>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            type="search"
            aria-label="Search"
            placeholder="Search"
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
          />

          <button className="search-submit desktop-search-submit" type="submit" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>

          <button
            className="search-submit mobile-search-trigger"
            type="button"
            aria-label="Open search"
            onClick={() => setIsMobileSearchOpen(true)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
        </form>

        <button
          className="header-icon-button voice-search"
          type="button"
          aria-label="Search with your voice"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="9" y="2.5" width="6" height="12" rx="3" />
            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V22m-4 0h8" />
          </svg>
        </button>

        {showSuggestions && (
          <div className="absolute top-8 left-10 w-[35rem] py-2 px-5 bg-white border border-gray-100 shadow-lg rounded-lg mt-2">
            <ul>
              {suggestions.map((s) => (
                <li
                  key={s}
                  onMouseDown={(e) => e.preventDefault()}
                  className="flex font-semibold gap-4 mb-2 py-2 hover:bg-gray-100"
                  onClick={() => {
                    setSearchQuery(s);
                    dispatch(setSearchResults(s));
                    setShowSuggestions(false);
                  }}
                >
                  <svg
                    className="suggestion-search"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle cx="10.8" cy="10.8" r="6.8" />
                    <path d="m16 16 5 5" />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="header-actions">
        <button
          className="header-icon-button create-button"
          type="button"
          aria-label="Create"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Create</span>
        </button>

        <button
          className="header-icon-button notification-button"
          type="button"
          aria-label="Notifications"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" />
          </svg>
        </button>

        <img
          className="profile-avatar"
          src="https://www.pngitem.com/pimgs/m/146-1468479_my-profile-icon-blank-profile-picture-circle-hd.png"
          alt="Profile"
        />
      </div>

      {isMobileSearchOpen && (
        <div className="mobile-search-bar">
          <button
            className="mobile-search-back"
            type="button"
            aria-label="Back"
            onClick={() => {
              setIsMobileSearchOpen(false);
              setShowSuggestions(false);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6M9 12h12" />
            </svg>
          </button>

          <form className="mobile-search-form" onSubmit={handleSearch}>
            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              type="search"
              aria-label="Search"
              placeholder="Search"
            />

            <button
              className="mobile-search-clear"
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery("")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>

            <button
              className="mobile-search-submit"
              type="submit"
              aria-label="Search"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
              </svg>
            </button>
          </form>

          {showSuggestions && suggestions.length > 0 && (
            <ul className="mobile-search-suggestions">
              {suggestions.map((suggestion) => (
                <li key={suggestion}>
                  <button
                    className="mobile-search-suggestion"
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      setSearchQuery(suggestion);
                      dispatch(setSearchResults(suggestion));
                      setShowSuggestions(false);
                      setIsMobileSearchOpen(false);
                    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="10.8" cy="10.8" r="6.8" />
                      <path d="m16 16 5 5" />
                    </svg>
                    <span>{suggestion}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </header>
  );
};

export default Head;
