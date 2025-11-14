// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import {
//   apiGetSalesOrders,
//   apigetJobData,
//   apiDeleteSalesOrders,
//   apideleteJobData,
//   apichangeJobStatus,
//   apiupdateJobName,
// } from "services/SalesService";
// import { get_student_list } from "services/SchoolService";

// // export const getStudents = createAsyncThunk(
// //   "web_conf/data/getStudents",
// //   async (data) => {
// //     const response = await get_student_list(data);
// //     return response.data;
// //   }
// // );
// // export const getStudentsDownload = createAsyncThunk(
// //   "web_conf/data/getStudentsDownload",
// //   async (data) => {
// //     const response = await get_student_list(data);
// //     return response.data;
// //   }
// // );

// // export const deleteOrders = async (data) => {
// //   const response = await apideleteJobData(data);
// //   return response;
// // };

// // export const changeStatus = async (data) => {
// //   const response = await apichangeJobStatus(data);
// //   return response;
// // };

// // export const updateJobName = async (data) => {
// //   const response = await apiupdateJobName(data);
// //   return response;
// // };

// export const initialTableData = {
//   total: 0,
//   pageIndex: 1,
//   pageSize: 15,
//   query: "",
//   sort: {
//     order: "",
//     key: "",
//   },
//   val: "-1"
// };

// const dataSlice = createSlice({
//   name: "web_conf/data",
//   initialState: {
//     banner_called: false,
//   },
//   reducers: {
//     setbanner_called: (state, action) => {
//       state.banner_called = action.payload;
//     },
//   },
//   extraReducers: {
//     // [getStudents.fulfilled]: (state, action) => {
//     //   state.studentList = action.payload.rows;
//     //   state.tableData.total = action.payload.count;
//     //   state.loading = false;
//     // },
//     // [getStudents.pending]: (state) => {
//     //   state.loading = true;
//     // },
//     // [getStudentsDownload.fulfilled]: (state, action) => {
//     //   state.studentListDownload = action.payload.rows;

//     //   state.loading = false;
//     // },
//     // [getStudentsDownload.pending]: (state) => {
//     //   state.loading = true;
//     // },
//   },
// });

// export const { setbanner_called } =
//   dataSlice.actions;

// export default dataSlice.reducer;
// bannerSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    bannerList: [],
    storedBanners: [],
    bannerCalled: false,
};

const dataSlice = createSlice({
    name: 'web_conf/data',
    initialState,
    reducers: {
        setBanners: (state, action) => {
            state.bannerList = action.payload.concat({ banner_img: null, label_text: '' });
        },
        setStoredBanners: (state, action) => {
            state.storedBanners = action.payload;
        },
        setbanner_called: (state, action) => {
            state.bannerCalled = action.payload;
        },
        updateBannerItem: (state, action) => {
            const { index, key, value } = action.payload;
            state.bannerList = state.bannerList.map((el, ind) =>
                ind === index ? { ...el, [key]: value } : el
            );
        },
        addBannerItem: (state) => {
            state.bannerList.push({ banner_img: null, label_text: '' });
        },
        deleteBannerItem: (state, action) => {
            state.bannerList = state.bannerList.filter((_, ind) => ind !== action.payload);
        },
    },
});

export const {
    setBanners,
    setStoredBanners,
    setbanner_called,
    updateBannerItem,
    addBannerItem,
    deleteBannerItem,
} = dataSlice.actions;



export default dataSlice.reducer;
