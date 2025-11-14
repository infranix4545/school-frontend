// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//   get_class_header_names_api,
//   get_fee_collection_chart_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import {
//   Dropdown,
//   InputGroup,
//   Select,
//   Spinner,
//   Tooltip,
// } from "components/ui";
// import { useDispatch, useSelector } from "react-redux";
// import "./DDL_css.css";
// import DDL from "utilities/DDL";
// import { month_options } from "utilities/GetMonths";
// import Fee_collection_chart_comp from "./Print_Comps/Fee_collection_comp";
// import { HiDownload, HiOutlineFilter } from "react-icons/hi";
// import { borderColors } from "utilities/color";
// import Papa from "papaparse";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import NavHeading from "utilities/NavHeading";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { check_permission, EXCEL, getPermissionsByPath, PDF, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { useLocation } from "react-router-dom";
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";

// const Fee_collection_chart = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const [fee_arr, setfee_arr] = useState({});
//   // const [start_date, setstart_date] = useState(new Date())
//   // const [end_date, setend_date] = useState(new Date());
//   const { user } = useSelector((state) => state?.auth);
//   const store = useSelector((state) => state?.base?.session_list);
//   // console.log("store", store);

//   const store_data = useSelector(
//     (state) => state?.base?.class_data?.school_details
//   );
//   // console.log("session_from", store_data?.session_from);
//   // console.log("session_to", store_data?.session_to);

//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};


//   const db_name = parsed_user_data.db_name;
//   const dispatch = useDispatch();
//   const [class_id, setclass_id] = useState(0);
//   const [section_id, setsection_id] = useState(0);
  // const [classes, setclasses] = useState([]);
//   const [sections, setsections] = useState([]);
//   const [class_name, setclass_name] = useState("");
//   const [section_name, setsection_name] = useState("");
//   const [section_list, setsection_list] = useState([]);
//   const [content_display, setcontent_display] = useState("none");
//   const [print_comp, setprint_comp] = useState(false);
//   const [print_fee_arr, setprint_fee_arr] = useState([]);
//   const [selected_month_list, setselected_month_list] = useState([]);
//   const selectMonth = (e) => {
//     console.log(e);
//   };
//   const [raw_data, setraw_data] = useState([]);
//   const [header_options, setheader_options] = useState([]);
//   const [selected_header, setselected_header] = useState([]);
//   const startMonth = useSelector(
//     (state) => state.base.session_list.session_start
//   );
//   const [loader, setloader] = useState(false);

//   function transformData(
//     res,
//     selected_month_list,
//     selected_header,
//     month_options,
//     startMonth
//   ) {
//     const transformedData = {
//       th: ["Month"],
//       td: [],
//     };

//     const monthTotals = {};
//     const dynamicFines = {};
//     const dynamicBalances = {};

//     res.data.result.forEach((item) => {
//       const month = new Date(item.createdAt).getMonth() + 1;
//       const feeHeadName = item.fee_head_name;
//       const amount = parseInt(item.adjusted_amount);

//       if (!transformedData.th.includes(feeHeadName)) {
//         transformedData.th.push(feeHeadName);
//       }

//       if (!monthTotals[month]) {
//         monthTotals[month] = {};
//       }

//       if (!monthTotals[month][feeHeadName]) {
//         monthTotals[month][feeHeadName] = 0;
//       }

//       monthTotals[month][feeHeadName] += amount;
//       monthTotals[month]["Fee Balance"] = parseInt(item.total_balance);

//       // Check for dynamic "Fine" and "Fee Balance" fee_head_names
//       if (feeHeadName.includes("Fine")) {
//         dynamicFines[month] = parseInt(dynamicFines[month] || 0) + amount;
//       }

//       if (feeHeadName.includes("Fee Balance")) {
//         dynamicBalances[month] = parseInt(dynamicBalances[month] || 0) + amount;
//       }
//     });

//     const modifiedData = {};

//     for (const key in monthTotals) {
//       const modifiedEntry = {};
//       for (const subKey in monthTotals[key]) {
//         let category = subKey;

//         // Combine "Fine - fd" and "Fine - fgd" into "Fine"
//         if (subKey.startsWith("Fine")) {
//           category = "Fine";
//         }

//         // Combine "Fee Balance - 11" and "Fee Balance - 12" into "Fee Balance"
//         if (subKey.startsWith("Fee Balance")) {
//           category = "Fee Balance";
//         }
//         modifiedEntry[category] =
//           parseInt(modifiedEntry[category] || 0) +
//           parseInt(monthTotals[key][subKey]);
//       }
//       if (
//         selected_month_list.length > 0
//           ? selected_month_list.includes(parseInt(key))
//           : true
//       ) {
//         modifiedData[key] = modifiedEntry;
//       }
//     }

//     const feeCategories = new Set();
//     for (const gradeData of Object.values(modifiedData)) {
//       for (const category in gradeData) {
//         if (
//           selected_header.length > 0 ? selected_header.includes(category) : true
//         ) {
//           feeCategories.add(category);
//         }
//       }
//     }

//     const sortedFeeCategories = ["Month", ...[...feeCategories].sort()];

//     const new_transformedData = {
//       th: sortedFeeCategories,
//       td: [],
//     };

//     for (const month in modifiedData) {
//       const gradeData = modifiedData[month];
//       const row = [month_options[parseInt(month, 10) - 1]?.label];
//       for (const category of sortedFeeCategories) {
//         if (category !== "Month") {
//           row.push(gradeData[category] || 0);
//         }
//       }
//       new_transformedData.td.push(row);
//     }

//     let startIndex = new_transformedData.td.findIndex(
//       (item) => item[0] === startMonth
//     );

//     let reorderedData = new_transformedData.td
//       .slice(startIndex)
//       .concat(new_transformedData.td.slice(0, startIndex));
//     const final_transformedData = {
//       th: new_transformedData.th,
//       td: reorderedData.map((li) => {
//         return [
//           ...li,
//           li.slice(1).reduce((acc, value) => acc + parseInt(value), 0),
//         ];
//       }),
//     };

//     return final_transformedData;
//   }
//   const [ss, setss] = useState([]);
//   const [headWiseCollection, setHeadWiseCollection] = useState([]);
//   const sortObjectKeys = (obj) => {
//     return Object.keys(obj)
//       .sort() // Sort keys alphabetically
//       .reduce((acc, key) => {
//         acc[key] = obj[key]; // Rebuild sorted object
//         return acc;
//       }, {});
//   };

