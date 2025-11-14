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
//   class_wise_full_exam_report_api,
//   get_exam_api,
//   get_class_exams_api,
//   class_wise_test_report_api,
//   get_school_fee_transactions_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import PDF_filter from "../PDF_filter";
// import {
//   Button,
//   DatePicker,
//   Input,
//   InputGroup,
//   Pagination,
//   Select,
//   Tooltip
// } from "components/ui";
// import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
// import { useDispatch, useSelector } from "react-redux";
// import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { get_date_ist } from "utilities/Getdate";
// import DDL from "utilities/DDL";
// import Fee_transaction_rct_comp from "./Print_Comps/Fee_transactions_comp";
// import DownloadDDL from "utilities/DownloadDDL";
// import Not_found_comp from "utilities/Not_found";
// import NavHeading from "utilities/NavHeading";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import {
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   page_options,
// } from "constants/app.constant";
// import Papa from "papaparse";
// import moment from "moment";
// import { motion } from "framer-motion";
// import { HiOutlineFilter } from "react-icons/hi";
// import { useMediaQuery } from "@mui/material";
// const Fee_transaction_rct = ({ subNav }) => {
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

//   const store_data = useSelector(state => state.base.session_list)

//   // Convert session start month to date (e.g., 4 => 1st April)
//   const getMonthStartDate = (month) => {
//     const now = new Date();
//     return new Date(now.getFullYear(), (month || 4) - 1, 1);
//   };

//   const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
//   // const defaultEndDate = moment().startOf('day');

//   // const session_start_date = moment(defaultEndDate);
//   const [transaction_arr, settransaction_arr] = useState([]);
//   const [start_date, setstart_date] = useState(new Date(sessionStartDate));
//   const [end_date, setend_date] = useState(new Date());
//   const [class_id, setclass_id] = useState(0);
//   const [section_id, setsection_id] = useState(0);
//   const [section_list, setsection_list] = useState([]);
//   const [exam_options, setexam_options] = useState([]);
//   const [exam_id, setexam_id] = useState(0);
//   const [classes, setclasses] = useState([]);
//   const [sections, setsections] = useState([]);
//   const [class_names, setclass_names] = useState([]);
//   const [section_names, setsection_names] = useState([]);
//   const [print_comp, setprint_comp] = useState(false);
//   const [print_transactions_arr, setprint_transactions_arr] = useState([]);
//   const [date_range, setdate_range] = useState([new Date(), new Date()]);

//   const select_item = (el, status) => {
//     if (status == 1) {
//       setclasses([...classes, el.value]);
//       setclass_names([...class_names, el.label]);
//       setsection_names([]);
//       setsections([]);
//     } else {
//       setsections([...sections, el.value]);
//       setsection_names([...section_names, el.label]);
//     }
//   };

//   const remove_item = (el, status) => {
//     if (status == 1) {
//       setclasses(
//         classes.filter((li) => {
//           return li != el.value;
//         })
//       );
//       setclass_names(
//         class_names.filter((li) => {
//           return li != el.label;
//         })
//       );
//     } else {
//       setsections(
//         sections.filter((li) => {
//           return li != el.value;
//         })
//       );
//       setsection_names(
//         section_names.filter((li) => {
//           return li != el.label;
//         })
//       );
//     }
//   };

//   useEffect(() => {
//     if (classes.length == 1) {
//       // console.log();
//       const section_data = class_data
//         .filter((item) => {
//           return item.id == classes[0];
//         })
//         .map((item) => {
//           return item.class_sections_tables.map((item) => {
//             return {
//               label: item.section,
//               value: item.id,
//             };
//           });
//         })[0];
//       console.log(section_data);
//       setsection_list(section_data);
//     }
//   }, [classes]);

//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   const [total_obj, settotal_obj] = useState({});

//   const get_school_fee_transactions = (print) => {
//     get_school_fee_transactions_api({
//       print: print,
//       // start_date,
//       // end_date,
//       // start_date: date_range[0],
//       // end_date: date_range[1],
//       start_date: start_date,
//       end_date: end_date,
//       classes,
//       sections,
//     })
//       .then((res) => {
//         // const allSubjects = [...new Set(res.data.result.map(entry => entry.date_of_exam))];
//         // console.log({ allSubjects });
//         if (res.data.status == 1 && res.data.result.length > 0) {
//           const totals = res.data.result.reduce((acc, item) => {
//             Object.keys(item).forEach((key) => {
//               const value = parseInt(item[key]);
//               if (parseInt(value) > 0 || typeof value === "number") {
//                 acc[key] = (acc[key] || 0) + value;
//               }
//             });
//             return acc;
//           }, {});
//           settotal_obj(totals);
//           if (print) {
//             setprint_transactions_arr(res.data.result);
//             create_pdf();
//           } else {
//             settransaction_arr(res.data.result);
//           }
//           // create_pdf();
//           // if (onDialogClose) {
//           //     onDialogClose();
//           // }
//         } else {
//           // OpenNotification('danger', 'No data found!');
//           settotal_obj(0);
//           settransaction_arr([]);
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         // OpenNotification('danger', 'Some error occurred!');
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

//   useEffect(get_school_fee_transactions, [start_date, end_date, classes, sections]);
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
//   // const downloadXLS = (arr, reportName, dateRange, schoolName) => {
//   //   const key_array = [
//   //     "#",
//   //     "Class",
//   //     "Amt. Due",
//   //     "Rebate",
//   //     "Exemption",
//   //     "Balance",
//   //     "Received",
//   //   ];

//   //   // Add report header
//   //   const header = [
//   //     [`Report Name: ${reportName || "N/A"}`],
//   //     [`Date Range: ${dateRange || "N/A"}`],
//   //     [`School: ${schoolName || "N/A"}`],
//   //     [], // Empty row for spacing
//   //   ];

//   //   // Process the main data
//   //   const xl_data = arr.map((li, index) => [
//   //     index + 1,
//   //     li.class_name,
//   //     li.amt_due,
//   //     li.rebate,
//   //     li.exemption,
//   //     li.total_balance,
//   //     li?.recieved || 0,
//   //   ]);

