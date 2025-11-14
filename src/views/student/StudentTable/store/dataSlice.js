import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  apiGetSalesOrders,
  apigetJobData,
  apiDeleteSalesOrders,
  apideleteJobData,
  apichangeJobStatus,
  apiupdateJobName,
} from "services/SalesService";
import { get_student_list } from "services/SchoolService";

export const getStudents = createAsyncThunk(
  "studentList/data/getStudents",
  async (data) => {
    const response = await get_student_list(data);
    return response.data;
  }
);
export const getStudentsDownload = createAsyncThunk(
  "studentList/data/getStudentsDownload",
  async (data) => {
    const response = await get_student_list(data);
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
  pageSize: 50,
  query: "",
  sort: {
    order: "",
    key: "",
  },
  val: "-1",
  cat_filter: "",
  religion_filter: ""
};

const dataSlice = createSlice({
  name: "studentList/data",
  initialState: {
    loading: false,
    studentList: [],
    studentListDownload: [],


    tableData: initialTableData,
  },
  reducers: {
    setStudentList: (state, action) => {
      state.studentList = action.payload;
    },
    setTableData: (state, action) => {
      state.tableData = action.payload;
    },
  },
  extraReducers: {
    [getStudents.fulfilled]: (state, action) => {
      state.studentList = action.payload.rows;
      state.tableData.total = action.payload.count;
      state.loading = false;
    },
    [getStudents.pending]: (state) => {
      state.loading = true;
    },
    [getStudentsDownload.fulfilled]: (state, action) => {
      state.studentListDownload = action.payload.rows;

      state.loading = false;
    },
    [getStudentsDownload.pending]: (state) => {
      state.loading = true;
    },
  },
});

export const { setStudentList, setTableData, setSortedColumn } =
  dataSlice.actions;

export default dataSlice.reducer;
