// // import React from "react";
// // import { Spinner, Tooltip } from "components/ui";
// // import { AiFillCheckCircle, AiOutlineCloseCircle } from "react-icons/ai";

// // const StaffAttendanceTable = ({ prop_data }) => {
// //     const { state_data } = prop_data;
// //     const { attendance_arr, loading } = state_data;

// //     if (loading) {
// //         return (
// //             <div className="flex justify-center items-center py-20">
// //                 <Spinner size="2rem" />
// //             </div>
// //         );
// //     }

// //     if (!attendance_arr.length) {
// //         return (
// //             <div className="text-center text-gray-500 py-20 text-lg">
// //                 No Staff Attendance Records Found
// //             </div>
// //         );
// //     }

// //     return (
// //         <div className="overflow-x-auto bg-white border rounded-md">
// //             <table className="min-w-full text-sm border-collapse">
// //                 <thead className="bg-gray-100 border-b">
// //                     <tr>
// //                         <th className="px-4 py-2 text-left">#</th>
// //                         <th className="px-4 py-2 text-left">Name</th>
// //                         <th className="px-4 py-2 text-left">Department</th>
// //                         <th className="px-4 py-2 text-center">Status</th>
// //                     </tr>
// //                 </thead>
// //                 <tbody>
// //                     {attendance_arr.map((staff, index) => (
// //                         <tr
// //                             key={index}
// //                             className="border-b hover:bg-gray-50 transition-colors"
// //                         >
// //                             <td className="px-4 py-2">{index + 1}</td>
// //                             <td className="px-4 py-2">{staff.name}</td>
// //                             <td className="px-4 py-2">{staff.department}</td>
// //                             <td className="px-4 py-2 text-center">
// //                                 {staff.status === "Present" ? (
// //                                     <Tooltip title="Present">
// //                                         <AiFillCheckCircle color="#22C55E" size={20} />
// //                                     </Tooltip>
// //                                 ) : (
// //                                     <Tooltip title="Absent">
// //                                         <AiOutlineCloseCircle color="#EF4444" size={20} />
// //                                     </Tooltip>
// //                                 )}
// //                             </td>
// //                         </tr>
// //                     ))}
// //                 </tbody>
// //             </table>
// //         </div>
// //     );
// // };

// // export default StaffAttendanceTable;


// // import React from "react";

// // const AttendanceTable = ({ prop_data }) => {
// //     const { state_data } = prop_data;
// //     const { attendance_arr, loading } = state_data;

// //     if (loading) {
// //         return (
// //             <div className="flex justify-center items-center py-10">
// //                 <div className="loader border-t-4 border-blue-500 rounded-full w-8 h-8 animate-spin"></div>
// //             </div>
// //         );
// //     }

// //     return (
// //         <div className="border rounded-lg bg-white overflow-hidden">
// //             <div className="grid grid-cols-3 bg-gray-100 border-b text-sm font-semibold text-gray-600">
// //                 <div className="p-2 text-left border-r">Name</div>
// //                 <div className="p-2 text-left border-r">Department</div>
// //                 <div className="p-2 text-center">Status</div>
// //             </div>

// //             {attendance_arr.length === 0 ? (
// //                 <div className="text-center py-6 text-gray-500 text-sm">
// //                     No staff records found.
// //                 </div>
// //             ) : (
// //                 attendance_arr.map((staff, i) => (
// //                     <div
// //                         key={i}
// //                         className="grid grid-cols-3 border-b text-sm text-gray-700 hover:bg-gray-50"
// //                     >
// //                         <div className="p-2 border-r">{staff.name}</div>
// //                         <div className="p-2 border-r">{staff.department}</div>
// //                         <div
// //                             className={`p-2 text-center font-medium ${staff.status === "Present" ? "text-green-600" : "text-red-500"
// //                                 }`}
// //                         >
// //                             {staff.status}
// //                         </div>
// //                     </div>
// //                 ))
// //             )}
// //         </div>
// //     );
// // };

// // export default AttendanceTable;


// import React from "react";
// import { Tooltip } from "components/ui";
// import {
//     AiFillCheckCircle,
//     AiOutlineCheckCircle,
//     AiOutlineCloseCircle,
//     AiOutlinePieChart,
// } from "react-icons/ai";
// import { Button } from "components/ui";