//   const get_fee_collection_chart = (print, param) => {
//     get_fee_collection_chart_api({
//       // start_date, end_date
//       // print: print,
//       // header: param,
//       class_id,
//       section_id,
//       classes,
//       sections,
//       specific_month: selected_month_list,
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           if (res.data.result?.length != 0) {
//             if (print) {
//               const headers = Object.keys(res.data.result[0]);
//               // const numericHeaders = headers.filter(
//               //   (header) => header !== "month1"
//               // );
//               // const updatedHeaders = ["Month", ...numericHeaders, "Total"];
//               // const getMonthName = (monthNumber) => {
//               //   const date = new Date(0);
//               //   date.setUTCMonth(monthNumber - 1); // Month numbers are 1-based
//               //   return date.toLocaleString("default", { month: "short" });
//               // };

//               // const rows = res.data.result.map((row) => {
//               //   const monthNumber = parseInt(row.month1, 10);
//               //   const monthName = getMonthName(monthNumber);
//               //   const rowValues = numericHeaders.map(
//               //     (header) => parseFloat(row[header]) || 0
//               //   );
//               //   const rowTotal = rowValues.reduce(
//               //     (sum, value) => sum + value,
//               //     0
//               //   );
//               //   return [monthName, ...rowValues, rowTotal];
//               // });
//               // const totalRow = [
//               //   "Total",
//               //   ...numericHeaders.map((header) =>
//               //     res.data.result.reduce(
//               //       (sum, row) => sum + parseFloat(row[header]) || 0,
//               //       0
//               //     )
//               //   ),
//               // ];
//               // const grandTotal = rows.reduce(
//               //   (sum, row) => sum + row[row.length - 1],
//               //   0
//               // );
//               // totalRow.push(grandTotal);
//               const compositeHeader = headers.find(h => h.includes('~'));
//               const compositeParts = compositeHeader ? compositeHeader.split('~') : [];
//               const numericHeaders = headers
//                 .filter(h => h !== 'month1')
//                 .flatMap(h => (h === compositeHeader ? compositeParts : [h]));
//               const updatedHeaders = ['Month', ...numericHeaders, 'Total'];

//               // 2. Which headers deduct from the grand-total?
//               const deductionHeaders = ['Rebate', 'Exemption', 'Balance'];

//               // 3. Month helper & sort
//               const getMonthName = m => {
//                 const d = new Date(0);
//                 d.setUTCMonth(m - 1);
//                 return d.toLocaleString('default', { month: 'short' });
//               };
//               const sessionMonth = store?.session_start ?? 4;
//               const sortedResult = res.data.result.slice().sort((a, b) => {
//                 const ao = (parseInt(a.month1) - sessionMonth + 12) % 12;
//                 const bo = (parseInt(b.month1) - sessionMonth + 12) % 12;
//                 return ao - bo;
//               });

//               // 4. Build rows
//               const rows = sortedResult.map(row => {
//                 const monthName = getMonthName(+row.month1);

//                 // build a map and split composite field if present
//                 const map = { ...row };
//                 if (compositeHeader) {
//                   const parts = (row[compositeHeader] || '').split('~');
//                   compositeParts.forEach((part, idx) => {
//                     map[part] = parseFloat(parts[idx]) || 0;
//                   });
//                 }

//                 // collect values for each header
//                 const vals = numericHeaders.map(h => parseFloat(map[h]) || 0);

//                 // rowTotal = sum non-deductions minus deductions
//                 const rowTotal = numericHeaders.reduce((sum, hdr, i) => {
//                   const v = vals[i];
//                   return sum + (deductionHeaders.includes(hdr) ? -v : v);
//                 }, 0);

//                 return [monthName, ...vals, rowTotal];
//               });

//               // 5. Compute column totals
//               const colTotals = numericHeaders.map(hdr =>
//                 sortedResult.reduce((sum, row) => {
//                   let v;
//                   if (hdr === compositeParts[0] || hdr === compositeParts[1] || hdr === compositeParts[2]) {
//                     // already parsed into map
//                     const parts = (row[compositeHeader] || '').split('~');
//                     const idx = compositeParts.indexOf(hdr);
//                     v = parseFloat(parts[idx]) || 0;
//                   } else {
//                     v = parseFloat(row[hdr]) || 0;
//                   }
//                   return sum + v;
//                 }, 0)
//               );

//               // 6. Build totalRow
//               const totalRow = ['Total', ...colTotals];

//               // 7. Compute grand-total by subtracting deduction headers
//               const grandTotal = numericHeaders.reduce((sum, hdr, i) =>
//                 sum + (deductionHeaders.includes(hdr) ? -colTotals[i] : colTotals[i]),
//                 0);

//               totalRow.push(grandTotal);
//               setprint_fee_arr({
//                 header: updatedHeaders,
//                 result: [...rows, totalRow],
//               });
//               create_pdf();
//             } else {

//               const headers = Object.keys(res.data.result[0]);

//               setheader_options(res.data.header);

//               const compositeHeader = headers.find(h => h.includes('~'));
//               const compositeParts = compositeHeader ? compositeHeader.split('~') : [];
//               const numericHeaders = headers
//                 .filter(h => h !== 'month1')
//                 .flatMap(h => (h === compositeHeader ? compositeParts : [h]));
//               const updatedHeaders = ['Month', ...numericHeaders, 'Total'];

//               // 2. Which headers deduct from the grand-total?
//               const deductionHeaders = ['Rebate', 'Exemption', 'Balance'];
//               const deductionOptions = deductionHeaders?.map(h => ({
//                 label: h,
//                 value: h,
//               }));

//               // Combine existing headers with deduction options
//               const allHeaderOptions = [
//                 ...(res.data.header || []),
//                 ...deductionOptions,
//               ];

//               setheader_options(allHeaderOptions);
//               // 3. Month helper & sort
//               const getMonthName = m => {
//                 const d = new Date(0);
//                 d.setUTCMonth(m - 1);
//                 return d.toLocaleString('default', { month: 'short' });
//               };
//               const sessionMonth = store?.session_start ?? 4;
//               const sortedResult = res.data.result.slice().sort((a, b) => {
//                 const ao = (parseInt(a.month1) - sessionMonth + 12) % 12;
//                 const bo = (parseInt(b.month1) - sessionMonth + 12) % 12;
//                 return ao - bo;
//               });

//               // 4. Build rows
//               const rows = sortedResult.map(row => {
//                 const monthName = getMonthName(+row.month1);

//                 // build a map and split composite field if present
//                 const map = { ...row };
//                 if (compositeHeader) {
//                   const parts = (row[compositeHeader] || '').split('~');
//                   compositeParts.forEach((part, idx) => {
//                     map[part] = parseFloat(parts[idx]) || 0;
//                   });
//                 }

//                 // collect values for each header
//                 const vals = numericHeaders.map(h => parseFloat(map[h]) || 0);

//                 // rowTotal = sum non-deductions minus deductions
//                 const rowTotal = numericHeaders.reduce((sum, hdr, i) => {
//                   const v = vals[i];
//                   return sum + (deductionHeaders.includes(hdr) ? -v : v);
//                 }, 0);

//                 return [monthName, ...vals, rowTotal];
//               });

//               // 5. Compute column totals
//               const colTotals = numericHeaders.map(hdr =>
//                 sortedResult.reduce((sum, row) => {
//                   let v;
//                   if (hdr === compositeParts[0] || hdr === compositeParts[1] || hdr === compositeParts[2]) {
//                     // already parsed into map
//                     const parts = (row[compositeHeader] || '').split('~');
//                     const idx = compositeParts.indexOf(hdr);
//                     v = parseFloat(parts[idx]) || 0;
//                   } else {
//                     v = parseFloat(row[hdr]) || 0;
//                   }
//                   return sum + v;
//                 }, 0)
//               );

//               // 6. Build totalRow
//               const totalRow = ['Total', ...colTotals];

//               // 7. Compute grand-total by subtracting deduction headers
//               const grandTotal = numericHeaders.reduce((sum, hdr, i) =>
//                 sum + (deductionHeaders.includes(hdr) ? -colTotals[i] : colTotals[i]),
//                 0);

//               totalRow.push(grandTotal);

//               // 8. Commit to state
//               setHeadWiseCollection({
//                 header: updatedHeaders,
//                 result: [...rows, totalRow],
//               });


//             }
//           } else {
//             // OpenNotification("danger", "No data found");
//             setHeadWiseCollection({
//               header: [],
//               result: [],
//             });
//           }
//         } else {
//           OpenNotification("danger", "Some error occurred!");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const generatepdf = useReactToPrint({
//     documentTitle: "",
//     content: () => ref_p.current,
//   });

//   const create_pdf = () => {
//     setTimeout(() => {
//       generatepdf();
//     }, 200);
//   };
//   const removeDuplicates = (data) => {
//     return data.filter((item, index, self) =>
//       index === self.findIndex((t) => t.label === item.label)
//     );
//   };
//   useEffect(() => {
//     if (classes.length > 0) {
//       // console.log();
//       const section_data = class_data
//         .filter((item) => {
//           return classes.includes(item.id);
//         })
//         .map((item) => {
//           return item.class_sections_tables.map((item) => {
//             return {
//               label: item.section,
//               value: item.id,
//             };
//           });
//         })[0];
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

//   // Close the dropdown if the user clicks outside of it
//   window.onclick = function (event) {
//     var dropdown = document.querySelector(".dropdown");
//     if (
//       dropdown &&
//       event.target != dropdown &&
//       !dropdown.contains(event.target)
//     ) {
//       // document.getElementById("dropdownContent").style.display = "none";
//       setcontent_display("none");
//     }
//   };

//   const get_class_header_names = (c_id) => {
//     get_class_header_names_api({ classes: c_id || null })
//       .then(async (res) => {
//         const new_resp = res.data.map((el) => {
//           if (el.fee_header.includes("Fee Balance")) {
//             return {
//               label: "Fee Balance",
//               value: "Fee Balance",
//             };
//           }
//           if (el.fee_header.includes("Fine")) {
//             return {
//               label: "Fine",
//               value: "Fine",
//             };
//           } else {
//             return {
//               label: el.fee_header,
//               value: el.fee_header,
//             };
//           }
//         });

//         const unique_resp = removeDuplicates(new_resp); // This will now maintain order        
//         setheader_options(unique_resp);
//         await get_fee_collection_chart(
//           null,
//           unique_resp?.map((item) => item?.value)
//         );
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       setloader(true);
//       try {
//         await get_fee_collection_chart(

//         );
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setloader(false);
//       }
//     };

//     fetchData();
//   }, []);
//   useEffect(() => {
//     const fetchData = async () => {
//       setloader(true);
//       try {
//         if (header_options?.length != 0) {
//           await get_fee_collection_chart(
//             null,
//             selected_header?.length != 0
//               ? selected_header
//               : header_options?.map((item) => item?.value)
//           );
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setloader(false);
//       }
//     };

//     fetchData();
//   }, [classes, sections]);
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
//   const downloadXLS = (arr) => {
//     if (arr.length != 0 && arr?.result?.length != 0) {
//       const key_array =
//         arr?.header &&
//         arr?.header?.length > 0 &&
//         arr?.header.map((el, index) => {
//           return el;
//         });
//       const xl_data =
//         arr?.result &&
//         arr?.result?.length > 0 &&
//         arr?.result.map((li) =>
//           li.map((el, index) => {
//             return el;
//           })
//         );

//       const dataArray = [key_array, ...xl_data];
//       const csv = Papa.unparse(dataArray);

//       const blob = new Blob([csv], { type: "text/csv" });
//       const url = URL.createObjectURL(blob);

//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "Headwise_Collection.csv";
//       document.body.appendChild(a);
//       a.click();
//       document.body.removeChild(a);
//       URL.revokeObjectURL(url);
//     }
//   };
//   // const filterDataByHeader = (selectedHeader, data) => {
//   //   if (!data || !data.header || !data.result) {
//   //     console.error("Invalid data structure:", data);
//   //     return;
//   //   }

//   //   const { header, result } = data;

//   //   // Find the index of the selected header in the header array
//   //   const selectedIndex = header?.indexOf(selectedHeader);
//   //   if (selectedIndex === -1) {
//   //     console.error("Header not found:", selectedHeader);
//   //     return;
//   //   }

//   //   // Extract only the "Month" column and the selected header data
//   //   const filteredResult = result?.map((row) => [row[0], row[selectedIndex]]);

//   //   // Update the state with the filtered data
//   //   setHeadWiseCollection({
//   //     header: ["Month", selectedHeader], // Keep only Month and the selected column
//   //     result: filteredResult,
//   //   });
//   // };

//   // Check if data exists before calling the function



//   // Example usage: Show only "Economics" data
//   const filterDataByHeader = (selected_month_list, selectedHeaders, data) => {
//     if (!data || !data.header || !data.result) {
//       console.error("Invalid data structure:", data);
//       return;
//     }

//     const { header, result } = data;

//     const hasTotalColumn = header.includes("Total");
//     const totalColumnIndex = header.indexOf("Total");

//     // 1. Filter rows: keep only selected months and always include "Total" row
//     const filteredRows = selected_month_list?.length
//       ? result.filter(row => {
//         const month = row[0];
//         return month === "Total" || selected_month_list.includes(getMonthIndex(month));
//       })
//       : result;

//     // 2. Handle header selection
//     let headersToUse = selectedHeaders?.length ? selectedHeaders : header.slice(1); // skip "Month" at index 0
//     const alwaysInclude = ["Month"];
//     if (hasTotalColumn && !headersToUse.includes("Total")) {
//       headersToUse.push("Total");
//     }

//     const finalHeaderNames = [...new Set([...alwaysInclude, ...headersToUse])];
//     const selectedIndexes = finalHeaderNames
//       .map(h => header.indexOf(h))
//       .filter(i => i !== -1);

//     if (selectedIndexes.length <= 1) {
//       console.error("No valid headers found:", selectedHeaders);
//       return;
//     }

//     // 3. Separate data rows and total row
//     const dataRows = filteredRows.filter(row => row[0] !== "Total");

//     // 4. Recalculate Total row
//     const recalculatedTotalRow = [];
//     for (let i = 0; i < header.length; i++) {
//       if (i === 0) {
//         recalculatedTotalRow[i] = "Total";
//         continue;
//       }

//       const sum = dataRows.reduce((acc, row) => {
//         const val = parseFloat(row[i]);
//         return acc + (isNaN(val) ? 0 : val);
//       }, 0);

//       recalculatedTotalRow[i] = Number.isFinite(sum) ? sum : "";
//     }

//     // 5. Extract only selected columns from rows
//     const finalResult = dataRows.map(row => selectedIndexes.map(i => row[i]));

//     // 6. Add recalculated total row
//     const selectedTotalRow = selectedIndexes.map(i => recalculatedTotalRow[i]);
//     finalResult.push(selectedTotalRow);

//     // 7. Prepare selected headers
//     const finalHeaders = selectedIndexes.map(i => header[i]);

//     return {
//       header: finalHeaders,
//       result: finalResult,
//     };
//   };




//   // Helper function to map month names to their indices (1-based)
//   const getMonthIndex = (month) => {
//     const monthMap = {
//       "Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4,
//       "May": 5, "Jun": 6, "Jul": 7, "Aug": 8,
//       "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12,
//       "Total": 13 // Treat "Total" separately if needed
//     };
//     return monthMap[month] || null;
//   };


//   // console.log("selected_month_list", selected_month_list);

//   const data = headWiseCollection

//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);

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
//         <Fee_collection_chart_comp
//           ref_p={ref_p}
//           // raw_data={header_options}
//           fee_arr={filterDataByHeader(selected_month_list, selected_header, data)}
//           classes={classes}
//           class_names={class_options.filter((li) => {
//             return classes.includes(li.value);
//           })}
//           section_names={section_list.filter((li) => {
//             return sections.includes(li.value);
//           })}
//         />
//       )}
//       <NavHeading heading={"Head-wise Collection"} />
//       <div className="flex w-full justify-between items-center bg-white px-2 py-2 border-b mb-2">
//         <span style={{ fontSize: "20px" }}>
//           Records{" "}
//           {headWiseCollection?.result &&
//             filterDataByHeader(selected_month_list, selected_header, data)?.result?.length - 1 > 0
//             ? "(" + parseInt(filterDataByHeader(selected_month_list, selected_header, data)?.result?.length - 1) + ")"
//             : "(0)"}
//         </span>
//         {/* <div className="flex items-center gap-4">
//           <InputGroup size="sm" className="gap-2">
//             <DDL
//               className={"w-[180px]"}
//               selected_arr={classes}
//               defaultTitle={"Classes"}
//               options={class_options}
//               title={class_options
//                 .filter((li) => {
//                   return classes.includes(parseInt(li.value));
//                 })
//                 .map((li) => {
//                   return li.label;
//                 })
//                 .toString()}
//               title_maxLength={16}
//               checkall={(el) => {
//                 setclasses(el);
//               }}
//               select_item={(el, status) => {
//                 setclasses([...classes, parseInt(el.value)]);
//               }}
//               remove_item={(el, status) => {
//                 // setclasses([...classes, el.value]);
//                 setclasses(
//                   classes.filter((li) => {
//                     return li != parseInt(el.value);
//                   })
//                 );
//               }}
//               prefix="classes"
//             />
//             <DDL
//               disabled={classes?.length !== 1}

//               className={"w-[100px]"}
//               selected_arr={sections}
//               defaultTitle={"Sections"}
//               options={section_list}
//               title={section_list
//                 .filter((li) => {
//                   return sections.includes(parseInt(li.value));
//                 })
//                 .map((li) => {
//                   return li.label;
//                 })
//                 .toString()}
//               title_maxLength={16}
//               checkall={(el) => {
//                 setsections(el);
//               }}
//               select_item={(el, status) => {
//                 setsections([...sections, parseInt(el.value)]);
//               }}
//               remove_item={(el, status) => {
//                 // setsections([...sections, el.value]);
//                 setsections(
//                   sections.filter((li) => {
//                     return li != parseInt(el.value);
//                   })
//                 );
//               }}
//               prefix="sections"
//             />
//           </InputGroup>
//           <div
//             style={{
//               width: "400px",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               gap: 4,
//             }}
//           >
//             <DDL
//               className={"w-[50%]"}
//               selected_arr={selected_month_list}
//               defaultTitle={"Select Months"}
//               options={month_options}
//               title={month_options
//                 .filter((li) => {
//                   return selected_month_list.includes(parseInt(li.value));
//                 })
//                 .map((li) => {
//                   return li.label;
//                 })
//                 .toString()}
//               title_maxLength={16}
//               checkall={(el) => {
//                 setselected_month_list(el);
//               }}
//               select_item={(el, status) => {
//                 setselected_month_list([
//                   ...selected_month_list,
//                   parseInt(el.value),
//                 ]);
//               }}
//               remove_item={(el, status) => {
//                 // setclasses([...classes, el.value]);
//                 setselected_month_list(
//                   selected_month_list.filter((li) => {
//                     return li != parseInt(el.value);
//                   })
//                 );
//               }}
//               prefix="months"
//             />
//             <DDL
//               className={"w-[50%]"}
//               selected_arr={selected_header}
//               defaultTitle={"Select Headers"}
//               options={header_options}
//               title={
//                 selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
//                   ? "Select Headers"
//                   : header_options
//                     .filter((li) => selected_header.includes(li.value?.toString()))
//                     .map((li) => li.label)
//                     .toString()
//               }
//               title_maxLength={16}
//               checkall={(el) => {
//                 setselected_header(el.map((x) => x?.toString()));
//               }}
//               select_item={(el, status) => {
//                 setselected_header([...selected_header, el.value?.toString()]);
//               }}
//               remove_item={(el, status) => {
//                 setselected_header(
//                   selected_header.filter((li) => li !== el.value?.toString())
//                 );
//               }}
//               prefix={"header_list"}
//             />

//           </div>
//           {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//             <Dropdown
//               disabled={headWiseCollection?.header?.length === 0}
//               placement="middle-end-top"
//               renderTitle={renderToggle}
//             >
//               {check_permission(permissions, EXCEL) && (
//                 <Dropdown.Item
//                   onClick={() => {
//                     downloadXLS(headWiseCollection);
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
//         <div className="flex items-center gap-4">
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

//                 <InputGroup size="sm" className="gap-2">
//                   <DDL
//                     className={"w-[180px]"}
//                     selected_arr={classes}
//                     defaultTitle={"Classes"}
//                     options={class_options}
//                     title={class_options
//                       .filter((li) => {
//                         return classes.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setclasses(el);
//                     }}
//                     select_item={(el, status) => {
//                       setclasses([...classes, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setclasses(
//                         classes.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="classes"
//                   />
//                   <DDL
//                     disabled={classes?.length !== 1}

//                     className={"w-[100px]"}
//                     selected_arr={sections}
//                     defaultTitle={"Sections"}
//                     options={section_list}
//                     title={section_list
//                       .filter((li) => {
//                         return sections.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setsections(el);
//                     }}
//                     select_item={(el, status) => {
//                       setsections([...sections, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setsections([...sections, el.value]);
//                       setsections(
//                         sections.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="sections"
//                   />
//                 </InputGroup>
//                 <div
//                   style={{
//                     width: "400px",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     gap: 4,
//                   }}
//                 >
//                   <DDL
//                     className={"w-[50%]"}
//                     selected_arr={selected_month_list}
//                     defaultTitle={"Select Months"}
//                     options={month_options}
//                     title={month_options
//                       .filter((li) => {
//                         return selected_month_list.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_month_list(el);
//                     }}
//                     select_item={(el, status) => {
//                       setselected_month_list([
//                         ...selected_month_list,
//                         parseInt(el.value),
//                       ]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setselected_month_list(
//                         selected_month_list.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="months"
//                   />
//                   <DDL
//                     className={"w-[50%]"}
//                     selected_arr={selected_header}
//                     defaultTitle={"Select Headers"}
//                     options={header_options}
//                     title={
//                       selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
//                         ? "Select Headers"
//                         : header_options
//                           .filter((li) => selected_header.includes(li.value?.toString()))
//                           .map((li) => li.label)
//                           .toString()
//                     }
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_header(el.map((x) => x?.toString()));
//                     }}
//                     select_item={(el, status) => {
//                       setselected_header([...selected_header, el.value?.toString()]);
//                     }}
//                     remove_item={(el, status) => {
//                       setselected_header(
//                         selected_header.filter((li) => li !== el.value?.toString())
//                       );
//                     }}
//                     prefix={"header_list"}
//                   />

//                 </div>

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
//                 disabled={headWiseCollection?.header?.length === 0}
//                 placement="middle-end-top"
//                 renderTitle={renderToggle}
//               >
//                 {check_permission(permissions, EXCEL) && (
//                   <Dropdown.Item
//                     onClick={() => {
//                       downloadXLS(headWiseCollection);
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
//       <div className="w-full px-2">
//         {/* */}

//         {loader ? (
//           <div className="flex flex-1 justify-center items-center">
//             <Spinner size={40} indicator={ImSpinner9} />
//           </div>
//         ) : (
//           <>
//             {filterDataByHeader(selected_month_list, selected_header, data)?.header &&
//               filterDataByHeader(selected_month_list, selected_header, data)?.header?.length == 0 ? (
//               <Not_found_comp />
//             ) : (
//               <>
//                 <div style={{ overflowX: "auto", maxWidth: "100%" }}>
//                   <table style={{ width: "100%" }}>
//                     <thead>
//                       <tr style={{ backgroundColor: "#F9FAFC" }}>
//                         {filterDataByHeader(selected_month_list, selected_header, data)?.header &&
//                           filterDataByHeader(selected_month_list, selected_header, data)?.header?.length > 0 &&
//                           filterDataByHeader(selected_month_list, selected_header, data)?.header?.map((el, index) => {
//                             return (
//                               <th
//                                 key={index}
//                                 className="py-2"
//                                 style={
//                                   index > 0
//                                     ? { textAlign: "end", paddingRight: "20px" }
//                                     : { textAlign: "center" }
//                                 }
//                               >
//                                 {el?.replaceAll("Fee","")}
//                               </th>
//                             );
//                           })}
//                       </tr>
//                     </thead>
//                     <tbody className="border-b bg-white">
//                       {filterDataByHeader(selected_month_list, selected_header, data)?.result &&
//                         filterDataByHeader(selected_month_list, selected_header, data)?.result?.length > 0 &&
//                         filterDataByHeader(selected_month_list, selected_header, data)?.result.map((li, rowIndex) => {
//                           const isLastRow =
//                             rowIndex === filterDataByHeader(selected_month_list, selected_header, data)?.result.length - 1; // Check if it's the last row
//                           return (
//                             <tr
//                               key={rowIndex}
//                               className={`border-b ${isLastRow ? "font-bold" : ""}`}
//                             >
//                               {li.map((el, index) => {
//                                 return (
//                                   <td
//                                     key={index}
//                                     className="py-2"
//                                     style={
//                                       index > 0
//                                         ? {
//                                           textAlign: "end",
//                                           paddingRight: "20px",
//                                         }
//                                         : { textAlign: "center", background: "#f9fafc", fontWeight: "bold" }
//                                     }
//                                   >
//                                     {index === 0 ? el : Get_rounded_num_inr(el)}
//                                   </td>
//                                 );
//                               })}
//                             </tr>
//                           );
//                         })}
//                     </tbody>
//                   </table>
//                 </div>

//               </>
//             )}
//           </>
//         )}
//         {/* <table style={{ width: "100%" }}>
//     <thead>
//       <tr style={{ backgroundColor: "#F9FAFC" }}>
//         {ss.length > 0 && tableHeaders(ss[0], selected_month_list, selected_header, month_options, startMonth)}
//       </tr>
//     </thead>
//     <tbody className='border-b bg-white'>
//       {ss.map((item) => (
//         tableRows(item, selected_month_list, selected_header, month_options, startMonth)
//       ))}
//     </tbody>
//   </table> */}
//         {/* <table style={{ width: "100%" }}>
//           {ss.map((item)=>{
//     return(
//         <>
//                 <thead>
//                         <tr style={{
//                             backgroundColor: "#F9FAFC"
//                         }}>
//                             {
//                              transformData(item,selected_month_list,selected_header,month_options,startMonth)    
//                              ?.th && transformData(item,selected_month_list,selected_header,month_options,startMonth)?.th?.length > 0 &&
//                              transformData(item,selected_month_list,selected_header,month_options,startMonth)?.th.map((el, index) => {
//                                     return (
//                                         <th className='py-2' style={index > 0 ? { textAlign: "end", paddingRight: "20px" } : { textAlign: "center" }}>
//                                             {el}
//                                         </th>
//                                     )
//                                 })
//                             }
//                             <th style={{ textAlign: "end", paddingRight: "20px" }}>{'Total'}</th>
//                         </tr>
//                     </thead>
//                     <tbody className='border-b bg-white'>
//                         {
//                             transformData(item,selected_month_list,selected_header,month_options,startMonth)?.td && transformData(item,selected_month_list,selected_header,month_options,startMonth)?.td?.length > 0 &&
//                             transformData(item,selected_month_list,selected_header,month_options,startMonth)?.td.map((li) => {
//                                 return (
//                                     <tr className='border-b' style={{ color: "#000" }}>
//                                         {
//                                             li.map((el, index) => {
//                                                 return (
//                                                     <td className='py-2' style={index > 0 ? { textAlign: "end", paddingRight: "20px" } : { textAlign: "center" }}>
//                                                         {index == 0 ? el : parseFloat(el).toFixed(2)}
//                                                     </td>
//                                                 )
//                                             })
//                                         }
//                                     </tr>
//                                 )
//                             })
//                         }
//                     </tbody>
//         </>
//     )
// })}     
// </table> */}
//       </div>
//       {/* <div
//                 style={{ position: "fixed", bottom: "0px" }}
//                 className='w-full flex items-center gap-2 bg-white border-t p-2 overflow-x-auto'>
//                 {
//                     class_options.filter((li) => { return classes.includes(parseInt(li.value)) }).map((li) => { return li.label }).length > 0 &&
//                     class_options.filter((li) => { return classes.includes(parseInt(li.value)) }).map((li) => { return li.label }).map((li) => {
//                         return (
//                             <div className={'p-2 cursor-pointer ' +
//                                 (li.value == class_id ? 'bg-[#f5f5fB]' : ' hover:underline ')}
//                                 onClick={() => {
//                                     // setclass_id(li.value);
//                                 }}
//                             >
//                                 {li}
//                             </div>
//                         )
//                     })
//                 }
//             </div> */}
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
//                 <InputGroup size="sm" className="gap-2 grid grid-cols-1">
//                   <DDL
//                     // className={"w-[180px]"}
//                     selected_arr={classes}
//                     defaultTitle={"Classes"}
//                     options={class_options}
//                     title={class_options
//                       .filter((li) => {
//                         return classes.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setclasses(el);
//                     }}
//                     select_item={(el, status) => {
//                       setclasses([...classes, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setclasses(
//                         classes.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="classes"
//                   />
//                   <DDL
//                     disabled={classes?.length !== 1}

//                     // className={"w-[100px]"}
//                     selected_arr={sections}
//                     defaultTitle={"Sections"}
//                     options={section_list}
//                     title={section_list
//                       .filter((li) => {
//                         return sections.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setsections(el);
//                     }}
//                     select_item={(el, status) => {
//                       setsections([...sections, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setsections([...sections, el.value]);
//                       setsections(
//                         sections.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="sections"
//                   />
//                 </InputGroup>
//                 <div
//                   // style={{
//                   //   width: "400px",
//                   //   display: "flex",
//                   //   flexDirection: "column",
//                   //   justifyContent: "space-between",
//                   //   alignItems: "center",
//                   //   gap: 4,
//                   // }}
//                   className="grid grid-cols-1 gap-2"
//                 >
//                   <DDL
//                     // className={"w-[100%]"}
//                     selected_arr={selected_month_list}
//                     defaultTitle={"Select Months"}
//                     options={month_options}
//                     title={month_options
//                       .filter((li) => {
//                         return selected_month_list.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_month_list(el);
//                     }}
//                     select_item={(el, status) => {
//                       setselected_month_list([
//                         ...selected_month_list,
//                         parseInt(el.value),
//                       ]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setselected_month_list(
//                         selected_month_list.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="months"
//                   />
//                   <DDL
//                     // className={"w-[100%]"}
//                     selected_arr={selected_header}
//                     defaultTitle={"Select Headers"}
//                     options={header_options}
//                     title={
//                       selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
//                         ? "Select Headers"
//                         : header_options
//                           .filter((li) => selected_header.includes(li.value?.toString()))
//                           .map((li) => li.label)
//                           .toString()
//                     }
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_header(el.map((x) => x?.toString()));
//                     }}
//                     select_item={(el, status) => {
//                       setselected_header([...selected_header, el.value?.toString()]);
//                     }}
//                     remove_item={(el, status) => {
//                       setselected_header(
//                         selected_header.filter((li) => li !== el.value?.toString())
//                       );
//                     }}
//                     prefix={"header_list"}
//                   />

//                 </div>
//               </div>
//             </div>
//           </div>
//         ))
//       }
//     </>
//   );
// };

// export default Fee_collection_chart;























//--------------------------------------------------


// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//   get_class_header_names_api,
//   get_fee_collection_chart_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import {
//   Dropdown,
//   InputGroup,
//   Select,
//   Spinner,
//   Tooltip,
// } from "components/ui";
// import { useDispatch, useSelector } from "react-redux";
// import "./DDL_css.css";
// import DDL from "utilities/DDL";
// import { month_options } from "utilities/GetMonths";
// import Fee_collection_chart_comp from "./Print_Comps/Fee_collection_comp";
// import { HiDownload, HiOutlineFilter } from "react-icons/hi";
// import { borderColors } from "utilities/color";
// import Papa from "papaparse";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import NavHeading from "utilities/NavHeading";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { check_permission, EXCEL, getPermissionsByPath, PDF, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { useLocation } from "react-router-dom";
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";

// const Fee_collection_chart = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const [fee_arr, setfee_arr] = useState({});
//   // const [start_date, setstart_date] = useState(new Date())
//   // const [end_date, setend_date] = useState(new Date());
//   const { user } = useSelector((state) => state?.auth);
//   const store = useSelector((state) => state?.base?.session_list);
//   // console.log("store", store);

//   const store_data = useSelector(
//     (state) => state?.base?.class_data?.school_details
//   );
//   // console.log("session_from", store_data?.session_from);
//   // console.log("session_to", store_data?.session_to);

//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};


//   const db_name = parsed_user_data.db_name;
//   const dispatch = useDispatch();
//   const [class_id, setclass_id] = useState(0);
//   const [section_id, setsection_id] = useState(0);
//   const [classes, setclasses] = useState([]);
//   const [sections, setsections] = useState([]);
//   const [class_name, setclass_name] = useState("");
//   const [section_name, setsection_name] = useState("");
//   const [section_list, setsection_list] = useState([]);
//   const [content_display, setcontent_display] = useState("none");
//   const [print_comp, setprint_comp] = useState(false);
//   const [print_fee_arr, setprint_fee_arr] = useState([]);
//   const [selected_month_list, setselected_month_list] = useState([]);
//   const selectMonth = (e) => {
//     console.log(e);
//   };
//   const [raw_data, setraw_data] = useState([]);
//   const [header_options, setheader_options] = useState([]);
//   const [selected_header, setselected_header] = useState([]);
//   const startMonth = useSelector(
//     (state) => state.base.session_list.session_start
//   );
//   const [loader, setloader] = useState(false);

//   function transformData(
//     res,
//     selected_month_list,
//     selected_header,
//     month_options,
//     startMonth
//   ) {
//     const transformedData = {
//       th: ["Month"],
//       td: [],
//     };

//     const monthTotals = {};
//     const dynamicFines = {};
//     const dynamicBalances = {};

//     res.data.result.forEach((item) => {
//       const month = new Date(item.createdAt).getMonth() + 1;
//       const feeHeadName = item.fee_head_name;
//       const amount = parseInt(item.adjusted_amount);

//       if (!transformedData.th.includes(feeHeadName)) {
//         transformedData.th.push(feeHeadName);
//       }

//       if (!monthTotals[month]) {
//         monthTotals[month] = {};
//       }

//       if (!monthTotals[month][feeHeadName]) {
//         monthTotals[month][feeHeadName] = 0;
//       }

//       monthTotals[month][feeHeadName] += amount;
//       monthTotals[month]["Fee Balance"] = parseInt(item.total_balance);

//       // Check for dynamic "Fine" and "Fee Balance" fee_head_names
//       if (feeHeadName.includes("Fine")) {
//         dynamicFines[month] = parseInt(dynamicFines[month] || 0) + amount;
//       }

//       if (feeHeadName.includes("Fee Balance")) {
//         dynamicBalances[month] = parseInt(dynamicBalances[month] || 0) + amount;
//       }
//     });

//     const modifiedData = {};

//     for (const key in monthTotals) {
//       const modifiedEntry = {};
//       for (const subKey in monthTotals[key]) {
//         let category = subKey;

//         // Combine "Fine - fd" and "Fine - fgd" into "Fine"
//         if (subKey.startsWith("Fine")) {
//           category = "Fine";
//         }

//         // Combine "Fee Balance - 11" and "Fee Balance - 12" into "Fee Balance"
//         if (subKey.startsWith("Fee Balance")) {
//           category = "Fee Balance";
//         }
//         modifiedEntry[category] =
//           parseInt(modifiedEntry[category] || 0) +
//           parseInt(monthTotals[key][subKey]);
//       }
//       if (
//         selected_month_list.length > 0
//           ? selected_month_list.includes(parseInt(key))
//           : true
//       ) {
//         modifiedData[key] = modifiedEntry;
//       }
//     }

//     const feeCategories = new Set();
//     for (const gradeData of Object.values(modifiedData)) {
//       for (const category in gradeData) {
//         if (
//           selected_header.length > 0 ? selected_header.includes(category) : true
//         ) {
//           feeCategories.add(category);
//         }
//       }
//     }

//     const sortedFeeCategories = ["Month", ...[...feeCategories].sort()];

//     const new_transformedData = {
//       th: sortedFeeCategories,
//       td: [],
//     };

//     for (const month in modifiedData) {
//       const gradeData = modifiedData[month];
//       const row = [month_options[parseInt(month, 10) - 1]?.label];
//       for (const category of sortedFeeCategories) {
//         if (category !== "Month") {
//           row.push(gradeData[category] || 0);
//         }
//       }
//       new_transformedData.td.push(row);
//     }

//     let startIndex = new_transformedData.td.findIndex(
//       (item) => item[0] === startMonth
//     );

//     let reorderedData = new_transformedData.td
//       .slice(startIndex)
//       .concat(new_transformedData.td.slice(0, startIndex));
//     const final_transformedData = {
//       th: new_transformedData.th,
//       td: reorderedData.map((li) => {
//         return [
//           ...li,
//           li.slice(1).reduce((acc, value) => acc + parseInt(value), 0),
//         ];
//       }),
//     };

//     return final_transformedData;
//   }
//   const [ss, setss] = useState([]);
//   const [headWiseCollection, setHeadWiseCollection] = useState([]);
//   const sortObjectKeys = (obj) => {
//     return Object.keys(obj)
//       .sort() // Sort keys alphabetically
//       .reduce((acc, key) => {
//         acc[key] = obj[key]; // Rebuild sorted object
//         return acc;
//       }, {});
//   };

//   const get_fee_collection_chart = (print, param) => {
//     get_fee_collection_chart_api({
//       // start_date, end_date
//       // print: print,
//       // header: param,
//       class_id,
//       section_id,
//       classes,
//       sections,
//       specific_month: selected_month_list,
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           if (res.data.result?.length != 0) {
//             if (print) {
//               const headers = Object.keys(res.data.result[0]);
//               // const numericHeaders = headers.filter(
//               //   (header) => header !== "month1"
//               // );
//               // const updatedHeaders = ["Month", ...numericHeaders, "Total"];
//               // const getMonthName = (monthNumber) => {
//               //   const date = new Date(0);
//               //   date.setUTCMonth(monthNumber - 1); // Month numbers are 1-based
//               //   return date.toLocaleString("default", { month: "short" });
//               // };

//               // const rows = res.data.result.map((row) => {
//               //   const monthNumber = parseInt(row.month1, 10);
//               //   const monthName = getMonthName(monthNumber);
//               //   const rowValues = numericHeaders.map(
//               //     (header) => parseFloat(row[header]) || 0
//               //   );
//               //   const rowTotal = rowValues.reduce(
//               //     (sum, value) => sum + value,
//               //     0
//               //   );
//               //   return [monthName, ...rowValues, rowTotal];
//               // });
//               // const totalRow = [
//               //   "Total",
//               //   ...numericHeaders.map((header) =>
//               //     res.data.result.reduce(
//               //       (sum, row) => sum + parseFloat(row[header]) || 0,
//               //       0
//               //     )
//               //   ),
//               // ];
//               // const grandTotal = rows.reduce(
//               //   (sum, row) => sum + row[row.length - 1],
//               //   0
//               // );
//               // totalRow.push(grandTotal);
//               const compositeHeader = headers.find(h => h.includes('~'));
//               const compositeParts = compositeHeader ? compositeHeader.split('~') : [];
//               const numericHeaders = headers
//                 .filter(h => h !== 'month1')
//                 .flatMap(h => (h === compositeHeader ? compositeParts : [h]));
//               const updatedHeaders = ['Month', ...numericHeaders, 'Total'];

//               // 2. Which headers deduct from the grand-total?
//               const deductionHeaders = ['Rebate', 'Exemption', 'Balance'];

//               // 3. Month helper & sort
//               const getMonthName = m => {
//                 const d = new Date(0);
//                 d.setUTCMonth(m - 1);
//                 return d.toLocaleString('default', { month: 'short' });
//               };
//               const sessionMonth = store?.session_start ?? 4;
//               const sortedResult = res.data.result.slice().sort((a, b) => {
//                 const ao = (parseInt(a.month1) - sessionMonth + 12) % 12;
//                 const bo = (parseInt(b.month1) - sessionMonth + 12) % 12;
//                 return ao - bo;
//               });

//               // 4. Build rows
//               const rows = sortedResult.map(row => {
//                 const monthName = getMonthName(+row.month1);

//                 // build a map and split composite field if present
//                 const map = { ...row };
//                 if (compositeHeader) {
//                   const parts = (row[compositeHeader] || '').split('~');
//                   compositeParts.forEach((part, idx) => {
//                     map[part] = parseFloat(parts[idx]) || 0;
//                   });
//                 }

//                 // collect values for each header
//                 const vals = numericHeaders.map(h => parseFloat(map[h]) || 0);

//                 // rowTotal = sum non-deductions minus deductions
//                 const rowTotal = numericHeaders.reduce((sum, hdr, i) => {
//                   const v = vals[i];
//                   return sum + (deductionHeaders.includes(hdr) ? -v : v);
//                 }, 0);

//                 return [monthName, ...vals, rowTotal];
//               });

//               // 5. Compute column totals
//               const colTotals = numericHeaders.map(hdr =>
//                 sortedResult.reduce((sum, row) => {
//                   let v;
//                   if (hdr === compositeParts[0] || hdr === compositeParts[1] || hdr === compositeParts[2]) {
//                     // already parsed into map
//                     const parts = (row[compositeHeader] || '').split('~');
//                     const idx = compositeParts.indexOf(hdr);
//                     v = parseFloat(parts[idx]) || 0;
//                   } else {
//                     v = parseFloat(row[hdr]) || 0;
//                   }
//                   return sum + v;
//                 }, 0)
//               );

//               // 6. Build totalRow
//               const totalRow = ['Total', ...colTotals];

//               // 7. Compute grand-total by subtracting deduction headers
//               const grandTotal = numericHeaders.reduce((sum, hdr, i) =>
//                 sum + (deductionHeaders.includes(hdr) ? -colTotals[i] : colTotals[i]),
//                 0);

//               totalRow.push(grandTotal);
//               setprint_fee_arr({
//                 header: updatedHeaders,
//                 result: [...rows, totalRow],
//               });
//               create_pdf();
//             } else {

//               const headers = Object.keys(res.data.result[0]);

//               setheader_options(res.data.header);

//               const compositeHeader = headers.find(h => h.includes('~'));
//               const compositeParts = compositeHeader ? compositeHeader.split('~') : [];
//               const numericHeaders = headers
//                 .filter(h => h !== 'month1')
//                 .flatMap(h => (h === compositeHeader ? compositeParts : [h]));
//               const updatedHeaders = ['Month', ...numericHeaders, 'Total'];

//               // 2. Which headers deduct from the grand-total?
//               const deductionHeaders = ['Rebate', 'Exemption', 'Balance'];
//               const deductionOptions = deductionHeaders?.map(h => ({
//                 label: h,
//                 value: h,
//               }));

//               // Combine existing headers with deduction options
//               const allHeaderOptions = [
//                 ...(res.data.header || []),
//                 ...deductionOptions,
//               ];

//               setheader_options(allHeaderOptions);
//               // 3. Month helper & sort
//               const getMonthName = m => {
//                 const d = new Date(0);
//                 d.setUTCMonth(m - 1);
//                 return d.toLocaleString('default', { month: 'short' });
//               };
//               const sessionMonth = store?.session_start ?? 4;
//               const sortedResult = res.data.result.slice().sort((a, b) => {
//                 const ao = (parseInt(a.month1) - sessionMonth + 12) % 12;
//                 const bo = (parseInt(b.month1) - sessionMonth + 12) % 12;
//                 return ao - bo;
//               });

//               // 4. Build rows
//               const rows = sortedResult.map(row => {
//                 const monthName = getMonthName(+row.month1);

//                 // build a map and split composite field if present
//                 const map = { ...row };
//                 if (compositeHeader) {
//                   const parts = (row[compositeHeader] || '').split('~');
//                   compositeParts.forEach((part, idx) => {
//                     map[part] = parseFloat(parts[idx]) || 0;
//                   });
//                 }

//                 // collect values for each header
//                 const vals = numericHeaders.map(h => parseFloat(map[h]) || 0);

//                 // rowTotal = sum non-deductions minus deductions
//                 const rowTotal = numericHeaders.reduce((sum, hdr, i) => {
//                   const v = vals[i];
//                   return sum + (deductionHeaders.includes(hdr) ? -v : v);
//                 }, 0);

//                 return [monthName, ...vals, rowTotal];
//               });

//               // 5. Compute column totals
//               const colTotals = numericHeaders.map(hdr =>
//                 sortedResult.reduce((sum, row) => {
//                   let v;
//                   if (hdr === compositeParts[0] || hdr === compositeParts[1] || hdr === compositeParts[2]) {
//                     // already parsed into map
//                     const parts = (row[compositeHeader] || '').split('~');
//                     const idx = compositeParts.indexOf(hdr);
//                     v = parseFloat(parts[idx]) || 0;
//                   } else {
//                     v = parseFloat(row[hdr]) || 0;
//                   }
//                   return sum + v;
//                 }, 0)
//               );

//               // 6. Build totalRow
//               const totalRow = ['Total', ...colTotals];

//               // 7. Compute grand-total by subtracting deduction headers
//               const grandTotal = numericHeaders.reduce((sum, hdr, i) =>
//                 sum + (deductionHeaders.includes(hdr) ? -colTotals[i] : colTotals[i]),
//                 0);

//               totalRow.push(grandTotal);

//               // 8. Commit to state
//               setHeadWiseCollection({
//                 header: updatedHeaders,
//                 result: [...rows, totalRow],
//               });


//             }
//           } else {
//             // OpenNotification("danger", "No data found");
//             setHeadWiseCollection({
//               header: [],
//               result: [],
//             });
//           }
//         } else {
//           OpenNotification("danger", "Some error occurred!");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const generatepdf = useReactToPrint({
//     documentTitle: "",
//     content: () => ref_p.current,
//   });

//   const create_pdf = () => {
//     setTimeout(() => {
//       generatepdf();
//     }, 200);
//   };
//   const removeDuplicates = (data) => {
//     return data.filter((item, index, self) =>
//       index === self.findIndex((t) => t.label === item.label)
//     );
//   };
//   useEffect(() => {
//     if (classes.length > 0) {
//       // console.log();
//       const section_data = class_data
//         .filter((item) => {
//           return classes.includes(item.id);
//         })
//         .map((item) => {
//           return item.class_sections_tables.map((item) => {
//             return {
//               label: item.section,
//               value: item.id,
//             };
//           });
//         })[0];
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

//   // Close the dropdown if the user clicks outside of it
//   window.onclick = function (event) {
//     var dropdown = document.querySelector(".dropdown");
//     if (
//       dropdown &&
//       event.target != dropdown &&
//       !dropdown.contains(event.target)
//     ) {
//       // document.getElementById("dropdownContent").style.display = "none";
//       setcontent_display("none");
//     }
//   };

//   const get_class_header_names = (c_id) => {
//     get_class_header_names_api({ classes: c_id || null })
//       .then(async (res) => {
//         const new_resp = res.data.map((el) => {
//           if (el.fee_header.includes("Fee Balance")) {
//             return {
//               label: "Fee Balance",
//               value: "Fee Balance",
//             };
//           }
//           if (el.fee_header.includes("Fine")) {
//             return {
//               label: "Fine",
//               value: "Fine",
//             };
//           } else {
//             return {
//               label: el.fee_header,
//               value: el.fee_header,
//             };
//           }
//         });

//         const unique_resp = removeDuplicates(new_resp); // This will now maintain order        
//         setheader_options(unique_resp);
//         await get_fee_collection_chart(
//           null,
//           unique_resp?.map((item) => item?.value)
//         );
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       setloader(true);
//       try {
//         await get_fee_collection_chart(

//         );
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setloader(false);
//       }
//     };

//     fetchData();
//   }, []);
//   useEffect(() => {
//     const fetchData = async () => {
//       setloader(true);
//       try {
//         if (header_options?.length != 0) {
//           await get_fee_collection_chart(
//             null,
//             selected_header?.length != 0
//               ? selected_header
//               : header_options?.map((item) => item?.value)
//           );
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       } finally {
//         setloader(false);
//       }
//     };

//     fetchData();
//   }, [classes, sections]);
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
//   const downloadXLS = (arr) => {
//     if (arr.length != 0 && arr?.result?.length != 0) {
//       const key_array =
//         arr?.header &&
//         arr?.header?.length > 0 &&
//         arr?.header.map((el, index) => {
//           return el;
//         });
//       const xl_data =
//         arr?.result &&
//         arr?.result?.length > 0 &&
//         arr?.result.map((li) =>
//           li.map((el, index) => {
//             return el;
//           })
//         );

//       const dataArray = [key_array, ...xl_data];
//       const csv = Papa.unparse(dataArray);

//       const blob = new Blob([csv], { type: "text/csv" });
//       const url = URL.createObjectURL(blob);

//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "Headwise_Collection.csv";
//       document.body.appendChild(a);
//       a.click();
//       document.body.removeChild(a);
//       URL.revokeObjectURL(url);
//     }
//   };
//   // const filterDataByHeader = (selectedHeader, data) => {
//   //   if (!data || !data.header || !data.result) {
//   //     console.error("Invalid data structure:", data);
//   //     return;
//   //   }

//   //   const { header, result } = data;

//   //   // Find the index of the selected header in the header array
//   //   const selectedIndex = header?.indexOf(selectedHeader);
//   //   if (selectedIndex === -1) {
//   //     console.error("Header not found:", selectedHeader);
//   //     return;
//   //   }

//   //   // Extract only the "Month" column and the selected header data
//   //   const filteredResult = result?.map((row) => [row[0], row[selectedIndex]]);

//   //   // Update the state with the filtered data
//   //   setHeadWiseCollection({
//   //     header: ["Month", selectedHeader], // Keep only Month and the selected column
//   //     result: filteredResult,
//   //   });
//   // };

//   // Check if data exists before calling the function



//   // Example usage: Show only "Economics" data
//   const filterDataByHeader = (selected_month_list, selectedHeaders, data) => {
//     if (!data || !data.header || !data.result) {
//       console.error("Invalid data structure:", data);
//       return;
//     }

//     const { header, result } = data;

//     const hasTotalColumn = header.includes("Total");
//     const totalColumnIndex = header.indexOf("Total");

//     // 1. Filter rows: keep only selected months and always include "Total" row
//     const filteredRows = selected_month_list?.length
//       ? result.filter(row => {
//         const month = row[0];
//         return month === "Total" || selected_month_list.includes(getMonthIndex(month));
//       })
//       : result;

//     // 2. Handle header selection
//     let headersToUse = selectedHeaders?.length ? selectedHeaders : header.slice(1); // skip "Month" at index 0
//     const alwaysInclude = ["Month"];
//     if (hasTotalColumn && !headersToUse.includes("Total")) {
//       headersToUse.push("Total");
//     }

//     const finalHeaderNames = [...new Set([...alwaysInclude, ...headersToUse])];
//     const selectedIndexes = finalHeaderNames
//       .map(h => header.indexOf(h))
//       .filter(i => i !== -1);

//     if (selectedIndexes.length <= 1) {
//       console.error("No valid headers found:", selectedHeaders);
//       return;
//     }

//     // 3. Separate data rows and total row
//     const dataRows = filteredRows.filter(row => row[0] !== "Total");

//     // 4. Recalculate Total row
//     const recalculatedTotalRow = [];
//     for (let i = 0; i < header.length; i++) {
//       if (i === 0) {
//         recalculatedTotalRow[i] = "Total";
//         continue;
//       }

//       const sum = dataRows.reduce((acc, row) => {
//         const val = parseFloat(row[i]);
//         return acc + (isNaN(val) ? 0 : val);
//       }, 0);

//       recalculatedTotalRow[i] = Number.isFinite(sum) ? sum : "";
//     }

//     // 5. Extract only selected columns from rows
//     const finalResult = dataRows.map(row => selectedIndexes.map(i => row[i]));

//     // 6. Add recalculated total row
//     const selectedTotalRow = selectedIndexes.map(i => recalculatedTotalRow[i]);
//     finalResult.push(selectedTotalRow);

//     // 7. Prepare selected headers
//     const finalHeaders = selectedIndexes.map(i => header[i]);

//     return {
//       header: finalHeaders,
//       result: finalResult,
//     };
//   };




//   // Helper function to map month names to their indices (1-based)
//   const getMonthIndex = (month) => {
//     const monthMap = {
//       "Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4,
//       "May": 5, "Jun": 6, "Jul": 7, "Aug": 8,
//       "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12,
//       "Total": 13 // Treat "Total" separately if needed
//     };
//     return monthMap[month] || null;
//   };


//   // console.log("selected_month_list", selected_month_list);

//   const data = headWiseCollection

//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);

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
//         <Fee_collection_chart_comp
//           ref_p={ref_p}
//           // raw_data={header_options}
//           fee_arr={filterDataByHeader(selected_month_list, selected_header, data)}
//           classes={classes}
//           class_names={class_options.filter((li) => {
//             return classes.includes(li.value);
//           })}
//           section_names={section_list.filter((li) => {
//             return sections.includes(li.value);
//           })}
//         />
//       )}
//       <NavHeading heading={"Head-wise Collection"} />
//       <div className="flex w-full justify-between items-center bg-white px-2 py-2 border-b mb-2">
//         <span style={{ fontSize: "20px" }}>
//           Records{" "}
//           {headWiseCollection?.result &&
//             filterDataByHeader(selected_month_list, selected_header, data)?.result?.length - 1 > 0
//             ? "(" + parseInt(filterDataByHeader(selected_month_list, selected_header, data)?.result?.length - 1) + ")"
//             : "(0)"}
//         </span>
//         {/* <div className="flex items-center gap-4">
//           <InputGroup size="sm" className="gap-2">
//             <DDL
//               className={"w-[180px]"}
//               selected_arr={classes}
//               defaultTitle={"Classes"}
//               options={class_options}
//               title={class_options
//                 .filter((li) => {
//                   return classes.includes(parseInt(li.value));
//                 })
//                 .map((li) => {
//                   return li.label;
//                 })
//                 .toString()}
//               title_maxLength={16}
//               checkall={(el) => {
//                 setclasses(el);
//               }}
//               select_item={(el, status) => {
//                 setclasses([...classes, parseInt(el.value)]);
//               }}
//               remove_item={(el, status) => {
//                 // setclasses([...classes, el.value]);
//                 setclasses(
//                   classes.filter((li) => {
//                     return li != parseInt(el.value);
//                   })
//                 );
//               }}
//               prefix="classes"
//             />
//             <DDL
//               disabled={classes?.length !== 1}

//               className={"w-[100px]"}
//               selected_arr={sections}
//               defaultTitle={"Sections"}
//               options={section_list}
//               title={section_list
//                 .filter((li) => {
//                   return sections.includes(parseInt(li.value));
//                 })
//                 .map((li) => {
//                   return li.label;
//                 })
//                 .toString()}
//               title_maxLength={16}
//               checkall={(el) => {
//                 setsections(el);
//               }}
//               select_item={(el, status) => {
//                 setsections([...sections, parseInt(el.value)]);
//               }}
//               remove_item={(el, status) => {
//                 // setsections([...sections, el.value]);
//                 setsections(
//                   sections.filter((li) => {
//                     return li != parseInt(el.value);
//                   })
//                 );
//               }}
//               prefix="sections"
//             />
//           </InputGroup>
//           <div
//             style={{
//               width: "400px",
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               gap: 4,
//             }}
//           >
//             <DDL
//               className={"w-[50%]"}
//               selected_arr={selected_month_list}
//               defaultTitle={"Select Months"}
//               options={month_options}
//               title={month_options
//                 .filter((li) => {
//                   return selected_month_list.includes(parseInt(li.value));
//                 })
//                 .map((li) => {
//                   return li.label;
//                 })
//                 .toString()}
//               title_maxLength={16}
//               checkall={(el) => {
//                 setselected_month_list(el);
//               }}
//               select_item={(el, status) => {
//                 setselected_month_list([
//                   ...selected_month_list,
//                   parseInt(el.value),
//                 ]);
//               }}
//               remove_item={(el, status) => {
//                 // setclasses([...classes, el.value]);
//                 setselected_month_list(
//                   selected_month_list.filter((li) => {
//                     return li != parseInt(el.value);
//                   })
//                 );
//               }}
//               prefix="months"
//             />
//             <DDL
//               className={"w-[50%]"}
//               selected_arr={selected_header}
//               defaultTitle={"Select Headers"}
//               options={header_options}
//               title={
//                 selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
//                   ? "Select Headers"
//                   : header_options
//                     .filter((li) => selected_header.includes(li.value?.toString()))
//                     .map((li) => li.label)
//                     .toString()
//               }
//               title_maxLength={16}
//               checkall={(el) => {
//                 setselected_header(el.map((x) => x?.toString()));
//               }}
//               select_item={(el, status) => {
//                 setselected_header([...selected_header, el.value?.toString()]);
//               }}
//               remove_item={(el, status) => {
//                 setselected_header(
//                   selected_header.filter((li) => li !== el.value?.toString())
//                 );
//               }}
//               prefix={"header_list"}
//             />

//           </div>
//           {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//             <Dropdown
//               disabled={headWiseCollection?.header?.length === 0}
//               placement="middle-end-top"
//               renderTitle={renderToggle}
//             >
//               {check_permission(permissions, EXCEL) && (
//                 <Dropdown.Item
//                   onClick={() => {
//                     downloadXLS(headWiseCollection);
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
//         <div className="flex items-center gap-4">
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

//                 <InputGroup size="sm" className="gap-2">
//                   <DDL
//                     className={"w-[180px]"}
//                     selected_arr={classes}
//                     defaultTitle={"Classes"}
//                     options={class_options}
//                     title={class_options
//                       .filter((li) => {
//                         return classes.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setclasses(el);
//                     }}
//                     select_item={(el, status) => {
//                       setclasses([...classes, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setclasses(
//                         classes.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="classes"
//                   />
//                   <DDL
//                     disabled={classes?.length !== 1}

//                     className={"w-[100px]"}
//                     selected_arr={sections}
//                     defaultTitle={"Sections"}
//                     options={section_list}
//                     title={section_list
//                       .filter((li) => {
//                         return sections.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setsections(el);
//                     }}
//                     select_item={(el, status) => {
//                       setsections([...sections, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setsections([...sections, el.value]);
//                       setsections(
//                         sections.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="sections"
//                   />
//                 </InputGroup>
//                 <div
//                   style={{
//                     width: "400px",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     gap: 4,
//                   }}
//                 >
//                   <DDL
//                     className={"w-[50%]"}
//                     selected_arr={selected_month_list}
//                     defaultTitle={"Select Months"}
//                     options={month_options}
//                     title={month_options
//                       .filter((li) => {
//                         return selected_month_list.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_month_list(el);
//                     }}
//                     select_item={(el, status) => {
//                       setselected_month_list([
//                         ...selected_month_list,
//                         parseInt(el.value),
//                       ]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setselected_month_list(
//                         selected_month_list.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="months"
//                   />
//                   <DDL
//                     className={"w-[50%]"}
//                     selected_arr={selected_header}
//                     defaultTitle={"Select Headers"}
//                     options={header_options}
//                     title={
//                       selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
//                         ? "Select Headers"
//                         : header_options
//                           .filter((li) => selected_header.includes(li.value?.toString()))
//                           .map((li) => li.label)
//                           .toString()
//                     }
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_header(el.map((x) => x?.toString()));
//                     }}
//                     select_item={(el, status) => {
//                       setselected_header([...selected_header, el.value?.toString()]);
//                     }}
//                     remove_item={(el, status) => {
//                       setselected_header(
//                         selected_header.filter((li) => li !== el.value?.toString())
//                       );
//                     }}
//                     prefix={"header_list"}
//                   />

//                 </div>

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
//                 disabled={headWiseCollection?.header?.length === 0}
//                 placement="middle-end-top"
//                 renderTitle={renderToggle}
//               >
//                 {check_permission(permissions, EXCEL) && (
//                   <Dropdown.Item
//                     onClick={() => {
//                       downloadXLS(headWiseCollection);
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
//       <div className="w-full px-2">
//         {/* */}

//         {loader ? (
//           <div className="flex flex-1 justify-center items-center">
//             <Spinner size={40} indicator={ImSpinner9} />
//           </div>
//         ) : (
//           <>
//             {filterDataByHeader(selected_month_list, selected_header, data)?.header &&
//               filterDataByHeader(selected_month_list, selected_header, data)?.header?.length == 0 ? (
//               <Not_found_comp />
//             ) : (
//               <>
//                 <div style={{ overflowX: "auto", maxWidth: "100%" }}>
//                   <table style={{ width: "100%" }}>
//                     <thead>
//                       <tr style={{ backgroundColor: "#F9FAFC" }}>
//                         {filterDataByHeader(selected_month_list, selected_header, data)?.header &&
//                           filterDataByHeader(selected_month_list, selected_header, data)?.header?.length > 0 &&
//                           filterDataByHeader(selected_month_list, selected_header, data)?.header?.map((el, index) => {
//                             return (
//                               <th
//                                 key={index}
//                                 className="py-2"
//                                 style={
//                                   index > 0
//                                     ? { textAlign: "end", paddingRight: "20px" }
//                                     : { textAlign: "center" }
//                                 }
//                               >
//                                 {el}
//                               </th>
//                             );
//                           })}
//                       </tr>
//                     </thead>
//                     <tbody className="border-b bg-white">
//                       {filterDataByHeader(selected_month_list, selected_header, data)?.result &&
//                         filterDataByHeader(selected_month_list, selected_header, data)?.result?.length > 0 &&
//                         filterDataByHeader(selected_month_list, selected_header, data)?.result.map((li, rowIndex) => {
//                           const isLastRow =
//                             rowIndex === filterDataByHeader(selected_month_list, selected_header, data)?.result.length - 1; // Check if it's the last row
//                           return (
//                             <tr
//                               key={rowIndex}
//                               className={`border-b ${isLastRow ? "font-bold" : ""}`}
//                             >
//                               {li.map((el, index) => {
//                                 return (
//                                   <td
//                                     key={index}
//                                     className="py-2"
//                                     style={
//                                       index > 0
//                                         ? {
//                                           textAlign: "end",
//                                           paddingRight: "20px",
//                                         }
//                                         : { textAlign: "center", background: "#f9fafc", fontWeight: "bold" }
//                                     }
//                                   >
//                                     {index === 0 ? el : Get_rounded_num_inr(el)}
//                                   </td>
//                                 );
//                               })}
//                             </tr>
//                           );
//                         })}
//                     </tbody>
//                   </table>
//                 </div>

//               </>
//             )}
//           </>
//         )}
//         {/* <table style={{ width: "100%" }}>
//     <thead>
//       <tr style={{ backgroundColor: "#F9FAFC" }}>
//         {ss.length > 0 && tableHeaders(ss[0], selected_month_list, selected_header, month_options, startMonth)}
//       </tr>
//     </thead>
//     <tbody className='border-b bg-white'>
//       {ss.map((item) => (
//         tableRows(item, selected_month_list, selected_header, month_options, startMonth)
//       ))}
//     </tbody>
//   </table> */}
//         {/* <table style={{ width: "100%" }}>
//           {ss.map((item)=>{
//     return(
//         <>
//                 <thead>
//                         <tr style={{
//                             backgroundColor: "#F9FAFC"
//                         }}>
//                             {
//                              transformData(item,selected_month_list,selected_header,month_options,startMonth)    
//                              ?.th && transformData(item,selected_month_list,selected_header,month_options,startMonth)?.th?.length > 0 &&
//                              transformData(item,selected_month_list,selected_header,month_options,startMonth)?.th.map((el, index) => {
//                                     return (
//                                         <th className='py-2' style={index > 0 ? { textAlign: "end", paddingRight: "20px" } : { textAlign: "center" }}>
//                                             {el}
//                                         </th>
//                                     )
//                                 })
//                             }
//                             <th style={{ textAlign: "end", paddingRight: "20px" }}>{'Total'}</th>
//                         </tr>
//                     </thead>
//                     <tbody className='border-b bg-white'>
//                         {
//                             transformData(item,selected_month_list,selected_header,month_options,startMonth)?.td && transformData(item,selected_month_list,selected_header,month_options,startMonth)?.td?.length > 0 &&
//                             transformData(item,selected_month_list,selected_header,month_options,startMonth)?.td.map((li) => {
//                                 return (
//                                     <tr className='border-b' style={{ color: "#000" }}>
//                                         {
//                                             li.map((el, index) => {
//                                                 return (
//                                                     <td className='py-2' style={index > 0 ? { textAlign: "end", paddingRight: "20px" } : { textAlign: "center" }}>
//                                                         {index == 0 ? el : parseFloat(el).toFixed(2)}
//                                                     </td>
//                                                 )
//                                             })
//                                         }
//                                     </tr>
//                                 )
//                             })
//                         }
//                     </tbody>
//         </>
//     )
// })}     
// </table> */}
//       </div>
//       {/* <div
//                 style={{ position: "fixed", bottom: "0px" }}
//                 className='w-full flex items-center gap-2 bg-white border-t p-2 overflow-x-auto'>
//                 {
//                     class_options.filter((li) => { return classes.includes(parseInt(li.value)) }).map((li) => { return li.label }).length > 0 &&
//                     class_options.filter((li) => { return classes.includes(parseInt(li.value)) }).map((li) => { return li.label }).map((li) => {
//                         return (
//                             <div className={'p-2 cursor-pointer ' +
//                                 (li.value == class_id ? 'bg-[#f5f5fB]' : ' hover:underline ')}
//                                 onClick={() => {
//                                     // setclass_id(li.value);
//                                 }}
//                             >
//                                 {li}
//                             </div>
//                         )
//                     })
//                 }
//             </div> */}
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
//                 <InputGroup size="sm" className="gap-2 grid grid-cols-1">
//                   <DDL
//                     // className={"w-[180px]"}
//                     selected_arr={classes}
//                     defaultTitle={"Classes"}
//                     options={class_options}
//                     title={class_options
//                       .filter((li) => {
//                         return classes.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setclasses(el);
//                     }}
//                     select_item={(el, status) => {
//                       setclasses([...classes, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setclasses(
//                         classes.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="classes"
//                   />
//                   <DDL
//                     disabled={classes?.length !== 1}

//                     // className={"w-[100px]"}
//                     selected_arr={sections}
//                     defaultTitle={"Sections"}
//                     options={section_list}
//                     title={section_list
//                       .filter((li) => {
//                         return sections.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setsections(el);
//                     }}
//                     select_item={(el, status) => {
//                       setsections([...sections, parseInt(el.value)]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setsections([...sections, el.value]);
//                       setsections(
//                         sections.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="sections"
//                   />
//                 </InputGroup>
//                 <div
//                   // style={{
//                   //   width: "400px",
//                   //   display: "flex",
//                   //   flexDirection: "column",
//                   //   justifyContent: "space-between",
//                   //   alignItems: "center",
//                   //   gap: 4,
//                   // }}
//                   className="grid grid-cols-1 gap-2"
//                 >
//                   <DDL
//                     // className={"w-[100%]"}
//                     selected_arr={selected_month_list}
//                     defaultTitle={"Select Months"}
//                     options={month_options}
//                     title={month_options
//                       .filter((li) => {
//                         return selected_month_list.includes(parseInt(li.value));
//                       })
//                       .map((li) => {
//                         return li.label;
//                       })
//                       .toString()}
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_month_list(el);
//                     }}
//                     select_item={(el, status) => {
//                       setselected_month_list([
//                         ...selected_month_list,
//                         parseInt(el.value),
//                       ]);
//                     }}
//                     remove_item={(el, status) => {
//                       // setclasses([...classes, el.value]);
//                       setselected_month_list(
//                         selected_month_list.filter((li) => {
//                           return li != parseInt(el.value);
//                         })
//                       );
//                     }}
//                     prefix="months"
//                   />
//                   <DDL
//                     // className={"w-[100%]"}
//                     selected_arr={selected_header}
//                     defaultTitle={"Select Headers"}
//                     options={header_options}
//                     title={
//                       selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
//                         ? "Select Headers"
//                         : header_options
//                           .filter((li) => selected_header.includes(li.value?.toString()))
//                           .map((li) => li.label)
//                           .toString()
//                     }
//                     title_maxLength={16}
//                     checkall={(el) => {
//                       setselected_header(el.map((x) => x?.toString()));
//                     }}
//                     select_item={(el, status) => {
//                       setselected_header([...selected_header, el.value?.toString()]);
//                     }}
//                     remove_item={(el, status) => {
//                       setselected_header(
//                         selected_header.filter((li) => li !== el.value?.toString())
//                       );
//                     }}
//                     prefix={"header_list"}
//                   />

//                 </div>
//               </div>
//             </div>
//           </div>
//         ))
//       }
//     </>
//   );
// };

// export default Fee_collection_chart;


















import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_class_header_names_api,
  get_fee_collection_chart_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import {
  Dropdown,
  InputGroup,
  Select,
  Spinner,
  Tooltip,
} from "components/ui";
import { useDispatch, useSelector } from "react-redux";
import "./DDL_css.css";
import DDL from "utilities/DDL";
import { month_options } from "utilities/GetMonths";
import Fee_collection_chart_comp from "./Print_Comps/Fee_collection_comp";
import { HiDownload, HiOutlineFilter } from "react-icons/hi";
import { borderColors } from "utilities/color";
import Papa from "papaparse";
import Not_found_comp from "utilities/Not_found";
import { ImSpinner9 } from "react-icons/im";
import NavHeading from "utilities/NavHeading";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { check_permission, EXCEL, getPermissionsByPath, PDF, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

const Fee_collection_chart = ({ subNav }) => {
  const ref_p = useRef(null);
  const [fee_arr, setfee_arr] = useState({});
  // const [start_date, setstart_date] = useState(new Date())
  // const [end_date, setend_date] = useState(new Date());
  const { user } = useSelector((state) => state?.auth);
  const store = useSelector((state) => state?.base?.session_list);
  // console.log("store", store);

  const store_data = useSelector(
    (state) => state?.base?.class_data?.school_details
  );
  // console.log("session_from", store_data?.session_from);
  // console.log("session_to", store_data?.session_to);

  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};


  const db_name = parsed_user_data.db_name;
  const dispatch = useDispatch();
  const [class_id, setclass_id] = useState(0);
  const [section_id, setsection_id] = useState(0);
  const [classes, setclasses] = useState([]);
  const [sections, setsections] = useState([]);
  const [class_name, setclass_name] = useState("");
  const [section_name, setsection_name] = useState("");
  const [section_list, setsection_list] = useState([]);
  const [content_display, setcontent_display] = useState("none");
  const [print_comp, setprint_comp] = useState(false);
  const [print_fee_arr, setprint_fee_arr] = useState([]);
  const [selected_month_list, setselected_month_list] = useState([]);
  const selectMonth = (e) => {
    console.log(e);
  };
  const [raw_data, setraw_data] = useState([]);
  const [header_options, setheader_options] = useState([]);
  const [selected_header, setselected_header] = useState([]);
  const startMonth = useSelector(
    (state) => state.base.session_list.session_start
  );
  const [loader, setloader] = useState(false);

  function transformData(
    res,
    selected_month_list,
    selected_header,
    month_options,
    startMonth
  ) {
    const transformedData = {
      th: ["Month"],
      td: [],
    };

    const monthTotals = {};
    const dynamicFines = {};
    const dynamicBalances = {};

    res.data.result.forEach((item) => {
      const month = new Date(item.createdAt).getMonth() + 1;
      const feeHeadName = item.fee_head_name;
      const amount = parseInt(item.adjusted_amount);

      if (!transformedData.th.includes(feeHeadName)) {
        transformedData.th.push(feeHeadName);
      }

      if (!monthTotals[month]) {
        monthTotals[month] = {};
      }

      if (!monthTotals[month][feeHeadName]) {
        monthTotals[month][feeHeadName] = 0;
      }

      monthTotals[month][feeHeadName] += amount;
      monthTotals[month]["Fee Balance"] = parseInt(item.total_balance);

      // Check for dynamic "Fine" and "Fee Balance" fee_head_names
      if (feeHeadName.includes("Fine")) {
        dynamicFines[month] = parseInt(dynamicFines[month] || 0) + amount;
      }

      if (feeHeadName.includes("Fee Balance")) {
        dynamicBalances[month] = parseInt(dynamicBalances[month] || 0) + amount;
      }
    });

    const modifiedData = {};

    for (const key in monthTotals) {
      const modifiedEntry = {};
      for (const subKey in monthTotals[key]) {
        let category = subKey;

        // Combine "Fine - fd" and "Fine - fgd" into "Fine"
        if (subKey.startsWith("Fine")) {
          category = "Fine";
        }

        // Combine "Fee Balance - 11" and "Fee Balance - 12" into "Fee Balance"
        if (subKey.startsWith("Fee Balance")) {
          category = "Fee Balance";
        }
        modifiedEntry[category] =
          parseInt(modifiedEntry[category] || 0) +
          parseInt(monthTotals[key][subKey]);
      }
      if (
        selected_month_list.length > 0
          ? selected_month_list.includes(parseInt(key))
          : true
      ) {
        modifiedData[key] = modifiedEntry;
      }
    }

    const feeCategories = new Set();
    for (const gradeData of Object.values(modifiedData)) {
      for (const category in gradeData) {
        if (
          selected_header.length > 0 ? selected_header.includes(category) : true
        ) {
          feeCategories.add(category);
        }
      }
    }

    const sortedFeeCategories = ["Month", ...[...feeCategories].sort()];

    const new_transformedData = {
      th: sortedFeeCategories,
      td: [],
    };

    for (const month in modifiedData) {
      const gradeData = modifiedData[month];
      const row = [month_options[parseInt(month, 10) - 1]?.label];
      for (const category of sortedFeeCategories) {
        if (category !== "Month") {
          row.push(gradeData[category] || 0);
        }
      }
      new_transformedData.td.push(row);
    }

    let startIndex = new_transformedData.td.findIndex(
      (item) => item[0] === startMonth
    );

    let reorderedData = new_transformedData.td
      .slice(startIndex)
      .concat(new_transformedData.td.slice(0, startIndex));
    const final_transformedData = {
      th: new_transformedData.th,
      td: reorderedData.map((li) => {
        return [
          ...li,
          li.slice(1).reduce((acc, value) => acc + parseInt(value), 0),
        ];
      }),
    };

    return final_transformedData;
  }
  const [ss, setss] = useState([]);
  const [headWiseCollection, setHeadWiseCollection] = useState([]);
  const sortObjectKeys = (obj) => {
    return Object.keys(obj)
      .sort() // Sort keys alphabetically
      .reduce((acc, key) => {
        acc[key] = obj[key]; // Rebuild sorted object
        return acc;
      }, {});
  };

  const get_fee_collection_chart = (print, param) => {
    get_fee_collection_chart_api({
      // start_date, end_date
      // print: print,
      // header: param,
      class_id,
      section_id,
      classes,
      sections,
      specific_month: selected_month_list,
    })
      .then((res) => {
        if (res.data.status == 1) {
          if (res.data.result?.length != 0) {
            if (print) {
              const headers = Object.keys(res.data.result[0]);
              // const numericHeaders = headers.filter(
              //   (header) => header !== "month1"
              // );
              // const updatedHeaders = ["Month", ...numericHeaders, "Total"];
              // const getMonthName = (monthNumber) => {
              //   const date = new Date(0);
              //   date.setUTCMonth(monthNumber - 1); // Month numbers are 1-based
              //   return date.toLocaleString("default", { month: "short" });
              // };

              // const rows = res.data.result.map((row) => {
              //   const monthNumber = parseInt(row.month1, 10);
              //   const monthName = getMonthName(monthNumber);
              //   const rowValues = numericHeaders.map(
              //     (header) => parseFloat(row[header]) || 0
              //   );
              //   const rowTotal = rowValues.reduce(
              //     (sum, value) => sum + value,
              //     0
              //   );
              //   return [monthName, ...rowValues, rowTotal];
              // });
              // const totalRow = [
              //   "Total",
              //   ...numericHeaders.map((header) =>
              //     res.data.result.reduce(
              //       (sum, row) => sum + parseFloat(row[header]) || 0,
              //       0
              //     )
              //   ),
              // ];
              // const grandTotal = rows.reduce(
              //   (sum, row) => sum + row[row.length - 1],
              //   0
              // );
              // totalRow.push(grandTotal);
              const compositeHeader = headers.find(h => h.includes('~'));
              const compositeParts = compositeHeader ? compositeHeader.split('~') : [];
              const numericHeaders = headers
                .filter(h => h !== 'month1')
                .flatMap(h => (h === compositeHeader ? compositeParts : [h]));
              const updatedHeaders = ['Month', ...numericHeaders, 'Total'];

              // 2. Which headers deduct from the grand-total?
              const deductionHeaders = ['Rebate', 'Exemption', 'Balance'];

              // 3. Month helper & sort
              const getMonthName = m => {
                const d = new Date(0);
                d.setUTCMonth(m - 1);
                return d.toLocaleString('default', { month: 'short' });
              };
              const sessionMonth = store?.session_start ?? 4;
              const sortedResult = res.data.result.slice().sort((a, b) => {
                const ao = (parseInt(a.month1) - sessionMonth + 12) % 12;
                const bo = (parseInt(b.month1) - sessionMonth + 12) % 12;
                return ao - bo;
              });

              // 4. Build rows
              const rows = sortedResult.map(row => {
                const monthName = getMonthName(+row.month1);

                // build a map and split composite field if present
                const map = { ...row };
                if (compositeHeader) {
                  const parts = (row[compositeHeader] || '').split('~');
                  compositeParts.forEach((part, idx) => {
                    map[part] = parseFloat(parts[idx]) || 0;
                  });
                }

                // collect values for each header
                const vals = numericHeaders.map(h => parseFloat(map[h]) || 0);

                // rowTotal = sum non-deductions minus deductions
                const rowTotal = numericHeaders.reduce((sum, hdr, i) => {
                  const v = vals[i];
                  return sum + (deductionHeaders.includes(hdr) ? -v : v);
                }, 0);

                return [monthName, ...vals, rowTotal];
              });

              // 5. Compute column totals
              const colTotals = numericHeaders.map(hdr =>
                sortedResult.reduce((sum, row) => {
                  let v;
                  if (hdr === compositeParts[0] || hdr === compositeParts[1] || hdr === compositeParts[2]) {
                    // already parsed into map
                    const parts = (row[compositeHeader] || '').split('~');
                    const idx = compositeParts.indexOf(hdr);
                    v = parseFloat(parts[idx]) || 0;
                  } else {
                    v = parseFloat(row[hdr]) || 0;
                  }
                  return sum + v;
                }, 0)
              );

              // 6. Build totalRow
              const totalRow = ['Total', ...colTotals];

              // 7. Compute grand-total by subtracting deduction headers
              const grandTotal = numericHeaders.reduce((sum, hdr, i) =>
                sum + (deductionHeaders.includes(hdr) ? -colTotals[i] : colTotals[i]),
                0);

              totalRow.push(grandTotal);
              setprint_fee_arr({
                header: updatedHeaders,
                result: [...rows, totalRow],
              });
              create_pdf();
            } else {

              const headers = Object.keys(res.data.result[0]);

              setheader_options(res.data.header);

              const compositeHeader = headers.find(h => h.includes('~'));
              const compositeParts = compositeHeader ? compositeHeader.split('~') : [];
              const numericHeaders = headers
                .filter(h => h !== 'month1')
                .flatMap(h => (h === compositeHeader ? compositeParts : [h]));
              const updatedHeaders = ['Month', ...numericHeaders, 'Total'];

              // 2. Which headers deduct from the grand-total?
              const deductionHeaders = ['Rebate', 'Exemption', 'Balance'];
              const deductionOptions = deductionHeaders?.map(h => ({
                label: h,
                value: h,
              }));

              // Combine existing headers with deduction options
              const allHeaderOptions = [
                ...(res.data.header || []),
                ...deductionOptions,
              ];

              setheader_options(allHeaderOptions);
              // 3. Month helper & sort
              const getMonthName = m => {
                const d = new Date(0);
                d.setUTCMonth(m - 1);
                return d.toLocaleString('default', { month: 'short' });
              };
              const sessionMonth = store?.session_start ?? 4;
              const sortedResult = res.data.result.slice().sort((a, b) => {
                const ao = (parseInt(a.month1) - sessionMonth + 12) % 12;
                const bo = (parseInt(b.month1) - sessionMonth + 12) % 12;
                return ao - bo;
              });

              // 4. Build rows
              const rows = sortedResult.map(row => {
                const monthName = getMonthName(+row.month1);

                // build a map and split composite field if present
                const map = { ...row };
                if (compositeHeader) {
                  const parts = (row[compositeHeader] || '').split('~');
                  compositeParts.forEach((part, idx) => {
                    map[part] = parseFloat(parts[idx]) || 0;
                  });
                }

                // collect values for each header
                const vals = numericHeaders.map(h => parseFloat(map[h]) || 0);

                // rowTotal = sum non-deductions minus deductions
                const rowTotal = numericHeaders.reduce((sum, hdr, i) => {
                  const v = vals[i];
                  return sum + (deductionHeaders.includes(hdr) ? -v : v);
                }, 0);

                return [monthName, ...vals, rowTotal];
              });

              // 5. Compute column totals
              const colTotals = numericHeaders.map(hdr =>
                sortedResult.reduce((sum, row) => {
                  let v;
                  if (hdr === compositeParts[0] || hdr === compositeParts[1] || hdr === compositeParts[2]) {
                    // already parsed into map
                    const parts = (row[compositeHeader] || '').split('~');
                    const idx = compositeParts.indexOf(hdr);
                    v = parseFloat(parts[idx]) || 0;
                  } else {
                    v = parseFloat(row[hdr]) || 0;
                  }
                  return sum + v;
                }, 0)
              );

              // 6. Build totalRow
              const totalRow = ['Total', ...colTotals];

              // 7. Compute grand-total by subtracting deduction headers
              const grandTotal = numericHeaders.reduce((sum, hdr, i) =>
                sum + (deductionHeaders.includes(hdr) ? -colTotals[i] : colTotals[i]),
                0);

              totalRow.push(grandTotal);

              // 8. Commit to state
              setHeadWiseCollection({
                header: updatedHeaders,
                result: [...rows, totalRow],
              });


            }
          } else {
            // OpenNotification("danger", "No data found");
            setHeadWiseCollection({
              header: [],
              result: [],
            });
          }
        } else {
          // OpenNotification("danger", "Some error occurred!");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const generatepdf = useReactToPrint({
    documentTitle: "",
    content: () => ref_p.current,
  });

  const create_pdf = () => {
    setTimeout(() => {
      generatepdf();
    }, 200);
  };
  const removeDuplicates = (data) => {
    return data.filter((item, index, self) =>
      index === self.findIndex((t) => t.label === item.label)
    );
  };
  useEffect(() => {
    if (classes.length > 0) {
      // console.log();
      const section_data = class_data
        .filter((item) => {
          return classes.includes(item.id);
        })
        .map((item) => {
          return item.class_sections_tables.map((item) => {
            return {
              label: item.section,
              value: item.id,
            };
          });
        })[0];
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

  // Close the dropdown if the user clicks outside of it
  window.onclick = function (event) {
    var dropdown = document.querySelector(".dropdown");
    if (
      dropdown &&
      event.target != dropdown &&
      !dropdown.contains(event.target)
    ) {
      // document.getElementById("dropdownContent").style.display = "none";
      setcontent_display("none");
    }
  };

  const get_class_header_names = (c_id) => {
    get_class_header_names_api({ classes: c_id || null })
      .then(async (res) => {
        const new_resp = res.data.map((el) => {
          if (el.fee_header.includes("Fee Balance")) {
            return {
              label: "Fee Balance",
              value: "Fee Balance",
            };
          }
          if (el.fee_header.includes("Fine")) {
            return {
              label: "Fine",
              value: "Fine",
            };
          } else {
            return {
              label: el.fee_header,
              value: el.fee_header,
            };
          }
        });

        const unique_resp = removeDuplicates(new_resp); // This will now maintain order        
        setheader_options(unique_resp);
        await get_fee_collection_chart(
          null,
          unique_resp?.map((item) => item?.value)
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    const fetchData = async () => {
      setloader(true);
      try {
        await get_fee_collection_chart(
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setloader(false);
      }
    };

    fetchData();
  }, []);
  useEffect(() => {
    const fetchData = async () => {
      setloader(true);
      try {
        if (header_options?.length != 0) {
          await get_fee_collection_chart(
            null,
            selected_header?.length != 0
              ? selected_header
              : header_options?.map((item) => item?.value)
          );
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setloader(false);
      }
    };

    fetchData();
  }, [classes, sections]);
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
  const downloadXLS = (arr) => {
    if (arr.length != 0 && arr?.result?.length != 0) {
      const key_array =
        arr?.header &&
        arr?.header?.length > 0 &&
        arr?.header.map((el, index) => {
          return el;
        });
      const xl_data =
        arr?.result &&
        arr?.result?.length > 0 &&
        arr?.result.map((li) =>
          li.map((el, index) => {
            return el;
          })
        );

      const dataArray = [key_array, ...xl_data];
      const csv = Papa.unparse(dataArray);

      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "Headwise_Collection.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };
  // const filterDataByHeader = (selectedHeader, data) => {
  //   if (!data || !data.header || !data.result) {
  //     console.error("Invalid data structure:", data);
  //     return;
  //   }

  //   const { header, result } = data;

  //   // Find the index of the selected header in the header array
  //   const selectedIndex = header?.indexOf(selectedHeader);
  //   if (selectedIndex === -1) {
  //     console.error("Header not found:", selectedHeader);
  //     return;
  //   }

  //   // Extract only the "Month" column and the selected header data
  //   const filteredResult = result?.map((row) => [row[0], row[selectedIndex]]);

  //   // Update the state with the filtered data
  //   setHeadWiseCollection({
  //     header: ["Month", selectedHeader], // Keep only Month and the selected column
  //     result: filteredResult,
  //   });
  // };

  // Check if data exists before calling the function



  // Example usage: Show only "Economics" data
  const filterDataByHeader = (selected_month_list, selectedHeaders, data) => {
    if (!data || !data.header || !data.result) {
      console.error("Invalid data structure:", data);
      return;
    }

    const { header, result } = data;

    const hasTotalColumn = header.includes("Total");
    const totalColumnIndex = header.indexOf("Total");

    // 1. Filter rows: keep only selected months and always include "Total" row
    const filteredRows = selected_month_list?.length
      ? result.filter(row => {
        const month = row[0];
        return month === "Total" || selected_month_list.includes(getMonthIndex(month));
      })
      : result;

    // 2. Handle header selection
    let headersToUse = selectedHeaders?.length ? selectedHeaders : header.slice(1); // skip "Month" at index 0
    const alwaysInclude = ["Month"];
    if (hasTotalColumn && !headersToUse.includes("Total")) {
      headersToUse.push("Total");
    }

    const finalHeaderNames = [...new Set([...alwaysInclude, ...headersToUse])];
    const selectedIndexes = finalHeaderNames
      .map(h => header.indexOf(h))
      .filter(i => i !== -1);

    if (selectedIndexes.length <= 1) {
      console.error("No valid headers found:", selectedHeaders);
      return;
    }

    // 3. Separate data rows and total row
    const dataRows = filteredRows.filter(row => row[0] !== "Total");

    // 4. Recalculate Total row
    const recalculatedTotalRow = [];
    for (let i = 0; i < header.length; i++) {
      if (i === 0) {
        recalculatedTotalRow[i] = "Total";
        continue;
      }

      const sum = dataRows.reduce((acc, row) => {
        const val = parseFloat(row[i]);
        return acc + (isNaN(val) ? 0 : val);
      }, 0);

      recalculatedTotalRow[i] = Number.isFinite(sum) ? sum : "";
    }

    // 5. Extract only selected columns from rows
    const finalResult = dataRows.map(row => selectedIndexes.map(i => row[i]));

    // 6. Add recalculated total row
    const selectedTotalRow = selectedIndexes.map(i => recalculatedTotalRow[i]);
    finalResult.push(selectedTotalRow);

    // 7. Prepare selected headers
    const finalHeaders = selectedIndexes.map(i => header[i]);

    return {
      header: finalHeaders,
      result: finalResult,
    };
  };




  // Helper function to map month names to their indices (1-based)
  const getMonthIndex = (month) => {
    const monthMap = {
      "Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4,
      "May": 5, "Jun": 6, "Jul": 7, "Aug": 8,
      "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12,
      "Total": 13 // Treat "Total" separately if needed
    };
    return monthMap[month] || null;
  };


  // console.log("selected_month_list", selected_month_list);

  const data = headWiseCollection

  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);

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
        <Fee_collection_chart_comp
          ref_p={ref_p}
          // raw_data={header_options}
          fee_arr={filterDataByHeader(selected_month_list, selected_header, data)}
          classes={classes}
          class_names={class_options.filter((li) => {
            return classes.includes(li.value);
          })}
          section_names={section_list.filter((li) => {
            return sections.includes(li.value);
          })}
        />
      )}
      <NavHeading heading={"Head-wise Collection"} />
      <div className="flex w-full justify-between items-center bg-white px-2  border-b mb-2">
        <span style={{ fontSize: "18px" }}>
          Records{" "}
          {headWiseCollection?.result &&
            filterDataByHeader(selected_month_list, selected_header, data)?.result?.length - 1 > 0
            ? "(" + parseInt(filterDataByHeader(selected_month_list, selected_header, data)?.result?.length - 1) + ")"
            : "(0)"}
        </span>

        <div className="flex items-center gap-2">
          {matches && (
            <motion.div
              className="flex"
              // animate={{
              //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
              //   visibility: dialogIsOpen ? "visible" : "hidden",
              // }}
              // initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
              animate={{
                // x: FilterDialogIsOpen ? 0 : 100, 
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

                <InputGroup size="sm" className="gap-2">
                  <DDL
                    className={"w-[120px]"}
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
                    title_maxLength={8}
                    checkall={(el) => {
                      setclasses(el);
                    }}
                    select_item={(el, status) => {
                      setclasses([...classes, parseInt(el.value)]);
                    }}
                    remove_item={(el, status) => {
                      // setclasses([...classes, el.value]);
                      setclasses(
                        classes.filter((li) => {
                          return li != parseInt(el.value);
                        })
                      );
                    }}
                    prefix="classes"
                  />
                  <DDL
                    disabled={classes?.length !== 1}

                    className={"w-[80px]"}
                    selected_arr={sections}
                    defaultTitle={"Sections"}
                    options={section_list}
                    title={section_list
                      .filter((li) => {
                        return sections.includes(parseInt(li.value));
                      })
                      .map((li) => {
                        return li.label;
                      })
                      .toString()}
                    title_maxLength={16}
                    checkall={(el) => {
                      setsections(el);
                    }}
                    select_item={(el, status) => {
                      setsections([...sections, parseInt(el.value)]);
                    }}
                    remove_item={(el, status) => {
                      // setsections([...sections, el.value]);
                      setsections(
                        sections.filter((li) => {
                          return li != parseInt(el.value);
                        })
                      );
                    }}
                    prefix="sections"
                  />
                </InputGroup>
                <div
                  style={{
                    // width: "400px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <DDL
                    className={"w-[90px]"}
                    selected_arr={selected_month_list}
                    defaultTitle={"Months"}
                    options={month_options}
                    title={month_options
                      .filter((li) => {
                        return selected_month_list.includes(parseInt(li.value));
                      })
                      .map((li) => {
                        return li.label;
                      })
                      .toString()}
                    title_maxLength={16}
                    checkall={(el) => {
                      setselected_month_list(el);
                    }}
                    select_item={(el, status) => {
                      setselected_month_list([
                        ...selected_month_list,
                        parseInt(el.value),
                      ]);
                    }}
                    remove_item={(el, status) => {
                      // setclasses([...classes, el.value]);
                      setselected_month_list(
                        selected_month_list.filter((li) => {
                          return li != parseInt(el.value);
                        })
                      );
                    }}
                    prefix="months"
                  />
                  <DDL
                    className={"w-[180px]"}
                    selected_arr={selected_header}
                    defaultTitle={"Headers"}
                    options={header_options}
                    title={
                      selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
                        ? "Headers"
                        : header_options
                          .filter((li) => selected_header.includes(li.value?.toString()))
                          .map((li) => li.label)
                          .toString()
                    }
                    title_maxLength={16}
                    checkall={(el) => {
                      setselected_header(el.map((x) => x?.toString()));
                    }}
                    select_item={(el, status) => {
                      setselected_header([...selected_header, el.value?.toString()]);
                    }}
                    remove_item={(el, status) => {
                      setselected_header(
                        selected_header.filter((li) => li !== el.value?.toString())
                      );
                    }}
                    prefix={"header_list"}
                  />

                </div>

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
                disabled={headWiseCollection?.header?.length === 0}
                placement="middle-end-top"
                renderTitle={renderToggle}
              >
                {check_permission(permissions, EXCEL) && (
                  <Dropdown.Item
                    onClick={() => {
                      downloadXLS(headWiseCollection);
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
      <div className="w-full px-2">
        {/* */}

        {loader ? (
          <div className="flex flex-1 justify-center items-center">
            <Spinner size={40} indicator={ImSpinner9} />
          </div>
        ) : (
          <>
            {!filterDataByHeader(selected_month_list, selected_header, data)?.header ||
              filterDataByHeader(selected_month_list, selected_header, data)?.header?.length === 0 ? (

              <Not_found_comp />
            ) : (
              <>
                <div style={{ overflowX: "auto", maxWidth: "100%" }}>
                  <table style={{ width: "100%" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
                        {filterDataByHeader(selected_month_list, selected_header, data)?.header &&
                          filterDataByHeader(selected_month_list, selected_header, data)?.header?.length > 0 &&
                          filterDataByHeader(selected_month_list, selected_header, data)?.header?.map((el, index) => {
                            return (
                              <th
                                key={index}
                                className="py-2"
                                style={
                                  index > 0
                                    ? { textAlign: "end", paddingRight: "20px" }
                                    : { textAlign: "center" }
                                }
                              >
                                {el?.replaceAll("Fee", "")}
                              </th>
                            );
                          })}
                      </tr>
                    </thead>
                    <tbody className={`border-b bg-white ${uiMatches ? "" : "text-[12px]"}`}>
                      {filterDataByHeader(selected_month_list, selected_header, data)?.result?.length > 0 &&
                        filterDataByHeader(selected_month_list, selected_header, data)?.result.map((li, rowIndex) => {
                          const result = filterDataByHeader(selected_month_list, selected_header, data)?.result;
                          const isLastRow = rowIndex === result.length - 1;

                          return (
                            <tr key={rowIndex} className={`border-b ${isLastRow ? "font-bold" : ""}`}>
                              {li.map((el, index) => {
                                const commonStyle = {
                                  background: isLastRow ? "#f9fafc" : index === 0 ? "#f9fafc" : "transparent",
                                  textAlign: index > 0 ? "end" : "center",
                                  paddingRight: index > 0 ? "20px" : "0px",
                                  fontWeight: index === 0 || isLastRow ? "bold" : "normal",
                                };

                                return (
                                  <td key={index} className="py-2" style={commonStyle}>
                                    {index === 0 ? el : Get_rounded_num_inr(el)}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}


                    </tbody>
                  </table>
                </div>

              </>
            )}
          </>
        )}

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
                <InputGroup size="sm" className="gap-2 grid grid-cols-1">
                  <DDL
                    // className={"w-[180px]"}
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
                      setclasses(el);
                    }}
                    select_item={(el, status) => {
                      setclasses([...classes, parseInt(el.value)]);
                    }}
                    remove_item={(el, status) => {
                      // setclasses([...classes, el.value]);
                      setclasses(
                        classes.filter((li) => {
                          return li != parseInt(el.value);
                        })
                      );
                    }}
                    prefix="classes"
                  />
                  <DDL
                    disabled={classes?.length !== 1}

                    // className={"w-[100px]"}
                    selected_arr={sections}
                    defaultTitle={"Sections"}
                    options={section_list}
                    title={section_list
                      .filter((li) => {
                        return sections.includes(parseInt(li.value));
                      })
                      .map((li) => {
                        return li.label;
                      })
                      .toString()}
                    title_maxLength={16}
                    checkall={(el) => {
                      setsections(el);
                    }}
                    select_item={(el, status) => {
                      setsections([...sections, parseInt(el.value)]);
                    }}
                    remove_item={(el, status) => {
                      // setsections([...sections, el.value]);
                      setsections(
                        sections.filter((li) => {
                          return li != parseInt(el.value);
                        })
                      );
                    }}
                    prefix="sections"
                  />
                </InputGroup>
                <div
                  // style={{
                  //   width: "400px",
                  //   display: "flex",
                  //   flexDirection: "column",
                  //   justifyContent: "space-between",
                  //   alignItems: "center",
                  //   gap: 4,
                  // }}
                  className="grid grid-cols-1 gap-2"
                >
                  <DDL
                    // className={"w-[100%]"}
                    selected_arr={selected_month_list}
                    defaultTitle={"Select Months"}
                    options={month_options}
                    title={month_options
                      .filter((li) => {
                        return selected_month_list.includes(parseInt(li.value));
                      })
                      .map((li) => {
                        return li.label;
                      })
                      .toString()}
                    title_maxLength={16}
                    checkall={(el) => {
                      setselected_month_list(el);
                    }}
                    select_item={(el, status) => {
                      setselected_month_list([
                        ...selected_month_list,
                        parseInt(el.value),
                      ]);
                    }}
                    remove_item={(el, status) => {
                      // setclasses([...classes, el.value]);
                      setselected_month_list(
                        selected_month_list.filter((li) => {
                          return li != parseInt(el.value);
                        })
                      );
                    }}
                    prefix="months"
                  />
                  <DDL
                    // className={"w-[100%]"}
                    selected_arr={selected_header}
                    defaultTitle={"Select Headers"}
                    options={header_options}
                    title={
                      selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
                        ? "Select Headers"
                        : header_options
                          .filter((li) => selected_header.includes(li.value?.toString()))
                          .map((li) => li.label)
                          .toString()
                    }
                    title_maxLength={16}
                    checkall={(el) => {
                      setselected_header(el.map((x) => x?.toString()));
                    }}
                    select_item={(el, status) => {
                      setselected_header([...selected_header, el.value?.toString()]);
                    }}
                    remove_item={(el, status) => {
                      setselected_header(
                        selected_header.filter((li) => li !== el.value?.toString())
                      );
                    }}
                    prefix={"header_list"}
                  />

                </div>
              </div>
            </div>
          </div>
        ))
      }
    </>
  );
};

export default Fee_collection_chart;