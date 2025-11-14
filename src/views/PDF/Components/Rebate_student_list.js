// import React, { useEffect, useRef, useState } from "react";
// import img_logo from "assets/images/rlblogo.png";
// import { useReactToPrint } from "react-to-print";
// import { AiFillPrinter } from "react-icons/ai";
// import Header from "../Header";
// import Title from "../Title";
// import Footer from "../Footer";
// import "../pdf_print.css";
// import Content from "../Content";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";
// import {
//   get_class_wise_fees_api,
//   get_balance_fee_api,
//   get_feeExemption_StudentList,
//   get_TransportOp_StudentList,
//   get_RebateReport,
//   get_recipt_details_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import PDF_filter from "../PDF_filter";
// import {
//   Button,
//   DatePicker,
//   Dialog,
//   Dropdown,
//   Input,
//   Pagination,
//   Select,
//   Spinner,
//   Tooltip,
// } from "components/ui";
// import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
// import NavHeading from "utilities/NavHeading";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import { HiDownload, HiX, HiOutlineFilter } from "react-icons/hi";
// import { add_days } from "utilities/Inc_dec_days";
// import { borderColors } from "utilities/color";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import Fee_rct_comp from "./Fee_rct_comp";
// import DDL from "utilities/DDL";
// import { useDispatch, useSelector } from "react-redux";
// import Papa from "papaparse";
// import Rebate_student_comp from "./Print_Comps/Rebate_student_comp";
// import {
//   EXCEL,
//   PDF,
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   check_permission,
//   getPermissionsByPath,
//   page_options,
// } from "constants/app.constant";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { useLocation } from "react-router-dom";
// import moment from "moment";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";
// const Rebate_student_list = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data.db_name;
//   const [fee_arr, setfee_arr] = useState([]);
//   const store_data = useSelector(state => state.base.session_list)

//   // Convert session start month to date (e.g., 4 => 1st April)
//   const getMonthStartDate = (month) => {
//     const now = new Date();
//     return new Date(now.getFullYear(), (month || 4) - 1, 1);
//   };

//   const minus30 = moment().subtract(30, 'days').startOf('day'); // Today - 30 days

//   // const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
//   const sessionStartDate = moment(getMonthStartDate(store_data?.session_start))
//     .startOf('day')
//   const effectiveStartDate = moment.max(minus30, sessionStartDate); // Take later of sessionStart or minus30

//   const [start_date, setstart_date] = useState(new Date(effectiveStartDate));
//   // const [start_date, setstart_date] = useState(new Date());
//   const [end_date, setend_date] = useState(new Date());
//   const [loader, setloader] = useState(false);
//   const [print_comp, setprint_comp] = useState(false);
//   const [date_range, setdate_range] = useState([new Date(), new Date()]);

//   const renderToggle = (
//     <Tooltip title={"Download"}>
//       <div
//         className="hover"
//         style={{
//           padding: "5px",
//           borderRadius: "8px",
//           border: "1px solid " + borderColors.gray,
//           marginTop: "5px",
//           cursor: "pointer",
//         }}
//       >
//         <HiDownload size={24} />
//       </div>
//     </Tooltip>
//   );
//   const get_feeExemption = () => {
//     setloader(true);
//     const param = {
//       search_query: search_text,
//       class_id: classes,
//       // start_date: start_date,
//       start_date: moment(start_date).add(1, 'day').toDate(),

//       end_date: moment(end_date).add(1, 'day').toDate(),
//       limit: pageSize,
//       offset: offset,
//     };
//     get_RebateReport(param)
//       .then((res) => {
//         setloader(false);
//         if (res?.data?.status) {
//           setcount(res?.data?.totalCount);
//           setfee_arr(res?.data?.data);
//         } else {
//           // OpenNotification("danger", "No data found");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occurred!");
//       });
//   };

//   const generatepdf = useReactToPrint({
//     documentTitle: "",
//     // pageStyle: `.divider { background-color:red }`,
//     // onAfterPrint: () => {
//     //     setprint_flag(false);
//     // },
//     content: () => ref_p.current,
//   });

//   const create_pdf = () => {
//     // setprint_flag(true);
//     setTimeout(() => {
//       generatepdf();
//     }, 200);
//   };

//   const [dialogIsOpen, setIsOpen] = useState(false);

