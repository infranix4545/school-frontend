import React from "react";
import { AdaptableCard } from "components/shared";
import StaffAttendanceTools from "./Staff_attendnceTool";
import AttendanceTable from "./Table";

const Attendance_comp = ({ prop_data }) => {
    const { state_data } = prop_data;
    const { attendance_arr, loading } = state_data;
    const totalStaff = attendance_arr?.length || 0;

    return (
        <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
            <div className="flex items-center justify-between px-6 py-2 bg-white border-b">
                <span style={{ fontSize: "18px", color: "#6E7176" }}>
                    Records ({totalStaff})
                </span>
                <StaffAttendanceTools prop_data={prop_data} />
            </div>

            {/* Only one Tools in header — keep Table below */}
            <div className="px-2 pt-2">
                <AttendanceTable prop_data={prop_data} />
            </div>
        </AdaptableCard>
    );
};

export default Attendance_comp;