//   //   // Calculate totals for numeric fields
//   //   const totals = [
//   //     "Total",
//   //     "", // No class for total row
//   //     arr.reduce((sum, li) => sum + (li.amt_due || 0), 0), // Total Amt. Due
//   //     arr.reduce((sum, li) => sum + (li.rebate || 0), 0), // Total Rebate
//   //     arr.reduce((sum, li) => sum + (li.exemption || 0), 0), // Total Exemption
//   //     arr.reduce((sum, li) => sum + (li.total_balance || 0), 0), // Total Balance
//   //     arr.reduce((sum, li) => sum + (li.recieved || 0), 0), // Total Received
//   //   ];

//   //   // Add the key array and footer
//   //   const dataArray = [...header, key_array, ...xl_data, totals];

//   //   // Convert to CSV
//   //   const csv = Papa.unparse(dataArray);

//   //   // Generate the CSV file
//   //   const blob = new Blob([csv], { type: "text/csv" });
//   //   const url = URL.createObjectURL(blob);

//   //   const a = document.createElement("a");
//   //   a.href = url;
//   //   a.download = "data.csv";
//   //   document.body.appendChild(a);
//   //   a.click();
//   //   document.body.removeChild(a);
//   //   URL.revokeObjectURL(url);
//   // };

//   const downloadXLS = (arr) => {
//     const key_array = [
//       "#",
//       "Class",
//       "Amt. Due	",
//       "Rebate	",
//       "Exemption",
//       "Balance",
//       "Recieved",
//     ];
//     const xl_data = arr.map((li, index) => {
//       return [
//         index + 1,
//         li.class_name,
//         li.amt_due,
//         li.rebate,
//         li.exemption,
//         li.total_balance,
//         li?.received,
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
//   const [display_from_date, setdisplay_from_date] = useState(new Date(sessionStartDate));
//   const [display_end_date, setdisplay_end_date] = useState(new Date());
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
//       <Fee_transaction_rct_comp
//         ref_p={ref_p}
//         class_names={class_names}
//         classes={classes}
//         section_names={section_names}
//         transaction_arr={transaction_arr}
//         total_obj={total_obj}
//         start_date={start_date}
//         end_date={end_date}
//       />
//       <NavHeading heading={"Class-wise Collection"} />
//       <div className="p-2 flex w-full justify-between items-center mb-2 border-b bg-white">
//         <span className="text-[20px]">
//           Records {"(" + transaction_arr?.length + ")"}
//         </span>
//         <div className='flex items-center gap-2'>
//           {matches && (
//             <motion.div
//               className="flex flex-wrap items-center gap-2"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               style={{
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

//                   onChange={(e) => {
//                     // const adjustedDate = moment(e).startOf('day').toDate();
//                     // setstart_date(adjustedDate);
//                     const adjustedDate = moment(e).add(1, "days").toDate();
//                     setdisplay_from_date(e);
//                     setstart_date(adjustedDate);
//                   }}
//                   size="sm"
//                   className="w-[130px]"
//                   placeholder="Start date"
//                 />

//                 <DatePicker
//                   // defaultValue={new Date()}
//                   value={display_end_date}
//                   onChange={(e) => {
//                     // const adjustedDate = moment(e).startOf('day').toDate();
//                     const adjustedDate = moment(e).add(1, "days").toDate();
//                     setdisplay_end_date(e);

//                     setend_date(adjustedDate);
//                   }}
//                   size="sm"
//                   className="w-[130px]"
//                   placeholder="End date"
//                 />

//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   gap: 4,
//                 }}
//               >
//                 <InputGroup className="w-[250px] gap-2">
//                   <DDL
//                     select_item={select_item}
//                     remove_item={remove_item}
//                     checkall={(el, labels) => {
//                       setclasses(el);
//                       setclass_names(labels);
//                       setsection_names([]);
//                       setsections([]);
//                     }}
//                     options={class_options}
//                     className={"w-[66%]"}
//                     selected_arr={classes}
//                     defaultTitle="Classes"
//                     title_maxLength={10}
//                     title={class_names.toString()}
//                     status={1}
//                     // disabled={!(class_id > 0)}
//                     prefix="class"
//                   />

//                   <DDL
//                     select_item={select_item}
//                     remove_item={remove_item}
//                     checkall={(el, labels) => {
//                       setsections(el);
//                       setsection_names(labels);
//                     }}
//                     options={section_list}
//                     className={"w-[38.5%]"}
//                     selected_arr={sections}
//                     defaultTitle="Sections"
//                     title_maxLength={10}
//                     title={section_names.toString()}
//                     status={2}
//                     disabled={classes.length != 1}
//                     prefix="section"
//                   />
//                 </InputGroup>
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
//           <DownloadDDL
//             csv_func={() => {
//               downloadXLS(transaction_arr, "Fee Collection Summary", date_range, "SPS");
//             }}
//             disabled={transaction_arr?.length == 0}
//             pdf_func={() => {
//               // setprint_comp(true);
//               get_school_fee_transactions("print");
//             }}
//           />
//           {/* <div>
//             {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//               <Dropdown
//                 disabled={!fee_arr?.length}
//                 placement="middle-end-top"
//                 renderTitle={renderToggle}
//               >
//                 {check_permission(permissions, EXCEL) && (
//                   <Dropdown.Item
//                     onClick={() => {
//                       downloadXLS(print_data);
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
//                         get_feeExemption("print");
//                       }}
//                       style={{ textAlign: "center", width: "100%" }}
//                     >
//                       PDF
//                     </p>
//                   </Dropdown.Item>
//                 )}
//               </Dropdown>
//             )}
//           </div> */}
//         </div>
//       </div>
//       <div className="w-full px-2" style={{ position: "relative" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 2 }}>
//             <tr>
//               <th className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>#</th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>Class</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Amt. Due</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Rebate</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Exemption</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Balance</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Received</th>
//             </tr>
//           </thead>
//         </table>

//         {/* Scrollable tbody */}
//         <div style={{ maxHeight: '480px', overflowY: 'auto' }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <tbody className="border-b bg-white">
//               {transaction_arr.map((el, index) => (
//                 <tr className="border-b" key={index}>
//                   <td className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>{index + 1}</td>
//                   <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.class_name}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.amt_due, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.rebate, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.exemption, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.total_balance, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.received, 2)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Sticky footer */}
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <tfoot style={{ position: "sticky", bottom: 0, backgroundColor: "#F1F5F9", fontWeight: "bold", zIndex: 2 }}>
//             <tr>
//               <td colSpan={2} style={{ textAlign: "center", padding: "10px" }}>Total</td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.amt_due), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.rebate), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.exemption), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.total_balance), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.received), 0), 2)}
//               </td>
//             </tr>
//           </tfoot>
//         </table>

