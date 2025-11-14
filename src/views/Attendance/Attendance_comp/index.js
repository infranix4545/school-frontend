import React, { useEffect, useState } from "react";
import { AdaptableCard } from "components/shared";
import AttendanceTools from "./AttendanceTools";
import AttendanceTable from "./Table";

const Attendance_comp = ({ prop_data }) => {
  const { state_data, upd_state_data } = prop_data;
  const { attendance_arr, attendance_date, date_changed, query_text,loading } =
    state_data;
  const totalStudents = attendance_arr?.length;


  return (
    <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
      <div className="flex items-center justify-between px-6 py-2 bg-white border-b">
        <span style={{ fontSize: "18px", color: "#6E7176" }}>
          Records {"(" + totalStudents + ")"}
        </span>
        <AttendanceTools prop_data={prop_data} />
      </div>
      <div className="px-2 pt-2">
        <AttendanceTable prop_data={prop_data} />
      </div>
    </AdaptableCard>
  );
};

export default Attendance_comp;
