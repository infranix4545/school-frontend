// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//   get_class_wise_fees_api,
//   get_recipt_details_api,
//   get_student_fee_profile_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import PDF_filter from "../PDF_filter";
// import {
//   Button,
//   DatePicker,
//   Dialog,
//   Dropdown,
//   Spinner,
//   Tooltip,
// } from "components/ui";
// import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import { add_days } from "utilities/Inc_dec_days";
// import DDL from "utilities/DDL";
// import { useDispatch, useSelector } from "react-redux";
// import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { HiDownload, HiX, HiOutlineFilter } from "react-icons/hi";
// import { borderColors } from "utilities/color";
// import Class_wise_fees_comp from "./Print_Comps/Class_wise_fees_comp";
// import { get_arr_sum } from "utilities/Get_arr_sum";
// import Not_found_comp from "utilities/Not_found";
// import Papa from "papaparse";
// import {
//   EXCEL,
//   PDF,
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   check_permission,
//   getFormattedDate,
//   getPermissionsByPath,
// } from "constants/app.constant";
// import Fee_rct_comp from "./Fee_rct_comp";
// import NavHeading from "utilities/NavHeading";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { useLocation } from "react-router-dom";
// import moment from "moment";
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";

// const Class_wise_fees = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const [loader, setloader] = useState(false);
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
//   const [print_fee_arr, setprint_fee_arr] = useState([]);

//   const store_data = useSelector((state) => state.base.session_list);

//   // Convert session start month to date (e.g., 4 => 1st April)
//   const getMonthStartDate = (month) => {
//     const now = new Date();
//     return new Date(now.getFullYear(), (month || 4) - 1, 1);
//   };

//   // const sessionStartDate = moment(
//   //   getMonthStartDate(store_data?.session_start)
//   // ).startOf("day");
//   // const defaultEndDate = moment().startOf("day");

//   // const minus30 = moment(defaultEndDate);
//   // const effectiveStartDate = moment.max(sessionStartDate);

//   const defaultEndDate = moment().startOf("day"); // Today

//   const minus30 = moment().subtract(30, "days").startOf("day"); // Today - 30 days

//   const sessionStartDate = moment(
//     getMonthStartDate(store_data?.session_start)
//   ).startOf("day");

//   const effectiveStartDate = moment.max(minus30, sessionStartDate); // Take later of sessionStart or minus30

//   const [start_date, setstart_date] = useState(sessionStartDate.toDate());
//   const [end_date, setend_date] = useState(defaultEndDate.toDate());

//   const [class_id, setclass_id] = useState("");
//   const [print_comp, setprint_comp] = useState(false);

//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   const [classes, setclasses] = useState(
//     class_options?.map((item) => item?.value)
//   );
//   const get_class_wise_fees = (print, excel, sec) => {
//     if (classes.length > 0) {
//       get_class_wise_fees_api({
//         // start_date,
//         // end_date,
//         // start_date: moment(start_date).add(1, "day").toDate(),
//         // end_date: moment(end_date).add(1, "day").toDate(),
//         start_date: moment(start_date).add(1, 'day').toDate().toISOString()
//           .split('T')[0],
//         end_date: moment(end_date).add(1, 'day').toDate().toISOString()
//           .split('T')[0],
//         classes: print
//           ? classes
//           : class_id == "-1"
//             ? classes
//             : class_id == ""
//               ? [0]
//               : [class_id],
//         section_id: sec
//       })
//         .then((res) => {
//           if (res.data.status == 1) {
//             if (res.data.result.length > 0) {
//               const new_result = res.data.result.reduce((acc, item) => {
//                 const class_id = item.promotion_table.class_id;
//                 const class_name = item.promotion_table.class_name;

//                 if (!acc[class_id]) {
//                   acc[class_id] = {
//                     class_id: class_id,
//                     class_name,
//                     fee_data: [],
//                     total_amount: 0,
//                   };
//                 }

//                 const fee_data_item = {
//                   paid_amt: item.paid_amt,
//                   amt_due: item.amt_due,
//                   balance: item.balance,
//                   rebate: item.rebate,
//                   exemption_amt: item.exemption_amt,
//                   name: item.promotion_table.student.name,
//                   st_id: item.promotion_table.student.st_id,
//                   father_name: item.promotion_table.student.father_name,
//                   section_name: item.promotion_table.section_name,
//                   class_name: item.promotion_table.class_name,
//                   reg_no: item.id,
//                   id: item.id,
//                   rct_id: item?.rct_id,
//                   txn_date: item?.txn_date,
//                   scholar_no: item?.promotion_table?.student?.scholar_no,
//                   s_reg_no: item?.promotion_table?.s_reg_no,
//                 };

//                 acc[class_id].fee_data.push(fee_data_item);
//                 if (item.paid_amt) {
//                   acc[class_id].total_amount += item.paid_amt;
//                 }
//                 return acc;
//               }, {});

//               const formatted_result = Object.values(new_result);
//               // console.log({ formatted_result });
//               if (print) {
//                 setprint_fee_arr(formatted_result);
//                 if (excel) {
//                   downloadXLS(formatted_result);
//                 }
//                 !excel && create_pdf();
//               } else {
//                 setfee_arr(formatted_result);
//               }
//               // onDialogClose();
//             } else {
//               // setfee_arr(-1);
//               if (print) {
//                 OpenNotification("danger", "No data found");
//               } else {
//                 setfee_arr([]);
//               }
//             }
//           } else {
//             // OpenNotification("danger", "Some error occurred!");
//           }
//         })
//         .catch((err) => {
//           console.log(err);
//           OpenNotification("danger", "Some error occurred!");
//         });
//     } else {
//       setfee_arr([]);
//     }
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

//   useEffect(() => {
//     if (class_id) {
//       get_class_wise_fees();
//     }
//   }, [start_date, end_date, class_id]);

//   useEffect(() => {
//     if (classes.length > 0) {
//       setclass_id((prevClassId) =>
//         prevClassId === classes[0] ? prevClassId : classes[0]
//       );
//     }
//   }, [classes]);

//   const paging_classes = class_options.filter((el) => {
//     return classes?.includes(el.value);
//   });
//   // .concat({ value: "-1", label: "All" });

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
//   const downloadXLS = (arr, fee_arr) => {
//     const key_array = [
//       "#",
//       "Txn_date",
//       "RctNo",
//       "RegNo.",
//       "Name",
//       "Class",
//       "Fee Due",
//       "Rebate",
//       "Exempt",
//       "Balance",
//       "Paid",
//     ];
//     const xl_data = arr
//       .map((item) => {
//         return item?.fee_data;
//       })
//       .flat()
//       .map((li, index) => {
//         return [
//           index + 1,
//           getFormattedDate(new Date(li?.txn_date)),
//           li.rct_id,
//           li.st_id + "/" + li?.scholar_no,
//           li.name,
//           li.class_name + " - " + li.section_name,
//           li.amt_due,
//           li.rebate,
//           li.exemption_amt,
//           li.balance,
//           li.paid_amt,
//         ];
//       });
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
//   const get_data = (s_reg_no, r_id) => {
//     // get_student_fee_profile_api({
//     //   reg_no: s_reg_no,
//     // })
//     //   .then((res) => {
//     //     setstudent_profile(res.data);
//     //   })
//     //   .catch((err) => {
//     //     console.error(err);
//     //   });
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
//   const dispatch = useDispatch();
//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);

