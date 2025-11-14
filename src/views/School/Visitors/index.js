// import React, { useEffect, useCallback, useMemo, useState } from "react";
// import {
//     Avatar,
//     DatePicker,
//     Input,
//     Tooltip,
// } from "components/ui";
// import { Changed_DataTable } from "components/shared";
// import { useDispatch, useSelector } from "react-redux";
// import useThemeClass from "utils/hooks/useThemeClass";
// import { useNavigate } from "react-router-dom";
// import cloneDeep from "lodash/cloneDeep";
// import { ImCheckmark } from "react-icons/im";
// import { MdCancel } from "react-icons/md";
// import { SCHOOL_DATA_ENCRYPTION_KEY, getFormattedDate, get_table_index } from "constants/app.constant";
// import reducer from './store'
// import { injectReducer } from "store";
// import { getStudents, setTableData } from "./store/dataSlice";
// import DownloadDDL from "utilities/DownloadDDL";
// import moment from "moment";
// import { motion } from "framer-motion";
// import { HiOutlineFilter, HiOutlineUser } from "react-icons/hi";
// import { useMediaQuery } from "@mui/material";
// import NavHeading from "utilities/NavHeading";
// import { get_visitors_img_name } from "utilities/getst_img_name";
// import CryptoJS from "crypto-js";

// injectReducer('visitors', reducer)

// const ActionColumn = ({ row, leave_action }) => {
//     const { textTheme } = useThemeClass();
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const data = useSelector((state) => state.leaveList.data.leaveList);
//     const tableData = useSelector((state) => state.leaveList.data.tableData);

//     // const leave_action = (id,s)

//     return (
//         <div
//             style={{
//                 display: "flex",
//                 width: "100%",
//                 justifyContent: "center",
//                 gap: 2,
//                 alignItems: "center",
//             }}
//         >
//             {(row.status == 2 || row.status == 0) && (
//                 <Tooltip title={"Accept"}>
//                     <span className={`cursor-pointer hover:${textTheme}`}>
//                         <ImCheckmark
//                             size={18}
//                             onClick={() => {
//                                 leave_action(row.id, 1);
//                             }}
//                         />
//                     </span>
//                 </Tooltip>
//             )}

//             {(row.status == 1 || row.status == 0) && (
//                 <Tooltip title={"Reject"}>
//                     <span className={`cursor-pointer hover:${textTheme}`}>
//                         <MdCancel
//                             size={18}
//                             onClick={() => {
//                                 leave_action(row.id, 2);
//                             }}
//                         />
//                     </span>
//                 </Tooltip>
//             )}
//         </div>
//     );
// };

// const VisitorTable = ({ date_range, text, class_id }) => {
//     const data = useSelector((state) => state.visitors.data.leaveList);
//     const { pageIndex, pageSize, sort, query, total } = useSelector(
//         (state) => state.visitors.data.tableData
//     );
//     const dispatch = useDispatch();

//     const [start_date, setstart_date] = useState(new Date());

//     const [end_date, setend_date] = useState(new Date());
//     const [search_text, setsearch_text] = useState("");
//     const fetch_student_list = () => {
//         dispatch(
//             getStudents({
//                 dashboard: 1,
//                 start_date: moment(start_date).toDate().toISOString()
//                     .split('T')[0],
//                 end_date: moment(end_date).endOf('day').toDate().toISOString()
//                     .split('T')[0],
//                 pageIndex,
//                 pageSize,
//                 query: search_text
//             })
//         );
//     };
//     // console.log(data);

//     const tableData = useMemo(
//         () => ({ pageIndex, pageSize, sort, query, total }),
//         [pageIndex, pageSize, sort, query, total, search_text]
//     );

//     useEffect(() => {
//         // Always call fetch_student_list when the other dependencies change

//         if (search_text) {
//             const debounceTimeout = setTimeout(() => {
//                 fetch_student_list(); // Call the function after the 1 second delay
//             }, 1000); // 1-second debounce for text filter

//             return () => {
//                 clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
//             };
//         } else {
//             // Call immediately if there is no text filter (page reload or other conditions)
//             fetch_student_list();
//         }
//     }, [pageIndex, pageSize, sort, start_date, end_date, search_text]);

//     const uiMatches = useMediaQuery("(min-width:1152px)");
//     // const columns = React.useMemo(
//     //     () => [
//     //         {
//     //             Header: "#",
//     //             accessor: "index",
//     //             // sortable: true,
//     //             Cell: (props) => (
//     //                 <div
//     //                     onClick={() => { }}
//     //                     style={{
//     //                         display: "flex",
//     //                         //   width: "40px",
//     //                         paddingLeft: "0px",
//     //                         cursor: "pointer",
//     //                         alignItems: "center",
//     //                         justifyContent: "center",
//     //                     }}
//     //                 >
//     //                     {get_table_index(pageSize, pageIndex, props.cell.row.index)}
//     //                 </div>
//     //             ),
//     //         },
//     //         {
//     //             Header: <div style={{ minWidth: "70px" }}>Visitor Name</div>,
//     //             accessor: "reg_no",
//     //             sortable: false,
//     //             Cell: (props) => {
//     //                 const row = props.row.original;
//     //                 return (
//     //                     <div
//     //                         className="flex text-left justify-center"
//     //                     >
//     //                         <span>{row?.visitor_name}</span>
//     //                     </div>
//     //                 );
//     //             },
//     //         },
//     //         {
//     //             Header: "Phone",
//     //             // accessor: "name",
//     //             // sortable: true,
//     //             Cell: (props) => {
//     //                 const row = props.row.original;
//     //                 return (
//     //                     <div
//     //                         className="flex items-center justify-center hover:underline cursor-pointer"
//     //                     // onClick={() => {
//     //                     // 	navigate("/student-profile", {
//     //                     // 		state: row
//     //                     // 	})
//     //                     // }}
//     //                     >
//     //                         <span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
//     //                             {row?.phone}
//     //                         </span>
//     //                     </div>
//     //                 );
//     //             },
//     //         },
//     //         // {
//     //         //     Header: "Address",
//     //         //     // accessor: "name",
//     //         //     // sortable: true,
//     //         //     Cell: (props) => {
//     //         //         const row = props.row.original;