//   const openDialog = () => {
//     setIsOpen(true);
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     setIsOpen(false);
//   };
//   const [fee_data, setfee_data] = useState([]);
//   const [row_data, setrow_data] = useState({});
//   const [student_profile, setstudent_profile] = useState([]);
//   const get_data = (r_id) => {
//     const param_data = {
//       t_id: r_id,
//     };
//     get_recipt_details_api(param_data)
//       .then((res) => {
//         openDialog();
//         setrow_data({
//           ...row_data,
//           installment_months: res.data.result[0]?.installment_months,
//           installments: res.data.result[0]?.installments,
//           // createdAt: res.data.result[0]?.createdAt,
//           txn_date: res.data.result[0]?.txn_date,
//           balance: res.data.result[0]?.balance,

//           session: res.data.result[0]?.session,
//           rct_id: res.data.result[0]?.rct_id,
//           class_name: res.data.result[0]?.class_name,
//           section_name: res.data.result[0]?.section_name,
//           name: res.data.result[0]?.name,
//           father_name: res.data.result[0]?.father_name,
//         });
//         setfee_data(res.data.result);
//         openDialog();
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   const ref_print = useRef(null);
//   const generateprint = useReactToPrint({
//     documentTitle: "",
//     content: () => ref_print.current,
//   });
//   function extractNumber(str) {
//     // Use a regular expression to match the digits at the end of the string
//     const match = str.match(/(\d+)$/);
//     if (match) {
//       // Convert the matched string to a number to remove leading zeros
//       return parseInt(match[0], 10);
//     }
//     return null; // Return null if no match is found
//   }
//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);
//   const [search_text, setsearch_text] = useState("");
//   const [classes, setclasses] = useState([]);
//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });
//   useEffect(() => {
//     if (search_text) {
//       const debounceTimeout = setTimeout(() => {
//         get_feeExemption(); // Call the function after the 1 second delay
//       }, 1000); // 1-second debounce for text filter

//       return () => {
//         clearTimeout(debounceTimeout); // Clear timeout if `filterData.text` changes within 1 second
//       };
//     } else {
//       // Call immediately if there is no text filter (page reload or other conditions)
//       get_feeExemption();
//     }
//   }, [search_text, classes, end_date, start_date]);
//   const downloadXLS = (arr) => {
//     const key_array = [
//       "#",
//       "Reg/SR",
//       "Name",
//       "Father Name",
//       "Class",
//       "RCTNo.",
//       // "Total Due",
//       "Rebate",
//     ];
//     const xl_data = arr.map((li, index) => {
//       return [
//         index + 1,
//         li.regno,
//         li.name,
//         li.father_name,
//         li.class_name,
//         li.reciept_no,
//         // 0,
//         li.rebate,
//       ];
//     });
//     const dataArray = [key_array, ...xl_data];
//     const csv = Papa.unparse(dataArray);

//     const blob = new Blob([csv], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);

//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "data.csv";
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };
//   const dispatch = useDispatch();
//   const [pageSize, setPageSize] = useState(page_options[0].value);
//   const [total_count, setcount] = useState(0);
//   const [offset, setoffset] = useState(0);
//   const onPageSelect = ({ value }) => {
//     setpage(1);
//     setoffset(0);
//     setPageSize(value);
//   };
//   const [page, setpage] = useState(1);

//   const onPaginationChange = (page) => {
//     setpage(page);
//     setoffset((page - 1) * pageSize);
//   };
//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);
//   const handleEndDateChange = (date) => {
//     const end = moment(date).startOf('day');
//     setend_date(end.toDate());
//     setdisplay_end_date(end)
//     const minus30 = moment(end).subtract(30, 'days').startOf('day');
//     const newStart = moment.max(sessionStartDate, minus30);
//     setstart_date(newStart.toDate());
//     setdisplay_from_date(newStart.toDate())
//   };

//   const handleStartDateChange = (date) => {
//     const adjustedDate = moment(date).startOf('day').toDate();
//     setstart_date(adjustedDate);
//   };
//   const [display_from_date, setdisplay_from_date] = useState(new Date(effectiveStartDate));
//   const [display_end_date, setdisplay_end_date] = useState(new Date());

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
//       borderTop: '1px solid #e5e7eb', // optional border like large screens
//       padding: '12px 16px',
//     }
//     : {
//       position: 'fixed',
//       bottom: '0px',
//       right: '0px',
//       width: `calc(100% - ${paginationRightOffset}px)`,
//       transition: 'width 0.3s ease',
//       backgroundColor: '#F9FAFC',
//       borderTop: '1px solid #e5e7eb',
//       padding: '12px 16px',
//     }

