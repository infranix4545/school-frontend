import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { get_student_list } from 'services/SchoolService';

export const initialState = {
    currentRouteKey: '',
    loader: false,
    studentList_fee_profile: [],

}
export const getStudents = createAsyncThunk('base/common/getStudents', async (data) => {
    const response = await get_student_list(data);
    return response.data
})
export const commonSlice = createSlice({
    name: 'base/common',
    initialState,
    reducers: {
        setCurrentRouteKey: (state, action) => {
            state.currentRouteKey = action.payload
        },
        setloader: (state, action) => {
            state.loader = action.payload;
        },
        setstudent_list: (state, action) => {
            state.studentList_fee_profile = action.payload;
        }
    },
    // extraReducers: {
    //     [getStudents.fulfilled]: (state, action) => {
    //         state.studentList_fee_profile = action.payload.rows;  
    //         state.loading = false
    //     },
    //     [getStudents.pending]: (state) => {
    //         state.loading = true
    //     }
    // }
})

export const { setCurrentRouteKey, setloader, setstudent_list } = commonSlice.actions

export default commonSlice.reducer