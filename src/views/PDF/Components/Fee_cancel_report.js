// // import React, { useEffect, useRef, useState } from "react";
// // import { useReactToPrint } from "react-to-print";
// // import "../pdf_print.css";
// // import {
// //     get_FeeCancellationReport,
// //     get_TransportFeeCollectionReport,
// //     get_recipt_details_api,
// // } from "services/SchoolService";
// // import OpenNotification from "utilities/ToastNotification";
// // import {
// //     DatePicker,
// //     Dialog,
// //     Dropdown,
// //     Input,
// //     Pagination,
// //     Select,
// //     Spinner,
// //     Tooltip,
// // } from "components/ui";
// // import NavHeading from "utilities/NavHeading";
// // import { borderColors } from "utilities/color";
// // import { HiDownload, HiX } from "react-icons/hi";
// // import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// // import Not_found_comp from "utilities/Not_found";
// // import { ImSpinner9 } from "react-icons/im";
// // import Fee_rct_comp from "./Fee_rct_comp";
// // import DDL from "utilities/DDL";
// // import { useDispatch, useSelector } from "react-redux";
// // import Papa from "papaparse";
// // import Transport_Collection_Comp from "./Print_Comps/Transport_Collection_Comp";
// // import { getSchoolDetails } from "store/base/classSlice";
// // import CryptoJS from "crypto-js";
// // import { EXCEL, PDF, SCHOOL_DATA_ENCRYPTION_KEY, check_permission, getFormattedDate, getPermissionsByPath, get_table_index, page_options } from "constants/app.constant";
// // import Fee_cancel_Comp from "./Print_Comps/Fee_cancel_Comp";
// // import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// // import { useLocation } from "react-router-dom";
// // import moment from "moment";
// // import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// // import { useMediaQuery } from "@mui/material";
// // const options = [
// //     { value: 10, label: "10 / page" },
// //     { value: 20, label: "20 / page" },
// //     { value: 30, label: "30 / page" },
// //     { value: 40, label: "40 / page" },
// //     { value: 50, label: "50 / page" },
// // ];
// // const Fee_cancel_report = ({ subNav }) => {
// //     const ref_p = useRef(null);
// //     const { user } = useSelector((state) => state?.auth);

// //     const parsed_user_data = user
// //         ? JSON.parse(
// //             CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
// //                 CryptoJS.enc.Utf8
// //             )
// //         )
// //         : {};
// //     const db_name = parsed_user_data.db_name;
// //     const [fee_arr, setfee_arr] = useState([]);
// //     const store_data = useSelector(state => state.base.session_list)

// //     // Convert session start month to date (e.g., 4 => 1st April)
// //     const getMonthStartDate = (month) => {
// //         const now = new Date();
// //         return new Date(now.getFullYear(), (month || 4) - 1, 1);
// //     };

// //     // const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
// //     const sessionStartDate = moment(getMonthStartDate(store_data?.session_start))
// //         .startOf('day')

// //     const [start_date, setstart_date] = useState(new Date(sessionStartDate));
// //     // const [start_date, setstart_date] = useState(new Date());
// //     const [end_date, setend_date] = useState(new Date());
// //     const [loader, setloader] = useState(false);
// //     const [print_comp, setprint_comp] = useState(false);
// //     const [date_range, setdate_range] = useState([new Date(), new Date()]);
// //     const renderToggle = (
// //         <Tooltip title={"Download"}>
// //             <div
// //                 className="hover"
// //                 style={{
// //                     padding: "5px",
// //                     borderRadius: "8px",
// //                     border: "1px solid " + borderColors.gray,
// //                     marginTop: "5px",
// //                     cursor: "pointer",
// //                 }}
// //             >
// //                 <HiDownload size={24} />
// //             </div>
// //         </Tooltip>
// //     );
// //     // const [total_count,settotal_count] = useState(0)
// //     const [print_data, setprint_data] = useState([]);
// //     const get_feeExemption = (print) => {
// //         setloader(true);
// //         const param = {
// //             search_query: search_text,
// //             class_id: classes,
// //             start_date: start_date,
// //             end_date: end_date,
// //             limit: print ? total_count : pageSize,
// //             offset: print ? 0 : offset,
// //         };
// //         get_FeeCancellationReport(param)
// //             .then((res) => {
// //                 setloader(false);
// //                 if (!print) {
// //                     // setfee_arr(res?.data?.result);
// //                     setfee_arr(res?.data?.data);

// //                     setcount(res?.data?.total_count);
// //                 } else {
// //                     setprint_data(res?.data?.data);
// //                     setcount(res?.data?.total_count);
// //                     create_pdf()
// //                     // setprint_comp(false);
// //                     // OpenNotification("danger", "No data found");
// //                 }
// //             })
// //             .catch((err) => {
// //                 console.log(err);
// //                 OpenNotification("danger", "Some error occurred!");
// //             });
// //     };

// //     const generatepdf = useReactToPrint({
// //         documentTitle: "",
// //         // pageStyle: `.divider { background-color:red }`,
// //         // onAfterPrint: () => {
// //         //     setprint_flag(false);
// //         // },
// //         content: () => ref_p.current,
// //     });

// //     const create_pdf = () => {
// //         // setprint_flag(true);
// //         setTimeout(() => {
// //             generatepdf();
// //         }, 200);
// //     };

// //     const [dialogIsOpen, setIsOpen] = useState(false);

// //     const openDialog = () => {
// //         setIsOpen(true);
// //     };

// //     const onDialogClose = (e) => {
// //         console.log("onDialogClose", e);
// //         setIsOpen(false);
// //     };

// //     const onDialogOk = (e) => {
// //         setIsOpen(false);
// //     };
// //     const [fee_data, setfee_data] = useState([]);
// //     const [row_data, setrow_data] = useState({});
// //     const [student_profile, setstudent_profile] = useState([]);
// //     const get_data = (r_id) => {
// //         const param_data = {
// //             t_id: r_id,
// //         };
// //         get_recipt_details_api(param_data)
// //             .then((res) => {
// //                 openDialog();
// //                 setrow_data({
// //                     ...row_data,
// //                     installment_months: res.data.result[0]?.installment_months,
// //                     installments: res.data.result[0]?.installments,
// //                     // createdAt: res.data.result[0]?.createdAt,
// //                     txn_date: res.data.result[0]?.txn_date,
// //                     balance: res.data.result[0]?.balance,

// //                     session: res.data.result[0]?.session,
// //                     rct_id: res.data.result[0]?.rct_id,
// //                     class_name: res.data.result[0]?.class_name,
// //                     section_name: res.data.result[0]?.section_name,
// //                     name: res.data.result[0]?.name,
// //                     father_name: res.data.result[0]?.father_name,
// //                 });
// //                 setfee_data(res.data.result);
// //                 openDialog();
// //             })
// //             .catch((err) => {
// //                 console.log(err);
// //             });
// //     };
// //     const ref_print = useRef(null);
// //     const generateprint = useReactToPrint({
// //         documentTitle: "",
// //         content: () => ref_print.current,
// //     });
// //     function extractNumber(str) {
// //         // Use a regular expression to match the digits at the end of the string
// //         const match = str.match(/(\d+)$/);
// //         if (match) {
// //             // Convert the matched string to a number to remove leading zeros
// //             return parseInt(match[0], 10);
// //         }
// //         return null; // Return null if no match is found
// //     }
// //     const class_data = useSelector((state) => state.base.class_data.classes);
// //     // console.log(class_data);
// //     const [search_text, setsearch_text] = useState("");
// //     const [classes, setclasses] = useState([]);
// //     const class_options = class_data.map((item) => {
// //         return {
// //             label: item.class,
// //             value: item.id,
// //         };
// //     });

// //     const downloadXLS = (arr) => {
// //         const key_array = [
// //             "#",
// //             "RCTNo.",         // Matches "RCTNo."
// //             "Collect Date",   // Matches "Collect Date"
// //             "Reg/SR",         // Matches "Reg/SR"
// //             "Name",           // Matches "Name"
// //             "Class",          // Matches "Class"
// //             "Fee Paid",       // Matches "Fee Paid"
// //             "Cancel Date",    // Matches "Cancel Date"
// //             "Cancel By",      // Matches "Cancel By"
// //             "Remark"          // Matches "Remark"
// //         ];

// //         const xl_data = arr.map((el, index) => {
// //             return [
// //                 index + 1, // Matches the "#" column
// //                 el?.regno,                              // Matches "Reg/SR"
// //                 el?.name,                               // Matches "Name"
// //                 el?.father_name || "-",                 // Matches "Father Name" (assumes a key, default to "-")
// //                 el?.class_name,                         // Matches "Class"
// //                 el?.rct_id,                             // Matches "RCT.No"
// //                 el?.paid_amt,                           // Matches "Fee Paid"
// //                 el?.cancel_date == null ? '-' : getFormattedDate(new Date(el?.cancel_date)), // Matches "Cancel Date"
// //                 el?.cancelled_by || "-",                // Matches "Cancel By"
// //                 el?.cancel_remark || "-"                // Matches "Remark"
// //             ];
// //         });

// //         const dataArray = [key_array, ...xl_data];
// //         const csv = Papa.unparse(dataArray);

// //         const blob = new Blob([csv], { type: "text/csv" });
// //         const url = URL.createObjectURL(blob);

// //         const a = document.createElement("a");
// //         a.href = url;
// //         a.download = "data.csv";
// //         document.body.appendChild(a);
// //         a.click();
// //         document.body.removeChild(a);
// //         URL.revokeObjectURL(url);
// //     };
// //     const dispatch = useDispatch();
// //     const [pageSize, setPageSize] = useState(page_options[0].value);
// //     const [total_count, setcount] = useState(0);
// //     const [offset, setoffset] = useState(0);
// //     const onPageSelect = ({ value }) => {
// //         setpage(1);
// //         setoffset(0);
// //         setPageSize(value);
// //     };
// //     const [page, setpage] = useState(1);

// //     const onPaginationChange = (page) => {
// //         setpage(page);
// //         setoffset((page - 1) * pageSize);
// //     };
// //     useEffect(() => {
// //         if (search_text) {
// //             const debounceTimeout = setTimeout(() => {
// //                 get_feeExemption(); // Call the function after the 1 second delay
// //             }, 1000); // 1-second debounce for text filter

// //             return () => {
// //                 clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
// //             };
// //         } else {
// //             // Call immediately if there is no text filter (page reload or other conditions)
// //             get_feeExemption();

// //         }
// //     }, [search_text, classes, end_date, offset, pageSize, print_comp]);
// //     const { pathname } = useLocation();
// //     const permissions = getPermissionsByPath(pathname);
// //     const handleEndDateChange = (date) => {
// //         const end = moment(date).startOf('day');
// //         setend_date(end.toDate());

// //         const minus30 = moment(end).subtract(30, 'days').startOf('day');
// //         const newStart = moment.max(sessionStartDate, minus30);
// //         setstart_date(newStart.toDate());
// //         setdisplay_from_date(newStart.toDate())
// //     };

// //     const handleStartDateChange = (date) => {
// //         const adjustedDate = moment(date).startOf('day').toDate();
// //         setstart_date(adjustedDate);
// //     };
// //     const [display_from_date, setdisplay_from_date] = useState(new Date(sessionStartDate));
// //     const [display_end_date, setdisplay_end_date] = useState(new Date());


// //     const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
// //     const isSmallScreen = useMediaQuery('(max-width:1024px)')

// //     const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
// //     const paginationStyle = isSmallScreen
// //     ? {
// //         position: 'fixed',      // Make it stick to bottom
// //         bottom: '0px',
// //         left: '0px',
// //         width: '100%',
// //         backgroundColor: 'white',
// //         borderTop: '1px solid #e5e7eb', // optional border like large screens
// //         padding: '12px 16px',
// //     }
// //     : {
// //         position: 'fixed',
// //         bottom: '0px',
// //         right: '0px',
// //         width: `calc(100% - ${paginationRightOffset}px)`,
// //         transition: 'width 0.3s ease',
// //         backgroundColor: 'white',
// //         borderTop: '1px solid #e5e7eb',
// //         padding: '12px 16px',
// //     }


// //     return (
// //         <>
// //             {print_comp && print_data && (
// //                 <Fee_cancel_Comp
// //                     start_date={start_date}
// //                     end_date={end_date}
// //                     fee_arr={print_data}
// //                     ref_p={ref_p}
// //                 />
// //             )}
// //             <NavHeading heading={"Cancelled Fee Report"} />
// //             <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b">
// //                 <span className="text-[20px]">
// //                     {" "}
// //                     {"Records"} {"(" + total_count + ")"}
// //                 </span>
// //                 <div
// //                     style={{
// //                         display: "flex",
// //                         justifyContent: "center",
// //                         alignItems: "center",
// //                         gap: 4,
// //                     }}
// //                 >

// //                     <DatePicker
// //                         // value={start_date}
// //                         value={display_from_date}
// //                         onChange={handleStartDateChange}
// //                         size="sm"
// //                         className="w-[150px]"
// //                         placeholder="Start date"
// //                     />

