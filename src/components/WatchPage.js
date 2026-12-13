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
    <main className="mx-auto grid w-full max-w-[1800px] min-w-0 flex-1 grid-cols-1 items-start gap-6 px-0 py-4 sm:px-4 sm:py-6 xl:grid-cols-[minmax(0,1fr)_402px]">
      <div className="min-w-0 flex-1">
        <div className="aspect-video w-full overflow-hidden rounded-none bg-black sm:rounded-xl">
          <iframe
            className="block h-full w-full border-0"
            src={`https://www.youtube.com/embed/${searchParams.get("v") || ""}?si=URujzo7cd0aTG8yh`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <section className="mt-6 border-t border-[#e5e5e5] px-4 pt-5 sm:px-0">
          <CommentsContainer />
        </section>
      </div>

      <aside className="w-full min-w-0 px-4 sm:px-0 xl:sticky xl:top-[72px] xl:w-[402px]">
        <LiveChart />
      </aside>
    </main>
  );
};

export default WatchPage;