//   const [isModalOpen, setModalOpen] = useState(false)
//   const matches = useMediaQuery("(min-width:1240px)");
//   const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

//   const openFilterDialog = () => {

//     if (FilterDialogIsOpen) {
//       setFilterIsOpen(false);
//     } else {
//       setFilterIsOpen(true);
//     }
//   };
//   const handleModalOpen = () => {
//     setModalOpen(true)
//   }

//   const handleModalClose = () => {
//     setModalOpen(false)
//   }
//   return (
//     <>
//       {print_comp && (
//         <Rebate_student_comp
//           start_date={start_date}
//           end_date={end_date}
//           fee_arr={fee_arr}
//           ref_p={ref_p}
//         />
//       )}
//       <NavHeading heading={"Fee Rebate Report"} />
//       <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b">
//         <span className="text-[20px]">
//           {" "}
//           {"Records"} {"(" + fee_arr?.length + ")"}{" "}
//         </span>
//         {/* <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             gap: 4,
//           }}
//         >

//           <DatePicker
//             // defaultValue={new Date()}
//             value={display_from_date}

//             // onChange={(e) => {
//             //   // const adjustedDate = moment(e).startOf('day').toDate();
//             //   // setstart_date(adjustedDate);
//             //   const adjustedDate = moment(e)
//             //   setdisplay_from_date(e);
//             //   setstart_date(adjustedDate);
//             // }}
//             size="sm"
//             className="w-[130px]"
//             placeholder="Start date"
//             onChange={handleStartDateChange}

//           />

//           <DatePicker
//             // defaultValue={new Date()}
//             onChange={handleEndDateChange}

//             value={display_end_date}
//             // onChange={(e) => {
//             //   // const adjustedDate = moment(e).startOf('day').toDate();
//             //   const adjustedDate = moment(e).add(1, "days").toDate();
//             //   setdisplay_end_date(e);

//             //   setend_date(adjustedDate);
//             // }}
//             size="sm"
//             className="w-[130px]"
//             placeholder="End date"
//           />
//           <DDL
//             className={"w-[200px]"}
//             selected_arr={classes}
//             defaultTitle={"Classes"}
//             options={class_options}
//             title={class_options
//               .filter((li) => {
//                 return classes.includes(parseInt(li.value));
//               })
//               .map((li) => {
//                 return li.label;
//               })
//               .toString()}
//             title_maxLength={16}
//             checkall={(el) => {
//               setoffset(0);
//               setclasses(el);
//             }}
//             select_item={(el, status) => {
//               setoffset(0);
//               setclasses([...classes, parseInt(el.value)]);
//             }}
//             remove_item={(el, status) => {
//               setoffset(0);
//               setclasses(
//                 classes.filter((li) => {
//                   return li != parseInt(el.value);
//                 })
//               );
//             }}
//             prefix="classes"
//           />
//           <Input
//             size="sm"
//             placeholder="Search Here"
//             className={"w-[200px]"}
//             value={search_text}
//             onChange={(e) => {
//               setoffset(0);
//               setsearch_text(e.target.value);
//             }}
//             type={"text"}
//           />
//           {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//             <Dropdown
//               disabled={!fee_arr?.length}
//               placement="middle-end-top"
//               renderTitle={renderToggle}
//             >
//               {check_permission(permissions, EXCEL) && (
//                 <Dropdown.Item
//                   onClick={() => {
//                     downloadXLS(fee_arr);
//                   }}
//                   eventKey="a"
//                 >
//                   <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                 </Dropdown.Item>
//               )}
//               {check_permission(permissions, PDF) && (
//                 <Dropdown.Item eventKey="b">
//                   <p
//                     onClick={() => {
//                       setprint_comp(true);
//                       create_pdf();
//                     }}
//                     style={{ textAlign: "center", width: "100%" }}
//                   >
//                     PDF
//                   </p>
//                 </Dropdown.Item>
//               )}
//             </Dropdown>
//           )}