//     //         //         return (
//     //         //             <div className="flex items-center justify-center">
//     //         //                 {/* <span>{dur > 0 ? dur : 1}</span> */}
//     //         //                 {row?.address}
//     //         //             </div>
//     //         //         );
//     //         //     },
//     //         // },
//     //         ...(uiMatches
//     //             ? [
//     //                 {
//     //                     Header: <div className="text-left pl-2">Address</div>,
//     //                     accessor: "address",
//     //                     // sortable: true,
//     //                     Cell: (props) => {
//     //                         const row = props.row.original;
//     //                         return (
//     //                             <div className="flex items-center pl-2">
//     //                                 {/* <span>{dur > 0 ? dur : 1}</span> */}
//     //                                 {row?.address}
//     //                             </div>
//     //                         );
//     //                     },
//     //                 },
//     //             ]
//     //             : [
//     //                 {
//     //                     Header: <div className="text-left pl-2">Address</div>,
//     //                     accessor: "address",
//     //                     Cell: (props) => {
//     //                         const row = props.row.original;
//     //                         const address = row?.address || "";
//     //                         const firstPart = address.substring(0, 20);
//     //                         const secondPart = address.substring(20);
//     //                         return (
//     //                             <div className="flex flex-col pl-2">
//     //                                 <span>{firstPart}</span>
//     //                                 {secondPart && <span>{secondPart}</span>}
//     //                             </div>
//     //                         );
//     //                     },
//     //                 },
//     //             ]),




//     //         {
//     //             Header: "To Meet",
//     //             accessor: "to_meet_whom",
//     //             // sortable: true,
//     //             Cell: (props) => {
//     //                 const row = props.row.original;
//     //                 return (
//     //                     <div className="flex items-center justify-center">
//     //                         {row?.to_meet_whom}
//     //                     </div>
//     //                 );
//     //             },
//     //         },
//     //         {
//     //             Header: "Time",
//     //             accessor: "visit_in",
//     //             // sortable: true,
//     //             Cell: (props) => {
//     //                 const row = props.row.original;
//     //                 return (
//     //                     <div className="flex items-center justify-center">
//     //                         {row?.visit_in}{row?.visit_out && row?.visit_in && " - "}{row?.visit_out}
//     //                     </div>
//     //                 );
//     //             },
//     //         },
//     //     ],
//     //     []
//     // );


//     //   #  |              Date & Time                |        Visitor Name      |    Whom to meet   |     Phone         |        Address     |     Guard Name
//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = useMemo(() => {
//         if (!user) return {};
//         return JSON.parse(
//             CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)
//         );
//     }, [user]);

//     const db_name = parsed_user_data.db_name;
//     const columns = React.useMemo(
//         () => [
//             {
//                 Header: "#",
//                 width: "4%",
//                 accessor: "index",
//                 // sortable: true,
//                 Cell: (props) => (
//                     <div
//                         onClick={() => { }}
//                         style={{
//                             display: "flex",
//                             //   width: "40px",
//                             paddingLeft: "0px",
//                             cursor: "pointer",
//                             alignItems: "center",
//                             justifyContent: "center",
//                         }}
//                     >
//                         {get_table_index(pageSize, pageIndex, props.cell.row.index)}
//                     </div>
//                 ),
//             },
//             {
//                 Header: <div className="text-left pl-2">Date & Time</div>,
//                 width: "17%",
//                 accessor: "date_time",
//                 sortable: false,
//                 Cell: (props) => {
//                     const row = props.row.original;
//                     const visitingTime = row?.visiting_time;
//                     const dateObj = new Date(visitingTime);
//                     const day = dateObj.getDate().toString().padStart(2, '0');
//                     const month = dateObj.toLocaleString("en-US", { month: "short" });
//                     const formatted = `${day} ${month}`;
//                     return (
//                         <div className="flex text-left ">
//                             <span className="pl-2">
//                                 {formatted}{" | "}
//                                 {row?.visit_in}{row?.visit_out ? " - " : ""}{row?.visit_out}
//                             </span>
//                         </div>
//                     );
//                 },
//             },
//             {
//                 Header: <div className="text-left pl-2">Visitor Name</div>,
//                 width: "12%",
//                 accessor: "reg_no",
//                 sortable: false,
//                 Cell: (props) => {
//                     const row = props.row.original;
//                     return (
//                         <div className="flex  items-center ">
//                             <Avatar shape="circle" size={"sm"} src={get_visitors_img_name(row?.image_name, db_name)}
//                             />
//                             <span className="pl-2">{row?.visitor_name}</span>
//                         </div>
//                     );
//                 },
//             },
//             {
//                 Header: <div className="text-left pl-2">Whom to meet</div>,
//                 width: "12%",
//                 accessor: "i",
//                 sortable: false,
//                 Cell: (props) => {
//                     const row = props.row.original;
//                     return (
//                         <div className="flex text-left ">
//                             <span className="pl-2">{row?.to_meet_whom}</span>
//                         </div>
//                     );
//                 },
//             },
//             {
//                 Header: <div className="text-left pl-2">Phone</div>,
//                 width: "10%",
//                 accessor: "phone",
//                 // sortable: true,
//                 Cell: (props) => {
//                     const row = props.row.original;
//                     return (
//                         <div
//                             className="flex items-center pl-2 hover:underline cursor-pointer"
//                         // onClick={() => {
//                         // 	navigate("/student-profile", {
//                         // 		state: row
//                         // 	})
//                         // }}
//                         >
//                             <span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
//                                 {row?.phone}
//                             </span>
//                         </div>
//                     );
//                 },
//             },