//         {/* No data fallback */}
//         {transaction_arr?.length === 0 && <Not_found_comp />}
//       </div>
// {!matches &&
//   (isModalOpen && (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
//         {/* Close Button */}


//         <div className="flex justify-between items-center pb-2">
//           <h4 className="">Filters</h4>
//           <button
//             className="text-gray-600 hover:text-gray-800  "
//             onClick={handleModalClose}
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={2}
//               stroke="currentColor"
//               className="w-6 h-6"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>

//         {/* Modal Content */}
//         <div className="grid grid-cols-2 gap-4 ">
//           <DatePicker
//             // defaultValue={new Date()}
//             value={display_from_date}

//             onChange={(e) => {
//               // const adjustedDate = moment(e).startOf('day').toDate();
//               // setstart_date(adjustedDate);
//               const adjustedDate = moment(e).add(1, "days").toDate();
//               setdisplay_from_date(e);
//               setstart_date(adjustedDate);
//             }}
//             size="sm"
//             // className="w-[130px]"
//             placeholder="Start date"
//           />

//           <DatePicker
//             // defaultValue={new Date()}
//             value={display_end_date}
//             onChange={(e) => {
//               // const adjustedDate = moment(e).startOf('day').toDate();
//               const adjustedDate = moment(e).add(1, "days").toDate();
//               setdisplay_end_date(e);

//               setend_date(adjustedDate);
//             }}
//             size="sm"
//             // className="w-[130px]"
//             placeholder="End date"
//           />

//           <DDL
//             // className={"w-[50%]"}
//             selected_arr={classes}
//             defaultTitle={"Select Class"}
//             options={class_options}
//             title={class_options
//               .filter((li) => {
//                 return classes?.includes(li.value);
//               })
//               .map((li) => {
//                 return li.label;
//               })
//               .toString()}
//             title_maxLength={30}
//             checkall={(el) => {
//               setclasses(el);
//             }}
//             select_item={(el, status) => {
//               setclasses([...classes, el?.value]);
//             }}
//             remove_item={(el, status) => {
//               setclasses(
//                 classes.filter((li) => {
//                   return li != el.value;
//                 })
//               );
//             }}
//           />
//         </div>
//       </div>
//     </div>
//   ))
// }
//     </>
//   );
// };

// export default Fee_transaction_rct;


/////////////////////////////////////// 5 JULY 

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
//   class_wise_full_exam_report_api,
//   get_exam_api,
//   get_class_exams_api,
//   class_wise_test_report_api,
//   get_school_fee_transactions_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import PDF_filter from "../PDF_filter";
// import {
//   Button,
//   DatePicker,
//   Input,
//   InputGroup,
//   Pagination,
//   Select,
//   Tooltip
// } from "components/ui";
// import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
// import { useDispatch, useSelector } from "react-redux";
// import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { get_date_ist } from "utilities/Getdate";
// import DDL from "utilities/DDL";
// import Fee_transaction_rct_comp from "./Print_Comps/Fee_transactions_comp";
// import DownloadDDL from "utilities/DownloadDDL";
// import Not_found_comp from "utilities/Not_found";
// import NavHeading from "utilities/NavHeading";
// import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import {
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   page_options,
// } from "constants/app.constant";
// import Papa from "papaparse";
// import moment from "moment";
// import { motion } from "framer-motion";
// import { HiOutlineFilter } from "react-icons/hi";
// import { useMediaQuery } from "@mui/material";
// const Fee_transaction_rct = ({ subNav }) => {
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

//   const store_data = useSelector(state => state.base.session_list)

//   // Convert session start month to date (e.g., 4 => 1st April)
//   const getMonthStartDate = (month) => {
//     const now = new Date();
//     return new Date(now.getFullYear(), (month || 4) - 1, 1);
//   };

//   const sessionStartDate = moment(getMonthStartDate(store_data?.session_start)).startOf('day');
//   // const defaultEndDate = moment().startOf('day');

//   // const session_start_date = moment(defaultEndDate);
//   const [transaction_arr, settransaction_arr] = useState([]);
//   const [start_date, setstart_date] = useState(new Date(sessionStartDate));
//   const [end_date, setend_date] = useState(new Date());
//   const [class_id, setclass_id] = useState(0);
//   const [section_id, setsection_id] = useState(0);
//   const [section_list, setsection_list] = useState([]);
//   const [exam_options, setexam_options] = useState([]);
//   const [exam_id, setexam_id] = useState(0);
//   const [classes, setclasses] = useState([]);
//   const [sections, setsections] = useState([]);
//   const [class_names, setclass_names] = useState([]);
//   const [section_names, setsection_names] = useState([]);
//   const [print_comp, setprint_comp] = useState(false);
//   const [print_transactions_arr, setprint_transactions_arr] = useState([]);
//   const [date_range, setdate_range] = useState([new Date(), new Date()]);

//   const select_item = (el, status) => {
//     if (status == 1) {
//       setclasses([...classes, el.value]);
//       setclass_names([...class_names, el.label]);
//       setsection_names([]);
//       setsections([]);
//     } else {
//       setsections([...sections, el.value]);
//       setsection_names([...section_names, el.label]);
//     }
//   };

//   const remove_item = (el, status) => {
//     if (status == 1) {
//       setclasses(
//         classes.filter((li) => {
//           return li != el.value;
//         })
//       );
//       setclass_names(
//         class_names.filter((li) => {
//           return li != el.label;
//         })
//       );
//     } else {
//       setsections(
//         sections.filter((li) => {
//           return li != el.value;
//         })
//       );
//       setsection_names(
//         section_names.filter((li) => {
//           return li != el.label;
//         })
//       );
//     }
//   };

