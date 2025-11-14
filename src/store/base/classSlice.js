import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { get_school_json_api } from "services/SchoolService";

export const initialState = {
  classes: [],
  school_details: [],
  schoolDbDetails: [],
  loading: false,
};
export const getSchoolDetails = createAsyncThunk(
  "base/class_data/get_school_details",
  async (data) => {
    const response = await get_school_json_api(data);
    return response;
  }
);
export const classSlice = createSlice({
  name: "base/class_data",
  initialState,
  reducers: {
    setClasses: (state, action) => {
      state.classes = action.payload;
    },
    eraseClasses: (state, action) => {
      state.classes = [];
    },
    setschooldetails: (state, action) => {
      state.schoolDbDetails = action.payload;
    },
  },
  extraReducers: {
    [getSchoolDetails.fulfilled]: (state, action) => {
      state.school_details = action.payload.data;
      // localStorage.setItem(
      //   "school_details",
      //   JSON.stringify(action.payload.data)
      // );
      state.loading = false;
    },
    [getSchoolDetails.pending]: (state) => {
      state.loading = true;
    },
  },
});

export const { setClasses, eraseClasses, setschooldetails } =
  classSlice.actions;

export default classSlice.reducer;