//         </div> */}
//         <div className='flex items-center gap-2'>
//           {matches && (
//             <motion.div
//               className="flex"
//               // animate={{
//               //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
//               //   visibility: dialogIsOpen ? "visible" : "hidden",
//               // }}
//               initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
//               animate={{ x: FilterDialogIsOpen ? 0 : 100, opacity: FilterDialogIsOpen ? 1 : 0 }} // Animate right to left
//               exit={{ x: 100, opacity: 0 }} // Move back left when closing
//               transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
//               style={{
//                 transform: "translate(-50%, -50%)",
//                 borderRadius: "8px",
//                 visibility: FilterDialogIsOpen ? "visible" : "hidden",
//               }}
//             >
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   gap: 4,
//                 }}
//               >


//                 <DatePicker
//                   // defaultValue={new Date()}
//                   value={display_from_date}

//                   size="sm"
//                   className="w-[130px]"
//                   placeholder="Start date"
//                   onChange={handleStartDateChange}

//                 />

//                 <DatePicker
//                   // defaultValue={new Date()}
//                   onChange={handleEndDateChange}

//                   value={display_end_date}
//                   size="sm"
//                   className="w-[130px]"
//                   placeholder="End date"
//                 />
//                 <DDL
//                   className={"w-[200px]"}
//                   selected_arr={classes}
//                   defaultTitle={"Classes"}
//                   options={class_options}
//                   title={class_options
//                     .filter((li) => {
//                       return classes.includes(parseInt(li.value));
//                     })
//                     .map((li) => {
//                       return li.label;
//                     })
//                     .toString()}
//                   title_maxLength={16}
//                   checkall={(el) => {
//                     setoffset(0);
//                     setclasses(el);
//                   }}
//                   select_item={(el, status) => {
//                     setoffset(0);
//                     setclasses([...classes, parseInt(el.value)]);
//                   }}
//                   remove_item={(el, status) => {
//                     setoffset(0);
//                     setclasses(
//                       classes.filter((li) => {
//                         return li != parseInt(el.value);
//                       })
//                     );
//                   }}
//                   prefix="classes"
//                 />
//                 <Input
//                   size="sm"
//                   placeholder="Search Here"
//                   className={"w-[200px]"}
//                   value={search_text}
//                   onChange={(e) => {
//                     setoffset(0);
//                     setsearch_text(e.target.value);
//                   }}
//                   type={"text"}
//                 />

//               </div>
//             </motion.div>
//           )}
//           <div
//             style={{
//               padding: "5px 5px 0px 5px",
//               borderRadius: "8px",
//               border: "1px solid #D1D5DB",
//               cursor: "pointer",
//             }}
//             // onClick={openDialog}
//             onClick={matches ? openFilterDialog : handleModalOpen}

//           >
//             <Tooltip title={"Filter"}>
//               <HiOutlineFilter size={24} />
//             </Tooltip>
//           </div>
//           <div>
//             {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//               <Dropdown
//                 disabled={!fee_arr?.length}
//                 placement="middle-end-top"
//                 renderTitle={renderToggle}
//               >
//                 {check_permission(permissions, EXCEL) && (
//                   <Dropdown.Item
//                     onClick={() => {
//                       downloadXLS(fee_arr);
//                     }}
//                     eventKey="a"
//                   >
//                     <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                   </Dropdown.Item>
//                 )}
//                 {check_permission(permissions, PDF) && (
//                   <Dropdown.Item eventKey="b">
//                     <p
//                       onClick={() => {
//                         setprint_comp(true);
//                         create_pdf();
//                       }}
//                       style={{ textAlign: "center", width: "100%" }}
//                     >
//                       PDF
//                     </p>
//                   </Dropdown.Item>
//                 )}
//               </Dropdown>
//             )}

//           </div>
//         </div>
//       </div>
//       {/* <div className="w-full"> */}
//       <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>

