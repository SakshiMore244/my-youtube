import React from "react";
import { closeMenu } from "../utilis/appSlice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";
import LiveChart from "./LiveChat";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  return (
    <main className="mx-auto grid w-full max-w-[1800px] min-w-0 flex-1 grid-cols-1 items-start gap-6 px-4 py-4 sm:py-6 xl:grid-cols-[minmax(0,1fr)_402px]">
      <div className="contents xl:block xl:min-w-0 xl:flex-1">
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
          <iframe
            className="block h-full w-full border-0"
            src={`https://www.youtube.com/embed/${searchParams.get("v") || ""}?si=URujzo7cd0aTG8yh`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
          <div className="mt-4">
            <h1 className="text-lg md:text-xl font-semibold">
              Video title goes here
            </h1>
            <div className="mt-2 flex items-center justify-between gap-4 flex-wrap">
              {/* Channel block */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">Channel Name</span>
                  <span className="text-xs text-gray-500">
                    1.23M subscribers
                  </span>
                </div>
                <button className="ml-3 px-4 py-1.5 rounded-full bg-black text-white text-sm font-semibold">
                  Subscribe
                </button>
              </div>
              </div>
              {/* Actions */}
              <div className="flex items-center gap-2 flex-wrap">
                <button className="px-3 py-1.5 rounded-full bg-gray-100 text-sm">
                  👍 12K
                </button>
                <button className="px-3 py-1.5 rounded-full bg-gray-100 text-sm">
                  👎
                </button>
                <button className="px-3 py-1.5 rounded-full bg-gray-100 text-sm">
                  Share
                </button>
                <button className="px-3 py-1.5 rounded-full bg-gray-100 text-sm">
                  Save
                </button>
              </div>
              </div>
              <div className="mt-4 rounded-xl bg-gray-100 p-3 text-sm">
              <p className="font-semibold">123,456 views • 2 days ago</p>
              <p className="mt-2 line-clamp-3">
                Video description preview goes here. Expand this when you hook
                up real data.
              </p>
            </div>
              
        <section className="order-6 mt-6 border-t border-[#e5e5e5] pt-5 xl:order-none">
          <CommentsContainer />
        </section>
      </div>

      <aside className="order-5 w-full min-w-0 xl:order-none xl:sticky xl:top-[72px] xl:w-[402px]">
        <LiveChart />
      </aside>
    </main>
  );
};

export default WatchPage;