//   useEffect(() => {
//     if (classes.length == 1) {
//       // console.log();
//       const section_data = class_data
//         .filter((item) => {
//           return item.id == classes[0];
//         })
//         .map((item) => {
//           return item.class_sections_tables.map((item) => {
//             return {
//               label: item.section,
//               value: item.id,
//             };
//           });
//         })[0];
//       console.log(section_data);
//       setsection_list(section_data);
//     }
//   }, [classes]);

//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   const [total_obj, settotal_obj] = useState({});

//   const get_school_fee_transactions = (print) => {
//     get_school_fee_transactions_api({
//       print: print,
//       // start_date,
//       // end_date,
//       // start_date: date_range[0],
//       // end_date: date_range[1],
//       start_date: start_date,
//       end_date: end_date,
//       classes,
//       sections,
//     })
//       .then((res) => {
//         // const allSubjects = [...new Set(res.data.result.map(entry => entry.date_of_exam))];
//         // console.log({ allSubjects });
//         if (res.data.status == 1 && res.data.result.length > 0) {
//           const totals = res.data.result.reduce((acc, item) => {
//             Object.keys(item).forEach((key) => {
//               const value = parseInt(item[key]);
//               if (parseInt(value) > 0 || typeof value === "number") {
//                 acc[key] = (acc[key] || 0) + value;
//               }
//             });
//             return acc;
//           }, {});
//           settotal_obj(totals);
//           if (print) {
//             setprint_transactions_arr(res.data.result);
//             create_pdf();
//           } else {
//             settransaction_arr(res.data.result);
//           }
//           // create_pdf();
//           // if (onDialogClose) {
//           //     onDialogClose();
//           // }
//         } else {
//           // OpenNotification('danger', 'No data found!');
//           settotal_obj(0);
//           settransaction_arr([]);
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         // OpenNotification('danger', 'Some error occurred!');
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

//   useEffect(get_school_fee_transactions, [start_date, end_date, classes, sections]);
//   const dispatch = useDispatch();
//   const [pageSize, setPageSize] = useState(page_options[0].value);

//   const downloadXLS = (arr) => {
//     const key_array = [
//       "#",
//       "Class",
//       "Amt. Due	",
//       "Rebate	",
//       "Exemption",
//       "Balance",
//       "Recieved",
//     ];
//     const xl_data = arr.map((li, index) => {
//       return [
//         index + 1,
//         li.class_name,
//         li.amt_due,
//         li.rebate,
//         li.exemption,
//         li.total_balance,
//         li?.received,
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
//   const [display_from_date, setdisplay_from_date] = useState(new Date(sessionStartDate));
//   const [display_end_date, setdisplay_end_date] = useState(new Date());
// const [isModalOpen, setModalOpen] = useState(false)
// const matches = useMediaQuery("(min-width:1240px)");
// const uiMatches = useMediaQuery("(min-width:1152px)");
// const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

// const openFilterDialog = () => {

//   if (FilterDialogIsOpen) {
//     setFilterIsOpen(false);
//   } else {
//     setFilterIsOpen(true);
//   }
// };
// const handleModalOpen = () => {
//   setModalOpen(true)
// }

// const handleModalClose = () => {
//   setModalOpen(false)
// }



//   return (
//     <>
//       <Fee_transaction_rct_comp
//         ref_p={ref_p}
//         class_names={class_names}
//         classes={classes}
//         section_names={section_names}
//         transaction_arr={transaction_arr}
//         total_obj={total_obj}
//         start_date={start_date}
//         end_date={end_date}
//       />
//       <NavHeading heading={"Class-wise Collection"} />
//       <div className="px-2 flex w-full justify-between items-center border-b bg-white">
//         <span style={{ fontSize: "18px" }}>
//           Records {"(" + transaction_arr?.length + ")"}
//         </span>
//         <div className='flex items-center gap-2'>
//           {matches && (
//             <motion.div
//               className="flex flex-wrap items-center gap-2"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               style={{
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

//                   onChange={(e) => {
//                     // const adjustedDate = moment(e).startOf('day').toDate();
//                     // setstart_date(adjustedDate);
//                     const adjustedDate = moment(e).add(1, "days").toDate();
//                     setdisplay_from_date(e);
//                     setstart_date(adjustedDate);
//                   }}
//                   size="sm"
//                   className="w-[130px]"
//                   placeholder="Start date"
//                 />

//                 <DatePicker
//                   // defaultValue={new Date()}
//                   value={display_end_date}
//                   onChange={(e) => {
//                     // const adjustedDate = moment(e).startOf('day').toDate();
//                     const adjustedDate = moment(e).add(1, "days").toDate();
//                     setdisplay_end_date(e);

//                     setend_date(adjustedDate);
//                   }}
//                   size="sm"
//                   className="w-[130px]"
//                   placeholder="End date"
//                 />

//               </div>
//               <div
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   gap: 4,
//                 }}
//               >
//                 <InputGroup className="w-[250px] gap-2">
//                   <DDL
//                     select_item={select_item}
//                     remove_item={remove_item}
//                     checkall={(el, labels) => {
//                       setclasses(el);
//                       setclass_names(labels);
//                       setsection_names([]);
//                       setsections([]);
//                     }}
//                     options={class_options}
//                     className={"w-[66%]"}
//                     selected_arr={classes}
//                     defaultTitle="Classes"
//                     title_maxLength={10}
//                     title={class_names.toString()}
//                     status={1}
//                     // disabled={!(class_id > 0)}
//                     prefix="class"
//                   />

//                   <DDL
//                     select_item={select_item}
//                     remove_item={remove_item}
//                     checkall={(el, labels) => {
//                       setsections(el);
//                       setsection_names(labels);
//                     }}
//                     options={section_list}
//                     className={"w-[38.5%]"}
//                     selected_arr={sections}
//                     defaultTitle="Sections"
//                     title_maxLength={10}
//                     title={section_names.toString()}
//                     status={2}
//                     disabled={classes.length != 1}
//                     prefix="section"
//                   />
//                 </InputGroup>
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
//           <DownloadDDL
//             csv_func={() => {
//               downloadXLS(transaction_arr, "Fee Collection Summary", date_range, "SPS");
//             }}
//             disabled={transaction_arr?.length == 0}
//             pdf_func={() => {
//               // setprint_comp(true);
//               get_school_fee_transactions("print");
//             }}
//           />
//           {/* <div>
//             {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//               <Dropdown
//                 disabled={!fee_arr?.length}
//                 placement="middle-end-top"
//                 renderTitle={renderToggle}
//               >
//                 {check_permission(permissions, EXCEL) && (
//                   <Dropdown.Item
//                     onClick={() => {
//                       downloadXLS(print_data);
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
//                         get_feeExemption("print");
//                       }}
//                       style={{ textAlign: "center", width: "100%" }}
//                     >
//                       PDF
//                     </p>
//                   </Dropdown.Item>
//                 )}
//               </Dropdown>
//             )}
//           </div> */}
//         </div>
//       </div>
//       {/* <div className="w-full px-2" style={{ position: "relative" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 2 }}>