//   const handleEndDateChange = (date) => {
//     const end = moment(date).startOf("day");
//     setend_date(end.toDate());

//     // const minus30 = moment(end).subtract(30, "days").startOf("day");
//     // const newStart = moment.max(sessionStartDate, minus30);
//     // setstart_date(newStart.toDate());
//   };

//   const handleStartDateChange = (date) => {
//     const adjustedDate = moment(date).startOf("day").toDate();
//     setstart_date(adjustedDate);
//   };

//   const [isModalOpen, setModalOpen] = useState(false);

//   const matches = useMediaQuery("(min-width:1240px)");

//   const uiMatches = useMediaQuery("(min-width:1152px)");

//   const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

//   const openFilterDialog = () => {
//     if (FilterDialogIsOpen) {
//       setFilterIsOpen(false);
//     } else {
//       setFilterIsOpen(true);
//     }
//   };

//   const handleModalOpen = () => {
//     setModalOpen(true);
//   };

//   const handleModalClose = () => {
//     setModalOpen(false);
//   };
//   const [section_id, setsection_id] = useState(0);
//   const [section_list, setsection_list] = useState([]);
//   useEffect(() => {
//     if (classes && Array.isArray(classes)) {
//       const section_data = class_data
//         .filter((item) => item?.id == class_id) // Check if item.id is in the classes array
//         .flatMap((item) => {
//           return item.class_sections_tables.map((section) => {
//             return {
//               label: section.section,
//               value: section.id,
//             };
//           });
//         });
//       setsection_id(section_data[0]?.value)
//       setsection_list(section_data);
//     }
//   }, [class_id]);
//   const [class_name, setclass_name] = useState(class_data[0]?.class);

//   return (
//     <>
//       {print_comp && (
//         <Class_wise_fees_comp
//           fee_arr={print_fee_arr}
//           start_date={add_days(start_date, 1)}
//           end_date={end_date}
//           ref_p={ref_p}
//         />
//       )}
//       <NavHeading heading={"Student-wise Collection"} />
//       <div className="flex w-full justify-between items-center px-2 bg-white border-b">
//         <div className="flex gap-2">
//           <span style={{ fontSize: "18px" }}>
//             {" "}
//             {"Records"}{" "}
//             {fee_arr &&
//               fee_arr.length > 0 &&
//               "(" +
//               fee_arr.reduce((total, el) => total + el.fee_data.length, 0) +
//               ")"}
//           </span>
//           <div style={{ color: "#000" }} className="flex items-center gap-2">
//             <span className="text-[16px] font-semibold">
//               <span className="text-[12px]">CLASS</span>: {class_name}
//             </span>
//             {section_list?.length > 1 ? (
//               <select
//                 value={section_id}
//                 onChange={(e) => {
//                   setsection_id(e.target.value);
//                   get_data("", e.target.value, class_id);
//                 }}
//                 className="border ml-2 border-gray-300 rounded px-2 py-1 text-[12px] bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
//                 style={{ minWidth: "70px" }}
//               >
//                 {section_list
//                   ?.slice()
//                   .sort((a, b) => a.label.localeCompare(b.label))
//                   .map((section) => (
//                     <option key={section.value} value={section.value}>
//                       {section.label}
//                     </option>
//                   ))}
//               </select>
//             ) : (
//               <span className="py-1 text-[16px] font-semibold">
//                 {"/"}{section_list?.[0]?.label || "-"}
//               </span>
//             )}
//           </div>
//         </div>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             gap: 10,
//           }}
//           className="px-4"
//         >
//           {matches && (
//             <motion.div
//               className="flex relative z-10"
//               // initial={{ x: 100, opacity: 0 }}
//               animate={{
//                 // x: FilterDialogIsOpen ? 0 : 90,
//                 opacity: FilterDialogIsOpen ? 1 : 0,
//               }}
//               // exit={{ x: 100, opacity: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               style={{
//                 // transform: "translate(-50%, -50%)",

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
//                   value={start_date}
//                   onChange={handleStartDateChange}
//                   size="sm"
//                   className="w-[150px]"
//                   placeholder="Start date"
//                 />

//                 <DatePicker
//                   value={end_date}
//                   onChange={handleEndDateChange}
//                   size="sm"
//                   className="w-[150px]"
//                   placeholder="End date"
//                 />

//                 <DDL
//                   className={"w-[50%]"}
//                   selected_arr={classes}
//                   defaultTitle={"Select Class"}
//                   options={class_options}
//                   title={class_options

//                     .filter((li) => {
//                       return classes?.includes(li.value);
//                     })

//                     .map((li) => {
//                       return li.label;
//                     })

//                     .toString()}
//                   title_maxLength={20}
//                   checkall={(el) => {
//                     setclasses(el);
//                   }}
//                   select_item={(el, status) => {
//                     setclasses([...classes, el?.value]);
//                   }}
//                   remove_item={(el, status) => {
//                     setclasses(
//                       classes.filter((li) => {
//                         return li != el.value;
//                       })
//                     );
//                   }}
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
//           {(check_permission(permissions, EXCEL) ||
//             check_permission(permissions, PDF)) && (
//               <Dropdown
//                 placement="middle-end-top"
//                 disabled={fee_arr.length === 0}
//                 renderTitle={renderToggle}
//               >
//                 {check_permission(permissions, EXCEL) && (
//                   <Dropdown.Item
//                     onClick={async () => {
//                       get_class_wise_fees(true, true);
//                       // downloadXLS(print_fee_arr, fee_arr);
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
//                         get_class_wise_fees(true, false);
//                         setprint_comp(true);
//                       }}
//                       style={{ textAlign: "center", width: "100%" }}
//                     >
//                       PDF
//                     </p>
//                   </Dropdown.Item>
//                 )}
//               </Dropdown>
//             )}
//         </div>
//       </div>
//       <div
//         className="w-full"
//         style={
//           {
//             // height: "calc(100vh - 112px - 60px)", // 112px is space above (e.g., header), 48px is height of bottom bar
//             // overflowY: "auto",
//             // display: "flex",
//             // flexDirection: "column",
//           }
//         }
//       >
//         <div
//           id="content_div"
//           className="w-full px-2" // py-2
//         // style={{ flex: 1, display: "flex", flexDirection: "column" }}
//         >
//           {loader ? (
//             <Spinner />
//           ) : (
//             <>
//               {fee_arr && fee_arr.length > 0 ? (
//                 fee_arr.map((el, index) => {
//                   return (
//                     <div
//                       className={"w-full " + (index > 0 ? "mt-4" : "")}
//                     >
//                       <div className="flex items-center gap-2 py-1" style={{ color: "#000" }}>
//                         {/* <span className="text-[16px] font-semibold">
//                           <span className="text-[12px]">CLASS</span>: {el?.class_name}
//                         </span> */}

