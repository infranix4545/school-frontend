import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { apiGetSalesSchools, apigetJobData, apiDeleteSalesSchools, apideleteJobData, apichangeJobStatus, apiupdateJobName } from 'services/SalesService'
import { action_school, delete_school, get_school_master } from 'services/SchoolService';

export const getSchools = createAsyncThunk('schoolList/data/getSchools', async (data) => {
    const response = await get_school_master(data);

    return response.data
})

export const deleteSchools = async (data) => {
    const response = await delete_school(data)
    return response
}

export const changeStatus = async (data) => {
    const response = await action_school(data)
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
    name: 'schoolList/data',
    initialState: {
        loading: false,
        schoolList: [],
        tableData: initialTableData
    },
    reducers: {
        setSchoolList: (state, action) => {
            state.schoolList = action.payload
        },
        setTableData: (state, action) => {
            state.tableData = action.payload
        }
    },
    extraReducers: {
        [getSchools.fulfilled]: (state, action) => {
            console.log(action.payload);
            state.schoolList = action.payload.rows;
            state.tableData.total = action.payload.count
            state.loading = false
        },
        [getSchools.pending]: (state) => {
            state.loading = true
        }
    }
})

export const { setSchoolList, setTableData } = dataSlice.actions

export default dataSlice.reducer
