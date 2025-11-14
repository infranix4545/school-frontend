import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGetSalesOrders, apigetJobData, apiDeleteSalesOrders, apideleteJobData, apichangeJobStatus, apiupdateJobName } from 'services/SalesService'
import { get_st_list_api } from 'services/SchoolService';

export const getStudents = createAsyncThunk('studentList_noti/data/getStudents', async (data) => {
    const response = await get_st_list_api(data);
    return response.data
})

export const deleteOrders = async (data) => {
    const response = await apideleteJobData(data)
    return response
}

export const changeStatus = async (data) => {
    const response = await apichangeJobStatus(data)
    return response
}

export const updateJobName = async (data) => {
    const response = await apiupdateJobName(data)
    return response
}

export const initialTableData = {
    total: 0,
    pageIndex: 1,
    pageSize: 10,
    query: '',
    sort: {
        order: '',
        key: ''
    }
}

const dataSlice = createSlice({
    name: 'studentList_noti/data',
    initialState: {
        loading: false,
        studentList_noti: [],
        tableData: initialTableData
    },
    reducers: {
        setstudentList_noti: (state, action) => {
            state.studentList_noti = action.payload
        },
        setTableData: (state, action) => {
            state.tableData = action.payload
        }
    },
    extraReducers: {
        [getStudents.fulfilled]: (state, action) => {
            state.studentList_noti = action.payload;
            state.loading = false
        },
        [getStudents.pending]: (state) => {
            state.loading = true
        }
    }
})

export const { setstudentList_noti, setTableData } = dataSlice.actions

export default dataSlice.reducer
