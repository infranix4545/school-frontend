import { createSlice } from '@reduxjs/toolkit'

export const initialState = {
    session_options: [],
    session_start: ''
}

export const sessionSlice = createSlice({
    name: 'base/session_list',
    initialState,
    reducers: {
        setOptions: (state, action) => {
            state.session_options = action.payload
        },
        eraseOptions: (state, action) => {
            state.session_options = []
        },
        setsession_start: (state, action) => {
            state.session_start = action.payload
        },
    },
})

export const { setOptions, eraseOptions,setsession_start } = sessionSlice.actions

export default sessionSlice.reducer