//             <tr>
//               <th className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>#</th>
//               <th style={{ textAlign: "start", paddingLeft: "20px" }}>Class</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Amt. Due</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Rebate</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Exemption</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Balance</th>
//               <th style={{ textAlign: "end", paddingRight: "10px" }}>Received</th>
//             </tr>
//           </thead>
//         </table>


//         <div style={{ maxHeight: '480px', overflowY: 'auto' }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <tbody className="border-b bg-white">
//               {transaction_arr.map((el, index) => (
//                 <tr className="border-b" key={index}>
//                   <td className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>{index + 1}</td>
//                   <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.class_name}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.amt_due, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.rebate, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.exemption, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.total_balance, 2)}</td>
//                   <td style={{ textAlign: "end", paddingRight: "10px" }}>{Get_rounded_num_inr(el.received, 2)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>


//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <tfoot style={{ position: "sticky", bottom: 0, backgroundColor: "#F1F5F9", fontWeight: "bold", zIndex: 2 }}>
//             <tr>
//               <td colSpan={2} style={{ textAlign: "center", padding: "10px" }}>Total</td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.amt_due), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.rebate), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.exemption), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.total_balance), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "10px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.received), 0), 2)}
//               </td>
//             </tr>
//           </tfoot>
//         </table>

//         {transaction_arr?.length === 0 && <Not_found_comp />}
//       </div> */}


//       <div className="w-full px-2" style={{ position: "relative" }}>

//         <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
//           <colgroup>
//             <col style={{ width: "5%" }} />
//             <col style={{ width: "20%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//           </colgroup>
//           <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 2 }}>
//             <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`}>
//               <th style={{ textAlign: "end", paddingRight: "8px" }}>#</th>
//               <th style={{ textAlign: "start" }}>Class</th>
//               <th style={{ textAlign: "end", paddingRight: "6px" }}>Amt. Due</th>
//               <th style={{ textAlign: "end", paddingRight: "6px" }}>Rebate</th>
//               <th style={{ textAlign: "end", paddingRight: "6px" }}>Exemption</th>
//               <th style={{ textAlign: "end", paddingRight: "8px" }}>Balance</th>
//               <th style={{ textAlign: "end", paddingRight: "8px" }}>Received</th>
//             </tr>
//           </thead>
//         </table>


//         {/* <div style={{ maxHeight: '480px', overflowY: 'auto' }}> */}
//         <div style={{ maxHeight: '480px', overflowY: 'auto' }}>
//           <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
//             <colgroup>
//               <col style={{ width: "5%" }} />
//               <col style={{ width: "20%" }} />
//               <col style={{ width: "12.5%" }} />
//               <col style={{ width: "12.5%" }} />
//               <col style={{ width: "12.5%" }} />
//               <col style={{ width: "12.5%" }} />
//               <col style={{ width: "12.5%" }} />
//             </colgroup>
//             <tbody className="border-b bg-white">
//               {transaction_arr.map((el, index) => (
//                 <tr className={`border-b h-[40px] ${uiMatches ? "" : "text-[12px]"}`} key={index}>
//                   <td style={{ textAlign: "end", paddingRight: "8px" }}>{index + 1}</td>
//                   <td style={{ textAlign: "start" }}>{el.class_name}</td>
//                   <td style={{ textAlign: "end" }}>{Get_rounded_num_inr(el.amt_due, 2)}</td>
//                   <td style={{ textAlign: "end" }}>{Get_rounded_num_inr(el.rebate, 2)}</td>
//                   <td style={{ textAlign: "end" }}>{Get_rounded_num_inr(el.exemption, 2)}</td>
//                   <td style={{ textAlign: "end" }}>{Get_rounded_num_inr(el.total_balance, 2)}</td>
//                   <td style={{ textAlign: "end" }}>{Get_rounded_num_inr(el.received, 2)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>


//         <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
//           <colgroup>
//             <col style={{ width: "5%" }} />
//             <col style={{ width: "20%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//             <col style={{ width: "12.5%" }} />
//           </colgroup>
//           <tfoot style={{ position: "sticky", bottom: 0, backgroundColor: "#F1F5F9", fontWeight: "bold", zIndex: 2 }}>
//             <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`}>
//               <td colSpan={2} style={{ textAlign: "center" }}>Total</td>
//               <td style={{ textAlign: "end", paddingRight: "6px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.amt_due), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "6px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.rebate), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "6px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.exemption), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "6px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.total_balance), 0), 2)}
//               </td>
//               <td style={{ textAlign: "end", paddingRight: "8px" }}>
//                 {Get_rounded_num_inr(transaction_arr.reduce((a, c) => a + Number(c.received), 0), 2)}
//               </td>
//             </tr>
//           </tfoot>
//         </table>


//         {transaction_arr?.length === 0 && <Not_found_comp />}
// {!matches &&
//   (isModalOpen && (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
//         {/* Close Button */}


//         <div className="flex justify-between items-center pb-2">
//           <h4 className="">Filters</h4>
//           <button
//             className="text-gray-600 hover:text-gray-800  "
//             onClick={handleModalClose}
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={2}
//               stroke="currentColor"
//               className="w-6 h-6"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>

//         {/* Modal Content */}
//         <div className="grid grid-cols-2 gap-4 ">
//           <DatePicker
//             // defaultValue={new Date()}
//             value={display_from_date}

//             onChange={(e) => {
//               // const adjustedDate = moment(e).startOf('day').toDate();
//               // setstart_date(adjustedDate);
//               const adjustedDate = moment(e).add(1, "days").toDate();
//               setdisplay_from_date(e);
//               setstart_date(adjustedDate);
//             }}
//             size="sm"
//             // className="w-[130px]"
//             placeholder="Start date"
//           />

