import { createSlice } from "@reduxjs/toolkit";

export const testNullSlice = createSlice({
    name: 'testNull',
    initialState: {
        value: 3
    },
    reducers: {
        inc: (state) => {
            state.value += 1;  // fix here ✅
        }
    }
});

export const { inc } = testNullSlice.actions;
export default testNullSlice.reducer;