// const AttendanceTable = ({ prop_data }) => {
//     const { state_data, upd_state_data } = prop_data;
//     const { attendance_arr, loading } = state_data;

//     const totalStaff = attendance_arr.length;
//     const presentStaff = attendance_arr.filter((s) => s.status === "Present").length;
//     const absentStaff = totalStaff - presentStaff;
//     const lableStrength = ((presentStaff / totalStaff) * 100).toFixed(2);

//     const upd_attendance = (item, status) => {
//         upd_state_data({
//             attendance_arr: attendance_arr.map((el) =>
//                 el.name === item.name ? { ...el, status } : el
//             ),
//         });
//     };

//     return (
//         <div className="mt-4">
//             {/* Table */}
//             <div className="border rounded-lg overflow-hidden bg-white shadow-md">
//                 <table className="w-full text-sm">
//                     <thead className="bg-gray-100">
//                         <tr>
//                             <th className="py-2 px-3 text-left border">#</th>
//                             <th className="py-2 px-3 text-center border">Name</th>
//                             <th className="py-2 px-3 text-center border">Department</th>
//                             <th className="py-2 px-3 text-center border">Status</th>
//                             <th className="py-2 px-3 text-center border">Action</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {attendance_arr.map((el, index) => (
//                             <tr
//                                 key={index}
//                                 className="hover:bg-gray-50 transition border-t text-center"
//                             >
//                                 <td className="py-2 px-3 text-left">{index + 1}</td>
//                                 <td className="py-2 px-3">{el.name}</td>
//                                 <td className="py-2 px-3">{el.department}</td>
//                                 <td
//                                     className={`py-2 px-3 font-medium ${el.status === "Present"
//                                         ? "text-green-600"
//                                         : "text-red-500"
//                                         }`}
//                                 >
//                                     {el.status}
//                                 </td>
//                                 <td className="py-2 px-3">
//                                     {el.status === "Present" ? (
//                                         <Tooltip title="Mark Absent">
//                                             <span
//                                                 className="cursor-pointer text-green-600 hover:text-blue-500"
//                                                 onClick={() => upd_attendance(el, "Absent")}
//                                             >
//                                                 <AiFillCheckCircle size={20} />
//                                             </span>
//                                         </Tooltip>
//                                     ) : (
//                                         <Tooltip title="Mark Present">
//                                             <span
//                                                 className="cursor-pointer hover:text-blue-500"
//                                                 onClick={() => upd_attendance(el, "Present")}
//                                             >
//                                                 <AiOutlineCheckCircle size={20} />
//                                             </span>
//                                         </Tooltip>
//                                     )}
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Summary Footer */}
//             <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4 px-6 py-4 border-t bg-white shadow-md rounded-lg mt-4 overflow-x-auto">
//                 {/* Attendance Summary */}
//                 <div className="flex items-center gap-4 px-8 flex-shrink-0">
//                     <div className="flex items-center gap-2 p-2">
//                         <AiOutlineCheckCircle className="text-green-500" size={22} />
//                         <span className="text-gray-800 text-base font-medium">
//                             Present: {presentStaff}
//                         </span>
//                     </div>

//                     <div className="h-5 w-px bg-gray-300"></div>

//                     <div className="flex items-center gap-2">
//                         <AiOutlineCloseCircle className="text-red-500" size={22} />
//                         <span className="text-gray-800 text-base font-medium">
//                             Absent: {absentStaff}
//                         </span>
//                     </div>
//                 </div>

//                 {/* Strength */}
//                 <div className="flex items-center gap-3 flex-shrink-0">
//                     <AiOutlinePieChart className="text-blue-500" size={22} />
//                     <span className="text-gray-800 text-base font-medium whitespace-nowrap">
//                         Strength: <span className="font-semibold">{lableStrength}%</span>
//                     </span>
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex items-center gap-3 flex-shrink-0">
//                     <Button
//                         size="sm"
//                         variant="solid"
//                         color="red-600"
//                         className="rounded-md px-4 py-2 font-semibold hover:bg-red-700"
//                     >
//                         Reset
//                     </Button>
//                     <Button
//                         size="sm"
//                         variant="solid"
//                         className="rounded-md bg-blue-600 text-white px-4 py-2 font-semibold hover:bg-blue-700"
//                     >
//                         Save
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AttendanceTable;


