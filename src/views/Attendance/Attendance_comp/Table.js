// import React, { useMemo } from "react";
// import { Tooltip } from "components/ui";
// import { Changed_DataTable } from "components/shared";
// import { subtract_days } from "utilities/Inc_dec_days";
// import { AiFillCheckCircle, AiOutlineCheckCircle } from "react-icons/ai";
// import { useDispatch, useSelector } from "react-redux";
// import cloneDeep from "lodash/cloneDeep";
// import { setTableData } from "../store/dataSlice";
// import { get_table_index } from "constants/app.constant";

// const AttendanceTable = ({ prop_data }) => {
//   const { state_data, upd_state_data } = prop_data;
//   const { attendance_arr, attendance_date, date_changed, query_text } =
//     state_data;

//   // const today = new Date(new Date().toISOString().slice(0, 10)).getTime();
//   // const selected_date = new Date(
//   //   new Date(new Date(attendance_date).getTime() + 24 * 60 * 60 * 1000)
//   //     .toISOString()
//   //     .slice(0, 10)
//   // ).getTime();
//   // const date_difference = selected_date - today;
//   // const attendance_flag = date_difference <= 0;
//   const today = new Date().setHours(0, 0, 0, 0); // Current date at midnight
//   const selected_date = new Date(attendance_date).setHours(0, 0, 0, 0); // Provided attendance date at midnight

//   const date_difference = selected_date - today;
//   const attendance_flag = date_difference <= 0; // True if the selected date is today or in the past

//   const upd_attendance = (item, status) => {
//     // console.log(item);
//     if (attendance_flag) {
//       const att_data = item.m_attendances[0];
//       const s_date = date_changed
//         ? new Date(selected_date)
//         : subtract_days(selected_date, 1);
//       const attendance_item =
//         status == 1
//           ? [
//               {
//                 id: att_data?.id,
//                 p_id: item.id,
//                 present: true,
//                 present_date:
//                   att_data?.id > 0 ? att_data?.present_date : s_date,
//               },
//             ]
//           : [
//               {
//                 id: att_data?.id,
//                 p_id: item.id,
//                 present: false,
//                 present_date: att_data?.present_date,
//               },
//             ];

//       const new_arr = attendance_arr.map((el) => {
//         if (el == item) {
//           return {
//             ...el,
//             m_attendances: attendance_item,
//           };
//         } else {
//           return el;
//         }
//       });

//       console.log({ attendance_item });

//       upd_state_data({ attendance_arr: new_arr });
//     }
//   };

//   const { pageIndex, pageSize, sort, query, total } = useSelector(
//     (state) => state.attendance.data.tableData
//   );
//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, query, total }),
//     [pageIndex, pageSize, sort, query, total]
//   );

//   const columns = React.useMemo(
//     () => [
//       {
//         Header: "#",
//         accessor: "index",
//         // sortable: true,
//         Cell: (props) => (
//           <div
//             onClick={() => {}}
//             style={{
//               display: "flex",
//               //   width: "40px",
//               paddingLeft: "0px",
//               cursor: "pointer",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             {get_table_index(pageSize, pageIndex, props.cell.row.index)}
//           </div>
//         ),
//       },
//       {
//         Header: <div style={{ minWidth: "70px" }}>Reg No.</div>,
//         accessor: "reg_no",
//         sortable: false,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className="flex items-center justify-center hover:underline cursor-pointer">
//               <span>{st_data?.st_id}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Name",
//         accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className="flex items-center pl-2 justify-center hover:underline cursor-pointer">
//               <span>{st_data?.name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Father",
//         // accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className="flex items-center justify-center pl-2">
//               <span>{st_data?.father_name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Action",
//         id: "action",
//         accessor: (row) => row,
//         Cell: (props) => {
//           const row = props.row.original;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className=" font-normal text-[14px]  px-2 text-center">
//               {attendance_data?.present && (
//                 <Tooltip title={"Click to mark absent"} placement="left-start">
//                   <span
//                     className={`cursor-pointer  hover:text-blue-500 border `}
//                     style={{
//                       opacity: !attendance_flag && "0.7",
//                       color: "#5cb85c",
//                     }}
//                   >
//                     <AiFillCheckCircle
//                       size={20}
//                       className="text-lg"
//                       onClick={() => {
//                         upd_attendance(row, 0);
//                       }}
//                     />
//                   </span>
//                 </Tooltip>
//               )}
//               {!attendance_data?.present && (
//                 <Tooltip title={"Click to mark present"} placement="left-start">
//                   <span
//                     className={`cursor-pointer  hover:text-blue-500 border `}
//                     style={{ opacity: !attendance_flag && "0.7" }}
//                   >
//                     <AiOutlineCheckCircle
//                       size={20}
//                       className="text-lg "
//                       onClick={() => {
//                         upd_attendance(row, 1);
//                       }}
//                     />
//                   </span>
//                 </Tooltip>
//               )}
//             </div>
//           );
//         },
//       },
//     ],
//     [attendance_arr]
//   );
//   const dispatch = useDispatch();
//   const onPaginationChange = (page) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageIndex = page;
//     newTableData.offset = (page - 1) * pageSize;
//     dispatch(setTableData(newTableData));
//   };