//             ...(uiMatches
//                 ? [
//                     {
//                         Header: <div className="text-left pl-2">Address</div>,
//                         width: "22%",
//                         accessor: "address",
//                         // sortable: true,
//                         Cell: (props) => {
//                             const row = props.row.original;

//                             return (
//                                 <div className="flex items-center pl-2">
//                                     {/* <span>{dur > 0 ? dur : 1}</span> */}
//                                     {row?.address}
//                                 </div>
//                             );
//                         },
//                     },
//                 ]
//                 : [
//                     {
//                         Header: <div className="text-left pl-2">Address</div>,
//                         width: "22%",
//                         accessor: "address",
//                         Cell: (props) => {
//                             const row = props.row.original;
//                             const address = row?.address || "";

//                             const firstPart = address.substring(0, 20);
//                             const secondPart = address.substring(20);

//                             return (
//                                 <div className="flex flex-col pl-2">
//                                     <span>{firstPart}</span>
//                                     {secondPart && <span>{secondPart}</span>}
//                                 </div>
//                             );
//                         },
//                     },
//                 ]),

//             {
//                 Header: <div className="text-left ">Guard Name</div>,
//                 width: "10%",
//                 accessor: "j",
//                 // sortable: true,
//                 Cell: (props) => {
//                     const row = props.row.original;
//                     return (
//                         <div className="flex items-center pl-2">
//                             {/* {row?.visit_in}
//                             {row?.visit_out && row?.visit_in && " - "}
//                             {row?.visit_out} */}
//                             {row?.staff?.name?.split(" ")[0]}
//                         </div>
//                     );
//                 },
//             },
//         ],
//         [pageIndex, pageSize, sort, start_date, end_date, search_text]
//     );


//     const onPaginationChange = (page) => {
//         // alert(page);
//         const newTableData = cloneDeep(tableData);
//         newTableData.pageIndex = page;
//         dispatch(setTableData(newTableData));
//     };


//     const [isModalOpen, setModalOpen] = useState(false)
//     const matches = useMediaQuery("(min-width:1240px)");

//     const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

//     const openFilterDialog = () => {

//         if (FilterDialogIsOpen) {
//             setFilterIsOpen(false);
//         } else {
//             setFilterIsOpen(true);
//         }
//     };
//     const handleModalOpen = () => {
//         setModalOpen(true)
//     }

//     const handleModalClose = () => {
//         setModalOpen(false)
//     }
//     const handleEndDateChange = (date) => {
//         const end = moment(date).startOf('day');
//         setend_date(end.toDate());
//     };


//     const handleStartDateChange = (date) => {
//         const adjustedDate = moment(date).startOf('day').toDate();
//         setstart_date(adjustedDate);
//     };

//     return (
//         <>
//             <div className="px-2 flex w-full justify-between items-center border-b bg-white p-2">
//                 <span style={{ fontSize: "18px" }}>
//                     Records ({total || 0})
//                 </span>
//                 <NavHeading heading={"Visitors"} />
//                 <div className='flex items-center gap-2'>
//                     {matches && (
//                         <motion.div
//                             className="flex flex-wrap items-center gap-2"
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
//                             exit={{ opacity: 0 }}
//                             transition={{ duration: 0.3, ease: "easeInOut" }}
//                             style={{
//                                 borderRadius: "8px",
//                                 visibility: FilterDialogIsOpen ? "visible" : "hidden",
//                             }}
//                         >
//                             <div
//                                 style={{
//                                     display: "flex",
//                                     justifyContent: "center",
//                                     alignItems: "center",
//                                     gap: 4,
//                                 }}
//                             >
//                                 <DatePicker
//                                     value={new Date(start_date)}
//                                     size="sm"
//                                     className="w-[130px]"
//                                     placeholder="Start date"
//                                     onChange={handleStartDateChange}
//                                     clearable={false}
//                                 />
//                                 <DatePicker
//                                     onChange={handleEndDateChange}
//                                     clearable={false}
//                                     value={new Date(end_date)}
//                                     size="sm"
//                                     className="w-[130px]"
//                                     placeholder="End date"
//                                 />


//                             </div>
//                             <Input
//                                 size="sm"
//                                 placeholder="Search Here"
//                                 className={"w-[200px]"}
//                                 value={search_text}
//                                 onChange={(e) => {
//                                     setsearch_text(e.target.value);
//                                 }}
//                             //   type={"text"}
//                             />
//                             <div
//                                 style={{
//                                     display: "flex",
//                                     justifyContent: "center",
//                                     alignItems: "center",
//                                     gap: 4,
//                                 }}
//                             >
//                             </div>



