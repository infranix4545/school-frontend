import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'




export const initialTableData = {
    total: 0,
    pageIndex: 1,
    pageSize: 70,
    offset:0,
    query: '',
    sort: {
        order: '',
        key: ''
    }
}

const dataSlice = createSlice({
    name: 'staff_attendance/data',
    initialState: {
        loading: false,
        studentList: [],
        studentListDownload: [],

        tableData: initialTableData
    },
    reducers: {
        setTableData: (state, action) => {
            state.tableData = action.payload
        }
    },
    extraReducers: {
      
        
        
    }
})

export const {  setTableData } = dataSlice.actions

export default dataSlice.reducer