//   const onselectChange = (e) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageSize = e;
//     dispatch(setTableData(newTableData));
//   };
//   const filter_data = (arr, text) => {
//     if (arr && text) {
//       return arr?.filter((item) => {
//         const { name, father_name, st_id } = item?.student;
//         const { id } = item;

//         // Convert to lowercase for case-insensitive comparison
//         const lowerText = text?.toLowerCase();

//         return (
//           name?.toLowerCase()?.includes(lowerText) ||
//           father_name?.toLowerCase()?.includes(lowerText) ||
//           st_id?.toLowerCase()?.includes(lowerText) ||
//           id?.toString()?.includes(lowerText)
//         );
//       });
//     }
//     return arr; // Return the original array if no text is provided
//   };
//   return (
//     <>
//       {attendance_arr?.length > 0 && (
//         <Changed_DataTable
//           columns={columns}
//           data={filter_data(attendance_arr, query_text)}
//           pagingData={tableData}
//           // onPaginationChange={onPaginationChange}
//           // onSelectChange={onselectChange}
//           // pageSizes={[15, 25, 30, 50, 100]}
//         />
//       )}
//     </>
//   );
// };

// export default AttendanceTable;




// import React, { useMemo } from "react";
// import { Button, Tooltip } from "components/ui";
// import { Changed_DataTable } from "components/shared";
// import { subtract_days } from "utilities/Inc_dec_days";
// import {
//   AiFillCheckCircle,
//   AiOutlineCheckCircle,
//   AiOutlineCloseCircle,
//   AiOutlinePieChart,
// } from "react-icons/ai";
// import { useDispatch, useSelector } from "react-redux";
// import cloneDeep from "lodash/cloneDeep";
// import { setTableData } from "../store/dataSlice";
// import { SCHOOL_DATA_ENCRYPTION_KEY, get_table_index } from "constants/app.constant";
// import CryptoJS from 'crypto-js';
// import { useMediaQuery } from "@mui/material";
// import { SIDE_NAV_COLLAPSED_WIDTH, SIDE_NAV_WIDTH } from "constants/theme.constant";

// const AttendanceTable = ({ prop_data }) => {
//   const { state_data, upd_state_data, reset_values,
//     submit_values,
//     btn_flag, } = prop_data;
//   const { attendance_arr, attendance_date, date_changed, query_text } =
//     state_data;
//   const s_data = localStorage.getItem('admin');
//   const parsed_data = s_data ? JSON.parse(JSON.parse(s_data)?.auth)?.user : '';
//   const decrypted_data = parsed_data ? JSON.parse(CryptoJS.AES.decrypt(parsed_data, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : "";
//   // Get today's date at 00:00:00
//   const today = new Date(new Date().toISOString().slice(0, 10)).getTime();

//   // Get the selected date
//   const selected_date = new Date(
//     new Date(new Date(attendance_date).getTime() + 24 * 60 * 60 * 1000)
//       .toISOString()
//       .slice(0, 10)
//   ).getTime();

//   // Calculate the date difference in milliseconds
//   const date_difference = selected_date - today;

//   // Only allow marking attendance for today or past dates (date_difference <= 0)
//   const attendance_flag = date_difference <= 0;

//   // const upd_attendance = (item, status) => {
//   //   if (attendance_flag) {
//   //     const att_data = item.m_attendances[0];
//   //     const s_date = date_changed
//   //       ? new Date(selected_date)
//   //       : subtract_days(selected_date, 1);
//   //     const attendance_item =
//   //       status == 1
//   //         ? [
//   //             {
//   //               id: att_data?.id,
//   //               p_id: item.id,
//   //               present: true,
//   //               present_date:
//   //                 att_data?.id > 0 ? att_data?.present_date : s_date,
//   //             },
//   //           ]
//   //         : [
//   //             {
//   //               id: att_data?.id,
//   //               p_id: item.id,
//   //               present: false,
//   //               present_date: att_data?.present_date,
//   //             },
//   //           ];