// //                     <DatePicker
// //                         // value={end_date}
// //                         value={display_end_date}
// //                         onChange={handleEndDateChange}
// //                         size="sm"
// //                         className="w-[150px]"
// //                         placeholder="End date"
// //                     />
// //                     <DDL
// //                         className={"w-[200px]"}
// //                         selected_arr={classes}
// //                         defaultTitle={"Classes"}
// //                         options={class_options}
// //                         title={class_options
// //                             .filter((li) => {
// //                                 return classes.includes(parseInt(li.value));
// //                             })
// //                             .map((li) => {
// //                                 return li.label;
// //                             })
// //                             .toString()}
// //                         title_maxLength={16}
// //                         checkall={(el) => {
// //                             setoffset(0);
// //                             setclasses(el);
// //                         }}
// //                         select_item={(el, status) => {
// //                             setoffset(0);
// //                             setclasses([...classes, parseInt(el.value)]);
// //                         }}
// //                         remove_item={(el, status) => {
// //                             setoffset(0);
// //                             setclasses(
// //                                 classes.filter((li) => {
// //                                     return li != parseInt(el.value);
// //                                 })
// //                             );
// //                         }}
// //                         prefix="classes"
// //                     />
// //                     <Input
// //                         size="sm"
// //                         placeholder="Search Here"
// //                         className={"w-[200px]"}
// //                         value={search_text}
// //                         onChange={(e) => {
// //                             setoffset(0);
// //                             setsearch_text(e.target.value);
// //                         }}
// //                         type={"text"}
// //                     />
// //                     {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
// //                         <Dropdown
// //                             disabled={!fee_arr?.length}
// //                             placement="middle-end-top"
// //                             renderTitle={renderToggle}
// //                         >
// //                             {check_permission(permissions, EXCEL) && (
// //                                 <Dropdown.Item
// //                                     onClick={() => {
// //                                         downloadXLS(print_data);
// //                                     }}
// //                                     eventKey="a"
// //                                 >
// //                                     <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
// //                                 </Dropdown.Item>
// //                             )}
// //                             {check_permission(permissions, PDF) && (
// //                                 <Dropdown.Item eventKey="b">
// //                                     <p
// //                                         onClick={() => {
// //                                             setprint_comp(true);
// //                                             get_feeExemption("print");
// //                                         }}
// //                                         style={{ textAlign: "center", width: "100%" }}
// //                                     >
// //                                         PDF
// //                                     </p>
// //                                 </Dropdown.Item>
// //                             )}
// //                         </Dropdown>
// //                     )}

// //                 </div>
// //             </div>
// //             <div className="w-full">
// //                 <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
// //                     <table style={{ width: "100%", borderCollapse: "collapse" }}>
// //                         <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
// //                             <tr style={{ backgroundColor: "#F9FAFC" }}>
// //                                 <th
// //                                     className="py-2"
// //                                     style={{ textAlign: "end", paddingRight: "10px" }}
// //                                 >
// //                                     {"#"}
// //                                 </th>
// //                                 <th style={{ textAlign: "start", paddingRight: "0px" }}>
// //                                     {"RCTNo."}
// //                                 </th>
// //                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
// //                                     {"Collect Date"}
// //                                 </th>
// //                                 {/*<th style={{ textAlign: "start", paddingLeft: "20px" }}>{'Father'}</th>*/}
// //                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
// //                                     {"Reg"}
// //                                 </th>
// //                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
// //                                     {"Name"}
// //                                 </th>
// //                                 <th style={{ textAlign: "start", paddingRight: "10px" }}>
// //                                     {"Class"}
// //                                 </th>
// //                                 <th style={{ textAlign: "right", paddingRight: "10px" }}>
// //                                     {"Fee Paid"}
// //                                 </th>
// //                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
// //                                     {"Cancel Date"}
// //                                 </th>
// //                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
// //                                     {"Cancel By"}
// //                                 </th>
// //                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
// //                                     {"Remark"}
// //                                 </th>
// //                             </tr>
// //                         </thead>
// //                         <tbody className="border-b bg-white">
// //                             {fee_arr?.length > 0 &&
// //                                 fee_arr?.map((el, index) => {
// //                                     return (
// //                                         <tr className="border-b duration-300 ease-in-out hover:bg-gray-100">
// //                                             <td
// //                                                 className="py-2"
// //                                                 style={{ textAlign: "end", paddingRight: "10px" }}
// //                                             >
// //                                                 {get_table_index(pageSize, page, index)}
// //                                             </td>
// //                                             <td class="hover:underline" onClick={() => {
// //                                                 setstudent_profile([
// //                                                     {
// //                                                         name: el.name,
// //                                                         father_name: el?.father_name,
// //                                                         class_name: el?.class_name?.split("/")[0],
// //                                                         section_name: el?.class_name?.split("/")[1],
// //                                                         st_id: el?.regno.split("/")[0],
// //                                                     },
// //                                                 ]);
// //                                                 get_data(el?.rct_no);
// //                                             }} style={{ textAlign: "start", paddingRight: "10px", cursor: "pointer" }}>
// //                                                 {el?.rct_id}
// //                                             </td>
// //                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
// //                                                 {getFormattedDate(new Date(el?.txn_date))}
// //                                             </td>
// //                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
// //                                                 {el.regno}
// //                                             </td>
// //                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
// //                                                 {el.name}
// //                                             </td>
// //                                             <td

// //                                                 style={{
// //                                                     textAlign: "start",
// //                                                     paddingRight: "10px",
// //                                                     cursor: "pointer",
// //                                                 }}
// //                                             >
// //                                                 {el.class_name}
// //                                             </td>
// //                                             <td style={{ textAlign: "right", paddingRight: "10px" }}>
// //                                                 {Get_rounded_num_inr(el?.paid_amt)}
// //                                             </td>
// //                                             <td className=" text-center overflow-hidden truncate">
// //                                                 {el?.cancel_date == null ? '-' :
// //                                                     getFormattedDate(new Date(el?.cancel_date))}

// //                                             </td>
// //                                             <td style={{ textAlign: "center", }}>
// //                                                 {el?.cancelled_by}
// //                                             </td>
// //                                             <td style={{ textAlign: "center", }}>
// //                                                 {el?.cancel_remark}
// //                                             </td>
// //                                         </tr>
// //                                     );
// //                                 })}
// //                         </tbody>
// //                     </table>
// //                     {loader ? (
// //                         <div className="flex flex-1 justify-center items-center">
// //                             <Spinner size={40} indicator={ImSpinner9} />
// //                         </div>
// //                     ) : (
// //                         fee_arr?.length == 0 && <Not_found_comp />
// //                     )}
// //                 </div>
// //                 {/* <div
// //                     className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
// //                     style={{
// //                         position: "fixed",
// //                         bottom: "0px",
// //                         right: "16px",
// //                         width: "80.3%",
// //                     }}
// //                 >
// //                     <Pagination
// //                         pageSize={pageSize}
// //                         total={parseInt(total_count)}
// //                         onChange={onPaginationChange}
// //                     />
// //                     <div style={{ minWidth: 120 }}>
// //                         <Select
// //                             menuPlacement="top"
// //                             size="sm"
// //                             isSearchable={false}
// //                             defaultValue={page_options[0]}
// //                             options={page_options}
// //                             onChange={(selected) => onPageSelect(selected)}
// //                         />
// //                     </div>
// //                 </div> */}
// //                 <div
// //                     className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
// //                     style={paginationStyle}
// //                 >
// //                     <Pagination
// //                         pageSize={pageSize}
// //                         total={parseInt(total_count)}
// //                         onChange={onPaginationChange}
// //                     />
// //                     <div style={{ minWidth: 120 }}>
// //                         <Select
// //                             menuPlacement="top"
// //                             size="sm"
// //                             isSearchable={false}
// //                             defaultValue={page_options[0]}
// //                             options={page_options}
// //                             onChange={(selected) => onPageSelect(selected)}
// //                         />
// //                     </div>
// //                 </div>

// //             </div>
// //             <Dialog
// //                 contentClassName="p-0 overflow-hidden"
// //                 closable={false}
// //                 isOpen={dialogIsOpen}
// //                 onClose={onDialogClose}
// //                 onRequestClose={onDialogClose}
// //                 width={600}
// //             >
// //                 <div className="w-full pb-2">
// //                     <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
// //                         <div>&nbsp;</div>
// //                         <h5 className="">Fee Reciept</h5>
// //                         <h5 className="flex items-center justify-center cursor-pointer">
// //                             <HiX onClick={onDialogClose} />
// //                         </h5>
// //                     </div>
// //                     <Fee_rct_comp
// //                         student_profile={student_profile}
// //                         fee_data={fee_data}
// //                         row_data={row_data}
// //                         generatepdf={generateprint}
// //                         dialog={true}
// //                         show_footer={false}
// //                     />
// //                 </div>
// //             </Dialog>
// //             <div className="w-full hidden">
// //                 <div ref={ref_print} style={{ width: "100%" }}>
// //                     <Fee_rct_comp
// //                         student_profile={student_profile}
// //                         fee_data={fee_data}
// //                         row_data={row_data}
// //                         show_footer={true}
// //                     />
// //                 </div>
// //             </div>
// //         </>
// //     );
// // };

// // export default Fee_cancel_report;

















// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//     get_FeeCancellationReport,
//     get_TransportFeeCollectionReport,
//     get_recipt_details_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import {
//     DatePicker,
//     Dialog,
//     Dropdown,
//     Input,
//     Pagination,
//     Select,
//     Spinner,
//     Tooltip,
// } from "components/ui";
// import NavHeading from "utilities/NavHeading";
// import { borderColors } from "utilities/color";
// import { HiDownload, HiOutlineFilter, HiX } from "react-icons/hi";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import Fee_rct_comp from "./Fee_rct_comp";
// import DDL from "utilities/DDL";
// import { useDispatch, useSelector } from "react-redux";
// import Papa from "papaparse";
// import Transport_Collection_Comp from "./Print_Comps/Transport_Collection_Comp";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { EXCEL, PDF, SCHOOL_DATA_ENCRYPTION_KEY, check_permission, getFormattedDate, getPermissionsByPath, get_table_index, page_options } from "constants/app.constant";
// import Fee_cancel_Comp from "./Print_Comps/Fee_cancel_Comp";
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { useLocation } from "react-router-dom";
// import moment from "moment";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";

// const options = [
//     { value: 10, label: "10 / page" },
//     { value: 20, label: "20 / page" },
//     { value: 30, label: "30 / page" },
//     { value: 40, label: "40 / page" },
//     { value: 50, label: "50 / page" },
// ];
// const Fee_cancel_report = ({ subNav }) => {
//     const ref_p = useRef(null);
//     const { user } = useSelector((state) => state?.auth);

//     const parsed_user_data = user
//         ? JSON.parse(
//             CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//                 CryptoJS.enc.Utf8
//             )
//         )
//         : {};
//     const db_name = parsed_user_data.db_name;
//     const [fee_arr, setfee_arr] = useState([]);
//     const store_data = useSelector(state => state.base.session_list)

//     // Convert session start month to date (e.g., 4 => 1st April)
//     const getMonthStartDate = (month) => {
//         const now = new Date();
//         return new Date(now.getFullYear(), (month || 4) - 1, 1);
//     };

//     // const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
//     const sessionStartDate = moment(getMonthStartDate(store_data?.session_start))
//         .startOf('day')

//     const [start_date, setstart_date] = useState(new Date(sessionStartDate));
//     // const [start_date, setstart_date] = useState(new Date());
//     const [end_date, setend_date] = useState(new Date());
//     const [loader, setloader] = useState(false);
//     const [print_comp, setprint_comp] = useState(false);
//     const [date_range, setdate_range] = useState([new Date(), new Date()]);
//     const renderToggle = (
//         <Tooltip title={"Download"}>
//             <div
//                 className="hover"
//                 style={{
//                     padding: "5px",
//                     borderRadius: "8px",
//                     border: "1px solid " + borderColors.gray,
//                     marginTop: "5px",
//                     cursor: "pointer",
//                 }}
//             >
//                 <HiDownload size={24} />
//             </div>
//         </Tooltip>
//     );
//     // const [total_count,settotal_count] = useState(0)
//     const [print_data, setprint_data] = useState([]);
//     const get_feeExemption = (print) => {
//         setloader(true);
//         const param = {
//             search_query: search_text,
//             class_id: classes,
//             start_date: start_date,
//             end_date: end_date,
//             limit: print ? total_count : pageSize,
//             offset: print ? 0 : offset,
//         };
//         get_FeeCancellationReport(param)
//             .then((res) => {
//                 setloader(false);
//                 if (!print) {
//                     // setfee_arr(res?.data?.result);
//                     setfee_arr(res?.data?.data);

//                     setcount(res?.data?.total_count);
//                 } else {
//                     setprint_data(res?.data?.data);
//                     setcount(res?.data?.total_count);
//                     create_pdf()
//                     // setprint_comp(false);
//                     // OpenNotification("danger", "No data found");
//                 }
//             })
//             .catch((err) => {
//                 console.log(err);
//                 OpenNotification("danger", "Some error occurred!");
//             });
//     };