//             <tr style={{ backgroundColor: "#F9FAFC" }}>
//               <th
//                 className="py-2"
//                 style={{ textAlign: "end", paddingRight: "10px" }}
//               >
//                 {"#"}
//               </th>
//               <th style={{ textAlign: "start", paddingRight: "0px" }}>
//                 {"Reg/SR "}
//               </th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                 {"Name"}
//               </th>
//               {/*<th style={{ textAlign: "start", paddingLeft: "20px" }}>{'Father'}</th>*/}
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                 {"Father Name"}
//               </th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                 {"Class"}
//               </th>
//               <th style={{ textAlign: "start", paddingRight: "10px" }}>
//                 {"RCTNo."}
//               </th>
//               {/* <th style={{ textAlign: "start", paddingRight: "10px" }}>
//                   {"Total Due"}
//                 </th> */}
//               <th style={{ textAlign: "start", paddingRight: "10px" }}>
//                 {"Rebate"}
//               </th>
//             </tr>
//           </thead>
//           <tbody className="border-b bg-white">
//             {fee_arr?.length > 0 &&
//               fee_arr?.map((el, index) => {
//                 return (
//                   <tr className="border-b">
//                     <td
//                       className="py-2"
//                       style={{ textAlign: "end", paddingRight: "10px" }}
//                     >
//                       {index + 1}
//                     </td>
//                     <td style={{ textAlign: "start", paddingRight: "10px" }}>
//                       {el.regno}
//                     </td>
//                     <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                       {el.name}
//                     </td>
//                     <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                       {el.father_name}
//                     </td>
//                     <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                       {el.class_name}
//                     </td>
//                     <td
//                       className="hover:underline"
//                       onClick={() => {
//                         setstudent_profile([
//                           {
//                             name: el.name,
//                             father_name: el?.father_name,
//                             class_name: el?.class_name?.split("/")[0],
//                             section_name: el?.class_name?.split("/")[1],
//                             st_id: el.regno,
//                           },
//                         ]);
//                         get_data(extractNumber(el?.receipt_no));
//                       }}
//                       style={{
//                         textAlign: "start",
//                         paddingRight: "10px",
//                         cursor: "pointer",
//                       }}
//                     >
//                       {el?.receipt_no}
//                     </td>
//                     {/* <td style={{ textAlign: "start", paddingRight: "10px" }}>
//                         {el?.location}
//                       </td> */}
//                     <td style={{ textAlign: "start", paddingRight: "10px" }}>
//                       {Get_rounded_num_inr(el?.rebate)}
//                     </td>
//                   </tr>
//                 );
//               })}
//           </tbody>
//         </table>
//         {loader ? (
//           <div className="flex flex-1 justify-center items-center">
//             <Spinner size={40} indicator={ImSpinner9} />
//           </div>
//         ) : (
//           fee_arr?.length == 0 && <Not_found_comp />
//         )}
//       </div>
//       {/* </div> */}
//       <div
//         className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//         // style={{
//         //   position: "fixed",
//         //   bottom: "0px",
//         //   right: "16px",
//         //   width: "80.3%",
//         // }}
//         style={paginationStyle}
//       >
//         <Pagination
//           pageSize={pageSize}
//           total={parseInt(total_count)}
//           onChange={onPaginationChange}
//         />
//         <div style={{ minWidth: 120 }}>
//           <Select
//             menuPlacement="top"
//             size="sm"
//             isSearchable={false}
//             defaultValue={page_options[0]}
//             options={page_options}
//             onChange={(selected) => onPageSelect(selected)}
//           />
//         </div>
//       </div>
//       <Dialog
//         contentClassName="p-0 overflow-hidden"
//         closable={false}
//         isOpen={dialogIsOpen}
//         onClose={onDialogClose}
//         onRequestClose={onDialogClose}
//         width={600}
//       >
//         <div className="w-full pb-2">
//           <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//             <div>&nbsp;</div>
//             <h5 className="">Fee Reciept</h5>
//             <h5 className="flex items-center justify-center cursor-pointer">
//               <HiX onClick={onDialogClose} />
//             </h5>
//           </div>
//           <Fee_rct_comp
//             student_profile={student_profile}
//             fee_data={fee_data}
//             row_data={row_data}
//             generatepdf={generateprint}
//             dialog={true}
//             show_footer={false}
//           />
//         </div>
//       </Dialog>
//       <div className="w-full hidden">
//         <div ref={ref_print} style={{ width: "100%" }}>
//           <Fee_rct_comp
//             student_profile={student_profile}
//             fee_data={fee_data}
//             row_data={row_data}
//             show_footer={true}
//           />
//         </div>
//       </div>
//       {!matches &&
//         (isModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//             <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
//               {/* Close Button */}