//   //     const new_arr = attendance_arr.map((el) => {
//   //       if (el == item) {
//   //         return {
//   //           ...el,
//   //           m_attendances: attendance_item,
//   //         };
//   //       } else {
//   //         return el;
//   //       }
//   //     });

//   //     console.log({ attendance_item });

//   //     upd_state_data({ attendance_arr: new_arr });
//   //   }
//   // };
//   const upd_attendance = (item, status) => {
//     if (attendance_flag) {
//       const att_data = item.m_attendances[0];
//       const s_date = date_changed
//         ? new Date(selected_date)
//         : subtract_days(selected_date, 1);

//       // Update attendance based on status (1 for present, 0 for absent)
//       const attendance_item =
//         status === 1
//           ? [
//             {
//               id: att_data?.id,
//               p_id: item.id,
//               present: true,
//               present_date:
//                 att_data?.id > 0 ? att_data?.present_date : s_date,
//               session: decrypted_data?.session_year
//             },
//           ]
//           : [
//             {
//               id: att_data?.id,
//               p_id: item.id,
//               present: false,
//               present_date: att_data?.present_date,
//               session: decrypted_data?.session_year

//             },
//           ];

//       const updated_arr = attendance_arr.map((el) => {
//         if (el.id === item.id) {
//           return {
//             ...el,
//             m_attendances: attendance_item,
//           };
//         } else {
//           return el;
//         }
//       });

//       // Update the state with the modified attendance array
//       upd_state_data({ attendance_arr: filter_data(updated_arr, query_text) });
//     }
//   };
//   const { pageIndex, pageSize, sort, query, total } = useSelector(
//     (state) => state.attendance.data.tableData
//   );
//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, query, total }),
//     [pageIndex, pageSize, sort, query, total]
//   );
//   const markAllAbsent = () => {
//     if (attendance_flag) {
//       const new_arr = attendance_arr.map((el) => {
//         const att_data = el.m_attendances[0];
//         const attendance_item = [
//           {
//             id: att_data?.id,
//             p_id: el.id,
//             present: false,
//             present_date: att_data?.present_date,
//           },
//         ];
//         return {
//           ...el,
//           m_attendances: attendance_item,
//         };
//       });

//       upd_state_data({ attendance_arr: new_arr });
//     }
//   };
//   const columns = React.useMemo(
//     () => [
//       {
//         Header: "#",
//         accessor: "index",
//         // sortable: true,
//         Cell: (props) => (
//           <div
//             onClick={() => { }}
//             style={{
//               display: "flex",
//               //   width: "40px",
//               paddingLeft: "0px",
//               cursor: "pointer",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             {get_table_index(pageSize, pageIndex, props.cell.row.index)}
//           </div>
//         ),
//       },
//       {
//         Header: <div style={{ minWidth: "70px" }}>Reg No.</div>,
//         accessor: "reg_no",
//         sortable: false,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className="flex items-center justify-center hover:underline cursor-pointer">
//               <span>{st_data?.st_id}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div style={{ minWidth: "70px" }}>Scholar No.</div>,
//         accessor: "scholar_no",
//         sortable: false,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           return (
//             <div className="flex items-center justify-center hover:underline cursor-pointer">
//               <span>{st_data?.scholar_no}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: <div style={{ minWidth: "70px", textAlign: "left" }}>Name</div>,
//         accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className="flex justify-start hover:underline cursor-pointer">
//               <span>{st_data?.name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: (
//           <div style={{ minWidth: "70px", textAlign: "left" }}>Father</div>
//         ),

