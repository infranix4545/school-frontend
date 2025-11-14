import React, { useRef, useState, useEffect } from "react";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import moment from "moment";
import { Progress, Spinner } from "components/ui";
import NavHeading from "utilities/NavHeading";
import DownloadDDL from "utilities/DownloadDDL";
import Papa from "papaparse";
import { useReactToPrint } from "react-to-print";
// import Class_wise_attendance_comp from "views/PDF/Components/Print_Comps/Class_wise_attendance_comp";
import Staff_Stats_PDF from "../Staff_Attendance/StaffStatspdf";
import { useNavigate } from "react-router-dom";


const Attendance = () => {
    const navigate = useNavigate();


    const matches = useMediaQuery("(min-width:1240px)");
    const [date, setDate] = useState(() => moment().format("YYYY-MM-DD"));
    const [loader, setLoader] = useState(false);
    const [attendanceData, setAttendanceData] = useState([]);

    // 🔹 Static Dummy Data (for now)
    const dummyData = [{ present: 1, total: 1, department: "Teaching", },
    { present: 25, total: 30, department: "Non Teaching" },
    { present: 16, total: 40, department: "Management" },


        // { name: "Harmeet Singh", present: 1, total: 1, department: "Maths" },
        // { name: "Anjali Verma", present: 1, total: 1, department: "Science" },
        // { name: "Rohit Sharma", present: 0, total: 1, department: "English" },
        // { name: "Sneha Patel", present: 1, total: 1, department: "Accounts" },
        // { name: "Vikram Thakur", present: 1, total: 1, department: "Sports" },
    ];

    // 🔹 Simulate API call
    const get_data = () => {
        setLoader(true);
        setTimeout(() => {
            setAttendanceData(dummyData);
            setLoader(false);
        }, 800);
    };

    useEffect(() => {
        get_data();
    }, [date]);

    // 🔹 Date navigation
    const handlePrevious = () => {
        const newDate = moment(date).subtract(1, "day").format("YYYY-MM-DD");
        setDate(newDate);
    };
    const handleDepartmentClick = (deptName) => {
        navigate("/staff-table", { state: { department: deptName } });
    };


    const handleNext = () => {
        const newDate = moment(date).add(1, "day");
        const today = moment();
        if (newDate.isAfter(today, "day")) return;
        setDate(newDate.format("YYYY-MM-DD"));
    };

    // 🔹 PDF & Excel download setup
    const ref_p = useRef(null);
    const [print_comp, setprint_comp] = useState(false);

    const generatepdf = useReactToPrint({
        documentTitle: "Staff Attendance",
        content: () => ref_p.current,
    });

    // const click_pdf = () => {
    //   setprint_comp(true);
    //   setTimeout(() => {
    //     generatepdf();
    //   }, 200);
    // };

    const click_pdf = () => {
        setprint_comp(true);
        setTimeout(() => {
            generatepdf();
            setprint_comp(false); // hide after print
        }, 500);
    };


    const downloadXLS = (arr) => {
        if (!arr?.length) return;
        const key_array = ["#", "Department", "Present", "Total"];
        const xl_data = arr.map((li, index) => [
            index + 1,
            li.department,
            li.present || 0,
            li.total || 0,
        ]);
        const dataArray = [key_array, ...xl_data];
        const csv = Papa.unparse(dataArray);
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "staff_attendance.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    // 🔹 Attendance Calculations
    const totalPresent = attendanceData.reduce(
        (sum, item) => sum + (item.present || 0),
        0
    );
    const totalStaff = attendanceData.reduce(
        (sum, item) => sum + (item.total || 0),
        0
    );
    const overallPercent =
        totalStaff > 0 ? Math.round((totalPresent / totalStaff) * 100) : 0;

    return (
        <>
            {/* PDF Hidden Print Component */}
            {print_comp && (
                <div style={{ display: "none" }}>
                    <Staff_Stats_PDF ref={ref_p} data={attendanceData} date={date} />
                </div>
            )}



            <NavHeading heading={"Staff Stats"} />

            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between px-5 bg-white border-b py-[2px]">
                <span style={{ fontSize: "18px", color: "#4B5563" }}>
                    {`Records (${attendanceData?.length || 0}) | `}
                    <span>Present: {totalPresent || 0}</span> {" | "}
                    <span>Absent: {totalStaff - totalPresent}</span> {" | "}
                    <span>Attendance: {overallPercent}%</span>
                </span>

                {/* Date + Download Section */}
                <div className="flex items-center gap-3">
                    <motion.div
                        className="flex items-center gap-3"
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <button
                            onClick={handlePrevious}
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
                            onClick={handleNext}
                            className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                        >
                            &gt;
                        </button>
                    </motion.div>

                    {/* 🔹 Download Dropdown */}
                    <DownloadDDL
                        csv_func={() => downloadXLS(attendanceData)}
                        pdf_func={click_pdf}
                    />
                </div>
            </div>

            {/* Main List */}
            <div style={{ height: "calc(100dvh - 128px)", overflowY: "auto" }}>
                <div className="p-2 bg-white">
                    {loader ? (
                        <div className="flex flex-1 justify-center items-center min-h-[200px]">
                            <Spinner size={"3.2rem"} />
                        </div>
                    ) : attendanceData?.length > 0 ? (
                        attendanceData.map((item, index) => {
                            const percent =
                                item.total > 0
                                    ? Math.round((item.present / item.total) * 100)
                                    : 0;
                            return (
                                <div
                                    key={index}
                                    onClick={() => handleDepartmentClick(item.department)}
                                    style={{ backgroundColor: "#F8F8F8" }}
                                    className="mb-2 p-2 px-6 border border-gray-200 rounded-md hover:shadow transition cursor-pointer"
                                >
                                    <div className="flex justify-between mb-1">
                                        <span className="font-semibold text-sm text-gray-800">
                                            {item.department}
                                        </span>
                                        <span className="text-sm text-gray-600">
                                            {item.present}/{item.total} Present
                                        </span>
                                    </div>
                                    <Progress percent={percent} showInfo={false} />
                                    <div className="text-xs text-gray-500 mt-1">
                                        {percent}% Strength
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="flex flex-col justify-center items-center text-center mt-10">
                            <span
                                style={{ fontSize: "40px", letterSpacing: "1px" }}
                                className="font-semibold block"
                            >
                                No Attendance Data
                            </span>
                            <div className="italic text-gray-500">
                                Try selecting a different date.
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Attendance;