//     const generatepdf = useReactToPrint({
//         documentTitle: "",
//         // pageStyle: `.divider { background-color:red }`,
//         // onAfterPrint: () => {
//         //     setprint_flag(false);
//         // },
//         content: () => ref_p.current,
//     });

//     const create_pdf = () => {
//         // setprint_flag(true);
//         setTimeout(() => {
//             generatepdf();
//         }, 200);
//     };

//     const [dialogIsOpen, setIsOpen] = useState(false);

//     const openDialog = () => {
//         setIsOpen(true);
//     };

//     const onDialogClose = (e) => {
//         console.log("onDialogClose", e);
//         setIsOpen(false);
//     };

//     const onDialogOk = (e) => {
//         setIsOpen(false);
//     };
//     const [fee_data, setfee_data] = useState([]);
//     const [row_data, setrow_data] = useState({});
//     const [student_profile, setstudent_profile] = useState([]);
//     const get_data = (r_id) => {
//         const param_data = {
//             t_id: r_id,
//         };
//         get_recipt_details_api(param_data)
//             .then((res) => {
//                 openDialog();
//                 setrow_data({
//                     ...row_data,
//                     installment_months: res.data.result[0]?.installment_months,
//                     installments: res.data.result[0]?.installments,
//                     // createdAt: res.data.result[0]?.createdAt,
//                     txn_date: res.data.result[0]?.txn_date,
//                     balance: res.data.result[0]?.balance,

//                     session: res.data.result[0]?.session,
//                     rct_id: res.data.result[0]?.rct_id,
//                     class_name: res.data.result[0]?.class_name,
//                     section_name: res.data.result[0]?.section_name,
//                     name: res.data.result[0]?.name,
//                     father_name: res.data.result[0]?.father_name,
//                 });
//                 setfee_data(res.data.result);
//                 openDialog();
//             })
//             .catch((err) => {
//                 console.log(err);
//             });
//     };
//     const ref_print = useRef(null);
//     const generateprint = useReactToPrint({
//         documentTitle: "",
//         content: () => ref_print.current,
//     });
//     function extractNumber(str) {
//         // Use a regular expression to match the digits at the end of the string
//         const match = str.match(/(\d+)$/);
//         if (match) {
//             // Convert the matched string to a number to remove leading zeros
//             return parseInt(match[0], 10);
//         }
//         return null; // Return null if no match is found
//     }
//     const class_data = useSelector((state) => state.base.class_data.classes);
//     // console.log(class_data);
//     const [search_text, setsearch_text] = useState("");
//     const [classes, setclasses] = useState([]);
//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id,
//         };
//     });

//     const downloadXLS = (arr) => {
//         const key_array = [
//             "#",
//             "RCTNo.",         // Matches "RCTNo."
//             "Collect Date",   // Matches "Collect Date"
//             "Reg/SR",         // Matches "Reg/SR"
//             "Name",           // Matches "Name"
//             "Class",          // Matches "Class"
//             "Fee Paid",       // Matches "Fee Paid"
//             "Cancel Date",    // Matches "Cancel Date"
//             "Cancel By",      // Matches "Cancel By"
//             "Remark"          // Matches "Remark"
//         ];

//         const xl_data = arr.map((el, index) => {
//             return [
//                 index + 1, // Matches the "#" column
//                 el?.regno,                              // Matches "Reg/SR"
//                 el?.name,                               // Matches "Name"
//                 el?.father_name || "-",                 // Matches "Father Name" (assumes a key, default to "-")
//                 el?.class_name,                         // Matches "Class"
//                 el?.rct_id,                             // Matches "RCT.No"
//                 el?.paid_amt,                           // Matches "Fee Paid"
//                 el?.cancel_date == null ? '-' : getFormattedDate(new Date(el?.cancel_date)), // Matches "Cancel Date"
//                 el?.cancelled_by || "-",                // Matches "Cancel By"
//                 el?.cancel_remark || "-"                // Matches "Remark"
//             ];
//         });

//         const dataArray = [key_array, ...xl_data];
//         const csv = Papa.unparse(dataArray);

//         const blob = new Blob([csv], { type: "text/csv" });
//         const url = URL.createObjectURL(blob);

//         const a = document.createElement("a");
//         a.href = url;
//         a.download = "data.csv";
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//     };
//     const dispatch = useDispatch();
//     const [pageSize, setPageSize] = useState(page_options[0].value);
//     const [total_count, setcount] = useState(0);
//     const [offset, setoffset] = useState(0);
//     const onPageSelect = ({ value }) => {
//         setpage(1);
//         setoffset(0);
//         setPageSize(value);
//     };
//     const [page, setpage] = useState(1);

//     const onPaginationChange = (page) => {
//         setpage(page);
//         setoffset((page - 1) * pageSize);
//     };
//     useEffect(() => {
//         if (search_text) {
//             const debounceTimeout = setTimeout(() => {
//                 get_feeExemption(); // Call the function after the 1 second delay
//             }, 1000); // 1-second debounce for text filter

//             return () => {
//                 clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
//             };
//         } else {
//             // Call immediately if there is no text filter (page reload or other conditions)
//             get_feeExemption();

//         }
//     }, [search_text, classes, end_date, offset, pageSize, print_comp]);
//     const { pathname } = useLocation();
//     const permissions = getPermissionsByPath(pathname);
//     const handleEndDateChange = (date) => {
//         const end = moment(date).startOf('day');
//         setend_date(end.toDate());

//         const minus30 = moment(end).subtract(30, 'days').startOf('day');
//         const newStart = moment.max(sessionStartDate, minus30);
//         setstart_date(newStart.toDate());
//         setdisplay_from_date(newStart.toDate())
//     };

//     const handleStartDateChange = (date) => {
//         const adjustedDate = moment(date).startOf('day').toDate();
//         setstart_date(adjustedDate);
//     };
//     const [display_from_date, setdisplay_from_date] = useState(new Date(sessionStartDate));
//     const [display_end_date, setdisplay_end_date] = useState(new Date());


//     const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
//     const isSmallScreen = useMediaQuery('(max-width:1024px)')

//     const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
//     const paginationStyle = isSmallScreen
//         ? {
//             position: 'fixed',      // Make it stick to bottom
//             bottom: '0px',
//             left: '0px',
//             width: '100%',
//             backgroundColor: '#F9FAFC',
//             borderTop: '1px solid #e5e7eb', // optional border like large screens
//             padding: '12px 16px',
//         }
//         : {
//             position: 'fixed',
//             bottom: '0px',
//             right: '0px',
//             width: `calc(100% - ${paginationRightOffset}px)`,
//             transition: 'width 0.3s ease',
//             backgroundColor: '#F9FAFC',
//             borderTop: '1px solid #e5e7eb',
//             padding: '12px 16px',
//         }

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

//     return (
//         <>
//             {print_comp && print_data && (
//                 <Fee_cancel_Comp
//                     start_date={start_date}
//                     end_date={end_date}
//                     fee_arr={print_data}
//                     ref_p={ref_p}
//                 />
//             )}
//             <NavHeading heading={"Cancelled Fee Report"} />
//             {/* <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b"> */}
//             <div className="flex justify-between items-center px-4 py-1 bg-white border-b">
//                 <span className="text-[20px]">
//                     {" "}
//                     {"Records"} {"(" + total_count + ")"}
//                 </span>
//                 {/* <div> */}
//                 <div className='flex items-center gap-2'>
//                     {matches && (
//                         <motion.div
//                             className="flex"
//                             // animate={{
//                             //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
//                             //   visibility: dialogIsOpen ? "visible" : "hidden",
//                             // }}
//                             initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
//                             animate={{ x: FilterDialogIsOpen ? 0 : 100, opacity: FilterDialogIsOpen ? 1 : 0 }} // Animate right to left
//                             exit={{ x: 100, opacity: 0 }} // Move back left when closing
//                             transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
//                             style={{
//                                 transform: "translate(-50%, -50%)",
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
//                                     // value={start_date}
//                                     value={display_from_date}
//                                     onChange={handleStartDateChange}
//                                     size="sm"
//                                     className="w-[150px]"
//                                     placeholder="Start date"
//                                 />

//                                 <DatePicker
//                                     // value={end_date}
//                                     value={display_end_date}
//                                     onChange={handleEndDateChange}
//                                     size="sm"
//                                     className="w-[150px]"
//                                     placeholder="End date"
//                                 />
//                                 <DDL
//                                     className={"w-[200px]"}
//                                     selected_arr={classes}
//                                     defaultTitle={"Classes"}
//                                     options={class_options}
//                                     title={class_options
//                                         .filter((li) => {
//                                             return classes.includes(parseInt(li.value));
//                                         })
//                                         .map((li) => {
//                                             return li.label;
//                                         })
//                                         .toString()}
//                                     title_maxLength={16}
//                                     checkall={(el) => {
//                                         setoffset(0);
//                                         setclasses(el);
//                                     }}
//                                     select_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses([...classes, parseInt(el.value)]);
//                                     }}
//                                     remove_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses(
//                                             classes.filter((li) => {
//                                                 return li != parseInt(el.value);
//                                             })
//                                         );
//                                     }}
//                                     prefix="classes"
//                                 />
//                                 <Input
//                                     size="sm"
//                                     placeholder="Search Here"
//                                     className={"w-[200px]"}
//                                     value={search_text}
//                                     onChange={(e) => {
//                                         setoffset(0);
//                                         setsearch_text(e.target.value);
//                                     }}
//                                     type={"text"}
//                                 />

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
//                     <div>
//                         {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//                             <Dropdown
//                                 disabled={!fee_arr?.length}
//                                 placement="middle-end-top"
//                                 renderTitle={renderToggle}
//                             >
//                                 {check_permission(permissions, EXCEL) && (
//                                     <Dropdown.Item
//                                         onClick={() => {
//                                             downloadXLS(print_data);
//                                         }}
//                                         eventKey="a"
//                                     >
//                                         <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                                     </Dropdown.Item>
//                                 )}
//                                 {check_permission(permissions, PDF) && (
//                                     <Dropdown.Item eventKey="b">
//                                         <p
//                                             onClick={() => {
//                                                 setprint_comp(true);
//                                                 get_feeExemption("print");
//                                             }}
//                                             style={{ textAlign: "center", width: "100%" }}
//                                         >
//                                             PDF
//                                         </p>
//                                     </Dropdown.Item>
//                                 )}
//                             </Dropdown>
//                         )}
//                     </div>
//                 </div>
//                 {/* </div> */}
//             </div>





//             <div className="w-full">
//                 <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//                     <table style={{ width: "100%", borderCollapse: "collapse" }}>
//                         <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
//                             <tr style={{ backgroundColor: "#F9FAFC" }}>
//                                 <th
//                                     className="py-2"
//                                     style={{ textAlign: "end", paddingRight: "10px" }}
//                                 >
//                                     {"#"}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingRight: "0px" }}>
//                                     {"RCTNo."}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                     {"Collect Date"}
//                                 </th>
//                                 {/*<th style={{ textAlign: "start", paddingLeft: "20px" }}>{'Father'}</th>*/}
//                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                     {"Reg"}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                     {"Name"}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingRight: "10px" }}>
//                                     {"Class"}
//                                 </th>
//                                 <th style={{ textAlign: "right", paddingRight: "10px" }}>
//                                     {"Fee Paid"}
//                                 </th>
//                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
//                                     {"Cancel Date"}
//                                 </th>
//                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
//                                     {"Cancel By"}
//                                 </th>
//                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
//                                     {"Remark"}
//                                 </th>
//                             </tr>
//                         </thead>
//                         <tbody className="border-b bg-white">
//                             {fee_arr?.length > 0 &&
//                                 fee_arr?.map((el, index) => {
//                                     return (
//                                         <tr className="border-b duration-300 ease-in-out hover:bg-gray-100">
//                                             <td
//                                                 className="py-2"
//                                                 style={{ textAlign: "end", paddingRight: "10px" }}
//                                             >
//                                                 {get_table_index(pageSize, page, index)}
//                                             </td>
//                                             <td class="hover:underline" onClick={() => {
//                                                 setstudent_profile([
//                                                     {
//                                                         name: el.name,
//                                                         father_name: el?.father_name,
//                                                         class_name: el?.class_name?.split("/")[0],
//                                                         section_name: el?.class_name?.split("/")[1],
//                                                         st_id: el?.regno.split("/")[0],
//                                                     },
//                                                 ]);
//                                                 get_data(el?.rct_no);
//                                             }} style={{ textAlign: "start", paddingRight: "10px", cursor: "pointer" }}>
//                                                 {el?.rct_id}
//                                             </td>
//                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                                 {getFormattedDate(new Date(el?.txn_date))}
//                                             </td>
//                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                                 {el.regno}
//                                             </td>
//                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                                 {el.name}
//                                             </td>
//                                             <td
//                                                 style={{
//                                                     textAlign: "start",
//                                                     paddingRight: "10px",
//                                                     cursor: "pointer",
//                                                 }}
//                                             >
//                                                 {el.class_name}
//                                             </td>
//                                             <td style={{ textAlign: "right", paddingRight: "10px" }}>
//                                                 {Get_rounded_num_inr(el?.paid_amt)}
//                                             </td>
//                                             <td className=" text-center overflow-hidden truncate">
//                                                 {el?.cancel_date == null ? '-' :
//                                                     getFormattedDate(new Date(el?.cancel_date))}