//         accessor: "father_name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className="flex justify-start hover:underline cursor-pointer">
//               <span>{st_data?.father_name}</span>
//             </div>
//           );
//         },
//       },
//       {
//         Header: "Sex",
//         // accessor: "name",
//         // sortable: true,
//         Cell: (props) => {
//           const row = props.row.original;
//           const st_data = row.student;
//           return (
//             <div className="flex items-center justify-center">
//               <span>
//                 {st_data?.gender == 1 ? "M" : st_data?.gender == 2 ? "F" : "O"}
//               </span>
//             </div>
//           );
//         },
//       },
//       // {
//       //   Header: "Action",
//       //   id: "action",
//       //   accessor: (row) => row,
//       //   Cell: (props) => {
//       //     const row = props.row.original;
//       //     const attendance_data = row.m_attendances[0];
//       //     return (
//       //       <div className=" font-normal text-[14px]  px-2 text-center">
//       //         {attendance_data?.present && (
//       //           <Tooltip title={"Click to mark absent"} placement="left-start">
//       //             <span
//       //               className={`cursor-pointer  hover:text-blue-500 border `}
//       //               style={{
//       //                 opacity: !attendance_flag && "0.7",
//       //                 color: "#5cb85c",
//       //               }}
//       //             >
//       //               <AiFillCheckCircle
//       //                 size={20}
//       //                 className="text-lg"
//       //                 onClick={() => {
//       //                   upd_attendance(row, 0);
//       //                 }}
//       //               />
//       //             </span>
//       //           </Tooltip>
//       //         )}
//       //         {!attendance_data?.present && (
//       //           <Tooltip title={"Click to mark present"} placement="left-start">
//       //             <span
//       //               className={`cursor-pointer  hover:text-blue-500 border `}
//       //               style={{ opacity: !attendance_flag && "0.7" }}
//       //             >
//       //               <AiOutlineCheckCircle
//       //                 size={20}
//       //                 className="text-lg "
//       //                 onClick={() => {
//       //                   upd_attendance(row, 1);
//       //                 }}
//       //               />
//       //             </span>
//       //           </Tooltip>
//       //         )}
//       //       </div>
//       //     );
//       //   },
//       // },
//       {
//         // Header: "Action",
//         Header: (
//           <div style={{ textAlign: "center" }}>
//             <input
//               type="checkbox"
//               className="h-[18px] w-[18px] cursor-pointer"
//               onChange={(e) => {
//                 if (e.target.checked) {
//                   markAllPresent(); // Call function to mark all present
//                 } else {
//                   markAllAbsent(); // Call function to uncheck all (if needed)
//                 }
//               }}
//               disabled={!attendance_flag} // Disable if the selected date is in the future
//             />
//           </div>
//         ),
//         id: "action",
//         accessor: (row) => row,
//         Cell: (props) => {
//           const row = props.row.original;
//           const attendance_data = row.m_attendances[0];
//           return (
//             <div className=" font-normal text-[14px] px-2 text-center">
//               {attendance_data?.present && (
//                 <Tooltip title={"Click to mark absent"} placement="left-start">
//                   <span
//                     className={`cursor-pointer hover:text-blue-500 border`}
//                     style={{
//                       opacity: !attendance_flag && "0.7", // Disable if future date
//                       color: "#5cb85c",
//                       pointerEvents: !attendance_flag ? "none" : "auto", // Disable clicks if future date
//                     }}
//                   >
//                     <AiFillCheckCircle
//                       size={20}
//                       className="text-lg"
//                       onClick={() => {
//                         upd_attendance(row, 0);
//                       }}
//                     />
//                   </span>
//                 </Tooltip>
//               )}
//               {!attendance_data?.present && (
//                 <Tooltip title={"Click to mark present"} placement="left-start">
//                   <span
//                     className={`cursor-pointer hover:text-blue-500 border`}
//                     style={{
//                       opacity: !attendance_flag && "0.7", // Disable if future date
//                       pointerEvents: !attendance_flag ? "none" : "auto", // Disable clicks if future date
//                     }}
//                   >
//                     <AiOutlineCheckCircle
//                       size={20}
//                       className="text-lg"
//                       onClick={() => {
//                         upd_attendance(row, 1);
//                       }}
//                     />
//                   </span>
//                 </Tooltip>
//               )}
//             </div>
//           );
//         },
//       },
//     ],
//     [attendance_arr]
//   );
//   const markAllPresent = () => {
//     if (attendance_flag) {
//       const new_arr = attendance_arr.map((el) => {
//         const att_data = el.m_attendances[0];
//         const s_date = date_changed
//           ? new Date(selected_date)
//           : subtract_days(selected_date, 1);
//         const attendance_item = [
//           {
//             id: att_data?.id,
//             p_id: el.id,
//             present: true,
//             present_date: att_data?.id > 0 ? att_data?.present_date : s_date,
//             session: decrypted_data?.session_year

//           },
//         ];
//         return {
//           ...el,
//           m_attendances: attendance_item,
//         };
//       });

//       upd_state_data({ attendance_arr: new_arr });
//     }
//   };
//   const dispatch = useDispatch();
//   const onPaginationChange = (page) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageIndex = page;
//     newTableData.offset = (page - 1) * pageSize;
//     dispatch(setTableData(newTableData));
//   };

//   const onselectChange = (e) => {
//     const newTableData = cloneDeep(tableData);
//     newTableData.pageSize = e;
//     dispatch(setTableData(newTableData));
//   };

//   const totalStudents = attendance_arr?.length;
//   const presentStudents = attendance_arr?.filter(
//     (item) => item?.m_attendances[0]?.present
//   ).length;
//   const absentStudents = totalStudents - presentStudents;
//   const classStrength = ((presentStudents / totalStudents) * 100).toFixed(2);
//   const filter_data = (arr, text) => {
//     if (arr && text) {
//       return arr?.filter((item) => {
//         const { name, father_name, st_id } = item?.student;
//         const { id } = item;

