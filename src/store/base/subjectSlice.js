import { createSlice } from '@reduxjs/toolkit'

export const initialState = {
    subjects: [],
    sub_class_id: 0
}

export const subjectSlice = createSlice({
    name: 'base/subject_data',
    initialState,
    reducers: {
        setSubjects: (state, action) => {
            state.subjects = action.payload
        },
        setsubClass_id: (state, action) => {
            state.sub_class_id = action.payload;
        },
        eraseSubjects: (state, action) => {
            state.subjects = []
        }
    },
})

export const { setSubjects, eraseSubjects, setsubClass_id } = subjectSlice.actions

export default subjectSlice.reducer