//                                             </td>
//                                             <td style={{ textAlign: "center", }}>
//                                                 {el?.cancelled_by}
//                                             </td>
//                                             <td style={{ textAlign: "center", }}>
//                                                 {el?.cancel_remark}
//                                             </td>
//                                         </tr>
//                                     );
//                                 })}
//                         </tbody>
//                     </table>
//                     {loader ? (
//                         <div className="flex flex-1 justify-center items-center">
//                             <Spinner size={40} indicator={ImSpinner9} />
//                         </div>
//                     ) : (
//                         fee_arr?.length == 0 && <Not_found_comp />
//                     )}
//                 </div>
//                 <div
//                     className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//                     style={paginationStyle}
//                 >
//                     <Pagination
//                         pageSize={pageSize}
//                         total={parseInt(total_count)}
//                         onChange={onPaginationChange}
//                     />
//                     <div style={{ minWidth: 120 }}>
//                         <Select
//                             menuPlacement="top"
//                             size="sm"
//                             isSearchable={false}
//                             defaultValue={page_options[0]}
//                             options={page_options}
//                             onChange={(selected) => onPageSelect(selected)}
//                         />
//                     </div>
//                 </div>

//             </div>
//             <Dialog
//                 contentClassName="p-0 overflow-hidden"
//                 closable={false}
//                 isOpen={dialogIsOpen}
//                 onClose={onDialogClose}
//                 onRequestClose={onDialogClose}
//                 width={600}
//             >
//                 <div className="w-full pb-2">
//                     <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//                         <div>&nbsp;</div>
//                         <h5 className="">Fee Reciept</h5>
//                         <h5 className="flex items-center justify-center cursor-pointer">
//                             <HiX onClick={onDialogClose} />
//                         </h5>
//                     </div>
//                     <Fee_rct_comp
//                         student_profile={student_profile}
//                         fee_data={fee_data}
//                         row_data={row_data}
//                         generatepdf={generateprint}
//                         dialog={true}
//                         show_footer={false}
//                     />
//                 </div>
//             </Dialog>
//             <div className="w-full hidden">
//                 <div ref={ref_print} style={{ width: "100%" }}>
//                     <Fee_rct_comp
//                         student_profile={student_profile}
//                         fee_data={fee_data}
//                         row_data={row_data}
//                         show_footer={true}
//                     />
//                 </div>
//             </div>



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
//                             <div className="grid grid-cols-2 gap-4 p-2">
//                                 {/* <div
//                                                 style={{
//                                                     display: "flex",
//                                                     justifyContent: "center",
//                                                     alignItems: "center",
//                                                     gap: 4,
//                                                 }}
//                                             > */}

//                                 <DatePicker
//                                     // value={start_date}
//                                     value={display_from_date}
//                                     onChange={handleStartDateChange}
//                                     size="sm"
//                                     className="w-full"
//                                     placeholder="Start date"
//                                 />

//                                 <DatePicker
//                                     // value={end_date}
//                                     value={display_end_date}
//                                     onChange={handleEndDateChange}
//                                     size="sm"
//                                     className="w-full"
//                                     placeholder="End date"
//                                 />
//                                 <DDL
//                                     className={"w-full"}
//                                     selected_arr={classes}
//                                     defaultTitle={"Classes"}
//                                     options={class_options}
//                                     title={class_options
//                                         .filter((li) => {
//                                             return classes.includes(parseInt(li.value));
//                                         })
//                                         .map((li) => {
//                                             return li.label;
//                                         })
//                                         .toString()}
//                                     title_maxLength={16}
//                                     checkall={(el) => {
//                                         setoffset(0);
//                                         setclasses(el);
//                                     }}
//                                     select_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses([...classes, parseInt(el.value)]);
//                                     }}
//                                     remove_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses(
//                                             classes.filter((li) => {
//                                                 return li != parseInt(el.value);
//                                             })
//                                         );
//                                     }}
//                                     prefix="classes"
//                                 />
//                                 <Input
//                                     size="sm"
//                                     placeholder="Search Here"
//                                     className={"w-full"}
//                                     value={search_text}
//                                     onChange={(e) => {
//                                         setoffset(0);
//                                         setsearch_text(e.target.value);
//                                     }}
//                                     type={"text"}
//                                 />
//                                 {/* 

//                                             </div> */}

//                             </div>
//                         </div>
//                     </div>
//                 ))
//             }
//         </>
//     );
// };

// export default Fee_cancel_report;










//-----------------------------------------------------------------------------------



// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//     get_FeeCancellationReport,
//     get_TransportFeeCollectionReport,
//     get_recipt_details_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import {
//     DatePicker,
//     Dialog,
//     Dropdown,
//     Input,
//     Pagination,
//     Select,
//     Spinner,
//     Tooltip,
// } from "components/ui";
// import NavHeading from "utilities/NavHeading";
// import { borderColors } from "utilities/color";
// import { HiDownload, HiX } from "react-icons/hi";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import Fee_rct_comp from "./Fee_rct_comp";
// import DDL from "utilities/DDL";
// import { useDispatch, useSelector } from "react-redux";
// import Papa from "papaparse";
// import Transport_Collection_Comp from "./Print_Comps/Transport_Collection_Comp";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { EXCEL, PDF, SCHOOL_DATA_ENCRYPTION_KEY, check_permission, getFormattedDate, getPermissionsByPath, get_table_index, page_options } from "constants/app.constant";
// import Fee_cancel_Comp from "./Print_Comps/Fee_cancel_Comp";
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { useLocation } from "react-router-dom";
// import moment from "moment";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// import { useMediaQuery } from "@mui/material";
// const options = [
//     { value: 10, label: "10 / page" },
//     { value: 20, label: "20 / page" },
//     { value: 30, label: "30 / page" },
//     { value: 40, label: "40 / page" },
//     { value: 50, label: "50 / page" },
// ];
// const Fee_cancel_report = ({ subNav }) => {
//     const ref_p = useRef(null);
//     const { user } = useSelector((state) => state?.auth);

//     const parsed_user_data = user
//         ? JSON.parse(
//             CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//                 CryptoJS.enc.Utf8
//             )
//         )
//         : {};
//     const db_name = parsed_user_data.db_name;
//     const [fee_arr, setfee_arr] = useState([]);
//     const store_data = useSelector(state => state.base.session_list)

//     // Convert session start month to date (e.g., 4 => 1st April)
//     const getMonthStartDate = (month) => {
//         const now = new Date();
//         return new Date(now.getFullYear(), (month || 4) - 1, 1);
//     };

//     // const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
//     const sessionStartDate = moment(getMonthStartDate(store_data?.session_start))
//         .startOf('day')

//     const [start_date, setstart_date] = useState(new Date(sessionStartDate));
//     // const [start_date, setstart_date] = useState(new Date());
//     const [end_date, setend_date] = useState(new Date());
//     const [loader, setloader] = useState(false);
//     const [print_comp, setprint_comp] = useState(false);
//     const [date_range, setdate_range] = useState([new Date(), new Date()]);
//     const renderToggle = (
//         <Tooltip title={"Download"}>
//             <div
//                 className="hover"
//                 style={{
//                     padding: "5px",
//                     borderRadius: "8px",
//                     border: "1px solid " + borderColors.gray,
//                     marginTop: "5px",
//                     cursor: "pointer",
//                 }}
//             >
//                 <HiDownload size={24} />
//             </div>
//         </Tooltip>
//     );
//     // const [total_count,settotal_count] = useState(0)
//     const [print_data, setprint_data] = useState([]);
//     const get_feeExemption = (print) => {
//         setloader(true);
//         const param = {
//             search_query: search_text,
//             class_id: classes,
//             start_date: start_date,
//             end_date: end_date,
//             limit: print ? total_count : pageSize,
//             offset: print ? 0 : offset,
//         };
//         get_FeeCancellationReport(param)
//             .then((res) => {
//                 setloader(false);
//                 if (!print) {
//                     // setfee_arr(res?.data?.result);
//                     setfee_arr(res?.data?.data);

//                     setcount(res?.data?.total_count);
//                 } else {
//                     setprint_data(res?.data?.data);
//                     setcount(res?.data?.total_count);
//                     create_pdf()
//                     // setprint_comp(false);
//                     // OpenNotification("danger", "No data found");
//                 }
//             })
//             .catch((err) => {
//                 console.log(err);
//                 OpenNotification("danger", "Some error occurred!");
//             });
//     };

//     const generatepdf = useReactToPrint({
//         documentTitle: "",
//         // pageStyle: `.divider { background-color:red }`,
//         // onAfterPrint: () => {
//         //     setprint_flag(false);
//         // },
//         content: () => ref_p.current,
//     });

//     const create_pdf = () => {
//         // setprint_flag(true);
//         setTimeout(() => {
//             generatepdf();
//         }, 200);
//     };

//     const [dialogIsOpen, setIsOpen] = useState(false);

//     const openDialog = () => {
//         setIsOpen(true);
//     };

//     const onDialogClose = (e) => {
//         console.log("onDialogClose", e);
//         setIsOpen(false);
//     };

//     const onDialogOk = (e) => {
//         setIsOpen(false);
//     };
//     const [fee_data, setfee_data] = useState([]);
//     const [row_data, setrow_data] = useState({});
//     const [student_profile, setstudent_profile] = useState([]);
//     const get_data = (r_id) => {
//         const param_data = {
//             t_id: r_id,
//         };
//         get_recipt_details_api(param_data)
//             .then((res) => {
//                 openDialog();
//                 setrow_data({
//                     ...row_data,
//                     installment_months: res.data.result[0]?.installment_months,
//                     installments: res.data.result[0]?.installments,
//                     // createdAt: res.data.result[0]?.createdAt,
//                     txn_date: res.data.result[0]?.txn_date,
//                     balance: res.data.result[0]?.balance,

//                     session: res.data.result[0]?.session,
//                     rct_id: res.data.result[0]?.rct_id,
//                     class_name: res.data.result[0]?.class_name,
//                     section_name: res.data.result[0]?.section_name,
//                     name: res.data.result[0]?.name,
//                     father_name: res.data.result[0]?.father_name,
//                 });
//                 setfee_data(res.data.result);
//                 openDialog();
//             })
//             .catch((err) => {
//                 console.log(err);
//             });
//     };
//     const ref_print = useRef(null);
//     const generateprint = useReactToPrint({
//         documentTitle: "",
//         content: () => ref_print.current,
//     });
//     function extractNumber(str) {
//         // Use a regular expression to match the digits at the end of the string
//         const match = str.match(/(\d+)$/);
//         if (match) {
//             // Convert the matched string to a number to remove leading zeros
//             return parseInt(match[0], 10);
//         }
//         return null; // Return null if no match is found
//     }
//     const class_data = useSelector((state) => state.base.class_data.classes);
//     // console.log(class_data);
//     const [search_text, setsearch_text] = useState("");
//     const [classes, setclasses] = useState([]);
//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id,
//         };
//     });

//     const downloadXLS = (arr) => {
//         const key_array = [
//             "#",
//             "RCTNo.",         // Matches "RCTNo."
//             "Collect Date",   // Matches "Collect Date"
//             "Reg/SR",         // Matches "Reg/SR"
//             "Name",           // Matches "Name"
//             "Class",          // Matches "Class"
//             "Fee Paid",       // Matches "Fee Paid"
//             "Cancel Date",    // Matches "Cancel Date"
//             "Cancel By",      // Matches "Cancel By"
//             "Remark"          // Matches "Remark"
//         ];

//         const xl_data = arr.map((el, index) => {
//             return [
//                 index + 1, // Matches the "#" column
//                 el?.regno,                              // Matches "Reg/SR"
//                 el?.name,                               // Matches "Name"
//                 el?.father_name || "-",                 // Matches "Father Name" (assumes a key, default to "-")
//                 el?.class_name,                         // Matches "Class"
//                 el?.rct_id,                             // Matches "RCT.No"
//                 el?.paid_amt,                           // Matches "Fee Paid"
//                 el?.cancel_date == null ? '-' : getFormattedDate(new Date(el?.cancel_date)), // Matches "Cancel Date"
//                 el?.cancelled_by || "-",                // Matches "Cancel By"
//                 el?.cancel_remark || "-"                // Matches "Remark"
//             ];
//         });

//         const dataArray = [key_array, ...xl_data];
//         const csv = Papa.unparse(dataArray);

//         const blob = new Blob([csv], { type: "text/csv" });
//         const url = URL.createObjectURL(blob);

//         const a = document.createElement("a");
//         a.href = url;
//         a.download = "data.csv";
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//     };
//     const dispatch = useDispatch();
//     const [pageSize, setPageSize] = useState(page_options[0].value);
//     const [total_count, setcount] = useState(0);
//     const [offset, setoffset] = useState(0);
//     const onPageSelect = ({ value }) => {
//         setpage(1);
//         setoffset(0);
//         setPageSize(value);
//     };
//     const [page, setpage] = useState(1);

