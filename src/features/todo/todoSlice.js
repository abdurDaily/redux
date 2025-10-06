import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({

    name: 'todo',
    initialState: [
        {
            id: 1,
            name: "task 01"
        },
        {
            id: 2,
            name: "task 02"
        },
    ],

    reducers: {
        addTodo: (state, action) => {
            state.push({
                id: Date.now(),
                name: action.payload
            })
        }
    }
})

export const { addTodo } = todoSlice.actions
export default todoSlice.reducer