import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGetSalesOrders, apigetJobData, apiDeleteSalesOrders, apideleteJobData, apichangeJobStatus, apiupdateJobName } from 'services/SalesService'
import { get_student_list, get_student_table_list } from 'services/SchoolService';

export const getStudents = createAsyncThunk('studentList_fee_profile/data/getStudents', async (data) => {
    const response = await get_student_table_list(data);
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
    name: 'studentList_fee_profile/data',
    initialState: {
        loading: false,
        studentList_fee_profile: [],
        tableData: initialTableData
    },
    reducers: {
        setstudentList_fee_profile: (state, action) => {
            state.studentList_fee_profile = action.payload
        },
        setTableData: (state, action) => {
            state.tableData = action.payload
        }
    },
    extraReducers: {
        [getStudents.fulfilled]: (state, action) => {
            state.studentList_fee_profile = action.payload.rows;
            state.tableData.total = action.payload.count;
            state.loading = false
        },
        [getStudents.pending]: (state) => {
            state.loading = true
        }
    }
})

export const { setstudentList_fee_profile, setTableData } = dataSlice.actions

export default dataSlice.reducer