//         const lowerText = text?.toLowerCase();
//         return (
//           name?.toLowerCase()?.includes(lowerText) ||
//           father_name?.toLowerCase()?.includes(lowerText) ||
//           st_id?.toLowerCase()?.includes(lowerText) ||
//           id?.toString()?.includes(lowerText)
//         );
//       });
//     }
//     return arr;
//   };

//   // Call filtered data based on query_text when rendering the table
//   const filteredData = filter_data(attendance_arr, query);
//   // console.log("filteredData", filteredData);
//   // console.log("attendance_arr",attendance_arr);



//   const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
//   const isSmallScreen = useMediaQuery('(max-width:1024px)')
//   const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
//   const paginationStyle = isSmallScreen
//     ? {
//       position: 'fixed',      // Make it stick to bottom
//       bottom: '0px',
//       left: '0px',
//       width: '100%',
//       backgroundColor: '#F9FAFC',
//       borderTop: '1px solid #E5E7EB', // optional border like large screens
//       padding: '12px 16px',
//     }
//     : {
//       position: 'fixed',
//       bottom: '0px',
//       right: '0px',
//       width: `calc(100% - ${paginationRightOffset}px)`,
//       transition: 'width 0.3s ease',
//       backgroundColor: '#F9FAFC',
//       borderTop: '1px solid #E5E7EB',
//       padding: '12px 16px',
//     }


//   return (
//     <>
//       {attendance_arr?.length > 0 && (
//         <>
//           <Changed_DataTable
//             columns={columns}
//             // data={filter_data(attendance_arr, query_text)}
//             data={filteredData}
//             pagingData={tableData}
//             onPaginationChange={onPaginationChange}
//             onSelectChange={onselectChange}
//             pageSizes={[15, 25, 30, 50, 100]}
//             hide_footer={true}
//           />
//           <div
//             className="flex items-center justify-between flex-wrap py-4 px-4 border-t bg-white shadow-lg rounded-lg"
//             // style={{
//             //   position: "fixed",
//             //   bottom: "0px",
//             //   right: "16px",
//             //   width: "80%",
//             // }}
//             style={paginationStyle}
//           >
//             <div className="flex items-center gap-4">
//               <span className="text-green-500 text-xl font-semibold mr-1">
//                 <AiOutlineCheckCircle size={20} />
//               </span>
//               <h2 className="text-gray-700 text-lg font-medium">
//                 Present: {presentStudents}
//               </h2>
//               {" | "}
//               <span className="text-red-500 text-xl font-semibold mr-1">
//                 <AiOutlineCloseCircle size={20} />
//               </span>
//               <h2 className="text-gray-700 text-lg font-medium">
//                 {" "}
//                 Absent: {absentStudents}
//               </h2>
//             </div>

//             {/* <div className="flex items-center">
//               <span className="text-red-500 text-xl font-semibold mr-2">
//                 <AiOutlineCloseCircle size={20} />
//               </span>
//               <h2 className="text-gray-700 text-lg font-medium">
//                 {" "}
//                 Absent: {absentStudents}
//               </h2>
//             </div> */}

//             <div className="flex items-center">
//               <span className="text-blue-500 text-xl font-semibold mr-2">
//                 <AiOutlinePieChart size={20} />
//               </span>
//               <h2 className="text-gray-700 text-lg font-medium">
//                 Class Strength: {classStrength}%
//               </h2>
//             </div>
//             <div className="flex items-center gap-3 mx-2">
//               <Button
//                 size="sm"
//                 variant="solid"
//                 color="red-600"
//                 disabled={btn_flag}
//                 onClick={reset_values}
//               >
//                 Reset
//               </Button>
//               <Button
//                 size="sm"
//                 variant="solid"
//                 disabled={btn_flag}
//                 onClick={submit_values}
//               >
//                 Save
//               </Button>
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// export default AttendanceTable;


// 22 JUly
import React, { useMemo } from "react";
import { Button, Tooltip } from "components/ui";
import { Changed_DataTable } from "components/shared";
import { subtract_days } from "utilities/Inc_dec_days";
import {
  AiFillCheckCircle,
  AiOutlineCheckCircle,
  AiOutlineCloseCircle,
  AiOutlinePieChart,
} from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import cloneDeep from "lodash/cloneDeep";
import { setTableData } from "../store/dataSlice";
import {
  SCHOOL_DATA_ENCRYPTION_KEY,
  get_table_index,
} from "constants/app.constant";
import CryptoJS from "crypto-js";
import { useMediaQuery } from "@mui/material";
import {
  SIDE_NAV_COLLAPSED_WIDTH,
  SIDE_NAV_WIDTH,
} from "constants/theme.constant";

