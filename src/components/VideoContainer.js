
import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  YOUTUBE_VIDEOS_API,
  YOUTUBE_SEARCH_RESULTS_API,
} from "../utilis/constants";
import VideoCard from "./VideoCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  addVideos,
  setNextPageToken,
  setNewVideos,
} from "../utilis/videoSlice";

const VideoContainer = () => {
  const videoResults = useSelector((store) => store.video.videos ?? []);
  const searchResults = useSelector((store) => store.search.query);
  const dispatch = useDispatch();
  const nextPageToken = useSelector((store) => store.video.nextPageToken);

  const observerRef = useRef(null);
  const loadingRef = useRef(false);
  const nextPageTokenRef = useRef(nextPageToken);

  nextPageTokenRef.current = nextPageToken;

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Keywords to hide unwanted videos
  const blockedKeywords = [
    "bhojpuri",
    "kambal odha",
    "sheru",
    "shru",
    "vinay",
    "badmash",
  ];

  // Filter videos based on title and channel name
  const filteredVideos = videoResults.filter((video) => {
    const title = video.snippet?.title?.toLowerCase() || "";
    const channel = video.snippet?.channelTitle?.toLowerCase() || "";

    return !blockedKeywords.some(
      (keyword) =>
        title.includes(keyword) || channel.includes(keyword)
    );
  });

  const getVideos = useCallback(
    async (isNextPage = false) => {
      const pageToken = nextPageTokenRef.current;

      if (loadingRef.current || (isNextPage && !pageToken)) return;

      loadingRef.current = true;
      setIsLoading(true);
      setError("");

      try {
        let data;
        let url = YOUTUBE_VIDEOS_API;

        if (isNextPage && pageToken) {
          url += `&pageToken=${pageToken}`;
        }

        if (searchResults.length === 0) {
          // Home API
          data = await fetch(url);
        } else {
          // Search API
          data = await fetch(
            `${YOUTUBE_SEARCH_RESULTS_API}${encodeURIComponent(searchResults)}`,
          );
        }

        const json = await data.json();

        if (!data.ok) {
          throw new Error(json.error?.message || "API request failed");
        }

        if (isNextPage) {
          dispatch(addVideos(json.items));
        } else {
          dispatch(setNewVideos(json.items));
        }

        dispatch(setNextPageToken(json.nextPageToken || null));
      } catch (error) {
        console.error("Error fetching videos:", error);
        setError(error.message || "Unable to load videos.");
      } finally {
        loadingRef.current = false;
        setIsLoading(false);
      }
    },
    [searchResults, dispatch],
  );

  useEffect(() => {
    getVideos();
  }, [getVideos]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        getVideos(true);
      }
    });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [getVideos]);

  return (
    <section
      aria-label="Videos"
      className="grid grid-cols-1 gap-x-4 gap-y-7 pb-8 sm:grid-cols-2 sm:gap-y-10 xl:grid-cols-3 2xl:grid-cols-4"
    >
      {/* Initial loading shimmer */}
      {filteredVideos.length === 0 && isLoading &&
        Array(8)
          .fill("")
          .map((_, index) => <Shimmer key={index} />)
      }

      {/* Filtered video cards */}
      {filteredVideos.map((video) => {
        const videoId = video.id?.videoId || video.id;

        return (
          <Link
            key={videoId}
            to={"/watch?v=" + videoId}
            className="group block min-w-0 text-inherit no-underline"
          >
            <VideoCard info={video} />
          </Link>
        );
      })}

      {/* Error message */}
      {error && (
        <p
          className="col-span-full py-12 text-center text-sm text-red-600"
          role="alert"
        >
          Couldn't load videos: {error}
        </p>
      )}

      {/* No videos message */}
      {!error && filteredVideos.length === 0 && !isLoading && (
        <p className="col-span-full py-12 text-center text-sm text-[#606060]">
          No videos found.
        </p>
      )}

      {/* Infinite scroll observer */}
      <div ref={observerRef} className="col-span-full h-1" />
    </section>
  );
};

export default VideoContainer;
