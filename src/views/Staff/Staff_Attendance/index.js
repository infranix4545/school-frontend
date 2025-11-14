import React, { useState, useEffect } from "react";
import NavHeading from "utilities/NavHeading";
import Attendance_comp from "./StaffAttedance_comp";
import { useLocation } from "react-router-dom";

const Staff_Attendance = () => {
    const route = useLocation();
    const { department, selected_date } = route?.state || {};

    const [state_data, set_state_data] = useState({
        attendance_arr: [],
        attendance_date: selected_date ? new Date(selected_date) : new Date(),
        date_changed: false,
        query_text: "",
        department: department || "",
        loading: false,
    });

    const upd_state_data = (newData) =>
        set_state_data((prev) => ({ ...prev, ...newData }));

    // 🔹 Static dummy staff data (replace later with API)
    const dummyData = [
        { name: "Amit Sharma", father: "Ramesh Sharma", department: "Teaching", gender: "M", status: "Present" },
        { name: "Ravi Kumar", father: "Ramesh Sharma", department: "Teaching", gender: "M", status: "Absent" },
        { name: "Neha Patel", father: "Ramesh Sharma", department: "Non Teaching", gender: "F", status: "Present" },
        { name: "Kiran Singh", father: "Ramesh Sharma", department: "Management", gender: "F", status: "Present" },
        { name: "Suresh Reddy", father: "Ramesh Sharma", department: "Management", gender: "M", status: "Absent" },
    ];

    // 🔹 Fetch attendance (mock for now)
    const get_staff_attendance = () => {
        upd_state_data({ loading: true });

        setTimeout(() => {
            const filtered = dummyData.filter(
                (item) =>
                    (!state_data.department ||
                        item.department === state_data.department) &&
                    (!state_data.query_text ||
                        item.name
                            .toLowerCase()
                            .includes(state_data.query_text.toLowerCase()))
            );
            upd_state_data({ attendance_arr: filtered, loading: false });
        }, 500);
    };

    useEffect(() => {
        get_staff_attendance();
    }, [state_data.department, state_data.attendance_date, state_data.query_text]);

    const prop_data = { state_data, upd_state_data, get_staff_attendance };

    return (
        <>
            <NavHeading heading={"STAFF ATTENDANCE"} />
            <Attendance_comp prop_data={prop_data} />
        </>
    );
};

export default Staff_Attendance;