//     const onPaginationChange = (page) => {
//         setpage(page);
//         setoffset((page - 1) * pageSize);
//     };
//     useEffect(() => {
//         if (search_text) {
//             const debounceTimeout = setTimeout(() => {
//                 get_feeExemption(); // Call the function after the 1 second delay
//             }, 1000); // 1-second debounce for text filter

//             return () => {
//                 clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
//             };
//         } else {
//             // Call immediately if there is no text filter (page reload or other conditions)
//             get_feeExemption();

//         }
//     }, [search_text, classes, end_date, offset, pageSize, print_comp]);
//     const { pathname } = useLocation();
//     const permissions = getPermissionsByPath(pathname);
//     const handleEndDateChange = (date) => {
//         const end = moment(date).startOf('day');
//         setend_date(end.toDate());

//         const minus30 = moment(end).subtract(30, 'days').startOf('day');
//         const newStart = moment.max(sessionStartDate, minus30);
//         setstart_date(newStart.toDate());
//         setdisplay_from_date(newStart.toDate())
//     };

//     const handleStartDateChange = (date) => {
//         const adjustedDate = moment(date).startOf('day').toDate();
//         setstart_date(adjustedDate);
//     };
//     const [display_from_date, setdisplay_from_date] = useState(new Date(sessionStartDate));
//     const [display_end_date, setdisplay_end_date] = useState(new Date());


//     const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
//     const isSmallScreen = useMediaQuery('(max-width:1024px)')

//     const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
//     const paginationStyle = isSmallScreen
//     ? {
//         position: 'fixed',      // Make it stick to bottom
//         bottom: '0px',
//         left: '0px',
//         width: '100%',
//         backgroundColor: 'white',
//         borderTop: '1px solid #e5e7eb', // optional border like large screens
//         padding: '12px 16px',
//     }
//     : {
//         position: 'fixed',
//         bottom: '0px',
//         right: '0px',
//         width: `calc(100% - ${paginationRightOffset}px)`,
//         transition: 'width 0.3s ease',
//         backgroundColor: 'white',
//         borderTop: '1px solid #e5e7eb',
//         padding: '12px 16px',
//     }


//     return (
//         <>
//             {print_comp && print_data && (
//                 <Fee_cancel_Comp
//                     start_date={start_date}
//                     end_date={end_date}
//                     fee_arr={print_data}
//                     ref_p={ref_p}
//                 />
//             )}
//             <NavHeading heading={"Cancelled Fee Report"} />
//             <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b">
//                 <span className="text-[20px]">
//                     {" "}
//                     {"Records"} {"(" + total_count + ")"}
//                 </span>
//                 <div
//                     style={{
//                         display: "flex",
//                         justifyContent: "center",
//                         alignItems: "center",
//                         gap: 4,
//                     }}
//                 >

//                     <DatePicker
//                         // value={start_date}
//                         value={display_from_date}
//                         onChange={handleStartDateChange}
//                         size="sm"
//                         className="w-[150px]"
//                         placeholder="Start date"
//                     />

//                     <DatePicker
//                         // value={end_date}
//                         value={display_end_date}
//                         onChange={handleEndDateChange}
//                         size="sm"
//                         className="w-[150px]"
//                         placeholder="End date"
//                     />
//                     <DDL
//                         className={"w-[200px]"}
//                         selected_arr={classes}
//                         defaultTitle={"Classes"}
//                         options={class_options}
//                         title={class_options
//                             .filter((li) => {
//                                 return classes.includes(parseInt(li.value));
//                             })
//                             .map((li) => {
//                                 return li.label;
//                             })
//                             .toString()}
//                         title_maxLength={16}
//                         checkall={(el) => {
//                             setoffset(0);
//                             setclasses(el);
//                         }}
//                         select_item={(el, status) => {
//                             setoffset(0);
//                             setclasses([...classes, parseInt(el.value)]);
//                         }}
//                         remove_item={(el, status) => {
//                             setoffset(0);
//                             setclasses(
//                                 classes.filter((li) => {
//                                     return li != parseInt(el.value);
//                                 })
//                             );
//                         }}
//                         prefix="classes"
//                     />
//                     <Input
//                         size="sm"
//                         placeholder="Search Here"
//                         className={"w-[200px]"}
//                         value={search_text}
//                         onChange={(e) => {
//                             setoffset(0);
//                             setsearch_text(e.target.value);
//                         }}
//                         type={"text"}
//                     />
//                     {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//                         <Dropdown
//                             disabled={!fee_arr?.length}
//                             placement="middle-end-top"
//                             renderTitle={renderToggle}
//                         >
//                             {check_permission(permissions, EXCEL) && (
//                                 <Dropdown.Item
//                                     onClick={() => {
//                                         downloadXLS(print_data);
//                                     }}
//                                     eventKey="a"
//                                 >
//                                     <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                                 </Dropdown.Item>
//                             )}
//                             {check_permission(permissions, PDF) && (
//                                 <Dropdown.Item eventKey="b">
//                                     <p
//                                         onClick={() => {
//                                             setprint_comp(true);
//                                             get_feeExemption("print");
//                                         }}
//                                         style={{ textAlign: "center", width: "100%" }}
//                                     >
//                                         PDF
//                                     </p>
//                                 </Dropdown.Item>
//                             )}
//                         </Dropdown>
//                     )}

//                 </div>
//             </div>
//             <div className="w-full">
//                 <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//                     <table style={{ width: "100%", borderCollapse: "collapse" }}>
//                         <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
//                             <tr style={{ backgroundColor: "#F9FAFC" }}>
//                                 <th
//                                     className="py-2"
//                                     style={{ textAlign: "end", paddingRight: "10px" }}
//                                 >
//                                     {"#"}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingRight: "0px" }}>
//                                     {"RCTNo."}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                     {"Collect Date"}
//                                 </th>
//                                 {/*<th style={{ textAlign: "start", paddingLeft: "20px" }}>{'Father'}</th>*/}
//                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                     {"Reg"}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                     {"Name"}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingRight: "10px" }}>
//                                     {"Class"}
//                                 </th>
//                                 <th style={{ textAlign: "right", paddingRight: "10px" }}>
//                                     {"Fee Paid"}
//                                 </th>
//                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
//                                     {"Cancel Date"}
//                                 </th>
//                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
//                                     {"Cancel By"}
//                                 </th>
//                                 <th style={{ textAlign: "center", paddingRight: "10px" }}>
//                                     {"Remark"}
//                                 </th>
//                             </tr>
//                         </thead>
//                         <tbody className="border-b bg-white">
//                             {fee_arr?.length > 0 &&
//                                 fee_arr?.map((el, index) => {
//                                     return (
//                                         <tr className="border-b duration-300 ease-in-out hover:bg-gray-100">
//                                             <td
//                                                 className="py-2"
//                                                 style={{ textAlign: "end", paddingRight: "10px" }}
//                                             >
//                                                 {get_table_index(pageSize, page, index)}
//                                             </td>
//                                             <td class="hover:underline" onClick={() => {
//                                                 setstudent_profile([
//                                                     {
//                                                         name: el.name,
//                                                         father_name: el?.father_name,
//                                                         class_name: el?.class_name?.split("/")[0],
//                                                         section_name: el?.class_name?.split("/")[1],
//                                                         st_id: el?.regno.split("/")[0],
//                                                     },
//                                                 ]);
//                                                 get_data(el?.rct_no);
//                                             }} style={{ textAlign: "start", paddingRight: "10px", cursor: "pointer" }}>
//                                                 {el?.rct_id}
//                                             </td>
//                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                                 {getFormattedDate(new Date(el?.txn_date))}
//                                             </td>
//                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                                 {el.regno}
//                                             </td>
//                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                                 {el.name}
//                                             </td>
//                                             <td

//                                                 style={{
//                                                     textAlign: "start",
//                                                     paddingRight: "10px",
//                                                     cursor: "pointer",
//                                                 }}
//                                             >
//                                                 {el.class_name}
//                                             </td>
//                                             <td style={{ textAlign: "right", paddingRight: "10px" }}>
//                                                 {Get_rounded_num_inr(el?.paid_amt)}
//                                             </td>
//                                             <td className=" text-center overflow-hidden truncate">
//                                                 {el?.cancel_date == null ? '-' :
//                                                     getFormattedDate(new Date(el?.cancel_date))}

//                                             </td>
//                                             <td style={{ textAlign: "center", }}>
//                                                 {el?.cancelled_by}
//                                             </td>
//                                             <td style={{ textAlign: "center", }}>
//                                                 {el?.cancel_remark}
//                                             </td>
//                                         </tr>
//                                     );
//                                 })}
//                         </tbody>
//                     </table>
//                     {loader ? (
//                         <div className="flex flex-1 justify-center items-center">
//                             <Spinner size={40} indicator={ImSpinner9} />
//                         </div>
//                     ) : (
//                         fee_arr?.length == 0 && <Not_found_comp />
//                     )}
//                 </div>
//                 {/* <div
//                     className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//                     style={{
//                         position: "fixed",
//                         bottom: "0px",
//                         right: "16px",
//                         width: "80.3%",
//                     }}
//                 >
//                     <Pagination
//                         pageSize={pageSize}
//                         total={parseInt(total_count)}
//                         onChange={onPaginationChange}
//                     />
//                     <div style={{ minWidth: 120 }}>
//                         <Select
//                             menuPlacement="top"
//                             size="sm"
//                             isSearchable={false}
//                             defaultValue={page_options[0]}
//                             options={page_options}
//                             onChange={(selected) => onPageSelect(selected)}
//                         />
//                     </div>
//                 </div> */}
//                 <div
//                     className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//                     style={paginationStyle}
//                 >
//                     <Pagination
//                         pageSize={pageSize}
//                         total={parseInt(total_count)}
//                         onChange={onPaginationChange}
//                     />
//                     <div style={{ minWidth: 120 }}>
//                         <Select
//                             menuPlacement="top"
//                             size="sm"
//                             isSearchable={false}
//                             defaultValue={page_options[0]}
//                             options={page_options}
//                             onChange={(selected) => onPageSelect(selected)}
//                         />
//                     </div>
//                 </div>

//             </div>
//             <Dialog
//                 contentClassName="p-0 overflow-hidden"
//                 closable={false}
//                 isOpen={dialogIsOpen}
//                 onClose={onDialogClose}
//                 onRequestClose={onDialogClose}
//                 width={600}
//             >
//                 <div className="w-full pb-2">
//                     <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//                         <div>&nbsp;</div>
//                         <h5 className="">Fee Reciept</h5>
//                         <h5 className="flex items-center justify-center cursor-pointer">
//                             <HiX onClick={onDialogClose} />
//                         </h5>
//                     </div>
//                     <Fee_rct_comp
//                         student_profile={student_profile}
//                         fee_data={fee_data}
//                         row_data={row_data}
//                         generatepdf={generateprint}
//                         dialog={true}
//                         show_footer={false}
//                     />
//                 </div>
//             </Dialog>
//             <div className="w-full hidden">
//                 <div ref={ref_print} style={{ width: "100%" }}>
//                     <Fee_rct_comp
//                         student_profile={student_profile}
//                         fee_data={fee_data}
//                         row_data={row_data}
//                         show_footer={true}
//                     />
//                 </div>
//             </div>
//         </>
//     );
// };

// export default Fee_cancel_report;

















// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//     get_FeeCancellationReport,
//     get_TransportFeeCollectionReport,
//     get_recipt_details_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import {
//     DatePicker,
//     Dialog,
//     Dropdown,
//     Input,
//     Pagination,
//     Select,
//     Spinner,
//     Tooltip,
// } from "components/ui";
// import NavHeading from "utilities/NavHeading";
// import { borderColors } from "utilities/color";
// import { HiDownload, HiOutlineFilter, HiX } from "react-icons/hi";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import Fee_rct_comp from "./Fee_rct_comp";
// import DDL from "utilities/DDL";
// import { useDispatch, useSelector } from "react-redux";
// import Papa from "papaparse";
// import CryptoJS from "crypto-js";
// import { EXCEL, PDF, SCHOOL_DATA_ENCRYPTION_KEY, check_permission, getFormattedDate, getPermissionsByPath, get_table_index, page_options } from "constants/app.constant";
// import Fee_cancel_Comp from "./Print_Comps/Fee_cancel_Comp";
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { useLocation } from "react-router-dom";
// import moment from "moment";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";

// const Fee_cancel_report = ({ subNav }) => {
//     const ref_p = useRef(null);
//     const { user } = useSelector((state) => state?.auth);

//     const parsed_user_data = user
//         ? JSON.parse(
//             CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//                 CryptoJS.enc.Utf8
//             )
//         )
//         : {};
//     const db_name = parsed_user_data.db_name;
//     const [fee_arr, setfee_arr] = useState([]);
//     const store_data = useSelector(state => state.base.session_list)

//     // Convert session start month to date (e.g., 4 => 1st April)
//     const getMonthStartDate = (month) => {
//         const now = new Date();
//         return new Date(now.getFullYear(), (month || 4) - 1, 1);
//     };