//           <DatePicker
//             // defaultValue={new Date()}
//             value={display_end_date}
//             onChange={(e) => {
//               // const adjustedDate = moment(e).startOf('day').toDate();
//               const adjustedDate = moment(e).add(1, "days").toDate();
//               setdisplay_end_date(e);

//               setend_date(adjustedDate);
//             }}
//             size="sm"
//             // className="w-[130px]"
//             placeholder="End date"
//           />

//           <DDL
//             // className={"w-[50%]"}
//             selected_arr={classes}
//             defaultTitle={"Select Class"}
//             options={class_options}
//             title={class_options
//               .filter((li) => {
//                 return classes?.includes(li.value);
//               })
//               .map((li) => {
//                 return li.label;
//               })
//               .toString()}
//             title_maxLength={30}
//             checkall={(el) => {
//               setclasses(el);
//             }}
//             select_item={(el, status) => {
//               setclasses([...classes, el?.value]);
//             }}
//             remove_item={(el, status) => {
//               setclasses(
//                 classes.filter((li) => {
//                   return li != el.value;
//                 })
//               );
//             }}
//           />
//         </div>
//       </div>
//     </div>
//   ))
// }
//       </div>


//     </>
//   );
// };

// export default Fee_transaction_rct;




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
  class_wise_full_exam_report_api,
  get_exam_api,
  get_class_exams_api,
  class_wise_test_report_api,
  get_school_fee_transactions_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import PDF_filter from "../PDF_filter";
import {
  Button,
  DatePicker,
  Input,
  InputGroup,
  Pagination,
  Select,
  Tooltip,
} from "components/ui";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import { useDispatch, useSelector } from "react-redux";
import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { get_date_ist } from "utilities/Getdate";
import DDL from "utilities/DDL";
import Fee_transaction_rct_comp from "./Print_Comps/Fee_transactions_comp";
import DownloadDDL from "utilities/DownloadDDL";
import Not_found_comp from "utilities/Not_found";
import NavHeading from "utilities/NavHeading";
import DatePickerRange from "components/ui/DatePicker/DatePickerRange";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import {
  SCHOOL_DATA_ENCRYPTION_KEY,
  page_options,
} from "constants/app.constant";
import Papa from "papaparse";
import moment from "moment";
import { motion } from "framer-motion";
import { HiOutlineFilter } from "react-icons/hi";
import { useMediaQuery } from "@mui/material";

import StickyTableFooter from "components/ui/StickyFooter";

