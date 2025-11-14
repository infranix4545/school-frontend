import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  apiGetSalesOrders,
  apigetJobData,
  apiDeleteSalesOrders,
  apideleteJobData,
  apichangeJobStatus,
  apiupdateJobName,
} from "services/SalesService";
import { get_daily_fee_collection_api } from "services/SchoolService";

export const getFees = createAsyncThunk(
  "feeReport/data/getFees",
  async (data) => {
    const response = await get_daily_fee_collection_api(data);
    return response.data;
  }
);
export const getPrintFees = createAsyncThunk(
  "feeReport/data/getPrintFees",
  async (data) => {
    const response = await get_daily_fee_collection_api(data);
    return response.data.result;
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
  pageSize: 100,
  pageOffset: 0,
  query: "",
  sort: {
    order: "",
    key: "",
  },
};

const dataSlice = createSlice({
  name: "feeReport/data",
  initialState: {
    loading: false,
    feeReport: [],
    printfeedata: [],
    tableData: initialTableData,
  },
  reducers: {
    setfeeReport: (state, action) => {
      state.feeReport = action.payload;
    },
    setTableData: (state, action) => {
      state.tableData = action.payload;
    },
  },
  extraReducers: {
    [getFees.fulfilled]: (state, action) => {
      state.feeReport = action.payload.rows;
      state.tableData.total = action.payload.count;
      state.loading = false;
    },
    [getFees.pending]: (state) => {
      state.loading = true;
    },
    [getPrintFees.fulfilled]: (state, action) => {
   
      state.printfeedata = action.payload;
      state.loading = false;
    },
    [getPrintFees.pending]: (state) => {
      state.loading = true;
    },
  },
});

export const { setfeeReport, setTableData } = dataSlice.actions;

export default dataSlice.reducer;