//     // const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
//     const sessionStartDate = moment(getMonthStartDate(store_data?.session_start))
//         .startOf('day')

//     const [start_date, setstart_date] = useState(new Date(sessionStartDate));
//     // const [start_date, setstart_date] = useState(new Date());

//     const [end_date, setend_date] = useState(new Date());
//     const [loader, setloader] = useState(false);
//     const [print_comp, setprint_comp] = useState(false);
//     const renderToggle = (
//         <Tooltip title={"Download"}>
//             <div
//                 className="hover"
//                 style={{
//                     padding: "5px",
//                     borderRadius: "8px",
//                     border: "1px solid " + borderColors.gray,
//                     marginTop: "5px",
//                     cursor: "pointer",
//                 }}
//             >
//                 <HiDownload size={24} />
//             </div>
//         </Tooltip>
//     );
//     // const [total_count,settotal_count] = useState(0)
//     const [print_data, setprint_data] = useState([]);
//     const get_feeExemption = (print) => {
//         setloader(true);
//         const param = {
//             search_query: search_text,
//             class_id: classes,
//             start_date: moment(start_date).add(1, 'day')
//                 .toISOString()
//                 .split('T')[0],
//             end_date: new Date(end_date).toISOString()
//                 .split('T')[0],
//             limit: print ? total_count : pageSize,
//             offset: print ? 0 : offset,
//         };
//         get_FeeCancellationReport(param)
//             .then((res) => {
//                 setloader(false);
//                 if (!print) {
//                     // setfee_arr(res?.data?.result);
//                     setfee_arr(res?.data?.data);

//                     setcount(res?.data?.total_count);
//                 } else {
//                     setprint_data(res?.data?.data);
//                     setcount(res?.data?.total_count);
//                     if (print == "print") {
//                         create_pdf()
//                     }
//                     // setprint_comp(false);
//                     // OpenNotification("danger", "No data found");
//                 }
//             })
//             .catch((err) => {
//                 console.log(err);
//                 OpenNotification("danger", "Some error occurred!");
//             });
//     };

//     const generatepdf = useReactToPrint({
//         documentTitle: "",
//         // pageStyle: `.divider { background-color:red }`,
//         // onAfterPrint: () => {
//         //     setprint_flag(false);
//         // },
//         content: () => ref_p.current,
//     });

//     const create_pdf = () => {
//         // setprint_flag(true);
//         setTimeout(() => {
//             generatepdf();
//         }, 200);
//     };

//     const [dialogIsOpen, setIsOpen] = useState(false);

//     const openDialog = () => {
//         setIsOpen(true);
//     };

//     const onDialogClose = (e) => {
//         console.log("onDialogClose", e);
//         setIsOpen(false);
//     };

//     const onDialogOk = (e) => {
//         setIsOpen(false);
//     };
//     const [fee_data, setfee_data] = useState([]);
//     const [row_data, setrow_data] = useState({});
//     const [student_profile, setstudent_profile] = useState([]);
//     const get_data = (r_id) => {
//         const param_data = {
//             t_id: r_id,
//         };
//         get_recipt_details_api(param_data)
//             .then((res) => {
//                 openDialog();
//                 setrow_data({
//                     ...row_data,
//                     installment_months: res.data.result[0]?.installment_months,
//                     installments: res.data.result[0]?.installments,
//                     // createdAt: res.data.result[0]?.createdAt,
//                     txn_date: res.data.result[0]?.txn_date,
//                     balance: res.data.result[0]?.balance,

//                     session: res.data.result[0]?.session,
//                     rct_id: res.data.result[0]?.rct_id,
//                     class_name: res.data.result[0]?.class_name,
//                     section_name: res.data.result[0]?.section_name,
//                     name: res.data.result[0]?.name,
//                     father_name: res.data.result[0]?.father_name,
//                 });
//                 setfee_data(res.data.result);
//                 openDialog();
//             })
//             .catch((err) => {
//                 console.log(err);
//             });
//     };
//     const ref_print = useRef(null);
//     const generateprint = useReactToPrint({
//         documentTitle: "",
//         content: () => ref_print.current,
//     });
//     function extractNumber(str) {
//         // Use a regular expression to match the digits at the end of the string
//         const match = str.match(/(\d+)$/);
//         if (match) {
//             // Convert the matched string to a number to remove leading zeros
//             return parseInt(match[0], 10);
//         }
//         return null; // Return null if no match is found
//     }
//     const class_data = useSelector((state) => state.base.class_data.classes);
//     // console.log(class_data);
//     const [search_text, setsearch_text] = useState("");
//     const [classes, setclasses] = useState([]);
//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id,
//         };
//     });

//     const downloadXLS = (arr) => {
//         const key_array = [
//             "#",
//             "RCTNo.",         // Matches "RCTNo."
//             "Collect Date",   // Matches "Collect Date"
//             "Reg/SR",         // Matches "Reg/SR"
//             "Name",           // Matches "Name"
//             "Class",          // Matches "Class"
//             "Fee Paid",       // Matches "Fee Paid"
//             "Cancel Date",    // Matches "Cancel Date"
//             "Cancel By",      // Matches "Cancel By"
//             "Remark"          // Matches "Remark"
//         ];

//         const xl_data = arr.map((el, index) => {
//             return [
//                 index + 1, // Matches the "#" column
//                 el?.regno,                              // Matches "Reg/SR"
//                 el?.name,                               // Matches "Name"
//                 el?.father_name || "-",                 // Matches "Father Name" (assumes a key, default to "-")
//                 el?.class_name,                         // Matches "Class"
//                 el?.rct_id,                             // Matches "RCT.No"
//                 el?.paid_amt,                           // Matches "Fee Paid"
//                 el?.cancel_date == null ? '-' : getFormattedDate(new Date(el?.cancel_date)), // Matches "Cancel Date"
//                 el?.cancelled_by || "-",                // Matches "Cancel By"
//                 el?.cancel_remark || "-"                // Matches "Remark"
//             ];
//         });

//         const dataArray = [key_array, ...xl_data];
//         const csv = Papa.unparse(dataArray);

//         const blob = new Blob([csv], { type: "text/csv" });
//         const url = URL.createObjectURL(blob);

//         const a = document.createElement("a");
//         a.href = url;
//         a.download = "data.csv";
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//     };
//     const dispatch = useDispatch();
//     const [pageSize, setPageSize] = useState(page_options[0].value);
//     const [total_count, setcount] = useState(0);
//     const [offset, setoffset] = useState(0);
//     const onPageSelect = ({ value }) => {
//         setpage(1);
//         setoffset(0);
//         setPageSize(value);
//     };
//     const [page, setpage] = useState(1);

//     const onPaginationChange = (page) => {
//         setpage(page);
//         setoffset((page - 1) * pageSize);
//     };
//     useEffect(() => {
//         if (search_text) {
//             const debounceTimeout = setTimeout(() => {
//                 get_feeExemption(); // Call the function after the 1 second delay
//             }, 1000); // 1-second debounce for text filter

//             return () => {
//                 clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
//             };
//         } else {
//             // Call immediately if there is no text filter (page reload or other conditions)
//             get_feeExemption();

//         }
//     }, [search_text, classes, start_date, end_date, offset, pageSize, print_comp]);
//     const { pathname } = useLocation();
//     const permissions = getPermissionsByPath(pathname);
//     const handleEndDateChange = (date) => {
//         const formattedDate = moment(date).format('YYYY-MM-DD');
//         setend_date(formattedDate);
//     };

//     const handleStartDateChange = (date) => {
//         const adjustedDate = moment(date).startOf('day').toDate();
//         setstart_date(adjustedDate);
//     };
//     const [display_from_date, setdisplay_from_date] = useState();
//     const [display_end_date, setdisplay_end_date] = useState(new Date());
//     useState(() => {
//         setdisplay_from_date(new Date(sessionStartDate))
//     }, [])

//     const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
//     const isSmallScreen = useMediaQuery('(max-width:1024px)')

//     const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
//     const paginationStyle = isSmallScreen
//         ? {
//             position: 'fixed',      // Make it stick to bottom
//             bottom: '0px',
//             left: '0px',
//             width: '100%',
//             backgroundColor: '#F9FAFC',
//             borderTop: '1px solid #e5e7eb', // optional border like large screens
//             padding: '12px 16px',
//         }
//         : {
//             position: 'fixed',
//             bottom: '0px',
//             right: '0px',
//             width: `calc(100% - ${paginationRightOffset}px)`,
//             transition: 'width 0.3s ease',
//             backgroundColor: '#F9FAFC',
//             borderTop: '1px solid #e5e7eb',
//             padding: '12px 16px',
//         }

//     const [isModalOpen, setModalOpen] = useState(false)
//     const matches = useMediaQuery("(min-width:1240px)");
//     const uiMatches = useMediaQuery("(min-width:1152px)");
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

//     return (
//         <>
//             {print_comp && print_data && (
//                 <Fee_cancel_Comp
//                     start_date={start_date}
//                     end_date={end_date}
//                     fee_arr={print_data}
//                     ref_p={ref_p}
//                 />
//             )}
//             <NavHeading heading={"Cancelled Fee Report"} />
//             {/* <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b"> */}
//             <div className="flex justify-between items-center px-4 bg-white border-b">
//                 <span style={{ fontSize: "18px" }}>
//                     {" "}
//                     {"Records"} {"(" + total_count + ")"}{" | Amount"}{" "}
//                     {"₹" +
//                         Get_rounded_num_inr(fee_arr?.reduce((accumulator, currentValue) => {
//                             return accumulator + currentValue.paid_amt;
//                         }, 0))}
//                 </span>
//                 {/* <div> */}
//                 <div className='flex items-center gap-2'>
//                     {matches && (
//                         <motion.div
//                             className="flex relative"
//                             // animate={{
//                             //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
//                             //   visibility: dialogIsOpen ? "visible" : "hidden",
//                             // }}
//                             // initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
//                             animate={{
//                                 //  x: FilterDialogIsOpen ? 0 : 100, 
//                                  opacity: FilterDialogIsOpen ? 1 : 0 }} // Animate right to left
//                             // exit={{ x: 100, opacity: 0 }} // Move back left when closing
//                             transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
//                             style={{
//                                 // transform: "translate(-50%, -50%)",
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
//                                     value={start_date}
//                                     // value={display_from_date}
//                                     onChange={handleStartDateChange}
//                                     size="sm"
//                                     className="w-[150px]"
//                                     placeholder="Start date"
//                                 />

//                                 <DatePicker
//                                     value={end_date}
//                                     // value={display_end_date}
//                                     onChange={handleEndDateChange}
//                                     size="sm"
//                                     className="w-[150px]"
//                                     placeholder="End date"
//                                 />
//                                 <DDL
//                                     className={"w-[200px]"}
//                                     selected_arr={classes}
//                                     defaultTitle={"Classes"}
//                                     options={class_options}
//                                     title={class_options
//                                         .filter((li) => {
//                                             return classes.includes(parseInt(li.value));
//                                         })
//                                         .map((li) => {
//                                             return li.label;
//                                         })
//                                         .toString()}
//                                     title_maxLength={16}
//                                     checkall={(el) => {
//                                         setoffset(0);
//                                         setclasses(el);
//                                     }}
//                                     select_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses([...classes, parseInt(el.value)]);
//                                     }}
//                                     remove_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses(
//                                             classes.filter((li) => {
//                                                 return li != parseInt(el.value);
//                                             })
//                                         );
//                                     }}
//                                     prefix="classes"
//                                 />
//                                 <Input
//                                     size="sm"
//                                     placeholder="Search Here"
//                                     className={"w-[200px]"}
//                                     value={search_text}
//                                     onChange={(e) => {
//                                         setoffset(0);
//                                         setsearch_text(e.target.value);
//                                     }}
//                                     type={"text"}
//                                 />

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
//                     <div>
//                         {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//                             <Dropdown
//                                 disabled={!fee_arr?.length}
//                                 placement="middle-end-top"
//                                 renderTitle={renderToggle}
//                             >
//                                 {check_permission(permissions, EXCEL) && (
//                                     <Dropdown.Item
//                                         onClick={() => {
//                                             if (print_data?.length == 0) {
//                                                 get_feeExemption("print");
//                                             }
//                                             downloadXLS(print_data);
//                                         }}
//                                         eventKey="a"
//                                     >
//                                         <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                                     </Dropdown.Item>
//                                 )}
//                                 {check_permission(permissions, PDF) && (
//                                     <Dropdown.Item eventKey="b">
//                                         <p
//                                             onClick={() => {
//                                                 setprint_comp(true);
//                                                 get_feeExemption("print");
//                                             }}
//                                             style={{ textAlign: "center", width: "100%" }}
//                                         >
//                                             PDF
//                                         </p>
//                                     </Dropdown.Item>
//                                 )}
//                             </Dropdown>
//                         )}
//                     </div>
//                 </div>
//                 {/* </div> */}
//             </div>





