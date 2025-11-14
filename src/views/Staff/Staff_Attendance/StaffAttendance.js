import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import moment from "moment";
import NavHeading from "utilities/NavHeading";
import { Spinner } from "components/ui";
import { motion } from "framer-motion";

const StaffAttendance = () => {
    const location = useLocation();
    const [selectedDepartment, setSelectedDepartment] = useState("");
    const [date, setDate] = useState(moment().format("YYYY-MM-DD"));
    const [loader, setLoader] = useState(false);
    const [staffData, setStaffData] = useState([]);

    // 🔹 Read department from Staff Stats navigation
    useEffect(() => {
        if (location.state?.department) {
            setSelectedDepartment(location.state.department);
        }
    }, [location.state]);

    // 🔹 Dummy staff attendance data
    const dummyStaff = [
        { name: "Amit Sharma", department: "Teaching", },
        { name: "Reena Verma", department: "Teaching", },
        { name: "Rajesh Gupta", department: "Non Teaching", },
        { name: "Suman Joshi", department: "Management", },
        { name: "Nidhi Patel", department: "Management", },
    ];

    // 🔹 Simulate data fetch (static now, replace later with API)
    useEffect(() => {
        setLoader(true);
        setTimeout(() => {
            const filtered =
                selectedDepartment === ""
                    ? dummyStaff
                    : dummyStaff.filter((x) => x.department === selectedDepartment);
            setStaffData(filtered);
            setLoader(false);
        }, 600);
    }, [selectedDepartment, date]);

    return (
        <>
            <NavHeading heading={"Staff Attendance"} />

            {/* Header bar */}
            <div className="flex flex-wrap items-center justify-between px-5 bg-white border-b py-[2px]">
                <span style={{ fontSize: "18px", color: "#4B5563" }}>
                    Department:{" "}
                    <span className="font-semibold text-blue-600">
                        {selectedDepartment || "All"}
                    </span>
                </span>

                {/* Date selector */}
                <motion.div className="flex items-center gap-3">
                    <button
                        onClick={() =>
                            setDate(moment(date).subtract(1, "day").format("YYYY-MM-DD"))
                        }
                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                    >
                        &lt;
                    </button>

                    <input
                        type="date"
                        value={date}
                        max={moment().format("YYYY-MM-DD")}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-[130px] px-2 py-1 text-sm border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        onClick={() => {
                            const next = moment(date).add(1, "day");
                            if (!next.isAfter(moment(), "day")) {
                                setDate(next.format("YYYY-MM-DD"));
                            }
                        }}
                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                    >
                        &gt;
                    </button>
                </motion.div>
            </div>

            {/* Staff list */}
            <div style={{ height: "calc(100dvh - 128px)", overflowY: "auto" }}>
                <div className="p-2 bg-white">
                    {loader ? (
                        <div className="flex justify-center items-center min-h-[200px]">
                            <Spinner size="3.2rem" />
                        </div>
                    ) : staffData.length > 0 ? (
                        staffData.map((staff, i) => (
                            <div
                                key={i}
                                className="mb-2 p-2 px-6 border border-gray-200 rounded-md hover:shadow transition cursor-pointer flex justify-between items-center"
                                style={{ backgroundColor: "#F8F8F8" }}
                            >
                                <span className="font-semibold text-gray-700 text-sm">
                                    {staff.name}
                                </span>
                                {/* <span
                                    className={`text-sm px-3 py-[2px] rounded-full ${staff.status === "Present"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-600"
                                        }`}
                                >
                                    {staff.status}
                                </span> */}
                            </div>
                        ))
                    ) : (
                        <div className="text-center mt-10 text-gray-500">
                            No staff data available for {selectedDepartment}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default StaffAttendance;