const AttendanceTable = ({ prop_data }) => {
  const uiMatches = useMediaQuery("(min-width:1152px)");
  const { state_data, upd_state_data, reset_values, submit_values, btn_flag } =
    prop_data;
  const { attendance_arr, attendance_date, date_changed, query_text, loading } =
    state_data;
  const s_data = localStorage.getItem("admin");
  const parsed_data = s_data ? JSON.parse(JSON.parse(s_data)?.auth)?.user : "";
  const decrypted_data = parsed_data
    ? JSON.parse(
      CryptoJS.AES.decrypt(parsed_data, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : "";
  // Normalize any timestamp to midnight in local time
  const normalizeDate = (ts) => {
    const d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  };

  // Get today's date
  const today = normalizeDate(Date.now());

  // Get selected date (attendance_date is assumed to be a Date or timestamp)
  const selected_date = normalizeDate(attendance_date);



  // Calculate difference
  const date_difference = selected_date - today;


  // Only allow marking attendance for today or past dates
  const attendance_flag = date_difference <= 0;


  // const upd_attendance = (item, status) => {
  //   if (attendance_flag) {
  //     const att_data = item.m_attendances[0];
  //     const s_date = date_changed
  //       ? new Date(selected_date)
  //       : subtract_days(selected_date, 1);
  //     const attendance_item =
  //       status == 1
  //         ? [
  //             {
  //               id: att_data?.id,
  //               p_id: item.id,
  //               present: true,
  //               present_date:
  //                 att_data?.id > 0 ? att_data?.present_date : s_date,
  //             },
  //           ]
  //         : [
  //             {
  //               id: att_data?.id,
  //               p_id: item.id,
  //               present: false,
  //               present_date: att_data?.present_date,
  //             },
  //           ];

  //     const new_arr = attendance_arr.map((el) => {
  //       if (el == item) {
  //         return {
  //           ...el,
  //           m_attendances: attendance_item,
  //         };
  //       } else {
  //         return el;
  //       }
  //     });

  //     console.log({ attendance_item });

  //     upd_state_data({ attendance_arr: new_arr });
  //   }
  // };


  const upd_attendance = (item, status) => {
    if (attendance_flag) {
      const att_data = item.m_attendances[0];

      // Always use the absolute selected date (no subtract_days)
      const s_date = new Date(attendance_date);

      // Format date only (YYYY-MM-DD) so it doesn't store timestamp offsets
      console.log("attendance_date", attendance_date);

      // Force to local YYYY-MM-DD without timezone shift
      const formatted_date = attendance_date
        .toLocaleDateString("en-CA"); // en-CA gives YYYY-MM-DD

      console.log("formatted_date", formatted_date);

      // Update attendance based on status (1 for present, 0 for absent)
      const attendance_item =
        status === 1
          ? [
            {
              id: att_data?.id,
              p_id: item.id,
              present: true,
              present_date:
                att_data?.id > 0 ? att_data?.present_date : formatted_date,
              session: decrypted_data?.session_year,
            },
          ]
          : [
            {
              id: att_data?.id,
              p_id: item.id,
              present: false,
              present_date: formatted_date,
              session: decrypted_data?.session_year,
            },
          ];
      // console.log("attendance_item", attendance_item);

      const updated_arr = attendance_arr.map((el) => {
        if (el.id === item.id) {
          return {
            ...el,
            m_attendances: attendance_item,
          };
        } else {
          return el;
        }
      });

      // Update the state with the modified attendance array
      upd_state_data({ attendance_arr: filter_data(updated_arr, query_text) });
    }
  };

  const { pageIndex, pageSize, sort, query, total } = useSelector(
    (state) => state.attendance.data.tableData
  );
  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total }),
    [pageIndex, pageSize, sort, query, total]
  );
  const markAllAbsent = () => {
    if (attendance_flag) {
      const new_arr = attendance_arr.map((el) => {
        const att_data = el.m_attendances[0];
        const attendance_item = [
          {
            id: att_data?.id,
            p_id: el.id,
            present: false,
            present_date: att_data?.present_date,
          },
        ];
        return {
          ...el,
          m_attendances: attendance_item,
        };
      });

      upd_state_data({ attendance_arr: new_arr });
    }
  };
  const columns = React.useMemo(
    () => [
      {
        Header: "#",
        width: "4%",
        accessor: "index",
        // sortable: true,
        Cell: (props) => (
          <div
            onClick={() => { }}
            style={{
              display: "flex",
              //   width: "40px",
              paddingLeft: "0px",
              cursor: "pointer",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {get_table_index(pageSize, pageIndex, props.cell.row.index)}
          </div>
        ),
      },
      {
        // Header: <div style={{ minWidth: "70px" }}>Reg No.</div>,
        Header: "Reg No.",
        width: "8%",
        accessor: "reg_no",
        sortable: false,
        Cell: (props) => {
          const row = props.row.original;
          const st_data = row.student;
          const attendance_data = row.m_attendances[0];
          return (
            <div className="flex items-center justify-center hover:underline cursor-pointer">
              <span>{st_data?.st_id}</span>
            </div>
          );
        },
      },
      {
        // Header: <div style={{ minWidth: "70px" }}>Scholar No.</div>,
        Header: "Scholar No.",
        width: "10%",
        accessor: "scholar_no",
        sortable: false,
        Cell: (props) => {
          const row = props.row.original;
          const st_data = row.student;
          return (
            <div className="flex items-center justify-center hover:underline cursor-pointer">
              <span>{st_data?.scholar_no}</span>
            </div>
          );
        },
      },
      {
        Header: <div style={{ textAlign: "start" }}>Name</div>,
        width: "18%",
        accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const st_data = row.student;
          const attendance_data = row.m_attendances[0];
          return (
            <div className="flex justify-start hover:underline cursor-pointer">
              <span>{st_data?.name}</span>
            </div>
          );
        },
      },
      {
        Header: <div style={{ textAlign: "left" }}>Father</div>,
        width: "18%",
        accessor: "father_name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const st_data = row.student;
          const attendance_data = row.m_attendances[0];
          return (
            <div className="flex justify-start hover:underline cursor-pointer">
              <span>{st_data?.father_name}</span>
            </div>
          );
        },
      },
      {
        Header: "Sex",
        width: "5%",
        // accessor: "name",
        // sortable: true,
        Cell: (props) => {
          const row = props.row.original;
          const st_data = row.student;
          return (
            <div className="flex items-center justify-center">
              <span>
                {st_data?.gender == 1 ? "M" : st_data?.gender == 2 ? "F" : "O"}
              </span>
            </div>
          );
        },
      },
      // {
      //   Header: "Action",
      //   id: "action",
      //   accessor: (row) => row,
      //   Cell: (props) => {
      //     const row = props.row.original;
      //     const attendance_data = row.m_attendances[0];
      //     return (
      //       <div className=" font-normal text-[14px]  px-2 text-center">
      //         {attendance_data?.present && (
      //           <Tooltip title={"Click to mark absent"} placement="left-start">
      //             <span
      //               className={`cursor-pointer  hover:text-blue-500 border `}
      //               style={{
      //                 opacity: !attendance_flag && "0.7",
      //                 color: "#5cb85c",
      //               }}
      //             >
      //               <AiFillCheckCircle
      //                 size={20}
      //                 className="text-lg"
      //                 onClick={() => {
      //                   upd_attendance(row, 0);
      //                 }}
      //               />
      //             </span>
      //           </Tooltip>
      //         )}
      //         {!attendance_data?.present && (
      //           <Tooltip title={"Click to mark present"} placement="left-start">
      //             <span
      //               className={`cursor-pointer  hover:text-blue-500 border `}
      //               style={{ opacity: !attendance_flag && "0.7" }}
      //             >
      //               <AiOutlineCheckCircle
      //                 size={20}
      //                 className="text-lg "
      //                 onClick={() => {
      //                   upd_attendance(row, 1);
      //                 }}
      //               />
      //             </span>
      //           </Tooltip>
      //         )}
      //       </div>
      //     );
      //   },
      // },
      {
        // Header: "Action",
        Header: (
          <div style={{ textAlign: "center" }}>
            <input
              type="checkbox"
              className="h-[18px] w-[18px] cursor-pointer"
              onChange={(e) => {
                if (e.target.checked) {
                  markAllPresent(); // Call function to mark all present
                } else {
                  markAllAbsent(); // Call function to uncheck all (if needed)
                }
              }}
              disabled={!attendance_flag} // Disable if the selected date is in the future
            />
          </div>
        ),
        width: "5%",
        id: "action",
        accessor: (row) => row,
        Cell: (props) => {
          const row = props.row.original;
          const attendance_data = row.m_attendances[0];
          return (
            <div className=" font-normal text-[14px] px-2 text-center">
              {attendance_data?.present && (
                <Tooltip title={"Click to mark absent"} placement="left-start">
                  <span
                    className={`cursor-pointer hover:text-blue-500 border`}
                    style={{
                      opacity: !attendance_flag && "0.7", // Disable if future date
                      color: "#5cb85c",
                      pointerEvents: !attendance_flag ? "none" : "auto", // Disable clicks if future date
                    }}
                  >
                    <AiFillCheckCircle
                      size={20}
                      className="text-lg"
                      onClick={() => {
                        upd_attendance(row, 0);
                      }}
                    />
                  </span>
                </Tooltip>
              )}
              {!attendance_data?.present && (
                <Tooltip title={"Click to mark present"} placement="left-start">
                  <span
                    className={`cursor-pointer hover:text-blue-500 border`}
                    style={{
                      opacity: !attendance_flag && "0.7", // Disable if future date
                      pointerEvents: !attendance_flag ? "none" : "auto", // Disable clicks if future date
                    }}
                  >
                    <AiOutlineCheckCircle
                      size={20}
                      className="text-lg"
                      onClick={() => {
                        upd_attendance(row, 1);
                      }}
                    />
                  </span>
                </Tooltip>
              )}
            </div>
          );
        },
      },
    ],
    [attendance_arr]
  );
  const markAllPresent = () => {
    if (attendance_flag) {
      const new_arr = attendance_arr.map((el) => {
        const att_data = el.m_attendances[0];
        const s_date = date_changed
          ? new Date(selected_date)
          : subtract_days(selected_date, 1);

        // Format date only (YYYY-MM-DD) so it doesn't store timestamp offsets
        console.log("attendance_date", attendance_date);

        // Force to local YYYY-MM-DD without timezone shift
        const formatted_date = attendance_date
          .toLocaleDateString("en-CA"); // en-CA gives YYYY-MM-DD
        const attendance_item = [
          {
            id: att_data?.id,
            p_id: el.id,
            present: true,
            present_date: att_data?.id > 0 ? att_data?.present_date : formatted_date,
            session: decrypted_data?.session_year,
          },
        ];
        return {
          ...el,
          m_attendances: attendance_item,
        };
      });

      upd_state_data({ attendance_arr: new_arr });
    }
  };
  const dispatch = useDispatch();
  const onPaginationChange = (page) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    newTableData.offset = (page - 1) * pageSize;
    dispatch(setTableData(newTableData));
  };

  const onselectChange = (e) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageSize = e;
    dispatch(setTableData(newTableData));
  };

  const totalStudents = attendance_arr?.length;
  const presentStudents = attendance_arr?.filter(
    (item) => item?.m_attendances[0]?.present
  ).length;
  const absentStudents = totalStudents - presentStudents;
  const classStrength = ((presentStudents / totalStudents) * 100).toFixed(2);
  const filter_data = (arr, text) => {
    if (arr && text) {
      return arr?.filter((item) => {
        const { name, father_name, st_id } = item?.student;
        const { id } = item;

        const lowerText = text?.toLowerCase();
        return (
          name?.toLowerCase()?.includes(lowerText) ||
          father_name?.toLowerCase()?.includes(lowerText) ||
          st_id?.toLowerCase()?.includes(lowerText) ||
          id?.toString()?.includes(lowerText)
        );
      });
    }
    return arr;
  };

  // Call filtered data based on query_text when rendering the table
  const filteredData = filter_data(attendance_arr, query);
  // console.log("filteredData", filteredData);
  // console.log("attendance_arr",attendance_arr);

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
    <>

      <Changed_DataTable
        columns={columns}
        data={filteredData}
        pagingData={tableData}
        onPaginationChange={onPaginationChange}
        onSelectChange={onselectChange}
        pageSizes={[15, 25, 30, 50, 100]}
        hide_footer={true}
        loading={loading}
      />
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
            Present: {presentStudents}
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
            Absent: {absentStudents}
          </h2>
        </div>

        {/* <div className="flex items-center">
              <span className="text-red-500 text-xl font-semibold mr-2">
                <AiOutlineCloseCircle size={20} />
              </span>
              <h2 className="text-gray-700 text-lg font-medium">
                {" "}
                Absent: {absentStudents}
              </h2>
            </div> */}

        <div className="flex items-center">
          <span className="text-blue-500 text-xl font-semibold mr-2">
            <AiOutlinePieChart size={20} />
          </span>
          <h2
            className={`text-gray-700 ${uiMatches ? "text-lg" : "text-base"
              } font-medium`}
          >
            Class Strength: {classStrength}%
          </h2>
        </div>
        <div className="flex items-center gap-3 mx-2">
          <Button
            size="sm"
            variant="solid"
            color="red-600"
            disabled={btn_flag}
            onClick={reset_values}
          >
            Reset
          </Button>
          <Button
            size="sm"
            variant="solid"
            disabled={btn_flag}
            onClick={submit_values}
          >
            Save
          </Button>
        </div>
      </div>
    </>

  );
};

export default AttendanceTable;