//             <div className="w-full">
//                 <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//                     <table style={{ width: "100%", borderCollapse: "collapse" }}>
//                         <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
//                             <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
//                                 <th
//                                     className="py-2"
//                                     style={{ textAlign: "end", paddingRight: "10px" }}
//                                 >
//                                     {"#"}
//                                 </th>
//                                 <th style={{ textAlign: "start" }}>
//                                     {"RCT#"}
//                                 </th>

//                                 {/*<th style={{ textAlign: "start" }}>{'Father'}</th>*/}
//                                 <th style={{ textAlign: "start" }}>
//                                     {"Reg#"}
//                                 </th>
//                                 <th style={{ textAlign: "start" }}>
//                                     {"Name"}
//                                 </th>
//                                 <th style={{ textAlign: "start" }}>
//                                     {"Class"}
//                                 </th>
//                                 <th style={{ textAlign: "right" }}>
//                                     {"Paid"}
//                                 </th>
//                                 <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                     {"Collected"}
//                                 </th>
//                                 <th style={{ textAlign: "center" }}>
//                                     {"Cancelled"}
//                                 </th>
//                                 <th style={{ textAlign: "center" }}>
//                                     {"By"}
//                                 </th>
//                                 {uiMatches ?
//                                     <th style={{ textAlign: "center" }}>
//                                         {"Remark"}
//                                     </th>
//                                     :
//                                     ""
//                                 }

//                             </tr>
//                         </thead>
//                         <tbody className="border-b bg-white">
//                             {fee_arr?.length > 0 &&
//                                 fee_arr?.map((el, index) => {
//                                     return (
//                                         <tr className={`border-b duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"}`}>
//                                             <td
//                                                 className="py-2"
//                                                 style={{ textAlign: "end", paddingRight: "10px" }}
//                                             >
//                                                 {get_table_index(pageSize, page, index)}
//                                             </td>
//                                             <td class="hover:underline" onClick={() => {
//                                                 setstudent_profile([
//                                                     {
//                                                         name: el.name,
//                                                         father_name: el?.father_name,
//                                                         class_name: el?.class_name?.split("/")[0],
//                                                         section_name: el?.class_name?.split("/")[1],
//                                                         st_id: el?.regno.split("/")[0],
//                                                     },
//                                                 ]);
//                                                 get_data(el?.rct_no);
//                                             }} style={{ textAlign: "start", cursor: "pointer" }}>
//                                                 {el?.rct_id}
//                                             </td>

//                                             <td style={{ textAlign: "start" }}>
//                                                 {el.regno}
//                                             </td>
//                                             <td style={{ textAlign: "start" }}>
//                                                 {el.name}
//                                             </td>
//                                             <td
//                                                 style={{
//                                                     textAlign: "start",
//                                                     cursor: "pointer",
//                                                 }}
//                                             >
//                                                 {el.class_name}
//                                             </td>
//                                             <td style={{ textAlign: "right" }}>
//                                                 {Get_rounded_num_inr(el?.paid_amt)}
//                                             </td>
//                                             <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                                 {getFormattedDate(new Date(el?.txn_date))}
//                                             </td>
//                                             <td className=" text-center overflow-hidden truncate">
//                                                 {el?.cancel_date == null ? '-' :
//                                                     getFormattedDate(new Date(el?.cancel_date))}

//                                             </td>
//                                             <td style={{ textAlign: "center", }}>
//                                                 {el?.cancelled_by}
//                                             </td>

//                                             {uiMatches ?
//                                                 <td style={{ textAlign: "center", }}>
//                                                     {el?.cancel_remark}
//                                                 </td>
//                                                 :
//                                                 ""
//                                             }
//                                         </tr>
//                                     );
//                                 })}
//                         </tbody>
//                     </table>
//                     {loader ? (
//                         <div className="flex flex-1 justify-center items-center">
//                             <Spinner size={40} indicator={ImSpinner9} />
//                         </div>
//                     ) : (
//                         fee_arr?.length == 0 && <Not_found_comp />
//                     )}
//                 </div>
//                 <div
//                     className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//                     style={paginationStyle}
//                 >
//                     <Pagination
//                         pageSize={pageSize}
//                         total={parseInt(total_count)}
//                         onChange={onPaginationChange}
//                     />
//                     <div style={{ minWidth: 120 }}>
//                         <Select
//                             menuPlacement="top"
//                             size="sm"
//                             isSearchable={false}
//                             defaultValue={page_options[0]}
//                             options={page_options}
//                             onChange={(selected) => onPageSelect(selected)}
//                         />
//                     </div>
//                 </div>

//             </div>
//             <Dialog
//                 contentClassName="p-0 overflow-hidden"
//                 closable={false}
//                 isOpen={dialogIsOpen}
//                 onClose={onDialogClose}
//                 onRequestClose={onDialogClose}
//                 width={600}
//             >
//                 <div className="w-full pb-2">
//                     <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//                         <div>&nbsp;</div>
//                         <h5 className="">Fee Reciept</h5>
//                         <h5 className="flex items-center justify-center cursor-pointer">
//                             <HiX onClick={onDialogClose} />
//                         </h5>
//                     </div>
//                     <Fee_rct_comp
//                         student_profile={student_profile}
//                         fee_data={fee_data}
//                         row_data={row_data}
//                         generatepdf={generateprint}
//                         dialog={true}
//                         show_footer={false}
//                     />
//                 </div>
//             </Dialog>
//             <div className="w-full hidden">
//                 <div ref={ref_print} style={{ width: "100%" }}>
//                     <Fee_rct_comp
//                         student_profile={student_profile}
//                         fee_data={fee_data}
//                         row_data={row_data}
//                         show_footer={true}
//                     />
//                 </div>
//             </div>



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
//                             <div className="grid grid-cols-2 gap-4 p-2">
//                                 {/* <div
//                                                 style={{
//                                                     display: "flex",
//                                                     justifyContent: "center",
//                                                     alignItems: "center",
//                                                     gap: 4,
//                                                 }}
//                                             > */}

//                                 <DatePicker
//                                     // value={start_date}
//                                     value={display_from_date}
//                                     onChange={handleStartDateChange}
//                                     size="sm"
//                                     className="w-full"
//                                     placeholder="Start date"
//                                 />

//                                 <DatePicker
//                                     // value={end_date}
//                                     value={display_end_date}
//                                     onChange={handleEndDateChange}
//                                     size="sm"
//                                     className="w-full"
//                                     placeholder="End date"
//                                 />
//                                 <DDL
//                                     className={"w-full"}
//                                     selected_arr={classes}
//                                     defaultTitle={"Classes"}
//                                     options={class_options}
//                                     title={class_options
//                                         .filter((li) => {
//                                             return classes.includes(parseInt(li.value));
//                                         })
//                                         .map((li) => {
//                                             return li.label;
//                                         })
//                                         .toString()}
//                                     title_maxLength={16}
//                                     checkall={(el) => {
//                                         setoffset(0);
//                                         setclasses(el);
//                                     }}
//                                     select_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses([...classes, parseInt(el.value)]);
//                                     }}
//                                     remove_item={(el, status) => {
//                                         setoffset(0);
//                                         setclasses(
//                                             classes.filter((li) => {
//                                                 return li != parseInt(el.value);
//                                             })
//                                         );
//                                     }}
//                                     prefix="classes"
//                                 />
//                                 <Input
//                                     size="sm"
//                                     placeholder="Search Here"
//                                     className={"w-full"}
//                                     value={search_text}
//                                     onChange={(e) => {
//                                         setoffset(0);
//                                         setsearch_text(e.target.value);
//                                     }}
//                                     type={"text"}
//                                 />
//                                 {/* 

//                                             </div> */}

//                             </div>
//                         </div>
//                     </div>
//                 ))
//             }
//         </>
//     );
// };

// export default Fee_cancel_report;




// 29 july


import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_FeeCancellationReport,
  get_TransportFeeCollectionReport,
  get_recipt_details_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import {
  DatePicker,
  Dialog,
  Dropdown,
  Input,
  Pagination,
  Select,
  Spinner,
  Tooltip,
} from "components/ui";
import NavHeading from "utilities/NavHeading";
import { borderColors } from "utilities/color";
import { HiDownload, HiOutlineFilter, HiX } from "react-icons/hi";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
import Not_found_comp from "utilities/Not_found";
import { ImSpinner9 } from "react-icons/im";
import Fee_rct_comp from "./Fee_rct_comp";
import DDL from "utilities/DDL";
import { useDispatch, useSelector } from "react-redux";
import Papa from "papaparse";
import CryptoJS from "crypto-js";
import {
  EXCEL,
  PDF,
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getFormattedDate,
  getPermissionsByPath,
  get_table_index,
  page_options,
} from "constants/app.constant";
import Fee_cancel_Comp from "./Print_Comps/Fee_cancel_Comp";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useLocation } from "react-router-dom";
import moment from "moment";
import {
  SIDE_NAV_WIDTH,
  SIDE_NAV_COLLAPSED_WIDTH,
} from "constants/theme.constant";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

