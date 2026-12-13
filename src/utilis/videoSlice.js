import { createSlice } from "@reduxjs/toolkit";

const videoSlice = createSlice ({
    name: "video",

    initialState:{
        videos: [],
        nextPageToken: null,
    },
    reducers:{
        setNewVideos:(state, action) =>{
            state.videos = action.payload
        },
        addVideos:(state, action) =>{
            state.videos.push(...action.payload);
        },
        setNextPageToken: (state, action)=>{
            state.nextPageToken = action.payload;
        }
    }

})

export const {addVideos, setNewVideos, setNextPageToken} = videoSlice.actions;
export default videoSlice.reducer;