//               <div className="flex justify-between items-center pb-2">
//                 <h4 className="">Filters</h4>
//                 <button
//                   className="text-gray-600 hover:text-gray-800  "
//                   onClick={handleModalClose}
//                 >
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     strokeWidth={2}
//                     stroke="currentColor"
//                     className="w-6 h-6"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M6 18L18 6M6 6l12 12"
//                     />
//                   </svg>
//                 </button>
//               </div>


//               {/* Modal Content */}
//               <div className="grid grid-cols-2 gap-4 p-2">
//                 {/* <div
//                                                 style={{
//                                                     display: "flex",
//                                                     justifyContent: "center",
//                                                     alignItems: "center",
//                                                     gap: 4,
//                                                 }}
//                                             > */}

//                 <DatePicker
//                   // value={start_date}
//                   value={display_from_date}
//                   onChange={handleStartDateChange}
//                   size="sm"
//                   className="w-full"
//                   placeholder="Start date"
//                 />

//                 <DatePicker
//                   // value={end_date}
//                   value={display_end_date}
//                   onChange={handleEndDateChange}
//                   size="sm"
//                   className="w-full"
//                   placeholder="End date"
//                 />
//                 <DDL
//                   className={"w-full"}
//                   selected_arr={classes}
//                   defaultTitle={"Classes"}
//                   options={class_options}
//                   title={class_options
//                     .filter((li) => {
//                       return classes.includes(parseInt(li.value));
//                     })
//                     .map((li) => {
//                       return li.label;
//                     })
//                     .toString()}
//                   title_maxLength={16}
//                   checkall={(el) => {
//                     setoffset(0);
//                     setclasses(el);
//                   }}
//                   select_item={(el, status) => {
//                     setoffset(0);
//                     setclasses([...classes, parseInt(el.value)]);
//                   }}
//                   remove_item={(el, status) => {
//                     setoffset(0);
//                     setclasses(
//                       classes.filter((li) => {
//                         return li != parseInt(el.value);
//                       })
//                     );
//                   }}
//                   prefix="classes"
//                 />
//                 <Input
//                   size="sm"
//                   placeholder="Search Here"
//                   className={"w-full"}
//                   value={search_text}
//                   onChange={(e) => {
//                     setoffset(0);
//                     setsearch_text(e.target.value);
//                   }}
//                   type={"text"}
//                 />
//                 {/* 

//                                             </div> */}

//               </div>
//             </div>
//           </div>
//         ))
//       }
//     </>
//   );
// };

// export default Rebate_student_list;







import React, { useEffect, useRef, useState } from "react";
import img_logo from "assets/images/rlblogo.png";
import { useReactToPrint } from "react-to-print";
import { AiFillPrinter } from "react-icons/ai";
import Header from "../Header";
import Title from "../Title";
import Footer from "../Footer";
import "../pdf_print.css";
import Content from "../Content";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  get_class_wise_fees_api,
  get_balance_fee_api,
  get_feeExemption_StudentList,
  get_TransportOp_StudentList,
  get_RebateReport,
  get_recipt_details_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import PDF_filter from "../PDF_filter";