const Fee_cancel_report = ({ subNav }) => {
  const ref_p = useRef(null);
  const { user } = useSelector((state) => state?.auth);

  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const [fee_arr, setfee_arr] = useState([]);
  const store_data = useSelector((state) => state.base.session_list);

  // Convert session start month to date (e.g., 4 => 1st April)
  const getMonthStartDate = (month) => {
    const now = new Date();
    return new Date(now.getFullYear(), (month || 4) - 1, 1);
  };

  // const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
  const sessionStartDate = moment(
    getMonthStartDate(store_data?.session_start)
  ).startOf("day");

  const [start_date, setstart_date] = useState(new Date(sessionStartDate));
  // const [start_date, setstart_date] = useState(new Date());

  const [end_date, setend_date] = useState(new Date());
  const [loader, setloader] = useState(false);
  const [print_comp, setprint_comp] = useState(false);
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
  // const [total_count,settotal_count] = useState(0)
  const [print_data, setprint_data] = useState([]);
  const get_feeExemption = (print) => {
    setloader(true);
    const param = {
      search_query: search_text,
      class_id: classes,
      start_date: moment(start_date).add(1, "day").toISOString().split("T")[0],
      end_date: new Date(end_date).toISOString().split("T")[0],
      limit: print ? total_count : pageSize,
      offset: print ? 0 : offset,
    };
    get_FeeCancellationReport(param)
      .then((res) => {
        setloader(false);
        if (!print) {
          // setfee_arr(res?.data?.result);
          if (print == "excel") {
            console.log("====>", res?.data?.data);

            downloadXLS(res?.data?.data)
            return
          }
          setfee_arr(res?.data?.data);

          setcount(res?.data?.total_count);
        } else {
          setprint_data(res?.data?.data);
          setcount(res?.data?.total_count);
          if (print == "print") {
            create_pdf();
          }
          // setprint_comp(false);
          // OpenNotification("danger", "No data found");
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occurred!");
      });
  };

  const generatepdf = useReactToPrint({
    documentTitle: "",
    // pageStyle: `.divider { background-color:red }`,
    // onAfterPrint: () => {
    //     setprint_flag(false);
    // },
    content: () => ref_p.current,
  });

  const create_pdf = () => {
    // setprint_flag(true);
    setTimeout(() => {
      generatepdf();
    }, 200);
  };

  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    setIsOpen(false);
  };
  const [fee_data, setfee_data] = useState([]);
  const [row_data, setrow_data] = useState({});
  const [student_profile, setstudent_profile] = useState([]);
  const get_data = (r_id) => {
    const param_data = {
      t_id: r_id,
    };
    get_recipt_details_api(param_data)
      .then((res) => {
        openDialog();
        setrow_data({
          ...row_data,
          installment_months: res.data.result[0]?.installment_months,
          installments: res.data.result[0]?.installments,
          // createdAt: res.data.result[0]?.createdAt,
          txn_date: res.data.result[0]?.txn_date,
          balance: res.data.result[0]?.balance,

          session: res.data.result[0]?.session,
          rct_id: res.data.result[0]?.rct_id,
          class_name: res.data.result[0]?.class_name,
          section_name: res.data.result[0]?.section_name,
          name: res.data.result[0]?.name,
          father_name: res.data.result[0]?.father_name,
        });
        setfee_data(res.data.result);
        openDialog();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const ref_print = useRef(null);
  const generateprint = useReactToPrint({
    documentTitle: "",
    content: () => ref_print.current,
  });
  function extractNumber(str) {
    // Use a regular expression to match the digits at the end of the string
    const match = str.match(/(\d+)$/);
    if (match) {
      // Convert the matched string to a number to remove leading zeros
      return parseInt(match[0], 10);
    }
    return null; // Return null if no match is found
  }
  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);
  const [search_text, setsearch_text] = useState("");
  const [classes, setclasses] = useState([]);
  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "RCTNo.", // Matches "RCTNo."
      "Collect Date", // Matches "Collect Date"
      "Reg/SR", // Matches "Reg/SR"
      "Name", // Matches "Name"
      "Class", // Matches "Class"
      "Fee Paid", // Matches "Fee Paid"
      "Cancel Date", // Matches "Cancel Date"
      "Cancel By", // Matches "Cancel By"
      "Remark", // Matches "Remark"
    ];

    const xl_data = arr.map((el, index) => {
      return [
        index + 1, // Matches the "#" column
        el?.regno, // Matches "Reg/SR"
        el?.name, // Matches "Name"
        el?.father_name || "-", // Matches "Father Name" (assumes a key, default to "-")
        el?.class_name, // Matches "Class"
        el?.rct_id, // Matches "RCT.No"
        el?.paid_amt, // Matches "Fee Paid"
        el?.cancel_date == null
          ? "-"
          : getFormattedDate(new Date(el?.cancel_date)), // Matches "Cancel Date"
        el?.cancelled_by || "-", // Matches "Cancel By"
        el?.cancel_remark || "-", // Matches "Remark"
      ];
    });

    const dataArray = [key_array, ...xl_data];
    const csv = Papa.unparse(dataArray);

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const dispatch = useDispatch();
  const [pageSize, setPageSize] = useState(page_options[0].value);
  const [total_count, setcount] = useState(0);
  const [offset, setoffset] = useState(0);
  const onPageSelect = ({ value }) => {
    setpage(1);
    setoffset(0);
    setPageSize(value);
  };
  const [page, setpage] = useState(1);

  const onPaginationChange = (page) => {
    setpage(page);
    setoffset((page - 1) * pageSize);
  };
  useEffect(() => {
    if (search_text) {
      const debounceTimeout = setTimeout(() => {
        get_feeExemption(); // Call the function after the 1 second delay
      }, 1000); // 1-second debounce for text filter

      return () => {
        clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
      };
    } else {
      // Call immediately if there is no text filter (page reload or other conditions)
      get_feeExemption();
    }
  }, [
    search_text,
    classes,
    start_date,
    end_date,
    offset,
    pageSize,
  ]);
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  const handleEndDateChange = (date) => {
    const formattedDate = moment(date).format("YYYY-MM-DD");
    setend_date(formattedDate);
  };

  const handleStartDateChange = (date) => {
    const adjustedDate = moment(date).startOf("day").toDate();
    setstart_date(adjustedDate);
  };
  const [display_from_date, setdisplay_from_date] = useState();
  const [display_end_date, setdisplay_end_date] = useState(new Date());
  useState(() => {
    setdisplay_from_date(new Date(sessionStartDate));
  }, []);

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
      borderTop: "1px solid #e5e7eb", // optional border like large screens
      padding: "12px 16px",
    }
    : {
      position: "fixed",
      bottom: "0px",
      right: "0px",
      width: `calc(100% - ${paginationRightOffset}px)`,
      transition: "width 0.3s ease",
      backgroundColor: "#F9FAFC",
      borderTop: "1px solid #e5e7eb",
      padding: "12px 16px",
    };

  const [isModalOpen, setModalOpen] = useState(false);
  const matches = useMediaQuery("(min-width:1240px)");
  const uiMatches = useMediaQuery("(min-width:1152px)");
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

  return (
    <>
      {print_comp && print_data && (
        <Fee_cancel_Comp
          start_date={start_date}
          end_date={end_date}
          fee_arr={print_data}
          ref_p={ref_p}
        />
      )}
      <NavHeading heading={"Cancelled Fee Report"} />
      {/* <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b"> */}
      <div className="flex justify-between items-center px-4 bg-white border-b">
        <span style={{ fontSize: "18px" }}>
          {" "}
          {"Records"} {"(" + total_count + ")"}
          {" | Amount"}{" "}
          {"₹" +
            Get_rounded_num_inr(
              fee_arr?.reduce((accumulator, currentValue) => {
                return accumulator + parseFloat(currentValue.paid_amt);
              }, 0)
            )}
        </span>
        {/* <div> */}
        <div className="flex items-center gap-2">
          {matches && (
            <motion.div
              className="flex relative"
              // animate={{
              //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
              //   visibility: dialogIsOpen ? "visible" : "hidden",
              // }}
              // initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
              animate={{
                //  x: FilterDialogIsOpen ? 0 : 100,
                opacity: FilterDialogIsOpen ? 1 : 0,
              }} // Animate right to left
              // exit={{ x: 100, opacity: 0 }} // Move back left when closing
              transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
              style={{
                // transform: "translate(-50%, -50%)",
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
                  value={start_date}
                  // value={display_from_date}
                  onChange={handleStartDateChange}
                  size="sm"
                  className="w-[150px]"
                  placeholder="Start date"
                />

                <DatePicker
                  value={end_date}
                  // value={display_end_date}
                  onChange={handleEndDateChange}
                  size="sm"
                  className="w-[150px]"
                  placeholder="End date"
                />
                <DDL
                  className={"w-[200px]"}
                  selected_arr={classes}
                  defaultTitle={"Classes"}
                  options={class_options}
                  title={class_options
                    .filter((li) => {
                      return classes.includes(parseInt(li.value));
                    })
                    .map((li) => {
                      return li.label;
                    })
                    .toString()}
                  title_maxLength={16}
                  checkall={(el) => {
                    setoffset(0);
                    setclasses(el);
                  }}
                  select_item={(el, status) => {
                    setoffset(0);
                    setclasses([...classes, parseInt(el.value)]);
                  }}
                  remove_item={(el, status) => {
                    setoffset(0);
                    setclasses(
                      classes.filter((li) => {
                        return li != parseInt(el.value);
                      })
                    );
                  }}
                  prefix="classes"
                />
                <Input
                  size="sm"
                  placeholder="Search Here"
                  className={"w-[200px]"}
                  value={search_text}
                  onChange={(e) => {
                    setoffset(0);
                    setsearch_text(e.target.value);
                  }}
                  type={"text"}
                />
              </div>
            </motion.div>
          )}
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
          <div>
            {(check_permission(permissions, EXCEL) ||
              check_permission(permissions, PDF)) && (
                <Dropdown
                  disabled={!fee_arr?.length}
                  placement="middle-end-top"
                  renderTitle={renderToggle}
                >
                  {check_permission(permissions, EXCEL) && (
                    <Dropdown.Item
                      onClick={() => {
                        // if (print_data?.length == 0) {
                        get_feeExemption("excel");
                        // }
                        // downloadXLS(print_data);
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
          </div>
        </div>
        {/* </div> */}
      </div>

      <div className="w-full">
        <div className="overflow-hidden w-full">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead
              style={{
                position: "sticky",
                top: 0,
                backgroundColor: "#F9FAFC",
                zIndex: 10,
              }}
            >
              <tr
                style={{ backgroundColor: "#F9FAFC" }}
                className={`${uiMatches ? "" : "text-[13px]"}`}
              >
                <th
                  className="py-2"
                  style={{ textAlign: "end", paddingRight: "10px" }}
                >
                  {"#"}
                </th>
                <th style={{ textAlign: "start", paddingLeft: "5px" }}>
                  {"RCT#"}
                </th>

                {/*<th style={{ textAlign: "start" }}>{'Father'}</th>*/}
                <th style={{ textAlign: "start" }}>{"Reg#"}</th>
                <th style={{ textAlign: "start" }}>{"Name"}</th>
                <th style={{ textAlign: "start" }}>{"Class"}</th>
                <th style={{ textAlign: "right" }}>{"Paid"}</th>
                {uiMatches ? (
                  <th style={{ textAlign: "center", paddingLeft: "10px" }}>
                    {"Collected"}
                  </th>
                ) : (
                  ""
                )}
                <th
                  style={{
                    textAlign: "center",
                    // padddingLeft: uiMatches ? "" : "8px",
                  }}
                >
                  {"Cancelled"}
                </th>
                <th style={{ textAlign: "center" }}>{"By"}</th>
                {uiMatches ? (
                  <th style={{ textAlign: "center" }}>{"Remark"}</th>
                ) : (
                  ""
                )}
              </tr>
            </thead>
            <tbody className="border-b bg-white">
              {fee_arr?.length > 0 &&
                fee_arr?.map((el, index) => {
                  return (
                    <tr
                      className={`border-b duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"
                        }`}
                    >
                      <td
                        className="py-2"
                        style={{
                          textAlign: "end",
                          paddingRight: "10px",
                        }}
                      >
                        {get_table_index(pageSize, page, index)}
                      </td>
                      <td
                        class="hover:underline"
                        onClick={() => {
                          setstudent_profile([
                            {
                              name: el.name,
                              father_name: el?.father_name,
                              class_name: el?.class_name?.split("/")[0],
                              section_name: el?.class_name?.split("/")[1],
                              st_id: el?.regno.split("/")[0],
                            },
                          ]);
                          get_data(el?.rct_no);
                        }}
                        style={{
                          textAlign: "start",
                          cursor: "pointer",
                          paddingLeft: "5px",
                        }}
                      >
                        {el?.rct_id}
                      </td>

                      {uiMatches ? (
                        <td style={{ textAlign: "start" }}>{el.regno}</td>
                      ) : (
                        <td style={{ textAlign: "start" }}>
                          {Number(
                            el?.regno
                              ?.split("/")[0]
                              ?.replace("ST-", "")
                              ?.trim()
                              ?.replace(/^0+/, "")
                          )}
                        </td>
                      )}
                      <td style={{ textAlign: "start" }}>{el.name}</td>
                      <td
                        style={{
                          textAlign: "start",
                          cursor: "pointer",
                        }}
                      >
                        {el.class_name}
                      </td>
                      <td style={{ textAlign: "right" }}>
                        {Get_rounded_num_inr(el?.paid_amt)}
                      </td>
                      {uiMatches ? (
                        <td
                          style={{
                            textAlign: "center",
                            paddingLeft: "10px",
                          }}
                        >
                          {getFormattedDate(new Date(el?.txn_date))}
                        </td>
                      ) : (
                        ""
                      )}
                      <td
                        className={`text-center overflow-hidden truncate ${uiMatches ? "" : "pl-2"
                          }`}
                      >
                        {el?.cancel_date == null
                          ? "-"
                          : getFormattedDate(new Date(el?.cancel_date))}
                      </td>
                      {uiMatches ? (
                        <td style={{ textAlign: "center" }}>
                          {el?.cancelled_by}
                        </td>
                      ) : (
                        <td style={{ textAlign: "center" }}>
                          {el?.cancelled_by?.split(" ")[0]}
                        </td>
                      )}

                      {uiMatches ? (
                        <td style={{ textAlign: "center" }}>
                          {el?.cancel_remark}
                        </td>
                      ) : (
                        ""
                      )}
                    </tr>
                  );
                })}
            </tbody>
          </table>
          {loader ? (
            <div className="flex flex-1 justify-center items-center">
              <Spinner size={40} indicator={ImSpinner9} />
            </div>
          ) : (
            fee_arr?.length == 0 && <Not_found_comp />
          )}
        </div>
        <div
          className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
          style={paginationStyle}
        >
          <Pagination
            pageSize={pageSize}
            total={parseInt(total_count)}
            onChange={onPaginationChange}
          />
          <div style={{ minWidth: 120 }}>
            <Select
              menuPlacement="top"
              size="sm"
              isSearchable={false}
              defaultValue={page_options[0]}
              options={page_options}
              onChange={(selected) => onPageSelect(selected)}
            />
          </div>
        </div>
      </div>
      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={600}
      >
        <div className="w-full pb-2">
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <div>&nbsp;</div>
            <h5 className="">Fee Reciept</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            generatepdf={generateprint}
            dialog={true}
            show_footer={false}
          />
        </div>
      </Dialog>
      <div className="w-full hidden">
        <div ref={ref_print} style={{ width: "100%" }}>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            show_footer={true}
          />
        </div>
      </div>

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
            <div className="grid grid-cols-2 gap-4 p-2">
              {/* <div
                                                style={{
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    alignItems: "center",
                                                    gap: 4,
                                                }}
                                            > */}

              <DatePicker
                // value={start_date}
                value={display_from_date}
                onChange={handleStartDateChange}
                size="sm"
                className="w-full"
                placeholder="Start date"
              />

              <DatePicker
                // value={end_date}
                value={display_end_date}
                onChange={handleEndDateChange}
                size="sm"
                className="w-full"
                placeholder="End date"
              />
              <DDL
                className={"w-full"}
                selected_arr={classes}
                defaultTitle={"Classes"}
                options={class_options}
                title={class_options
                  .filter((li) => {
                    return classes.includes(parseInt(li.value));
                  })
                  .map((li) => {
                    return li.label;
                  })
                  .toString()}
                title_maxLength={16}
                checkall={(el) => {
                  setoffset(0);
                  setclasses(el);
                }}
                select_item={(el, status) => {
                  setoffset(0);
                  setclasses([...classes, parseInt(el.value)]);
                }}
                remove_item={(el, status) => {
                  setoffset(0);
                  setclasses(
                    classes.filter((li) => {
                      return li != parseInt(el.value);
                    })
                  );
                }}
                prefix="classes"
              />
              <Input
                size="sm"
                placeholder="Search Here"
                className={"w-full"}
                value={search_text}
                onChange={(e) => {
                  setoffset(0);
                  setsearch_text(e.target.value);
                }}
                type={"text"}
              />
              {/* 
                    
                                            </div> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Fee_cancel_report;