const Fee_transaction_rct = ({ subNav }) => {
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

  const store_data = useSelector((state) => state.base.session_list);

  // Convert session start month to date (e.g., 4 => 1st April)
  const getMonthStartDate = (month) => {
    const now = new Date();
    return new Date(now.getFullYear(), (month || 4) - 1, 1);
  };

  const sessionStartDate = moment(
    getMonthStartDate(store_data?.session_start)
  ).startOf("day");
  // const defaultEndDate = moment().startOf('day');

  // const session_start_date = moment(defaultEndDate);
  const [transaction_arr, settransaction_arr] = useState([]);
  const [start_date, setstart_date] = useState(new Date(sessionStartDate));
  const [end_date, setend_date] = useState(new Date());
  const [class_id, setclass_id] = useState(0);
  const [section_id, setsection_id] = useState(0);
  const [section_list, setsection_list] = useState([]);
  const [exam_options, setexam_options] = useState([]);
  const [exam_id, setexam_id] = useState(0);
  const [classes, setclasses] = useState([]);
  const [sections, setsections] = useState([]);
  const [class_names, setclass_names] = useState([]);
  const [section_names, setsection_names] = useState([]);
  const [print_comp, setprint_comp] = useState(false);
  const [print_transactions_arr, setprint_transactions_arr] = useState([]);
  const [date_range, setdate_range] = useState([new Date(), new Date()]);

  const select_item = (el, status) => {
    if (status == 1) {
      setclasses([...classes, el.value]);
      setclass_names([...class_names, el.label]);
      setsection_names([]);
      setsections([]);
    } else {
      setsections([...sections, el.value]);
      setsection_names([...section_names, el.label]);
    }
  };

  const remove_item = (el, status) => {
    if (status == 1) {
      setclasses(
        classes.filter((li) => {
          return li != el.value;
        })
      );
      setclass_names(
        class_names.filter((li) => {
          return li != el.label;
        })
      );
    } else {
      setsections(
        sections.filter((li) => {
          return li != el.value;
        })
      );
      setsection_names(
        section_names.filter((li) => {
          return li != el.label;
        })
      );
    }
  };

  useEffect(() => {
    if (classes.length == 1) {
      // console.log();
      const section_data = class_data
        .filter((item) => {
          return item.id == classes[0];
        })
        .map((item) => {
          return item.class_sections_tables.map((item) => {
            return {
              label: item.section,
              value: item.id,
            };
          });
        })[0];
      console.log(section_data);
      setsection_list(section_data);
    }
  }, [classes]);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const [total_obj, settotal_obj] = useState({});

  const get_school_fee_transactions = (print) => {
    get_school_fee_transactions_api({
      print: print,
      // start_date,
      // end_date,
      // start_date: date_range[0],
      // end_date: date_range[1],
      // start_date: start_date,
      // end_date: end_date,
      start_date: moment(start_date).add(1, 'day').toDate().toISOString()
        .split('T')[0],
      end_date: moment(end_date).toDate().toISOString()
        .split('T')[0],
      classes,
      sections,
    })
      .then((res) => {
        // const allSubjects = [...new Set(res.data.result.map(entry => entry.date_of_exam))];
        // console.log({ allSubjects });
        if (res.data.status == 1 && res.data.result.length > 0) {
          const totals = res.data.result.reduce((acc, item) => {
            Object.keys(item).forEach((key) => {
              const value = parseInt(item[key]);
              if (parseInt(value) > 0 || typeof value === "number") {
                acc[key] = (acc[key] || 0) + value;
              }
            });
            return acc;
          }, {});
          settotal_obj(totals);
          if (print) {
            setprint_transactions_arr(res.data.result);
            create_pdf();
          } else {
            settransaction_arr(res.data.result);
          }
          // create_pdf();
          // if (onDialogClose) {
          //     onDialogClose();
          // }
        } else {
          // OpenNotification('danger', 'No data found!');
          settotal_obj(0);
          settransaction_arr([]);
        }
      })
      .catch((err) => {
        console.log(err);
        // OpenNotification('danger', 'Some error occurred!');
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

  useEffect(get_school_fee_transactions, [
    start_date,
    end_date,
    classes,
    sections,
  ]);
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
  // const downloadXLS = (arr, reportName, dateRange, schoolName) => {
  //   const key_array = [
  //     "#",
  //     "Class",
  //     "Amt. Due",
  //     "Rebate",
  //     "Exemption",
  //     "Balance",
  //     "Received",
  //   ];

  //   // Add report header
  //   const header = [
  //     [`Report Name: ${reportName || "N/A"}`],
  //     [`Date Range: ${dateRange || "N/A"}`],
  //     [`School: ${schoolName || "N/A"}`],
  //     [], // Empty row for spacing
  //   ];

  //   // Process the main data
  //   const xl_data = arr.map((li, index) => [
  //     index + 1,
  //     li.class_name,
  //     li.amt_due,
  //     li.rebate,
  //     li.exemption,
  //     li.total_balance,
  //     li?.recieved || 0,
  //   ]);

  //   // Calculate totals for numeric fields
  //   const totals = [
  //     "Total",
  //     "", // No class for total row
  //     arr.reduce((sum, li) => sum + (li.amt_due || 0), 0), // Total Amt. Due
  //     arr.reduce((sum, li) => sum + (li.rebate || 0), 0), // Total Rebate
  //     arr.reduce((sum, li) => sum + (li.exemption || 0), 0), // Total Exemption
  //     arr.reduce((sum, li) => sum + (li.total_balance || 0), 0), // Total Balance
  //     arr.reduce((sum, li) => sum + (li.recieved || 0), 0), // Total Received
  //   ];

  //   // Add the key array and footer
  //   const dataArray = [...header, key_array, ...xl_data, totals];

  //   // Convert to CSV
  //   const csv = Papa.unparse(dataArray);

  //   // Generate the CSV file
  //   const blob = new Blob([csv], { type: "text/csv" });
  //   const url = URL.createObjectURL(blob);

  //   const a = document.createElement("a");
  //   a.href = url;
  //   a.download = "data.csv";
  //   document.body.appendChild(a);
  //   a.click();
  //   document.body.removeChild(a);
  //   URL.revokeObjectURL(url);
  // };

  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "Class",
      "Amt. Due	",
      "Rebate	",
      "Exemption",
      "Balance",
      "Recieved",
    ];
    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.class_name,
        li.amt_due,
        li.rebate,
        li.exemption,
        li.total_balance,
        li?.received,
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
  const [display_from_date, setdisplay_from_date] = useState(
    new Date(sessionStartDate)
  );
  const [display_end_date, setdisplay_end_date] = useState(new Date());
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

  const footerColumns = [
    { value: "Total", align: "center", colSpan: 2 },
    {
      value: Get_rounded_num_inr(
        transaction_arr.reduce((a, c) => a + Number(c.amt_due), 0),
        2
      ),
    },
    {
      value: Get_rounded_num_inr(
        transaction_arr.reduce((a, c) => a + Number(c.rebate), 0),
        2
      ),
    },
    {
      value: Get_rounded_num_inr(
        transaction_arr.reduce((a, c) => a + Number(c.exemption), 0),
        2
      ),
    },
    {
      value: Get_rounded_num_inr(
        transaction_arr.reduce((a, c) => a + Number(c.total_balance), 0),
        2
      ),
    },
    {
      value: Get_rounded_num_inr(
        transaction_arr.reduce((a, c) => a + Number(c.received), 0),
        2
      ),
    },
  ];

  return (
    <>
      <Fee_transaction_rct_comp
        ref_p={ref_p}
        class_names={class_names}
        classes={classes}
        section_names={section_names}
        transaction_arr={transaction_arr}
        total_obj={total_obj}
        start_date={start_date}
        end_date={end_date}
      />
      <NavHeading heading={"Class-wise Collection"} />
      <div className="px-2 flex w-full justify-between items-center border-b bg-white">
        <span style={{ fontSize: "18px" }}>
          Records {"(" + transaction_arr?.length + ")"}
        </span>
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
                {/* <DatePickerRange
              className="w-[230px]"
              size="sm"
              placeholder="Select dates range"
              value={date_range.length > 0 ? date_range : []}
              onChange={(e) => {
                setdate_range(e);
                setstart_date(e[0]);
                e[1] && setend_date(e[1]);
              }}
              clearable={false}
            /> */}
                <DatePicker
                  // defaultValue={new Date()}
                  value={display_from_date}
                  onChange={(e) => {
                    // const adjustedDate = moment(e).startOf('day').toDate();
                    // setstart_date(adjustedDate);
                    const adjustedDate = moment(e).toDate();
                    setdisplay_from_date(e);
                    setstart_date(adjustedDate);
                  }}
                  size="sm"
                  className="w-[130px]"
                  placeholder="Start date"
                  clearable={false}
                />

                <DatePicker
                  // defaultValue={new Date()}
                  value={display_end_date}
                  onChange={(e) => {
                    // const adjustedDate = moment(e).startOf('day').toDate();
                    const adjustedDate = moment(e).add(1, "days").toDate();
                    setdisplay_end_date(e);

                    setend_date(adjustedDate);
                  }}
                  size="sm"
                  className="w-[130px]"
                  placeholder="End date"
                  clearable={false}

                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <InputGroup className="w-[250px] gap-2">
                  <DDL
                    select_item={select_item}
                    remove_item={remove_item}
                    checkall={(el, labels) => {
                      setclasses(el);
                      setclass_names(labels);
                      setsection_names([]);
                      setsections([]);
                    }}
                    options={class_options}
                    className={"w-[66%]"}
                    selected_arr={classes}
                    defaultTitle="Classes"
                    title_maxLength={10}
                    title={class_names.toString()}
                    status={1}
                    // disabled={!(class_id > 0)}
                    prefix="class"
                  />

                  <DDL
                    select_item={select_item}
                    remove_item={remove_item}
                    checkall={(el, labels) => {
                      setsections(el);
                      setsection_names(labels);
                    }}
                    options={section_list}
                    className={"w-[38.5%]"}
                    selected_arr={sections}
                    defaultTitle="Sections"
                    title_maxLength={10}
                    title={section_names.toString()}
                    status={2}
                    disabled={classes.length != 1}
                    prefix="section"
                  />
                </InputGroup>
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
          {/* <Input
              type="date"
              className="w-[150px]"
              size="sm"
              clearable={false}
              onChange={(e) => {
                console.log(e);
                setstart_date(get_date_ist(e.target.value));
              }}
            />
            <Input
              type="date"
              className="w-[150px]"
              size="sm"
              clearable={false}
              onChange={(e) => {
                console.log(e);
                setend_date(get_date_ist(e.target.value));
              }}
            /> */}
          <DownloadDDL
            csv_func={() => {
              downloadXLS(
                transaction_arr,
                "Fee Collection Summary",
                date_range,
                "SPS"
              );
            }}
            disabled={transaction_arr?.length == 0}
            pdf_func={() => {
              // setprint_comp(true);
              get_school_fee_transactions("print");
            }}
          />
        </div>
      </div>
      <div className="w-full">
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            tableLayout: "fixed",
          }}
        >
          <colgroup>
            <col style={{ width: "5%" }} />
            <col style={{ width: "20%" }} />
            <col style={{ width: "12.5%" }} />
            <col style={{ width: "12.5%" }} />
            <col style={{ width: "12.5%" }} />
            <col style={{ width: "12.5%" }} />
            <col style={{ width: "12.5%" }} />
          </colgroup>
          <thead style={{ backgroundColor: "#F9FAFC" }}>
            <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`}>
              {/* <th
                className="py-2"
                style={{ textAlign: "end", paddingRight: "10px" }}
              >
                {"#"}
              </th>
              <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                {"Class"}
              </th> */}
              <th style={{ textAlign: "end", paddingRight: "8px" }}>#</th>
              <th style={{ textAlign: "start", paddingLeft: "20px" }}>Class</th>
              <th style={{ textAlign: "end", paddingRight: "6px" }}>
                Amt. Due
              </th>
              <th style={{ textAlign: "end", paddingRight: "6px" }}>Rebate</th>
              <th style={{ textAlign: "end", paddingRight: "6px" }}>
                Exemption
              </th>
              <th style={{ textAlign: "end", paddingRight: "12px" }}>Balance</th>
              <th style={{ textAlign: "end", paddingRight: "20px" }}>
                Received
              </th>
            </tr>
          </thead>
        </table>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "calc(100dvh - 148px)",
          }}
        >
          {/* Scrollable tbody */}
          <div style={{ flex: 1, overflowY: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
              <colgroup>
                <col style={{ width: "5%" }} />
                <col style={{ width: "20%" }} />
                <col style={{ width: "12.5%" }} />
                <col style={{ width: "12.5%" }} />
                <col style={{ width: "12.5%" }} />
                <col style={{ width: "12.5%" }} />
                <col style={{ width: "12.5%" }} />
              </colgroup>
              {transaction_arr.length > 0 && (
                <tbody className="border-b bg-white">
                  {transaction_arr.map((el, index) => (
                    // <tr className="border-b" key={index}>
                    <tr
                      className={`border-b h-[40px] ${uiMatches ? "" : "text-[12px]"
                        }`}
                      key={index}
                    >
                      <td style={{ textAlign: "end", paddingRight: "8px" }}>
                        {index + 1}
                      </td>
                      <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                        {el.class_name}
                      </td>
                      <td style={{ textAlign: "end" }}>
                        {Get_rounded_num_inr(el.amt_due, 2)}
                      </td>
                      <td style={{ textAlign: "end" }}>
                        {Get_rounded_num_inr(el.rebate, 2)}
                      </td>
                      <td style={{ textAlign: "end" }}>
                        {Get_rounded_num_inr(el.exemption, 2)}
                      </td>
                      <td style={{ textAlign: "end", paddingRight: "8px" }}>
                        {Get_rounded_num_inr(el.total_balance, 2)}
                      </td>
                      <td style={{ textAlign: "end", paddingRight: "14px" }}>
                        {Get_rounded_num_inr(el.received, 2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>
          <table
            style={{ width: "100%", tableLayout: "fixed" }}
            className={`${uiMatches ? "" : "text-[12px]"}`}
          >
            <colgroup>
              <col style={{ width: "5%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "12.5%" }} />
              <col style={{ width: "12.5%" }} />
              <col style={{ width: "12.5%" }} />
              <col style={{ width: "12.5%" }} />
              <col style={{ width: "12.5%" }} />
            </colgroup>
            <StickyTableFooter columns={footerColumns} />
          </table>

        </div>
        {transaction_arr?.length == 0 ? <Not_found_comp /> : <></>}
        {/* <div
          className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
          style={{
            position: "fixed",
            bottom: "0px",
            right: "16px",
            width: "80.3%",
          }}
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
        </div> */}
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
              <div className="grid grid-cols-2 gap-4 ">
                <DatePicker
                  // defaultValue={new Date()}
                  value={display_from_date}

                  onChange={(e) => {
                    // const adjustedDate = moment(e).startOf('day').toDate();
                    // setstart_date(adjustedDate);
                    const adjustedDate = moment(e).add(1, "days").toDate();
                    setdisplay_from_date(e);
                    setstart_date(adjustedDate);
                  }}
                  size="sm"
                  // className="w-[130px]"
                  placeholder="Start date"
                  clearable={false}

                />

                <DatePicker
                  // defaultValue={new Date()}
                  value={display_end_date}
                  onChange={(e) => {
                    // const adjustedDate = moment(e).startOf('day').toDate();
                    const adjustedDate = moment(e).add(1, "days").toDate();
                    setdisplay_end_date(e);

                    setend_date(adjustedDate);
                  }}
                  size="sm"
                  // className="w-[130px]"
                  placeholder="End date"
                  clearable={false}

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
                  title_maxLength={30}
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
            </div>
          </div>
        ))
      }
    </>
  );
};

export default Fee_transaction_rct;