import {
  Button,
  DatePicker,
  Dialog,
  Dropdown,
  Input,
  Pagination,
  Select,
  Spinner,
  Tooltip,
} from "components/ui";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import NavHeading from "utilities/NavHeading";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
import { HiDownload, HiX, HiOutlineFilter } from "react-icons/hi";
import { add_days } from "utilities/Inc_dec_days";
import { borderColors } from "utilities/color";
import Not_found_comp from "utilities/Not_found";
import { ImSpinner9 } from "react-icons/im";
import Fee_rct_comp from "./Fee_rct_comp";
import DDL from "utilities/DDL";
import { useDispatch, useSelector } from "react-redux";
import Papa from "papaparse";
import Rebate_student_comp from "./Print_Comps/Rebate_student_comp";
import {
  EXCEL,
  PDF,
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getPermissionsByPath,
  page_options,
} from "constants/app.constant";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
const Rebate_student_list = ({ subNav }) => {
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
  const store_data = useSelector(state => state.base.session_list)

  // Convert session start month to date (e.g., 4 => 1st April)
  const getMonthStartDate = (month) => {
    const now = new Date();
    return new Date(now.getFullYear(), (month || 4) - 1, 1);
  };

  const minus30 = moment().subtract(30, 'days').startOf('day'); // Today - 30 days

  // const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
  const sessionStartDate = moment(getMonthStartDate(store_data?.session_start))
    .startOf('day')
  const effectiveStartDate = moment.max(minus30, sessionStartDate); // Take later of sessionStart or minus30

  const [start_date, setstart_date] = useState(new Date(effectiveStartDate));
  // const [start_date, setstart_date] = useState(new Date());
  const [end_date, setend_date] = useState(new Date());
  const [loader, setloader] = useState(false);
  const [print_comp, setprint_comp] = useState(false);
  const [date_range, setdate_range] = useState([new Date(), new Date()]);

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
  const get_feeExemption = () => {
    setloader(true);
    const param = {
      search_query: search_text,
      class_id: classes,
      // start_date: start_date,
      start_date: moment(start_date).add(1, 'day').toDate(),

      end_date: end_date,
      limit: pageSize,
      offset: offset,
    };
    get_RebateReport(param)
      .then((res) => {
        setloader(false);
        if (res?.data?.status) {
          setcount(res?.data?.totalCount);
          setfee_arr(res?.data?.data);
        } else {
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
    console.log("onDialogOk", e);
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
  }, [search_text, classes, end_date, start_date]);
  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "Reg/SR",
      "Name",
      "Father Name",
      "Class",
      "RCTNo.",
      // "Total Due",
      "Rebate",
    ];
    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.regno,
        li.name,
        li.father_name,
        li.class_name,
        li.receipt_no,
        // 0,
        li.rebate,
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
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  const handleEndDateChange = (date) => {
    const formattedDate = moment(date).format('YYYY-MM-DD');
    setend_date(formattedDate);
    console.log('Saved date:', formattedDate);
  };




  const handleStartDateChange = (date) => {
    const adjustedDate = moment(date).format('YYYY-MM-DD');
    setstart_date(adjustedDate);
  };
  const [display_from_date, setdisplay_from_date] = useState(new Date(effectiveStartDate));
  const [display_end_date, setdisplay_end_date] = useState(new Date());

  const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
  const isSmallScreen = useMediaQuery('(max-width:1024px)')

  const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
  const paginationStyle = isSmallScreen
    ? {
      position: 'fixed',      // Make it stick to bottom
      bottom: '0px',
      left: '0px',
      width: '100%',
      backgroundColor: '#F9FAFC',
      borderTop: '1px solid #e5e7eb', // optional border like large screens
      padding: '12px 16px',
    }
    : {
      position: 'fixed',
      bottom: '0px',
      right: '0px',
      width: `calc(100% - ${paginationRightOffset}px)`,
      transition: 'width 0.3s ease',
      backgroundColor: '#F9FAFC',
      borderTop: '1px solid #e5e7eb',
      padding: '12px 16px',
    }

  const [isModalOpen, setModalOpen] = useState(false)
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
    setModalOpen(true)
  }

  const handleModalClose = () => {
    setModalOpen(false)
  }


  return (
    <>
      {print_comp && (
        <Rebate_student_comp
          start_date={start_date}
          end_date={end_date}
          fee_arr={fee_arr}
          ref_p={ref_p}
        />
      )}
      <NavHeading heading={"Fee Rebate Report"} />
      <div className="flex w-full justify-between items-center px-4 bg-white border-b">
        <span style={{ fontSize: "18px" }}>
          {" "}
          {"Records"} {"(" + fee_arr?.length + ")"}{ }{" | Amount"}{" "}
          {"₹" +
            Get_rounded_num_inr(fee_arr?.reduce((accumulator, currentValue) => {
              return accumulator + currentValue.rebate;
            }, 0))}
        </span>
        {/* <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
         
          <DatePicker
            // defaultValue={new Date()}
            value={display_from_date}

            // onChange={(e) => {
            //   // const adjustedDate = moment(e).startOf('day').toDate();
            //   // setstart_date(adjustedDate);
            //   const adjustedDate = moment(e)
            //   setdisplay_from_date(e);
            //   setstart_date(adjustedDate);
            // }}
            size="sm"
            className="w-[130px]"
            placeholder="Start date"
            onChange={handleStartDateChange}

          />

          <DatePicker
            // defaultValue={new Date()}
            onChange={handleEndDateChange}

            value={display_end_date}
            // onChange={(e) => {
            //   // const adjustedDate = moment(e).startOf('day').toDate();
            //   const adjustedDate = moment(e).add(1, "days").toDate();
            //   setdisplay_end_date(e);

            //   setend_date(adjustedDate);
            // }}
            size="sm"
            className="w-[130px]"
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
          {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
            <Dropdown
              disabled={!fee_arr?.length}
              placement="middle-end-top"
              renderTitle={renderToggle}
            >
              {check_permission(permissions, EXCEL) && (
                <Dropdown.Item
                  onClick={() => {
                    downloadXLS(fee_arr);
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
                      create_pdf();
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
        <div className='flex items-center gap-2'>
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
                opacity: FilterDialogIsOpen ? 1 : 0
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
                  // defaultValue={new Date()}
                  value={start_date}

                  size="sm"
                  className="w-[130px]"
                  placeholder="Start date"
                  onChange={handleStartDateChange}
                  clearable={false}
                />

                <DatePicker
                  // defaultValue={new Date()}
                  value={end_date}
                  onChange={handleEndDateChange}
                  clearable={false}

                  size="sm"
                  className="w-[130px]"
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
            {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
              <Dropdown
                disabled={!fee_arr?.length}
                placement="middle-end-top"
                renderTitle={renderToggle}
              >
                {check_permission(permissions, EXCEL) && (
                  <Dropdown.Item
                    onClick={() => {
                      downloadXLS(fee_arr);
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
                        create_pdf();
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
      </div>
      {/* <div className="w-full"> */}
      <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>

            <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
              <th
                className="py-2"
                style={{ textAlign: "end", paddingRight: "10px" }}
              >
                {"#"}
              </th>
              <th style={{ textAlign: "start", }}>
                {"Reg/SR "}
              </th>
              <th style={{ textAlign: "start" }}>
                {"Name"}
              </th>
              {/*<th style={{ textAlign: "start" }}>{'Father'}</th>*/}
              <th style={{ textAlign: "start" }}>
                {"Father Name"}
              </th>
              <th style={{ textAlign: "start" }}>
                {"Class"}
              </th>
              <th style={{ textAlign: "start", }}>
                {"RCTNo."}
              </th>
              {/* <th style={{ textAlign: "start",  }}>
                  {"Total Due"}
                </th> */}
              <th style={{ textAlign: "start", }}>
                {"Rebate"}
              </th>
            </tr>
          </thead>
          <tbody className="border-b bg-white">
            {fee_arr?.length > 0 &&
              fee_arr?.map((el, index) => {
                return (
                  <tr className={`border-b ${uiMatches ? "" : "text-[12px]"}`}>
                    <td
                      className="py-2"
                      style={{ textAlign: "end", paddingRight: "10px" }}
                    >
                      {index + 1}
                    </td>
                    <td style={{ textAlign: "start" }}>
                      {el.regno}
                    </td>
                    <td style={{ textAlign: "start" }}>
                      {el.name}
                    </td>
                    <td style={{ textAlign: "start" }}>
                      {el.father_name}
                    </td>
                    <td style={{ textAlign: "start" }}>
                      {el.class_name}
                    </td>
                    <td
                      // className="hover:underline"
                      onClick={() => {
                        setstudent_profile([
                          {
                            name: el.name,
                            father_name: el?.father_name,
                            class_name: el?.class_name?.split("/")[0],
                            section_name: el?.class_name?.split("/")[1],
                            st_id: el.regno,
                          },
                        ]);
                        get_data(extractNumber(el?.receipt_no));
                      }}
                      style={{
                        textAlign: "start",
                        paddingRight: "10px",
                        cursor: "pointer",
                      }}
                    >
                      {el?.receipt_no}
                    </td>
                    {/* <td style={{ textAlign: "start" }}>
                        {el?.location}
                      </td> */}
                    <td style={{ textAlign: "start" }}>
                      {Get_rounded_num_inr(el?.rebate)}
                    </td>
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
      {/* </div> */}
      <div
        className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
        // style={{
        //   position: "fixed",
        //   bottom: "0px",
        //   right: "16px",
        //   width: "80.3%",
        // }}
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
      {!matches &&
        (isModalOpen && (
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
                  clearable={false}

                  placeholder="Start date"
                />

                <DatePicker
                  // value={end_date}
                  value={display_end_date}
                  onChange={handleEndDateChange}
                  size="sm"
                  className="w-full"
                  placeholder="End date"
                  clearable={false}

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
        ))
      }
    </>
  );
};

export default Rebate_student_list;