//                       </div>

//                       <table
//                         style={{
//                           width: "100%",
//                           // height: "100%",
//                           borderCollapse: "collapse",
//                           tableLayout: "fixed"
//                         }}
//                       >
//                         <thead
//                           style={{
//                             display: "table",
//                             width: "100%",
//                             tableLayout: "fixed",
//                           }}
//                         >
//                           <tr
//                             style={{
//                               color: "#000",
//                               borderTop: "1px dashed  #000",
//                               borderBottom: "1px dashed #000",
//                             }}
//                             className={`h-[35px] ${uiMatches ? "" : "text-[13px]"
//                               }`}
//                           >
//                             <th
//                               className="w-[5%] pr-3"
//                               style={{ textAlign: "end" }}
//                             >
//                               #
//                             </th>
//                             <th
//                               className={`${uiMatches ? "w-[10%]" : "w-[8%]"
//                                 } pl-3`}
//                               style={{ textAlign: "start" }}
//                             >
//                               {uiMatches ? "Txn Date" : "Date"}
//                             </th>
//                             <th
//                               className={`${uiMatches ? "w-[10%]" : "w-[8%]"
//                                 } pl-3`}
//                               style={{ textAlign: "start" }}
//                             >
//                               RctNo
//                             </th>
//                             {/* <th
//                               className="pl-3"
//                               style={{ width: "18%", textAlign: "start" }}
//                             >
//                               RegNo
//                             </th> */}
//                             <th
//                               className={`${uiMatches ? "pl-3" : "pl-2"}`}
//                               style={{
//                                 width: uiMatches ? "18%" : "8%",
//                                 textAlign: "start",
//                               }}
//                             >
//                               RegNo
//                             </th>
//                             <th
//                               className={`${uiMatches ? "pl-3" : "pl-2"}`}
//                               style={{
//                                 width: uiMatches ? "18%" : "20%",
//                                 textAlign: "start",
//                               }}
//                             >
//                               Name
//                             </th>
//                             {/* <th className="pl-3" style={{ textAlign: "start" }}>
//                           Class
//                         </th> */}
//                             <th
//                               className="w-[10%] pr-3"
//                               style={{ textAlign: "end" }}
//                             >
//                               Fee Due
//                             </th>
//                             <th
//                               className="w-[10%] pr-3"
//                               style={{ textAlign: "end" }}
//                             >
//                               Rebate
//                             </th>
//                             <th
//                               className="w-[10%] pr-3"
//                               style={{ textAlign: "end" }}
//                             >
//                               Exempt
//                             </th>
//                             <th
//                               className="w-[10%] pr-3"
//                               style={{ textAlign: "end" }}
//                             >
//                               Balance
//                             </th>
//                             <th
//                               className="w-[10%] pr-4"
//                               style={{ textAlign: "end" }}
//                             >
//                               Paid
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody
//                           //  className="border-b bg-white"
//                           className="border-b bg-white"
//                           style={{
//                             display: "block",
//                             height: "calc(100dvh - 178px - 60px)", // 112px is space above (e.g., header), 48px is height of bottom bar, previously 206px
//                             // overflowY: "auto",
//                             // maxHeight: "300px", // adjust as needed
//                             // height: "100%",
//                             overflowY: "auto",
//                             width: "100%",
//                           }}
//                         >
//                           {el.fee_data.length > 0 &&
//                             el.fee_data.map((li, index) => {
//                               return (
//                                 <tr
//                                   // className="border-b"
//                                   className={`border-b h-[40px] ${uiMatches ? "" : "text-[12px]"
//                                     }`}
//                                   style={{
//                                     display: "table",
//                                     width: "100%",
//                                     tableLayout: "fixed",
//                                     color: "#000",
//                                   }}
//                                 // style={{ color: "#000" }}
//                                 >
//                                   <td
//                                     className="w-[5%] pr-3"
//                                     style={{ textAlign: "end" }}
//                                   >
//                                     {index + 1}
//                                   </td>
//                                   {/* <td
//                                     className="w-[10%] pl-3"
//                                     style={{ textAlign: "start" }}
//                                   >
//                                     {getFormattedDate(new Date(li?.txn_date))}
//                                   </td> */}
//                                   {uiMatches ? (
//                                     <td
//                                       className="w-[10%] pl-3"
//                                       style={{ textAlign: "start" }}
//                                     >
//                                       {getFormattedDate(new Date(li?.txn_date))}
//                                     </td>
//                                   ) : (
//                                     <td
//                                       className="w-[8%] pl-3"
//                                       style={{ textAlign: "start" }}
//                                     >
//                                       {new Date(
//                                         li?.txn_date
//                                       ).toLocaleDateString("en-GB", {
//                                         day: "2-digit",

//                                         month: "short",
//                                       })}
//                                     </td>
//                                   )}
//                                   {uiMatches ? (
//                                     <td
//                                       className="w-[10%] pl-3"
//                                       onClick={() => {
//                                         setstudent_profile([
//                                           {
//                                             name: li.name,

//                                             father_name: li?.father_name,

//                                             class_name: li?.class_name,

//                                             section_name: li?.section_name,

//                                             st_id:
//                                               li.st_id + "/" + li?.scholar_no,
//                                           },
//                                         ]);

//                                         get_data(li.s_reg_no, li?.id);
//                                       }}
//                                       style={{
//                                         textAlign: "start",

//                                         cursor: "pointer",
//                                       }}
//                                     >
//                                       {li.rct_id}
//                                     </td>
//                                   ) : (
//                                     <td
//                                       className="w-[8%] pl-3"
//                                       onClick={() => {
//                                         setstudent_profile([
//                                           {
//                                             name: li.name,

//                                             father_name: li?.father_name,

//                                             class_name: li?.class_name,

//                                             section_name: li?.section_name,

//                                             st_id:
//                                               li.st_id + "/" + li?.scholar_no,
//                                           },
//                                         ]);

//                                         get_data(li.s_reg_no, li?.id);
//                                       }}
//                                       style={{
//                                         textAlign: "start",

