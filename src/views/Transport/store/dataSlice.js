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
  "transport/data/getStudents",
  async (data) => {
    const response = await get_student_list(data);
    return response.data;
  }
);
export const getStudentsDownload = createAsyncThunk(
  "transport/data/getStudentsDownload",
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
  pageSize: 15,
  query: "",
  sort: {
    order: "",
    key: "",
  },
  val: "-1"
};

const dataSlice = createSlice({
  name: "transport/data",
  initialState: {
    loading: false,
    studentList: [],
    studentListDownload: [],
    pickuplist: [],
    transportlist: [],
    routeslist: [],
    driver_conductors: [],
    tableData: initialTableData,
  },
  reducers: {
    setStudentList: (state, action) => {
      state.studentList = action.payload;
    },
    setTableData: (state, action) => {
      state.tableData = action.payload;
    },
    setpickupList: (state, action) => {
      state.pickuplist = action.payload;
    },
    settransportlist: (state, action) => {
      state.transportlist = action.payload;
    },
    setrouteslist: (state, action) => {
      state.routeslist = action.payload;
    },
    setdriver_conductorslist: (state, action) => {
      state.driver_conductors = action.payload;
    },
    removerouteslist: (state, action) => {
      // Filter out the item with the given `id`
      state.routeslist = state.routeslist.filter((el) => el.id != action.payload.id);
    }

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

export const { setStudentList, setTableData, setSortedColumn, setpickupList, settransportlist, setrouteslist, setdriver_conductorslist, removerouteslist } =
  dataSlice.actions;

export default dataSlice.reducer;
