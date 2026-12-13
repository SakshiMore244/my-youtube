import { useEffect } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utilis/chatSlice";
import { generateRandomName } from "../utilis/helper";
import { makeRandomMessage } from "../utilis/helper";
import { useState } from "react";
const LiveChart = () =>{
    const [liveMessage, setLiveMessage] = useState("")
    const dispatch = useDispatch();
    const chatMessages = useSelector((store)=> store.chat.messages)


    useEffect (()=>{
        const i = setInterval(()=>{

            //API Polling
            dispatch(
                addMessage({
                    name: generateRandomName(),
                    message: makeRandomMessage(20)
                })
            );
        }, 2000);

        return ()=> clearInterval(i)
        
    }, [dispatch])
    return(
        <>
        <div className="overflow-hidden rounded-xl border border-[#e5e5e5] bg-white">
            <div className="flex h-14 items-center justify-between border-b border-[#e5e5e5] px-3 sm:px-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <h2 className="text-base font-semibold text-[#0f0f0f]">Live Chat</h2>
                    <svg className="h-4 w-4 text-[#606060]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                    <span className="flex items-center gap-1.5 rounded-full bg-[#f2f2f2] px-3 py-1 text-sm font-medium text-[#0f0f0f]">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="m5 18-2-9 5 3 4-7 4 7 5-3-2 9H5Zm0 2h14v2H5z" />
                        </svg>
                        <span className="hidden sm:inline">Top fans</span>
                    </span>
                    <svg className="h-5 w-5 text-[#606060]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <circle cx="12" cy="5" r="1.8" />
                        <circle cx="12" cy="12" r="1.8" />
                        <circle cx="12" cy="19" r="1.8" />
                    </svg>
                </div>
            </div>
            <div className="flex h-[55vh] min-h-[320px] max-h-[500px] w-full flex-col-reverse overflow-y-auto p-3 xl:h-[calc(100vh-20rem)] xl:max-h-[720px]">
                {chatMessages.map((c, index)=>(
                    <ChatMessage 
                        key={index}
                        name={c.name}
                        message={c.message}
                    />
                ))}
            </div>
        </div>
        <form 
        className="mt-3 flex w-full items-center gap-2 rounded-xl border border-[#e5e5e5] bg-white p-2"
        onSubmit={(e)=>{ 
            e.preventDefault()
            dispatch(addMessage({
                name: "Sakshi",
                message: liveMessage,
            }));
            setLiveMessage("")
        }}>
            <img
          className="profile-avatar h-8 w-8 shrink-0 rounded-full object-cover"
          src="https://www.pngitem.com/pimgs/m/146-1468479_my-profile-icon-blank-profile-picture-circle-hd.png"
          alt="Profile"
        />
            <input 
            className="min-w-0 flex-1 rounded-full border border-[#e5e5e5] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
            type="text"
            value={liveMessage}
            onChange={(e) => {
                setLiveMessage(e.target.value)
                }} />
            <button className="rounded-full bg-[#f2f2f2] px-4 py-2 text-sm font-medium hover:bg-[#e5e5e5]">Send</button>
        </form>
        </>
    )
}

export default LiveChart;