//                                         cursor: "pointer",
//                                       }}
//                                     >
//                                       {li.rct_id
//                                         ?.replace("RCT-", "")
//                                         .replace(/^0+/, "")}
//                                     </td>
//                                   )}
//                                   {uiMatches ? (
//                                     <td
//                                       className={`${uiMatches ? "pl-3" : "pl-2"
//                                         }`}
//                                       style={{
//                                         width: uiMatches ? "18%" : "10%",
//                                         textAlign: "start",
//                                       }}
//                                     >
//                                       {li.st_id + " / " + li?.scholar_no}
//                                     </td>
//                                   ) : (
//                                     <td
//                                       className={`${uiMatches ? "pl-3" : "pl-2"
//                                         }`}
//                                       style={{
//                                         width: uiMatches ? "18%" : "8%",
//                                         textAlign: "start",
//                                       }}
//                                     >
//                                       {Number(
//                                         li.st_id
//                                           ?.replace("ST-", "")
//                                           .split(" ")[0]
//                                           .replace(/^0+/, "")
//                                       )}
//                                     </td>
//                                   )}
//                                   <td
//                                     className="pl-2"
//                                     style={{
//                                       width: uiMatches ? "18%" : "20%",
//                                       textAlign: "start",
//                                     }}
//                                   >
//                                     {li.name}
//                                   </td>
//                                   {/* <td
//                                 className="pl-3"
//                                 style={{ textAlign: "start" }}
//                               >
//                                 {el.class_name + " - " + li.section_name}
//                               </td> */}
//                                   <td
//                                     className="w-[10%] pr-2"
//                                     style={{ textAlign: "end" }}
//                                   >
//                                     {Get_rounded_num_inr(li.amt_due, 2)}
//                                   </td>
//                                   <td
//                                     className="w-[10%] pr-2"
//                                     style={{ textAlign: "end" }}
//                                   >
//                                     {Get_rounded_num_inr(li.rebate, 2)}
//                                   </td>
//                                   <td
//                                     className="w-[10%] pr-2"
//                                     style={{ textAlign: "end" }}
//                                   >
//                                     {Get_rounded_num_inr(li.exemption_amt, 2)}
//                                   </td>
//                                   <td
//                                     className="w-[10%] pr-2"
//                                     style={{ textAlign: "end" }}
//                                   >
//                                     {Get_rounded_num_inr(li.balance, 2)}
//                                   </td>
//                                   <td
//                                     className="w-[10%] pr-2"
//                                     style={{ textAlign: "end" }}
//                                   >
//                                     {Get_rounded_num_inr(li.paid_amt, 2)}
//                                   </td>
//                                 </tr>
//                               );
//                             })}
//                         </tbody>
//                         <tr
//                           // className="border-t"
//                           style={{
//                             display: "table",
//                             width: "100%",
//                             tableLayout: "fixed",
//                             color: "#000",
//                           }}
//                           className={`h-[35px] ${uiMatches ? "" : "text-[11px]"
//                             }`}
//                         // style={{ color: "#000" }}
//                         >
//                           <th
//                             className="w-[5%] pr-3"
//                             style={{ textAlign: "end" }}
//                           ></th>
//                           <th
//                             className="w-[10%] pl-3"
//                             style={{ textAlign: "start" }}
//                           >
//                             Total
//                           </th>
//                           {/* <th
//                           className="pl-3"
//                           style={{ textAlign: "start" }}
//                         ></th> */}
//                           <th
//                             className="w-[10%] pl-3"
//                             style={{ textAlign: "start" }}
//                           ></th>
//                           <th
//                             className=" pl-3"
//                             style={{
//                               width: uiMatches ? "18%" : "10%",
//                               textAlign: "start",
//                             }}
//                           ></th>
//                           <th
//                             className=" pl-3"
//                             style={{
//                               width: uiMatches ? "18%" : "10%",
//                               textAlign: "start",
//                             }}
//                           ></th>
//                           <th
//                             className={`w-[10%] ${uiMatches ? "pr-3" : "pr-1"}`}
//                             style={{ textAlign: "end" }}
//                           >
//                             {/* {Get_rounded_num_inr(
//                               get_arr_sum(el.fee_data, "amt_due"),
//                               2
//                             )} */}
//                             {Math.round(
//                               get_arr_sum(el.fee_data, "amt_due")
//                             ).toLocaleString("en-IN")}
//                           </th>
//                           <th
//                             className={`w-[10%] ${uiMatches ? "pr-3" : "pr-1"}`}
//                             style={{ textAlign: "end" }}
//                           >
//                             {/* {Get_rounded_num_inr(
//                               get_arr_sum(el.fee_data, "rebate"),
//                               2
//                             )} */}
//                             {Math.round(
//                               get_arr_sum(el.fee_data, "rebate")
//                             ).toLocaleString("en-IN")}
//                           </th>
//                           <th
//                             className={`w-[10%] ${uiMatches ? "pr-3" : "pr-1"}`}
//                             style={{ textAlign: "end" }}
//                           >
//                             {/* {Get_rounded_num_inr(
//                               get_arr_sum(el.fee_data, "exemption_amt"),
//                               2
//                             )} */}
//                             {Math.round(
//                               get_arr_sum(el.fee_data, "exemption_amt")
//                             ).toLocaleString("en-IN")}
//                           </th>
//                           <th
//                             className={`w-[10%] ${uiMatches ? "pr-3" : "pr-3"}`}
//                             style={{ textAlign: "end" }}
//                           >
//                             {/* {Get_rounded_num_inr(
//                               get_arr_sum(el.fee_data, "balance"),
//                               2
//                             )} */}
//                             {Math.round(
//                               get_arr_sum(el.fee_data, "balance")
//                             ).toLocaleString("en-IN")}
//                           </th>
//                           <th
//                             className={`w-[10%] ${uiMatches ? "pr-3" : "pr-3"}`}
//                             style={{ textAlign: "end" }}
//                           >
//                             {/* {Get_rounded_num_inr(
//                               get_arr_sum(el.fee_data, "paid_amt")
//                             )} */}
//                             {Math.round(
//                               get_arr_sum(el.fee_data, "paid_amt")
//                             ).toLocaleString("en-IN")}
//                           </th>
//                         </tr>
//                       </table>
//                     </div>
//                   );
//                 })
//               ) : (
//                 <>
//                   <Not_found_comp />
//                 </>
//               )}
//             </>
//           )}
//         </div>
//       </div>
//       <div
//         style={{ position: "fixed", bottom: "0px" }}
//         className="w-full flex items-center gap-2 bg-white border-t p-2 overflow-x-auto"
//       >
//         {paging_classes.length > 0 &&
//           paging_classes.map((li) => {
//             const isSelected = li.value === class_id;

//             const baseStyle = {
//               padding: "8px",
//               cursor: "pointer",
//               whiteSpace: "nowrap",
//               borderRadius: "6px",
//               transition: "all 0.15s ease-in-out",
//               fontSize: uiMatches ? "14px" : "12px",
//               ...(isSelected
//                 ? {
//                   backgroundColor: "#F3F5FF",
//                   color: "#5046E3",
//                   fontWeight: "600",
//                 }
//                 : {
//                   color: "#000000",
//                 }),
//             };

//             return (
//               <div
//                 key={li.value}
//                 style={baseStyle}
//                 onClick={() => {
//                   setclass_id(li.value)
//                   setclass_name(li?.label)

//                 }}

//               >
//                 {li.label}
//               </div>
//             );
//           })}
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
//       {!matches && isModalOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
//             {/* Close Button */}

//             <div className="flex justify-between items-center pb-2">
//               <h4 className="">Filters</h4>