//                         </motion.div>
//                     )}
//                     <div
//                         style={{
//                             padding: "5px 5px 0px 5px",
//                             borderRadius: "8px",
//                             border: "1px solid #D1D5DB",
//                             cursor: "pointer",
//                         }}
//                         // onClick={openDialog}
//                         onClick={matches ? openFilterDialog : handleModalOpen}

//                     >
//                         <Tooltip title={"Filter"}>
//                             <HiOutlineFilter size={24} />
//                         </Tooltip>
//                     </div>
//                     <DownloadDDL
//                         csv_func={() => {
//                             // downloadXLS(transaction_arr, "Fee Collection Summary", date_range, "SPS");
//                         }}
//                         // disabled={transaction_arr?.length == 0}
//                         pdf_func={() => {
//                             // setprint_comp(true);
//                             // get_school_fee_transactions("print");
//                         }}
//                     />
//                     {/* <div>
//                     {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//                       <Dropdown
//                         disabled={!fee_arr?.length}
//                         placement="middle-end-top"
//                         renderTitle={renderToggle}
//                       >
//                         {check_permission(permissions, EXCEL) && (
//                           <Dropdown.Item
//                             onClick={() => {
//                               downloadXLS(print_data);
//                             }}
//                             eventKey="a"
//                           >
//                             <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                           </Dropdown.Item>
//                         )}
//                         {check_permission(permissions, PDF) && (
//                           <Dropdown.Item eventKey="b">
//                             <p
//                               onClick={() => {
//                                 setprint_comp(true);
//                                 get_feeExemption("print");
//                               }}
//                               style={{ textAlign: "center", width: "100%" }}
//                             >
//                               PDF
//                             </p>
//                           </Dropdown.Item>
//                         )}
//                       </Dropdown>
//                     )}
//                   </div> */}
//                 </div>
//             </div>
//             {
//                 data?.length > 0 && (
//                     <div className="mx-2">
//                         <Changed_DataTable
//                             columns={columns}
//                             data={data}
//                             pagingData={tableData}
//                             onPaginationChange={onPaginationChange}
//                             // onCheckBoxChange={onRowSelect}
//                             // onIndeterminateCheckBoxChange={onAllRowSelect}
//                             selectBoxStyle={{
//                                 display: "flex",
//                                 justifyContent: "center",
//                                 alignItems: "center",
//                             }}
//                         />
//                     </div>
//                 )
//             }


//             {!matches &&
//                 (isModalOpen && (
//                     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                         <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
//                             {/* Close Button */}


//                             <div className="flex justify-between items-center pb-2">
//                                 <h4 className="">Filters</h4>
//                                 <button
//                                     className="text-gray-600 hover:text-gray-800  "
//                                     onClick={handleModalClose}
//                                 >
//                                     <svg
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                         strokeWidth={2}
//                                         stroke="currentColor"
//                                         className="w-6 h-6"
//                                     >
//                                         <path
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             d="M6 18L18 6M6 6l12 12"
//                                         />
//                                     </svg>
//                                 </button>
//                             </div>

//                             {/* Modal Content */}
//                             <div className="grid grid-cols-2 gap-4 ">
//                                 <DatePicker
//                                     // defaultValue={new Date()}
//                                     value={start_date}

//                                     onChange={(e) => {
//                                         // const adjustedDate = moment(e).startOf('day').toDate();
//                                         // setstart_date(adjustedDate);
//                                         const adjustedDate = moment(e).toDate();
//                                         setstart_date(adjustedDate);
//                                     }}
//                                     size="sm"
//                                     // className="w-[130px]"
//                                     placeholder="Start date"
//                                 />

//                                 <DatePicker
//                                     // defaultValue={new Date()}
//                                     value={end_date}
//                                     onChange={(e) => {
//                                         const adjustedDate = moment(e).add(1, "days").toDate();
//                                         setend_date(adjustedDate);
//                                     }}
//                                     size="sm"
//                                     placeholder="End date"
//                                 />
//                                 <Input
//                                     size="sm"
//                                     placeholder="Search Here"
//                                     value={search_text}
//                                     onChange={(e) => {
//                                         setsearch_text(e.target.value);
//                                     }}
//                                 // type={"text"}
//                                 />
//                             </div>
//                         </div>
//                     </div>
//                 ))
//             }
//         </>
//     );
// };

// export default VisitorTable;


import React, { useEffect, useCallback, useMemo, useState, useRef } from "react";
import { Avatar, DatePicker, Dropdown, Input, Tooltip } from "components/ui";
import { Changed_DataTable } from "components/shared";
import { useDispatch, useSelector } from "react-redux";
import useThemeClass from "utils/hooks/useThemeClass";
import { useNavigate } from "react-router-dom";
import cloneDeep from "lodash/cloneDeep";
import { ImCheckmark } from "react-icons/im";
import { MdCancel } from "react-icons/md";
import {
    SCHOOL_DATA_ENCRYPTION_KEY,
    getFormattedDate,
    get_table_index,
} from "constants/app.constant";
import reducer from "./store";
import { injectReducer } from "store";
import { getStudents, setTableData } from "./store/dataSlice";
import DownloadDDL from "utilities/DownloadDDL";
import moment from "moment";
import { motion } from "framer-motion";
import { HiDownload, HiOutlineFilter, HiOutlineUser } from "react-icons/hi";
import { useMediaQuery } from "@mui/material";
import NavHeading from "utilities/NavHeading";
import { get_visitors_img_name } from "utilities/getst_img_name";
import CryptoJS from "crypto-js";
import { borderColors } from "utilities/color";
import Papa from "papaparse";
import VisitorPdf from "views/PDF/Components/Print_Comps/VisitorsPdf";
import { useReactToPrint } from "react-to-print";