import React from "react";
import { Tooltip, Button } from "components/ui";
import {
    AiFillCheckCircle,
    AiOutlineCheckCircle,
    AiOutlineCloseCircle,
    AiOutlinePieChart,
} from "react-icons/ai";

import { useMediaQuery } from "@mui/material"
import {
    SIDE_NAV_COLLAPSED_WIDTH,
    SIDE_NAV_WIDTH,
} from "constants/theme.constant";
import { useSelector } from "react-redux";
const AttendanceTable = ({ prop_data }) => {
    const { state_data, upd_state_data } = prop_data;
    const { attendance_arr, loading } = state_data;
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const totalStaff = attendance_arr.length;
    const presentStaff = attendance_arr.filter((s) => s.status === "Present").length;
    const absentStaff = totalStaff - presentStaff;
    const lableStrength = totalStaff
        ? ((presentStaff / totalStaff) * 100).toFixed(2)
        : 0;

    const upd_attendance = (item, status) => {
        upd_state_data({
            attendance_arr: attendance_arr.map((el) =>
                el.name === item.name ? { ...el, status } : el
            ),
        });
    };
    const sideNavCollapse = useSelector(
        (state) => state.theme.layout.sideNavCollapse
    );
    const isSmallScreen = useMediaQuery("(max-width:1024px)");
    const paginationRightOffset = sideNavCollapse
        ? SIDE_NAV_COLLAPSED_WIDTH
        : SIDE_NAV_WIDTH;
    const paginationStyle = isSmallScreen
        ? {
            position: "fixed", // Make it stick to bottom
            bottom: "0px",
            left: "0px",
            width: "100%",
            backgroundColor: "#F9FAFC",
            borderTop: "1px solid #E5E7EB", // optional border like large screens
            padding: "12px 16px",
        }
        : {
            position: "fixed",
            bottom: "0px",
            right: "0px",
            width: `calc(100% - ${paginationRightOffset}px)`,
            transition: "width 0.3s ease",
            backgroundColor: "#F9FAFC",
            borderTop: "1px solid #E5E7EB",
            padding: "12px 16px",
        };
    return (
        <div className="relative h-full pb-28"> {/* Space for fixed footer */}
            {/* Table */}
            <div className="border rounded-lg overflow-hidden bg-white shadow-md">
                <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="py-2 px-3 text-left border">#</th>
                            <th className="py-2 px-3 text-center border">Name</th>
                            <th className="py-2 px-3 text-center border">Father</th>
                            <th className="py-2 px-3 text-center border">Department</th>
                            <th className="py-2 px-3 text-center border">Sex</th>
                            {/* <th className="py-2 px-3 text-center border">Status</th> */}
                            <th className="py-2 px-3 text-center border">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendance_arr.map((el, index) => (
                            <tr
                                key={index}
                                className="hover:bg-gray-50 transition border-t text-center"
                            >
                                <td className="py-2 px-3 text-left">{index + 1}</td>
                                <td className="py-2 px-3">{el.name}</td>
                                <td className="py-2 px-3">{el.father}</td>
                                <td className="py-2 px-3">{el.department}</td>
                                <td className="py-2 px-3">{el.gender}</td>
                                {/* <td
                                    className={`py-2 px-3 font-medium ${el.status === "Present" ? "text-green-600" : "text-red-500"
                                        }`}
                                >
                                    {el.status}
                                </td> */}
                                <td className="py-2 px-3">
                                    {el.status === "Present" ? (
                                        <Tooltip title="Mark Absent">
                                            <span
                                                className="cursor-pointer text-green-600 hover:text-blue-500"
                                                onClick={() => upd_attendance(el, "Absent")}
                                            >
                                                <AiFillCheckCircle size={20} />
                                            </span>
                                        </Tooltip>
                                    ) : (
                                        <Tooltip title="Mark Present">
                                            <span
                                                className="cursor-pointer hover:text-blue-500"
                                                onClick={() => upd_attendance(el, "Present")}
                                            >
                                                <AiOutlineCheckCircle size={20} />
                                            </span>
                                        </Tooltip>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Fixed Footer Summary */}
            {/* <div
                className="fixed bottom-0 left-0 right-0 flex flex-wrap md:flex-nowrap items-center justify-between  gap-4 px-12 py-4 border-t bg-white shadow-md z-50"
            > */}
            {/* <div
                className={`fixed bottom-0 transition-all duration-300 ${sidebarOpen ? "left-[260px]" : "left-[80px]"
                    } right-0 flex flex-wrap md:flex-nowrap items-center justify-between gap-4 px-6 py-4 border-t bg-white shadow-md z-50`}
            > */}
            {/* Attendance Summary */}
            {/* <div className="flex items-center gap-4 px-4 flex-shrink-0">
                    <div className="flex items-center gap-2 p-2">
                        <AiOutlineCheckCircle className="text-green-500" size={22} />
                        <span className="text-gray-800 text-base font-medium">
                            Present: {presentStaff}
                        </span>
                    </div>

                    <div className="h-5 w-px bg-gray-300"></div>

                    <div className="flex items-center gap-2">
                        <AiOutlineCloseCircle className="text-red-500" size={22} />
                        <span className="text-gray-800 text-base font-medium">
                            Absent: {absentStaff}
                        </span>
                    </div>
                </div> */}

            {/* Strength */}
            {/* <div className="flex items-center gap-3 flex-shrink-0">
                    <AiOutlinePieChart className="text-blue-500" size={22} />
                    <span className="text-gray-800 text-base font-medium whitespace-nowrap">
                        Strength: <span className="font-semibold">{lableStrength}%</span>
                    </span>
                </div> */}

            {/* Buttons */}
            {/* <div className="flex items-center gap-3 flex-shrink-0">
                    <Button
                        size="sm"
                        variant="solid"
                        color="red-600"
                        className="rounded-md px-4 py-2 font-semibold hover:bg-red-700"
                    >
                        Reset
                    </Button>
                    <Button
                        size="sm"
                        variant="solid"
                        className="rounded-md bg-blue-600 text-white px-4 py-2 font-semibold hover:bg-blue-700"
                    >
                        Save
                    </Button>
                </div> */}

            <div
                className="flex items-center justify-between flex-wrap py-4 px-4 border-t bg-white shadow-lg rounded-lg"
                // style={{
                //   position: "fixed",
                //   bottom: "0px",
                //   right: "16px",
                //   width: "80%",
                // }}
                style={paginationStyle}
            >
                <div className="flex items-center gap-2">
                    <span className="text-green-500 text-xl font-semibold mr-0.5">
                        <AiOutlineCheckCircle size={20} />
                    </span>
                    <h2
                        className={`text-gray-700 ${uiMatches ? "text-lg" : "text-base"
                            } font-medium`}
                    >
                        Present: {presentStaff}
                    </h2>
                    {" | "}
                    <span className="text-red-500 text-xl font-semibold mr-0.5">
                        <AiOutlineCloseCircle size={20} />
                    </span>
                    <h2
                        className={`text-gray-700 ${uiMatches ? "text-lg" : "text-base"
                            } font-medium`}
                    >
                        {" "}
                        Absent: {absentStaff}
                    </h2>
                </div>


                <div className="flex items-center">
                    <span className="text-blue-500 text-xl font-semibold mr-2">
                        <AiOutlinePieChart size={20} />
                    </span>
                    <h2
                        className={`text-gray-700 ${uiMatches ? "text-lg" : "text-base"
                            } font-medium`}
                    >
                        Strength: {lableStrength}%
                    </h2>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                    <Button
                        size="sm"
                        variant="solid"
                        color="red-600"
                        className="rounded-md px-4 py-2 font-semibold hover:bg-red-700"
                    >
                        Reset
                    </Button>
                    <Button
                        size="sm"
                        variant="solid"
                        className="rounded-md bg-blue-600 text-white px-4 py-2 font-semibold hover:bg-blue-700"
                    >
                        Save
                    </Button>
                </div>
            </div>
        </div>
        // </div>
    );
};

export default AttendanceTable;



// 7d0e61d8