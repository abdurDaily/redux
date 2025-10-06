import { createSlice } from "@reduxjs/toolkit";

export const likeSlice = createSlice({
    name: 'like',
    initialState: {
        value: 0
    },
    reducers:{
        increaseLike: (state)=>{
            state.value += 1;
        }
    }
})

export const { increaseLike } = likeSlice.actions
export default likeSlice.reducer