injectReducer("visitors", reducer);

const ActionColumn = ({ row, leave_action }) => {
    const { textTheme } = useThemeClass();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const data = useSelector((state) => state.leaveList.data.leaveList);
    const tableData = useSelector((state) => state.leaveList.data.tableData);

    // const leave_action = (id,s)

    return (
        <div
            style={{
                display: "flex",
                width: "100%",
                justifyContent: "center",
                gap: 2,
                alignItems: "center",
            }}
        >
            {(row.status == 2 || row.status == 0) && (
                <Tooltip title={"Accept"}>
                    <span className={`cursor-pointer hover:${textTheme}`}>
                        <ImCheckmark
                            size={18}
                            onClick={() => {
                                leave_action(row.id, 1);
                            }}
                        />
                    </span>
                </Tooltip>
            )}

            {(row.status == 1 || row.status == 0) && (
                <Tooltip title={"Reject"}>
                    <span className={`cursor-pointer hover:${textTheme}`}>
                        <MdCancel
                            size={18}
                            onClick={() => {
                                leave_action(row.id, 2);
                            }}
                        />
                    </span>
                </Tooltip>
            )}
        </div>
    );
};

const VisitorTable = ({ date_range, text, class_id }) => {
    const data = useSelector((state) => state.visitors.data.leaveList);
    const { pageIndex, pageSize, sort, query, total } = useSelector(
        (state) => state.visitors.data.tableData
    );
    const dispatch = useDispatch();

    const [start_date, setstart_date] = useState(new Date());

    const [end_date, setend_date] = useState(new Date());
    const [search_text, setsearch_text] = useState("");
    const fetch_student_list = () => {
        dispatch(
            getStudents({
                dashboard: 1,
                start_date: moment(start_date).toDate().toISOString().split("T")[0],
                end_date: moment(end_date)
                    .endOf("day")
                    .toDate()
                    .toISOString()
                    .split("T")[0],
                pageIndex,
                pageSize,
                query: search_text,
            })
        );
    };
    // console.log(data);

    const tableData = useMemo(
        () => ({ pageIndex, pageSize, sort, query, total }),
        [pageIndex, pageSize, sort, query, total, search_text]
    );

    useEffect(() => {
        // Always call fetch_student_list when the other dependencies change

        if (search_text) {
            const debounceTimeout = setTimeout(() => {
                fetch_student_list(); // Call the function after the 1 second delay
            }, 1000); // 1-second debounce for text filter

            return () => {
                clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
            };
        } else {
            // Call immediately if there is no text filter (page reload or other conditions)
            fetch_student_list();
        }
    }, [pageIndex, pageSize, sort, start_date, end_date, search_text]);

    const uiMatches = useMediaQuery("(min-width:1152px)");
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = useMemo(() => {
        if (!user) return {};
        return JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        );
    }, [user]);

    const db_name = parsed_user_data.db_name;
    // const columns = React.useMemo(
    //     () => [
    //         {
    //             Header: "#",
    //             width: "4%",
    //             accessor: "index",
    //             // sortable: true,
    //             Cell: (props) => (
    //                 <div
    //                     onClick={() => { }}
    //                     style={{
    //                         display: "flex",
    //                         //   width: "40px",
    //                         paddingLeft: "0px",
    //                         cursor: "pointer",
    //                         alignItems: "center",
    //                         justifyContent: "center",
    //                     }}
    //                 >
    //                     {get_table_index(pageSize, pageIndex, props.cell.row.index)}
    //                 </div>
    //             ),
    //         },
    //         {
    //             Header: <div className="text-left pl-1">Date & Time</div>,
    //             width: "17%",
    //             accessor: "date_time",
    //             sortable: false,
    //             Cell: (props) => {
    //                 const row = props.row.original;
    //                 const visitingTime = row?.visiting_time;
    //                 const dateObj = new Date(visitingTime);
    //                 const day = dateObj.getDate().toString().padStart(2, "0");
    //                 const month = dateObj.toLocaleString("en-US", { month: "short" });
    //                 const formatted = `${day} ${month}`;
    //                 return (
    //                     <div className="flex text-left ">
    //                         <span className="pl-1">
    //                             {formatted}
    //                             {" | "}
    //                             {row?.visit_in}
    //                             {row?.visit_out ? " - " : ""}
    //                             {row?.visit_out}
    //                         </span>
    //                     </div>
    //                 );
    //             },
    //         },
    //         {
    //             Header: <div className="text-left pl-2">Visitor Name</div>,
    //             width: "13%",
    //             accessor: "reg_no",
    //             sortable: false,
    //             Cell: (props) => {
    //                 const row = props.row.original;
    //                 const [showFullName, setShowFullName] = useState(false);
    //                 return (
    //                     <div className="flex  items-center pl-1">
    //                         <Avatar
    //                             shape="circle"
    //                             size={26}
    //                             src={get_visitors_img_name(row?.image_name, db_name)}
    //                         />
    //                         <span
    //                             className={`${showFullName ? "" : "truncate"
    //                                 } pl-2 cursor-pointer`}
    //                             onClick={() => setShowFullName(!showFullName)}
    //                             title={!showFullName ? row?.visitor_name : ""}
    //                         >
    //                             {row?.visitor_name}
    //                         </span>

    //                         {/* {showFullName && (
    //             <div
    //               className="absolute top-full left-8 mt-1 bg-white shadow-md p-2 rounded border text-sm z-10 w-max max-w-[200px]"
    //               onClick={() => setShowFullName(false)}
    //             >
    //               {row?.visitor_name}
    //             </div>
    //           )} */}
    //                     </div>
    //                 );
    //             },
    //         },
    //         {
    //             Header: <div className="text-left pl-2">To Meet</div>,
    //             width: "13%",
    //             accessor: "i",
    //             sortable: false,
    //             Cell: (props) => {
    //                 const row = props.row.original;
    //                 return (
    //                     <div className="flex text-left ">
    //                         <span className="pl-2">{row?.to_meet_whom}</span>
    //                     </div>
    //                 );
    //             },
    //         },
    //         {
    //             Header: <div className="text-left pl-2">Phone</div>,
    //             width: "10%",
    //             accessor: "phone",
    //             // sortable: true,
    //             Cell: (props) => {
    //                 const row = props.row.original;
    //                 return (
    //                     <div
    //                         className="flex items-center pl-2 hover:underline cursor-pointer"
    //                     // onClick={() => {
    //                     // 	navigate("/student-profile", {
    //                     // 		state: row
    //                     // 	})
    //                     // }}
    //                     >
    //                         <span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
    //                             {row?.phone}
    //                         </span>
    //                     </div>
    //                 );
    //             },
    //         },
    //         {
    //             Header: <div className="text-left pl-2">Address</div>,
    //             width: "20%",
    //             accessor: "address",
    //             // sortable: true,
    //             Cell: (props) => {
    //                 const row = props.row.original;
    //                 //   const address = row?.address || "";
    //                 //   const trimmedAddress =
    //                 //     address.length > 35 ? address.slice(0, 35) + "..." : address;

    //                 const [showFull, setShowFull] = useState(false);

    //                 return (
    //                     <div
    //                         className={`pl-2 cursor-pointer ${showFull ? "" : "truncate"}`}
    //                         title={!showFull ? row?.address : ""}
    //                         onClick={() => setShowFull((prev) => !prev)}
    //                     >
    //                         {/* <span>{dur > 0 ? dur : 1}</span> */}
    //                         {row?.address}
    //                         {/* {trimmedAddress} */}
    //                     </div>
    //                 );
    //             },
    //         },

    //         ...(uiMatches
    //             ? [
    //                 {
    //                     Header: <div className="text-left ">Guard Name</div>,
    //                     width: "10%",
    //                     accessor: "j",
    //                     // sortable: true,
    //                     Cell: (props) => {
    //                         const row = props.row.original;
    //                         return (
    //                             <div className="flex items-center pl-2">
    //                                 {/* {row?.visit_in}
    //                         {row?.visit_out && row?.visit_in && " - "}
    //                         {row?.visit_out} */}
    //                                 {row?.staff?.name?.split(" ")[0]}
    //                             </div>
    //                         );
    //                     },
    //                 },
    //             ]
    //             : [
    //                 // {
    //                 //   Header: (
    //                 //     <div
    //                 //       className="flex flex-col text-left pl-2"
    //                 //       style={{
    //                 //         display: "-webkit-box",
    //                 //         WebkitLineClamp: 1,
    //                 //         WebkitBoxOrient: "vertical",
    //                 //         overflow: "hidden",
    //                 //         textOverflow: "ellipsis",
    //                 //         whiteSpace: "nowrap",
    //                 //       }}
    //                 //     >
    //                 //       Address
    //                 //     </div>
    //                 //   ),
    //                 //   width: "22%",
    //                 //   accessor: "address",
    //                 //   Cell: (props) => {
    //                 //     const row = props.row.original;
    //                 //     return <div className="flex flex-col pl-2">{row?.address}</div>;
    //                 //   },
    //                 // },
    //             ]),
    //     ],
    //     [pageIndex, pageSize, sort, start_date, end_date, search_text]
    // );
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
                Header: <div className="text-left pl-1">Date & Time</div>,
                width: "15%",
                accessor: "date_time",
                sortable: false,
                Cell: (props) => {
                    const row = props.row.original;
                    const visitingTime = row?.visiting_time;
                    const dateObj = new Date(visitingTime);
                    const day = dateObj.getDate().toString().padStart(2, "0");
                    const month = dateObj.toLocaleString("en-US", { month: "short" });
                    const formatted = `${day} ${month}`;
                    return (
                        <div className="flex text-left ">
                            <span className="pl-1">
                                {formatted}
                                {" | "}
                                {row?.visit_in}
                                {row?.visit_out ? " - " : ""}
                                {row?.visit_out}
                            </span>
                        </div>
                    );
                },
            },
            {
                Header: <div className="text-left pl-2">Visitor Name</div>,
                width: "13%",
                accessor: "reg_no",
                sortable: false,
                Cell: (props) => {
                    const row = props.row.original;
                    const [showFullName, setShowFullName] = useState(false);
                    return (
                        <div className="flex  items-center pl-1">
                            <Avatar
                                shape="circle"
                                size={26}
                                src={get_visitors_img_name(row?.image_name, db_name)}
                            />
                            <span
                                className={`${showFullName ? "" : "truncate"
                                    } pl-2 cursor-pointer`}
                                onClick={() => setShowFullName(!showFullName)}
                                title={!showFullName ? row?.visitor_name : ""}
                            >
                                {row?.visitor_name}
                            </span>

                            {/* {showFullName && (
                <div
                  className="absolute top-full left-8 mt-1 bg-white shadow-md p-2 rounded border text-sm z-10 w-max max-w-[200px]"
                  onClick={() => setShowFullName(false)}
                >
                  {row?.visitor_name}
                </div>
              )} */}
                        </div>
                    );
                },
            },
            {
                Header: <div className="text-left pl-2">Phone</div>,
                width: "10%",
                accessor: "phone",
                // sortable: true,
                Cell: (props) => {
                    const row = props.row.original;
                    return (
                        <div
                            className="flex items-center pl-2 hover:underline cursor-pointer"
                        // onClick={() => {
                        // 	navigate("/student-profile", {
                        // 		state: row
                        // 	})
                        // }}
                        >
                            <span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
                                {row?.phone}
                            </span>
                        </div>
                    );
                },
            },
            {
                Header: <div className="text-left pl-2">Address</div>,
                width: "10%",
                accessor: "address",
                // sortable: true,
                Cell: (props) => {
                    const row = props.row.original;
                    //   const address = row?.address || "";
                    //   const trimmedAddress =
                    //     address.length > 35 ? address.slice(0, 35) + "..." : address;

                    const [showFull, setShowFull] = useState(false);

                    return (
                        <div
                            className={`pl-2 cursor-pointer ${showFull ? "" : "truncate"}`}
                            title={!showFull ? row?.address : ""}
                            onClick={() => setShowFull((prev) => !prev)}
                        >
                            {/* <span>{dur > 0 ? dur : 1}</span> */}
                            {row?.address}
                            {/* {trimmedAddress} */}
                        </div>
                    );
                },
            },
            {
                Header: <div className="text-left pl-2">Purpose</div>,
                width: "18%",
                accessor: "i",
                sortable: false,
                Cell: (props) => {
                    const row = props.row.original;
                    return (
                        <div className="flex text-left ">
                            <span className="pl-2">{row?.to_meet_whom}</span>
                        </div>
                    );
                },
            },


            ...(uiMatches
                ? [
                    {
                        Header: <div className="text-left ">By</div>,
                        width: "10%",
                        accessor: "j",
                        // sortable: true,
                        Cell: (props) => {
                            const row = props.row.original;
                            return (
                                <div className="flex items-center pl-2">
                                    {/* {row?.visit_in}
                            {row?.visit_out && row?.visit_in && " - "}
                            {row?.visit_out} */}
                                    {row?.staff?.name?.split(" ")[0]}
                                </div>
                            );
                        },
                    },
                ]
                : [
                    // {
                    //   Header: (
                    //     <div
                    //       className="flex flex-col text-left pl-2"
                    //       style={{
                    //         display: "-webkit-box",
                    //         WebkitLineClamp: 1,
                    //         WebkitBoxOrient: "vertical",
                    //         overflow: "hidden",
                    //         textOverflow: "ellipsis",
                    //         whiteSpace: "nowrap",
                    //       }}
                    //     >
                    //       Address
                    //     </div>
                    //   ),
                    //   width: "22%",
                    //   accessor: "address",
                    //   Cell: (props) => {
                    //     const row = props.row.original;
                    //     return <div className="flex flex-col pl-2">{row?.address}</div>;
                    //   },
                    // },
                ]),
        ],
        [pageIndex, pageSize, sort, start_date, end_date, search_text]
    );
    const onPaginationChange = (page) => {
        // alert(page);
        const newTableData = cloneDeep(tableData);
        newTableData.pageIndex = page;
        dispatch(setTableData(newTableData));
    };

     const onSelectChange = (value) => {
    const newTableData = cloneDeep(tableData);
    newTableData.pageSize = value;
    newTableData.pageIndex = 1;
    newTableData.pageOffset = 0;
    dispatch(setTableData(newTableData));
  };
  
    const [isModalOpen, setModalOpen] = useState(false);
    const matches = useMediaQuery("(min-width:1240px)");

    const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

    const openFilterDialog = () => {
        if (FilterDialogIsOpen) {
            setFilterIsOpen(false);
        } else {
            setFilterIsOpen(true);
        }
    };
    const handleModalOpen = () => {
        setModalOpen(true);
    };

    const handleModalClose = () => {
        setModalOpen(false);
    };
    const handleEndDateChange = (date) => {
        const end = moment(date).startOf("day");
        setend_date(end.toDate());
    };

    const handleStartDateChange = (date) => {
        const adjustedDate = moment(date).startOf("day").toDate();
        setstart_date(adjustedDate);
    };
    const renderToggle = (
        <Tooltip title={"Download"}>
            <div
                className="hover"
                style={{
                    padding: "5px",
                    borderRadius: "8px",
                    border: "1px solid " + borderColors.gray,
                    marginTop: "5px",
                    cursor: "pointer",
                }}
            >
                <HiDownload size={24} />
            </div>
        </Tooltip>
    );
    const downloadXLS = () => {
        const key_array = [
            "#",
            "Date & Time",
            "Visitor Name",
            "Phone",
            "Address",
            "Purpose",
            "By",
        ];
        const xl_data = data?.map((li, index) => {
            const row = li;
            const visitingTime = row?.visiting_time;
            const dateObj = new Date(visitingTime);

            const day = dateObj.getDate().toString().padStart(2, "0");
            const month = dateObj.toLocaleString("en-US", { month: "short" });
            const formatted = `${day} ${month}`;

            return [
                index + 1,
                `${formatted} | ${row?.visit_in}${row?.visit_out ? " - " + row.visit_out : ""}`,
                li.visitor_name,
                li.phone,
                li.address,
                li.to_meet_whom,
                li.staff?.name
            ];
        });

        // Convert data to an array of arrays
        const dataArray = [key_array, ...xl_data];
        const csv = Papa.unparse(dataArray);
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "visitors.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    const ref_p = useRef(null);
    const [print_comp, setprint_comp] = useState(false);
    const downloadPDF = useReactToPrint({
        documentTitle: "",
        content: () => ref_p.current,
    });
    return (
        <>
            {print_comp && <VisitorPdf ref_p={ref_p} fee_arr={data} />}
            <div className=" flex w-full justify-between items-center border-b bg-white px-2 py-1">
                <span style={{ fontSize: "18px" }}>Records ({total || 0})</span>
                <NavHeading heading={"Visitors"} />
                <div className="flex items-center gap-2">
                    {matches && (
                        <motion.div
                            className="flex flex-wrap items-center gap-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            style={{
                                borderRadius: "8px",
                                visibility: FilterDialogIsOpen ? "visible" : "hidden",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <DatePicker
                                    value={new Date(start_date)}
                                    size="sm"
                                    className="w-[130px]"
                                    placeholder="Start date"
                                    onChange={handleStartDateChange}
                                    clearable={false}

                                />
                                <DatePicker
                                    onChange={handleEndDateChange}
                                    value={new Date(end_date)}
                                    size="sm"
                                    className="w-[130px]"
                                    clearable={false}

                                    placeholder="End date"
                                />
                            </div>
                            <Input
                                size="sm"
                                placeholder="Search Here"
                                className={"w-[200px]"}
                                value={search_text}
                                onChange={(e) => {
                                    setsearch_text(e.target.value);
                                }}
                            //   type={"text"}
                            />
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            ></div>
                        </motion.div>
                    )}
                    {/* {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && ( */}

                    {/* )} */}
                    <div
                        style={{
                            padding: "5px 5px 0px 5px",
                            borderRadius: "8px",
                            border: "1px solid #D1D5DB",
                            cursor: "pointer",
                        }}
                        // onClick={openDialog}
                        onClick={matches ? openFilterDialog : handleModalOpen}
                    >
                        <Tooltip title={"Filter"}>
                            <HiOutlineFilter size={24} />
                        </Tooltip>
                    </div>
                    <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
                        {/* {check_permission(permissions, EXCEL) && ( */}
                        <Dropdown.Item
                            onClick={() => {
                                // fetch_staff_list();
                                downloadXLS();
                            }}
                            eventKey="a"
                        >
                            <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
                        </Dropdown.Item>
                        {/* // )} */}

                        {/* {check_permission(permissions, PDF) && ( */}
                        <Dropdown.Item
                            onClick={() => {
                                // fetch_staff_list();
                                setprint_comp(true);
                                downloadPDF();
                            }}
                        >
                            <p style={{ textAlign: "center", width: "100%" }}>PDF</p>
                        </Dropdown.Item>
                        {/* )} */}
                    </Dropdown>
                    {/* <div>
                    {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
                      <Dropdown
                        disabled={!fee_arr?.length}
                        placement="middle-end-top"
                        renderTitle={renderToggle}
                      >
                        {check_permission(permissions, EXCEL) && (
                          <Dropdown.Item
                            onClick={() => {
                              downloadXLS(print_data);
                            }}
                            eventKey="a"
                          >
                            <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
                          </Dropdown.Item>
                        )}
                        {check_permission(permissions, PDF) && (
                          <Dropdown.Item eventKey="b">
                            <p
                              onClick={() => {
                                setprint_comp(true);
                                get_feeExemption("print");
                              }}
                              style={{ textAlign: "center", width: "100%" }}
                            >
                              PDF
                            </p>
                          </Dropdown.Item>
                        )}
                      </Dropdown>
                    )}
                  </div> */}
                </div>
            </div>
            {data?.length > 0 && (
                <div className="">
                    <Changed_DataTable
                        columns={columns}
                        data={data}
                        pagingData={tableData}
                        onPaginationChange={onPaginationChange}
                        onSelectChange={onSelectChange}
                        // onCheckBoxChange={onRowSelect}
                        // onIndeterminateCheckBoxChange={onAllRowSelect}
                        selectBoxStyle={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    />
                </div>
            )}

            {!matches && isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
                        {/* Close Button */}

                        <div className="flex justify-between items-center pb-2">
                            <h4 className="">Filters</h4>
                            <button
                                className="text-gray-600 hover:text-gray-800  "
                                onClick={handleModalClose}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="w-6 h-6"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="grid grid-cols-2 gap-4 ">
                            <DatePicker
                                // defaultValue={new Date()}
                                value={start_date}
                                onChange={(e) => {
                                    // const adjustedDate = moment(e).startOf('day').toDate();
                                    // setstart_date(adjustedDate);
                                    const adjustedDate = moment(e).toDate();
                                    setstart_date(adjustedDate);
                                }}
                                size="sm"
                                // className="w-[130px]"
                                placeholder="Start date"
                            />

                            <DatePicker
                                // defaultValue={new Date()}
                                value={end_date}
                                onChange={(e) => {
                                    const adjustedDate = moment(e).add(1, "days").toDate();
                                    setend_date(adjustedDate);
                                }}
                                size="sm"
                                placeholder="End date"
                            />
                            <Input
                                size="sm"
                                placeholder="Search Here"
                                value={search_text}
                                onChange={(e) => {
                                    setsearch_text(e.target.value);
                                }}
                            // type={"text"}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default VisitorTable;