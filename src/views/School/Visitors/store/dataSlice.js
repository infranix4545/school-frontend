import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGetSalesOrders, apigetJobData, apiDeleteSalesOrders, apideleteJobData, apichangeJobStatus, apiupdateJobName } from 'services/SalesService'
import { get_leave_reqs_api, get_student_list, get_visitors_list_api } from 'services/SchoolService';

export const getStudents = createAsyncThunk('visitors/data/getStudents', async (data) => {
    const response = await get_visitors_list_api(data);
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
    pageSize: 50,
    query: '',
    sort: {
        order: '',
        key: ''
    }
}

const dataSlice = createSlice({
    name: 'visitors/data',
    initialState: {
        loading: false,
        leaveList: [],
        tableData: initialTableData
    },
    reducers: {
        setStudentList: (state, action) => {
            state.leaveList = action.payload
        },
        setTableData: (state, action) => {
            state.tableData = action.payload
        }
    },
    extraReducers: {
        [getStudents.fulfilled]: (state, action) => {
            state.leaveList = action.payload.data;
            state.tableData.total = action.payload.count;
            state.loading = false
        },
        [getStudents.pending]: (state) => {
            state.loading = true
        }
    }
})

export const { setStudentList, setTableData } = dataSlice.actions

export default dataSlice.reducer
