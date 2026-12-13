import React, { useState, useRef, useCallback } from "react";
import { useEffect } from "react";
import {
  YOUTUBE_VIDEOS_API,
  YOUTUBE_SEARCH_RESULTS_API,
} from "../utilis/constants";
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  addVideos,
  setNextPageToken,
  setNewVideos,
} from "../utilis/videoSlice";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  const videoResults = useSelector((store) => store.video.videos ?? []);
  // console.log("Videos from Redux:", videoResults);
  const searchResults = useSelector((store) => store.search.query);
  const dispatch = useDispatch();
  const nextPageToken = useSelector((store) => store.video.nextPageToken);
  const observerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const getVideos = useCallback(
    async (isNextPage = false) => {
      if (isLoading || (isNextPage && !nextPageToken)) return;

      setIsLoading(true);
      setError("");

      try {
        let data;
        let url = YOUTUBE_VIDEOS_API;

        if (isNextPage && nextPageToken) {
          url += `&pageToken=${nextPageToken}`;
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

        // setVideos(json.items);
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
        setIsLoading(false);
      }
    },
    [isLoading, nextPageToken, searchResults, dispatch],
  );

  useEffect(() => {
    getVideos();
  }, [searchResults]);

  useEffect(() => {
    const observer = new IntersectionObserver(() => {
      getVideos(true);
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
      {videoResults.map((video) => {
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
      {error && (
        <p className="col-span-full py-12 text-center text-sm text-red-600" role="alert">
          Couldn&apos;t load videos: {error}
        </p>
      )}
      {!error && videoResults.length === 0 && isLoading && (
        <p className="col-span-full py-12 text-center text-sm text-[#606060]" role="status">
          Loading videos...
        </p>
      )}
      {!error && videoResults.length === 0 && !isLoading && (
        <p className="col-span-full py-12 text-center text-sm text-[#606060]">
          No videos found.
        </p>
      )}
      <div ref={observerRef} className="col-span-full h-1" />
    </section>
  );
};

export default VideoContainer;