//               <button
//                 className="text-gray-600 hover:text-gray-800  "
//                 onClick={handleModalClose}
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   strokeWidth={2}
//                   stroke="currentColor"
//                   className="w-6 h-6"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               </button>
//             </div>

//             {/* Modal Content */}

//             <div className="grid grid-cols-2 gap-4 ">
//               <DatePicker
//                 value={start_date}
//                 onChange={handleStartDateChange}
//                 size="sm"
//                 // className="w-[150px]"

//                 placeholder="Start date"
//               />

//               <DatePicker
//                 value={end_date}
//                 onChange={handleEndDateChange}
//                 size="sm"
//                 // className="w-[150px]"

//                 placeholder="End date"
//               />

//               <DDL
//                 // className={"w-[50%]"}

//                 selected_arr={classes}
//                 defaultTitle={"Select Class"}
//                 options={class_options}
//                 title={class_options

//                   .filter((li) => {
//                     return classes?.includes(li.value);
//                   })

//                   .map((li) => {
//                     return li.label;
//                   })

//                   .toString()}
//                 title_maxLength={15}
//                 checkall={(el) => {
//                   setclasses(el);
//                 }}
//                 select_item={(el, status) => {
//                   setclasses([...classes, el?.value]);
//                 }}
//                 remove_item={(el, status) => {
//                   setclasses(
//                     classes.filter((li) => {
//                       return li != el.value;
//                     })
//                   );
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Class_wise_fees;



