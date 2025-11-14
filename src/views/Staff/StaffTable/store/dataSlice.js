import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  apiGetSalesOrders,
  apigetJobData,
  apiDeleteSalesOrders,
  apideleteJobData,
  apichangeJobStatus,
  apiupdateJobName,
} from "services/SalesService";
import { get_staff_list_api, get_staff_list } from "services/SchoolService";

export const getStaff = createAsyncThunk(
  "staffList/data/getStaff",
  async (data) => {
    const response = await get_staff_list_api(data);
    return response.data;
  }
);
export const getStaffDownload = createAsyncThunk(
  "staffList/data/getStaffDownload",
  async (data) => {
    const response = await get_staff_list_api(data);
    return response.data;
  }
);

export const deleteOrders = async (data) => {
  const response = await apideleteJobData(data);
  return response;
};

export const changeStatus = async (data) => {
  const response = await apichangeJobStatus(data);
  return response;
};

export const updateJobName = async (data) => {
  const response = await apiupdateJobName(data);
  return response;
};

export const initialTableData = {
  total: 0,
  pageIndex: 1,
  pageSize: 15,
  offset: 0,
  query: "",
  // checkBoxList: ["1", "2"],
  sort: {
    order: "",
    key: "",
  },
};

const dataSlice = createSlice({
  name: "staffList/data",
  initialState: {
    loading: false,
    staffList: [],
    staffdownloadList: [],

    tableData: initialTableData,
    checkBoxLists: 0,
    desgi_filter: 0
  },
  reducers: {
    setStaffList: (state, action) => {
      state.staffList = action.payload;
    },
    setTableData: (state, action) => {
      state.tableData = action.payload;
    },
    setcheckBoxList: (state, action) => {
      state.checkBoxLists = action.payload;
    },
    setdesgi_filter: (state, action) => {
      state.desgi_filter = action.payload;
    },
  },
  extraReducers: {
    [getStaff.fulfilled]: (state, action) => {
      state.staffList = action.payload.rows;
      state.tableData.total = action.payload.count;
      state.loading = false;
    },
    [getStaff.pending]: (state) => {
      state.loading = true;
    },
    [getStaffDownload.fulfilled]: (state, action) => {
      state.staffdownloadList = action.payload.rows;
      state.tableData.total = action.payload.count;
      state.loading = false;
    },
    [getStaffDownload.pending]: (state) => {
      state.loading = true;
    },
  },
});

export const { setStaffList, setTableData, setcheckBoxList, setdesgi_filter } = dataSlice.actions;

export default dataSlice.reducer;