import React, { useEffect, useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_class_student_fee_profile,
  get_class_wise_fees_api,
  get_recipt_details_api,
  get_student_fee_profile_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import PDF_filter from "../PDF_filter";
import {
  Button,
  DatePicker,
  Dialog,
  Dropdown,
  Spinner,
  Tooltip,
  Input
} from "components/ui";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
import { add_days } from "utilities/Inc_dec_days";
import DDL from "utilities/DDL";
import { useDispatch, useSelector } from "react-redux";
import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { HiDownload, HiX, HiOutlineFilter } from "react-icons/hi";
import { borderColors } from "utilities/color";
import Class_wise_fees_comp from "./Print_Comps/Class_wise_fees_comp";
import { get_arr_sum } from "utilities/Get_arr_sum";
import Not_found_comp from "utilities/Not_found";
import Papa from "papaparse";
import {
  EXCEL,
  PDF,
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getFormattedDate,
  getPermissionsByPath,
} from "constants/app.constant";
import Fee_rct_comp from "./Fee_rct_comp";
import NavHeading from "utilities/NavHeading";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

const Class_wise_fees = ({ subNav }) => {
  const ref_p = useRef(null);
  const [loader, setloader] = useState(false);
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
  const [print_fee_arr, setprint_fee_arr] = useState([]);

  const store_data = useSelector((state) => state.base.session_list);

  // Convert session start month to date (e.g., 4 => 1st April)
  const getMonthStartDate = (month) => {
    const now = new Date();
    return new Date(now.getFullYear(), (month || 4) - 1, 1);
  };

  // const sessionStartDate = moment(
  //   getMonthStartDate(store_data?.session_start)
  // ).startOf("day");
  // const defaultEndDate = moment().startOf("day");

  // const minus30 = moment(defaultEndDate);
  // const effectiveStartDate = moment.max(sessionStartDate);

  const defaultEndDate = moment().startOf("day"); // Today

  const minus30 = moment().subtract(30, "days").startOf("day"); // Today - 30 days

  const sessionStartDate = moment(
    getMonthStartDate(store_data?.session_start)
  ).startOf("day");

  const effectiveStartDate = moment.max(minus30, sessionStartDate); // Take later of sessionStart or minus30

  const [start_date, setstart_date] = useState(sessionStartDate.toDate());
  const [end_date, setend_date] = useState(defaultEndDate.toDate());

  const [class_id, setclass_id] = useState("");
  const [print_comp, setprint_comp] = useState(false);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const [classes, setclasses] = useState(
    class_options?.map((item) => item?.value)
  );
  const get_class_wise_fees = (print, excel, sec) => {
    if (classes.length > 0) {
      setloader(true)
      get_class_wise_fees_api({
        // start_date,
        // end_date,
        // start_date: moment(start_date).add(1, "day").toDate(),
        // end_date: moment(end_date).add(1, "day").toDate(),
        start_date: moment(start_date)
          .add(1, "day")
          .toDate()
          .toISOString()
          .split("T")[0],
        end_date: moment(end_date)
          .add(1, "day")
          .toDate()
          .toISOString()
          .split("T")[0],
        classes: print
          ? classes
          : class_id == "-1"
            ? classes
            : class_id == ""
              ? [0]
              : [class_id],
        section_id: sec,
      })
        .then((res) => {
          setloader(false)
          if (res.data.status == 1) {
            if (res.data.result.length > 0) {
              const new_result = res.data.result.reduce((acc, item) => {
                const class_id = item.promotion_table.class_id;
                const class_name = item.promotion_table.class_name;

                if (!acc[class_id]) {
                  acc[class_id] = {
                    class_id: class_id,
                    class_name,
                    fee_data: [],
                    total_amount: 0,
                  };
                }

                const fee_data_item = {
                  paid_amt: item.paid_amt,
                  amt_due: item.amt_due,
                  balance: item.balance,
                  rebate: item.rebate,
                  exemption_amt: item.exemption_amt,
                  name: item.promotion_table.student.name,
                  st_id: item.promotion_table.student.st_id,
                  father_name: item.promotion_table.student.father_name,
                  section_name: item.promotion_table.section_name,
                  class_name: item.promotion_table.class_name,
                  reg_no: item.id,
                  id: item.id,
                  rct_id: item?.rct_id,
                  txn_date: item?.txn_date,
                  scholar_no: item?.promotion_table?.student?.scholar_no,
                  s_reg_no: item?.promotion_table?.s_reg_no,
                };

                acc[class_id].fee_data.push(fee_data_item);
                if (item.paid_amt) {
                  acc[class_id].total_amount += item.paid_amt;
                }
                return acc;
              }, {});

              const formatted_result = Object.values(new_result);
              // console.log({ formatted_result });
              if (print) {
                setprint_fee_arr(formatted_result);
                if (excel) {
                  downloadXLS(formatted_result);
                }
                !excel && create_pdf();
              } else {
                setfee_arr(formatted_result);
              }
              // onDialogClose();
            } else {
              // setfee_arr(-1);
              if (print) {
                OpenNotification("danger", "No data found");
              } else {
                setfee_arr([]);
              }
            }
          } else {
            // OpenNotification("danger", "Some error occurred!");
          }
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occurred!");
        });
    } else {
      setfee_arr([]);
    }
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

  useEffect(() => {
    if (class_id) {
      get_class_wise_fees();
    }
  }, [start_date, end_date, class_id]);

  useEffect(() => {
    if (classes.length > 0) {
      setclass_id((prevClassId) =>
        prevClassId === classes[0] ? prevClassId : classes[0]
      );
    }
  }, [classes]);

  const paging_classes = class_options.filter((el) => {
    return classes?.includes(el.value);
  });
  // .concat({ value: "-1", label: "All" });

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
  const downloadXLS = (arr, fee_arr) => {
    const key_array = [
      "#",
      "Txn_date",
      "RctNo",
      "RegNo.",
      "Name",
      "Class",
      "Fee Due",
      "Rebate",
      "Exempt",
      "Balance",
      "Paid",
    ];
    const xl_data = arr
      .map((item) => {
        return item?.fee_data;
      })
      .flat()
      .map((li, index) => {
        return [
          index + 1,
          getFormattedDate(new Date(li?.txn_date)),
          li.rct_id,
          li.st_id + "/" + li?.scholar_no,
          li.name,
          li.class_name + " - " + li.section_name,
          li.amt_due,
          li.rebate,
          li.exemption_amt,
          li.balance,
          li.paid_amt,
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
  const get_data = (s_reg_no, r_id) => {
    // get_student_fee_profile_api({
    //   reg_no: s_reg_no,
    // })
    //   .then((res) => {
    //     setstudent_profile(res.data);
    //   })
    //   .catch((err) => {
    //     console.error(err);
    //   });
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
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);

  const handleEndDateChange = (date) => {
    const end = moment(date).startOf("day");
    setend_date(end.toDate());

    // const minus30 = moment(end).subtract(30, "days").startOf("day");
    // const newStart = moment.max(sessionStartDate, minus30);
    // setstart_date(newStart.toDate());
  };

  const handleStartDateChange = (date) => {
    const adjustedDate = moment(date).startOf("day").toDate();
    setstart_date(adjustedDate);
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
  const [section_id, setsection_id] = useState(0);
  const [section_list, setsection_list] = useState([]);
  useEffect(() => {
    if (classes && Array.isArray(classes)) {
      const section_data = class_data
        .filter((item) => item?.id == class_id)
        .flatMap((item) =>
          item.class_sections_tables.map((section) => ({
            label: section.section.trim(), // remove extra space if any
            value: section.id,
          }))
        )
        .sort((a, b) => a.label.localeCompare(b.label)); // sort alphabetically by label

      setsection_id(section_data[0]?.value);
      setsection_list(section_data);
    }
  }, [class_id]);

  const [class_name, setclass_name] = useState(class_data[0]?.class);
  const [text, settext] = useState("");


  const filtered_fee_arr = useMemo(() => {
    if (!text) return fee_arr; // no filter applied
    return fee_arr
      .map((cls) => {
        const filtered_fee_data = cls.fee_data.filter((item) => {
          const search = text.toLowerCase();

          return (
            item.name?.toLowerCase().includes(search) || // Student name
            item.id?.toString().includes(search) || // Transaction ID
            item.reg_no?.toString().includes(search) || // Registration No
            item.s_reg_no?.toString().includes(search) || // Student Reg No
            item.rct_id?.toLowerCase().includes(search) // Receipt ID
          );
        });

        return { ...cls, fee_data: filtered_fee_data };
      })
      .filter((cls) => cls.fee_data.length > 0); // remove classes with no matches
  }, [text, fee_arr]);

  return (
    <>
      {print_comp && (
        <Class_wise_fees_comp
          fee_arr={print_fee_arr}
          start_date={add_days(start_date, 1)}
          end_date={end_date}
          ref_p={ref_p}
        />
      )}
      <NavHeading heading={"Student-wise Collection"} />
      <div className="flex w-full justify-between items-center px-2 bg-white border-b">
        <div className="flex gap-2">
          <span style={{ fontSize: "18px" }}>
            {" "}
            {"Records"}{" "}
            {`(${filtered_fee_arr?.reduce((total, el) => total + (el.fee_data?.length || 0), 0) || 0})`}


          </span>
          <div className="flex items-center">
            <span className="text-[16px] ">
              <span className="text-[12px]"></span>{" | "} CLASS : {class_name}
            </span>
            {section_list?.length > 1 ? (
              <select
                value={section_id}
                onChange={(e) => {
                  setsection_id(e.target.value);
                  get_class_wise_fees("", class_id, e.target.value);
                }}
                className="border ml-2 border-gray-300 rounded px-1 py-1 text-[12px] bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                style={{ minWidth: "70px" }}
              >
                {section_list
                  ?.slice()
                  .sort((a, b) => a.label.localeCompare(b.label))
                  .map((section) => (
                    <option key={section.value} value={section.value}>
                      {section.label}
                    </option>
                  ))}

              </select>
            ) : (
              <span className="text-[16px]">
                {"/"}
                {section_list?.[0]?.label || "-"}
              </span>
            )}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
          }}
          className="px-4"
        >
          {matches && (
            <motion.div
              className="flex relative z-10"
              // initial={{ x: 100, opacity: 0 }}
              animate={{
                // x: FilterDialogIsOpen ? 0 : 90,
                opacity: FilterDialogIsOpen ? 1 : 0,
              }}
              // exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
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
                  onChange={handleStartDateChange}
                  size="sm"
                  className="w-[150px]"
                  placeholder="Start date"
                  clearable={false}

                />

                <DatePicker
                  value={end_date}
                  onChange={handleEndDateChange}
                  size="sm"
                  className="w-[150px]"
                  placeholder="End date"
                  clearable={false}

                />

                <DDL
                  className={"w-[50%]"}
                  selected_arr={classes}
                  defaultTitle={"Select Class"}
                  options={class_options}
                  title={class_options

                    .filter((li) => {
                      return classes?.includes(li.value);
                    })

                    .map((li) => {
                      return li.label;
                    })

                    .toString()}
                  title_maxLength={20}
                  checkall={(el) => {
                    setclasses(el);
                  }}
                  select_item={(el, status) => {
                    setclasses([...classes, el?.value]);
                  }}
                  remove_item={(el, status) => {
                    setclasses(
                      classes.filter((li) => {
                        return li != el.value;
                      })
                    );
                  }}
                />
              </div>
            </motion.div>
          )}
          <Input
            size="sm"
            className="w-[120px]"
            placeholder="Search here..."
            value={text}
            onChange={(e) => {
              settext(e.target.value);
            }}
          />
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
          {(check_permission(permissions, EXCEL) ||
            check_permission(permissions, PDF)) && (
              <Dropdown
                placement="middle-end-top"
                disabled={fee_arr.length === 0}
                renderTitle={renderToggle}
              >
                {check_permission(permissions, EXCEL) && (
                  <Dropdown.Item
                    onClick={async () => {
                      get_class_wise_fees(true, true);
                      // downloadXLS(print_fee_arr, fee_arr);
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
                        get_class_wise_fees(true, false);
                        setprint_comp(true);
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
      <div
        className="w-full"
        style={
          {
            // height: "calc(100vh - 112px - 60px)", // 112px is space above (e.g., header), 48px is height of bottom bar
            // overflowY: "auto",
            // display: "flex",
            // flexDirection: "column",
          }
        }
      >
        <div
          id="content_div"
          className="w-full" // py-2
        >
          {loader ? (
            <div className="flex justify-center items-center">
              <Spinner size={"3.2rem"} />
            </div>
          ) : (
            <>
              {filtered_fee_arr && filtered_fee_arr?.length > 0 ? (
                filtered_fee_arr?.map((el, index) => {
                  return (
                    <div className={"w-full " + (index > 0 ? "mt-4" : "")}>
                      <div
                        className="flex items-center gap-2"
                        style={{ color: "#000" }}
                      >
                      </div>

                      <table
                        style={{
                          width: "100%",
                          borderCollapse: "collapse",
                          tableLayout: "fixed",
                        }}
                      >
                        <thead
                          style={{
                            display: "table",
                            width: "100%",
                            tableLayout: "fixed",
                          }}
                        >
                          <tr
                            style={{
                              color: "#000",
                              borderTop: "1px dashed  #000",
                              borderBottom: "1px dashed #000",
                            }}
                            className={`h-[35px] ${uiMatches ? "" : "text-[13px]"
                              }`}
                          >
                            <th
                              className="w-[5%] pr-3"
                              style={{ textAlign: "end" }}
                            >
                              #
                            </th>
                            <th
                              className={`${uiMatches ? "w-[10%]" : "w-[8%]"
                                } pl-3`}
                              style={{ textAlign: "start" }}
                            >
                              {uiMatches ? "Txn Date" : "Date"}
                            </th>
                            <th
                              className={`${uiMatches ? "w-[10%]" : "w-[8%]"
                                } pl-3`}
                              style={{ textAlign: "start" }}
                            >
                              RctNo
                            </th>
                            <th
                              className={`${uiMatches ? "pl-3" : "pl-2"}`}
                              style={{
                                width: uiMatches ? "18%" : "8%",
                                textAlign: "start",
                              }}
                            >
                              RegNo
                            </th>
                            <th
                              className={`${uiMatches ? "pl-3" : "pl-2"}`}
                              style={{
                                width: uiMatches ? "18%" : "20%",
                                textAlign: "start",
                              }}
                            >
                              Name
                            </th>
                            {/* <th className="pl-3" style={{ textAlign: "start" }}>
                          Class
                        </th> */}
                            <th
                              className="w-[10%] pr-3"
                              style={{ textAlign: "end" }}
                            >
                              Fee Due
                            </th>
                            <th
                              className="w-[10%] pr-3"
                              style={{ textAlign: "end" }}
                            >
                              Rebate
                            </th>
                            <th
                              className="w-[10%] pr-3"
                              style={{ textAlign: "end" }}
                            >
                              Exempt
                            </th>
                            <th
                              className="w-[10%] pr-3"
                              style={{ textAlign: "end" }}
                            >
                              Balance
                            </th>
                            <th
                              className="w-[10%] pr-4"
                              style={{ textAlign: "end" }}
                            >
                              Paid
                            </th>
                          </tr>
                        </thead>
                        <tbody
                          //  className="border-b bg-white"
                          className="border-b bg-white"
                          style={{
                            display: "block",
                            height: "calc(100dvh - 178px - 60px)", // 112px is space above (e.g., header), 48px is height of bottom bar, previously 206px
                            // overflowY: "auto",
                            // maxHeight: "300px", // adjust as needed
                            // height: "100%",
                            overflowY: "auto",
                            width: "100%",
                          }}
                        >
                          {el.fee_data.length > 0 &&
                            el.fee_data.map((li, index) => {
                              return (
                                <tr
                                  // className="border-b"
                                  className={`border-b h-[40px] ${uiMatches ? "" : "text-[12px]"
                                    }`}
                                  style={{
                                    display: "table",
                                    width: "100%",
                                    tableLayout: "fixed",
                                    color: "#000",
                                  }}
                                // style={{ color: "#000" }}
                                >
                                  <td
                                    className="w-[5%] pr-3"
                                    style={{ textAlign: "end" }}
                                  >
                                    {index + 1}
                                  </td>
                                  {/* <td
                                    className="w-[10%] pl-3"
                                    style={{ textAlign: "start" }}
                                  >
                                    {getFormattedDate(new Date(li?.txn_date))}
                                  </td> */}
                                  {uiMatches ? (
                                    <td
                                      className="w-[10%] pl-3"
                                      style={{ textAlign: "start" }}
                                    >
                                      {getFormattedDate(new Date(li?.txn_date))}
                                    </td>
                                  ) : (
                                    <td
                                      className="w-[8%] pl-3"
                                      style={{ textAlign: "start" }}
                                    >
                                      {new Date(
                                        li?.txn_date
                                      ).toLocaleDateString("en-GB", {
                                        day: "2-digit",

                                        month: "short",
                                      })}
                                    </td>
                                  )}
                                  {uiMatches ? (
                                    <td
                                      className="w-[10%] pl-3"
                                      onClick={() => {
                                        setstudent_profile([
                                          {
                                            name: li.name,

                                            father_name: li?.father_name,

                                            class_name: li?.class_name,

                                            section_name: li?.section_name,

                                            st_id:
                                              li.st_id + "/" + li?.scholar_no,
                                          },
                                        ]);

                                        get_data(li.s_reg_no, li?.id);
                                      }}
                                      style={{
                                        textAlign: "start",

                                        cursor: "pointer",
                                      }}
                                    >
                                      {li.rct_id}
                                    </td>
                                  ) : (
                                    <td
                                      className="w-[8%] pl-3"
                                      onClick={() => {
                                        setstudent_profile([
                                          {
                                            name: li.name,

                                            father_name: li?.father_name,

                                            class_name: li?.class_name,

                                            section_name: li?.section_name,

                                            st_id:
                                              li.st_id + "/" + li?.scholar_no,
                                          },
                                        ]);

                                        get_data(li.s_reg_no, li?.id);
                                      }}
                                      style={{
                                        textAlign: "start",

                                        cursor: "pointer",
                                      }}
                                    >
                                      {li.rct_id
                                        ?.replace("RCT-", "")
                                        .replace(/^0+/, "")}
                                    </td>
                                  )}
                                  {uiMatches ? (
                                    <td
                                      className={`${uiMatches ? "pl-3" : "pl-2"
                                        }`}
                                      style={{
                                        width: uiMatches ? "18%" : "10%",
                                        textAlign: "start",
                                      }}
                                    >
                                      {li.st_id + " / " + li?.scholar_no}
                                    </td>
                                  ) : (
                                    <td
                                      className={`${uiMatches ? "pl-3" : "pl-2"
                                        }`}
                                      style={{
                                        width: uiMatches ? "18%" : "8%",
                                        textAlign: "start",
                                      }}
                                    >
                                      {Number(
                                        li.st_id
                                          ?.replace("ST-", "")
                                          .split(" ")[0]
                                          .replace(/^0+/, "")
                                      )}
                                    </td>
                                  )}
                                  <td
                                    className="pl-2"
                                    style={{
                                      width: uiMatches ? "18%" : "20%",
                                      textAlign: "start",
                                    }}
                                  >
                                    {li.name}
                                  </td>
                                  {/* <td
                                className="pl-3"
                                style={{ textAlign: "start" }}
                              >
                                {el.class_name + " - " + li.section_name}
                              </td> */}
                                  <td
                                    className="w-[10%] pr-2"
                                    style={{ textAlign: "end" }}
                                  >
                                    {Get_rounded_num_inr(li.amt_due, 2)}
                                  </td>
                                  <td
                                    className="w-[10%] pr-2"
                                    style={{ textAlign: "end" }}
                                  >
                                    {Get_rounded_num_inr(li.rebate, 2)}
                                  </td>
                                  <td
                                    className="w-[10%] pr-2"
                                    style={{ textAlign: "end" }}
                                  >
                                    {Get_rounded_num_inr(li.exemption_amt, 2)}
                                  </td>
                                  <td
                                    className="w-[10%] pr-2"
                                    style={{ textAlign: "end" }}
                                  >
                                    {Get_rounded_num_inr(li.balance, 2)}
                                  </td>
                                  <td
                                    className="w-[10%] pr-2"
                                    style={{ textAlign: "end" }}
                                  >
                                    {Get_rounded_num_inr(li.paid_amt, 2)}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                        <tr
                          // className="border-t"
                          style={{
                            display: "table",
                            width: "100%",
                            tableLayout: "fixed",
                            color: "#000",
                          }}
                          className={`h-[35px] ${uiMatches ? "" : "text-[11px]"
                            }`}
                        // style={{ color: "#000" }}
                        >
                          <th
                            className="w-[5%] pr-3"
                            style={{ textAlign: "end" }}
                          ></th>
                          <th
                            className="w-[10%] pl-3"
                            style={{ textAlign: "start" }}
                          >
                            Total
                          </th>
                          {/* <th
                          className="pl-3"
                          style={{ textAlign: "start" }}
                        ></th> */}
                          <th
                            className="w-[10%] pl-3"
                            style={{ textAlign: "start" }}
                          ></th>
                          <th
                            className=" pl-3"
                            style={{
                              width: uiMatches ? "18%" : "10%",
                              textAlign: "start",
                            }}
                          ></th>
                          <th
                            className=" pl-3"
                            style={{
                              width: uiMatches ? "18%" : "10%",
                              textAlign: "start",
                            }}
                          ></th>
                          <th
                            className={`w-[10%] ${uiMatches ? "pr-3" : "pr-1"}`}
                            style={{ textAlign: "end" }}
                          >
                            {/* {Get_rounded_num_inr(
                              get_arr_sum(el.fee_data, "amt_due"),
                              2
                            )} */}
                            {Math.round(
                              get_arr_sum(el.fee_data, "amt_due")
                            ).toLocaleString("en-IN")}
                          </th>
                          <th
                            className={`w-[10%] ${uiMatches ? "pr-3" : "pr-1"}`}
                            style={{ textAlign: "end" }}
                          >
                            {/* {Get_rounded_num_inr(
                              get_arr_sum(el.fee_data, "rebate"),
                              2
                            )} */}
                            {Math.round(
                              get_arr_sum(el.fee_data, "rebate")
                            ).toLocaleString("en-IN")}
                          </th>
                          <th
                            className={`w-[10%] ${uiMatches ? "pr-3" : "pr-1"}`}
                            style={{ textAlign: "end" }}
                          >
                            {/* {Get_rounded_num_inr(
                              get_arr_sum(el.fee_data, "exemption_amt"),
                              2
                            )} */}
                            {Math.round(
                              get_arr_sum(el.fee_data, "exemption_amt")
                            ).toLocaleString("en-IN")}
                          </th>
                          <th
                            className={`w-[10%] ${uiMatches ? "pr-3" : "pr-3"}`}
                            style={{ textAlign: "end" }}
                          >
                            {/* {Get_rounded_num_inr(
                              get_arr_sum(el.fee_data, "balance"),
                              2
                            )} */}
                            {Math.round(
                              get_arr_sum(el.fee_data, "balance")
                            ).toLocaleString("en-IN")}
                          </th>
                          <th
                            className={`w-[10%] ${uiMatches ? "pr-3" : "pr-3"}`}
                            style={{ textAlign: "end" }}
                          >
                            {/* {Get_rounded_num_inr(
                              get_arr_sum(el.fee_data, "paid_amt")
                            )} */}
                            {Math.round(
                              get_arr_sum(el.fee_data, "paid_amt")
                            ).toLocaleString("en-IN")}
                          </th>
                        </tr>
                      </table>
                    </div>
                  );
                })
              ) : (
                <>
                  <Not_found_comp />
                </>
              )}
            </>
          )}
        </div>
      </div>
      <div
        style={{ position: "fixed", bottom: "0px" }}
        className="w-full flex items-center gap-2 bg-white border-t p-2 overflow-x-auto"
      >
        {paging_classes.length > 0 &&
          paging_classes.map((li) => {
            const isSelected = li.value === class_id;

            const baseStyle = {
              padding: "8px",
              cursor: "pointer",
              whiteSpace: "nowrap",
              borderRadius: "6px",
              transition: "all 0.15s ease-in-out",
              fontSize: uiMatches ? "14px" : "12px",
              ...(isSelected
                ? {
                  backgroundColor: "#F3F5FF",
                  color: "#5046E3",
                  fontWeight: "600",
                }
                : {
                  color: "#000000",
                }),
            };

            return (
              <div
                key={li.value}
                style={baseStyle}
                onClick={() => {
                  setclass_id(li.value);
                  setclass_name(li?.label);
                }}
              >
                {li.label}
              </div>
            );
          })}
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

            <div className="grid grid-cols-2 gap-4 ">
              <DatePicker
                value={start_date}
                onChange={handleStartDateChange}
                size="sm"
                // className="w-[150px]"

                placeholder="Start date"
              />

              <DatePicker
                value={end_date}
                onChange={handleEndDateChange}
                size="sm"
                // className="w-[150px]"

                placeholder="End date"
              />

              <DDL
                // className={"w-[50%]"}

                selected_arr={classes}
                defaultTitle={"Select Class"}
                options={class_options}
                title={class_options

                  .filter((li) => {
                    return classes?.includes(li.value);
                  })

                  .map((li) => {
                    return li.label;
                  })

                  .toString()}
                title_maxLength={15}
                checkall={(el) => {
                  setclasses(el);
                }}
                select_item={(el, status) => {
                  setclasses([...classes, el?.value]);
                }}
                remove_item={(el, status) => {
                  setclasses(
                    classes.filter((li) => {
                      return li != el.value;
                    })
                  );
                }}
              />
              <Input
                size="sm"
                className="w-[120px]"
                placeholder="Search here..."
                value={text}
                onChange={(e) => {
                  settext(e.target.value);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Class_wise_fees;