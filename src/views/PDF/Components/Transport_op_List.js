// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//   get_TransportOp_StudentList,
//   get_pickups_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import {
//   Dropdown,
//   Input,
//   Pagination,
//   Select,
//   Spinner,
//   Tooltip,
// } from "components/ui";
// import NavHeading from "utilities/NavHeading";
// // import { HiDownload } from "react-icons/hi";
// import { HiDownload, HiOutlineFilter } from "react-icons/hi";

// import { borderColors } from "utilities/color";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import DDL from "utilities/DDL";
// import { useDispatch, useSelector } from "react-redux";
// import Papa from "papaparse";
// import Transport_Opted_Comp from "./Print_Comps/Transport_Opted_Comp";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import {
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   check_permission,
//   getPermissionsByPath,
//   get_table_index,
//   page_options,
// } from "constants/app.constant";
// import { useLocation } from "react-router-dom";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";
// const options = page_options
// const Transport_op_List = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const [fee_arr, setfee_arr] = useState([]);
//   const [start_date, setstart_date] = useState(new Date());
//   const [end_date, setend_date] = useState(new Date());
//   const [loader, setloader] = useState(false);
//   const [print_comp, setprint_comp] = useState(false);
//   const [pageSize, setPageSize] = useState(options[0].value);
//   const [offset, setoffset] = useState(0);
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data.db_name;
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
//   const [pickup_list, setpickup_list] = useState([]);
//   const get_pickups = () => {
//     get_pickups_api()
//       .then((res) => {
//         setpickup_list(
//           res?.data
//             ?.map((item) => {
//               return { label: item?.location_name, value: item?.id };
//             })
//             .sort((a, b) => {
//               if (a.label < b.label) {
//                 return -1;
//               }
//               if (a.label > b.label) {
//                 return 1;
//               }
//               return 0;
//             })
//         );
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   // useEffect(get_pickups, []);
//   const [total_count, setcount] = useState(0);
//   const [print_data, setprint_data] = useState([]);
//   const get_feeExemption = () => {
//     setloader(true);
//     const param = {
//       search_query: search_text,
//       class_id: classes,
//       routes: selected_location,
//       limit: print_comp ? total_count : pageSize,
//       offset: print_comp ? 0 : offset,
//       route_flag: pickup_list?.length == 0
//     };
//     get_TransportOp_StudentList(param)
//       .then((res) => {
//         setloader(false);
//         if (res?.data?.route_data?.length > 0) {
//           setpickup_list(
//             res?.data?.route_data
//               ?.map((item) => {
//                 return { label: item?.location_name, value: item?.id };
//               })
//               .sort((a, b) => {
//                 if (a.label < b.label) {
//                   return -1;
//                 }
//                 if (a.label > b.label) {
//                   return 1;
//                 }
//                 return 0;
//               })
//           );
//         }
//         if (res?.data) {
//           if (!print_comp) {
//             setfee_arr(res?.data?.data);
//             setcount(res?.data?.total_count);
//           } else {

//             setprint_data(res?.data?.data);
//             setprint_comp(false);
//           }
//         } else {
//           // OpenNotification("danger", "No data found");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occurred!");
//       });
//   };


//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);
//   const [search_text, setsearch_text] = useState("");
//   const [classes, setclasses] = useState([]);
//   const [selected_location, setselected_location] = useState([]);
//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });
//   useEffect(() => {
//     get_feeExemption();
//   }, [search_text, classes, selected_location, pageSize, offset, print_comp]);
//   const downloadXLS = (arr) => {
//     const key_array = [
//       "#",
//       "Reg/SR",
//       "Name",
//       "Father Name",
//       "Class",
//       "Amount",
//       "Disc | Location",
//     ];
//     const xl_data = arr.map((li, index) => {
//       return [
//         index + 1,
//         li.regno,
//         li.name,
//         li.father_name,
//         li.class_name,
//         li.amount,
//         li.location,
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
//   const generatepdf2 = useReactToPrint({
//     documentTitle: "",
//     content: () => ref_p.current,
//   });

//   useEffect(() => {
//     if (print_comp) {
//       generatepdf2();
//       setprint_comp(false);
//     }
//   }, [print_comp, print_data]);

//   const create_pdf2 = () => {
//     setloader(true);
//     const param = {
//       search_query: search_text,
//       class_id: classes,
//       routes: selected_location,
//       limit: total_count,
//       offset: 0,
//     };
//     get_TransportOp_StudentList(param)
//       .then((res) => {
//         setloader(false);
//         if (res?.data) {
//           setprint_data(res?.data?.data);
//           setprint_comp(true)
//         } else {
//           // OpenNotification("danger", "No data found");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occurred!");
//       });
//   };
//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);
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
//         <Transport_Opted_Comp fee_arr={print_data} ref_p={ref_p} />
//       )}
//       <NavHeading heading={"Transport Opted"} />
//       <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b">
//         <span className="text-[20px]">
//           {" "}
//           {"Records"} {"(" + total_count + ")"}
//         </span>
//         {/* <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             gap: 4,
//           }}
//         >
//           <DDL
//             className={"w-[200px]"}
//             selected_arr={selected_location}
//             defaultTitle={"Select Location"}
//             options={pickup_list.sort()}
//             title={pickup_list
//               .filter((li) => {
//                 return selected_location.includes(parseInt(li.value));
//               })
//               .map((li) => {
//                 return li.label;
//               })
//               .toString()}
//             title_maxLength={16}
//             checkall={(el) => {
//               setselected_location(el);
//             }}
//             select_item={(el, status) => {
//               setselected_location([...selected_location, parseInt(el.value)]);
//             }}
//             remove_item={(el, status) => {
//               setselected_location(
//                 selected_location.filter((li) => {
//                   return li != parseInt(el.value);
//                 })
//               );
//             }}
//             prefix="Select Location"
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
//               setclasses(el);
//             }}
//             select_item={(el, status) => {
//               setclasses([...classes, parseInt(el.value)]);
//             }}
//             remove_item={(el, status) => {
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
//               setsearch_text(e.target.value);
//             }}
//             type={"text"}
//           />
//           {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
//             <Dropdown
//               disabled={fee_arr.length === 0}
//               placement="middle-end-top"
//               renderTitle={renderToggle}
//             >
//               {check_permission(permissions, '5') && (
//                 <Dropdown.Item
//                   onClick={() => {
//                     downloadXLS(fee_arr);
//                   }}
//                   eventKey="a"
//                 >
//                   <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                 </Dropdown.Item>
//               )}
//               {check_permission(permissions, '4') && (
//                 <Dropdown.Item eventKey="b">
//                   <p
//                     onClick={() => {
//                       create_pdf2();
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
//               // initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
//               // animate={{ x: FilterDialogIsOpen ? 0 : 100, opacity: FilterDialogIsOpen ? 1 : 0 }} // Animate right to left
//               // exit={{ x: 100, opacity: 0 }} // Move back left when closing
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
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
//                 <DDL
//                   className={"w-[200px]"}
//                   selected_arr={selected_location}
//                   defaultTitle={"Select Location"}
//                   options={pickup_list.sort()}
//                   title={pickup_list
//                     .filter((li) => {
//                       return selected_location.includes(parseInt(li.value));
//                     })
//                     .map((li) => {
//                       return li.label;
//                     })
//                     .toString()}
//                   title_maxLength={16}
//                   checkall={(el) => {
//                     setselected_location(el);
//                   }}
//                   select_item={(el, status) => {
//                     setselected_location([...selected_location, parseInt(el.value)]);
//                   }}
//                   remove_item={(el, status) => {
//                     // setselected_location([...classes, el.value]);
//                     setselected_location(
//                       selected_location.filter((li) => {
//                         return li != parseInt(el.value);
//                       })
//                     );
//                   }}
//                   prefix="Select Location"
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
//                     setclasses(el);
//                   }}
//                   select_item={(el, status) => {
//                     setclasses([...classes, parseInt(el.value)]);
//                   }}
//                   remove_item={(el, status) => {
//                     // setclasses([...classes, el.value]);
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
//             {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
//               <Dropdown
//                 disabled={fee_arr.length === 0}
//                 placement="middle-end-top"
//                 renderTitle={renderToggle}
//               >
//                 {check_permission(permissions, '5') && (
//                   <Dropdown.Item
//                     onClick={() => {
//                       downloadXLS(fee_arr);
//                     }}
//                     eventKey="a"
//                   >
//                     <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                   </Dropdown.Item>
//                 )}
//                 {check_permission(permissions, '4') && (
//                   <Dropdown.Item eventKey="b">
//                     <p
//                       onClick={() => {
//                         create_pdf2();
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
//       <div className="w-full ">
//         <div className="w-full px-2">
//           <div style={{ width: "100%", height: "75vh", overflow: "auto" }}>
//             <table style={{ width: "100%", borderCollapse: "collapse" }}>
//               <thead>
//                 <tr
//                   style={{
//                     backgroundColor: "#F9FAFC",
//                     position: "sticky",
//                     top: 0,
//                     zIndex: 1,
//                   }}
//                 >
//                   <th
//                     className="py-2"
//                     style={{ textAlign: "end", paddingRight: "10px" }}
//                   >
//                     {"#"}
//                   </th>
//                   <th style={{ textAlign: "start", paddingRight: "0px" }}>
//                     {"Reg/SR "}
//                   </th>
//                   <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                     {"Name"}
//                   </th>
//                   <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                     {"Father Name"}
//                   </th>
//                   <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                     {"Class"}
//                   </th>
//                   <th style={{ textAlign: "start", paddingRight: "10px" }}>
//                     {"Amount"}
//                   </th>
//                   <th style={{ textAlign: "start", paddingRight: "10px" }}>
//                     {"Location | Disc"}
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="border-b bg-white">
//                 {fee_arr?.length > 0 &&
//                   fee_arr?.map((el, index) => {
//                     return (
//                       <tr className="border-b">
//                         <td
//                           className="py-2"
//                           style={{ textAlign: "end", paddingRight: "10px" }}
//                         >
//                           {get_table_index(pageSize, page, index)}
//                         </td>
//                         <td
//                           style={{ textAlign: "start", paddingRight: "10px" }}
//                         >
//                           {el.regno}
//                         </td>
//                         <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                           {el.name}
//                         </td>
//                         <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                           {el.father_name}
//                         </td>
//                         <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                           {el.class_name}
//                         </td>
//                         <td
//                           style={{ textAlign: "start", paddingRight: "10px" }}
//                         >
//                           {el?.amount}
//                         </td>
//                         <td
//                           style={{ textAlign: "start", paddingRight: "10px" }}
//                         >
//                           {el?.pickup_point}
//                           {el?.exemption ? " (" + el?.exemption + "%)" : null}
//                         </td>
//                       </tr>
//                     );
//                   })}
//               </tbody>
//             </table>
//             {loader ? (
//               <div className="flex flex-1 justify-center items-center">
//                 <Spinner size={40} indicator={ImSpinner9} />
//               </div>
//             ) : (
//               fee_arr?.length == 0 && <Not_found_comp />
//             )}
//           </div>
//           <div
//             // className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//             // style={{
//             //   position: "fixed",
//             //   bottom: "0px",
//             //   right: "16px",
//             //   width: "80.3%",
//             // }}
//             className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//             style={paginationStyle}
//           >
//             <Pagination
//               pageSize={pageSize}
//               total={parseInt(total_count)}
//               onChange={onPaginationChange}
//             />
//             <div style={{ minWidth: 120 }}>
//               <Select
//                 menuPlacement="top"
//                 size="sm"
//                 isSearchable={false}
//                 defaultValue={options[0]}
//                 options={options}
//                 onChange={(selected) => onPageSelect(selected)}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//       {
//         !matches &&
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

//                 <DDL
//                   // className={"w-[200px]"}
//                   selected_arr={selected_location}
//                   defaultTitle={"Select Location"}
//                   options={pickup_list.sort()}
//                   title={pickup_list
//                     .filter((li) => {
//                       return selected_location.includes(parseInt(li.value));
//                     })
//                     .map((li) => {
//                       return li.label;
//                     })
//                     .toString()}
//                   title_maxLength={16}
//                   checkall={(el) => {
//                     setselected_location(el);
//                   }}
//                   select_item={(el, status) => {
//                     setselected_location([...selected_location, parseInt(el.value)]);
//                   }}
//                   remove_item={(el, status) => {
//                     // setselected_location([...classes, el.value]);
//                     setselected_location(
//                       selected_location.filter((li) => {
//                         return li != parseInt(el.value);
//                       })
//                     );
//                   }}
//                   prefix="Select Location"
//                 />
//                 <DDL
//                   // className={"w-[200px]"}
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
//                     setclasses(el);
//                   }}
//                   select_item={(el, status) => {
//                     setclasses([...classes, parseInt(el.value)]);
//                   }}
//                   remove_item={(el, status) => {
//                     // setclasses([...classes, el.value]);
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
//                   // className={"w-[200px]"}
//                   value={search_text}
//                   onChange={(e) => {
//                     setsearch_text(e.target.value);
//                   }}
//                   type={"text"}
//                 />
//                 {/* 

//                                             </div> */}

//               </div>

//               <div>
//                 {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
//                   <Dropdown
//                     disabled={fee_arr.length === 0}
//                     placement="middle-end-top"
//                     renderTitle={renderToggle}
//                   >
//                     {check_permission(permissions, '5') && (
//                       <Dropdown.Item
//                         onClick={() => {
//                           downloadXLS(fee_arr);
//                         }}
//                         eventKey="a"
//                       >
//                         <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                       </Dropdown.Item>
//                     )}
//                     {check_permission(permissions, '4') && (
//                       <Dropdown.Item eventKey="b">
//                         <p
//                           onClick={() => {
//                             create_pdf2();
//                           }}
//                           style={{ textAlign: "center", width: "100%" }}
//                         >
//                           PDF
//                         </p>
//                       </Dropdown.Item>
//                     )}
//                   </Dropdown>
//                 )}

//               </div>
//             </div>
//           </div>
//         ))
//       }
//     </>
//   );
// };

// export default Transport_op_List;









import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_TransportOp_StudentList,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import {
  Dropdown,
  Input,
  Pagination,
  Select,
  Spinner,
  Tooltip,
} from "components/ui";
import NavHeading from "utilities/NavHeading";
import { HiDownload, HiOutlineFilter } from "react-icons/hi";

import { borderColors } from "utilities/color";
import Not_found_comp from "utilities/Not_found";
import { ImSpinner9 } from "react-icons/im";
import DDL from "utilities/DDL";
import { useDispatch, useSelector } from "react-redux";
import Papa from "papaparse";
import Transport_Opted_Comp from "./Print_Comps/Transport_Opted_Comp";
import CryptoJS from "crypto-js";
import {
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getPermissionsByPath,
  get_table_index,
  page_options,
} from "constants/app.constant";
import { useLocation, useNavigate } from "react-router-dom";
import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
const options = page_options
const Transport_op_List = ({ subNav }) => {
  const ref_p = useRef(null);
  const [fee_arr, setfee_arr] = useState([]);
  const [loader, setloader] = useState(false);
  const [print_comp, setprint_comp] = useState(false);
  const [pageSize, setPageSize] = useState(options[0].value);
  const [offset, setoffset] = useState(0);
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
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
  const [pickup_list, setpickup_list] = useState([]);

  // useEffect(get_pickups, []);
  const [total_count, setcount] = useState(0);
  const [print_data, setprint_data] = useState([]);
  const get_feeExemption = () => {
    setloader(true);
    const param = {
      search_query: search_text,
      class_id: classes,
      routes: selected_location,
      limit: print_comp ? total_count : pageSize,
      offset: print_comp ? 0 : offset,
      route_flag: pickup_list?.length == 0
    };
    get_TransportOp_StudentList(param)
      .then((res) => {
        setloader(false);
        if (res?.data?.route_data?.length > 0) {
          setpickup_list(
            res?.data?.route_data
              ?.map((item) => ({
                label: item?.location_name,
                value: item?.id,
              }))
              .filter((item, index, self) =>
                index === self.findIndex(
                  (t) => t.label === item.label && t.value === item.value
                )
              )
              .sort((a, b) => a.label.localeCompare(b.label))
          );

        }
        if (res?.data) {
          if (!print_comp) {
            setfee_arr(res?.data?.data);
            setcount(res?.data?.total_count);
          } else {

            setprint_data(res?.data?.data);
            setprint_comp(false);
          }
        } else {
          // OpenNotification("danger", "No data found");
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occurred!");
      });
  };


  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);
  const [search_text, setsearch_text] = useState("");
  const [classes, setclasses] = useState([]);
  const [selected_location, setselected_location] = useState([]);
  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });
  const timeoutRef = useRef(null);
  const initialLoadRef = useRef(true);

  // 🔁 Debounced effect for search_text only
  useEffect(() => {
    if (initialLoadRef.current) return; // skip debounce on first load

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      get_feeExemption();
    }, 500);

    return () => clearTimeout(timeoutRef.current);
  }, [search_text]);

  useEffect(() => {
    get_feeExemption();
    initialLoadRef.current = false; // after first actual call
  }, [classes, selected_location, pageSize, offset]);

  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "Reg/SR",
      "Name",
      "Father Name",
      "Class",
      "Amount",
      "Disc | Location",
      "Vehicle"
    ];
    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.regno,
        li.name,
        li.father_name,
        li.class_name,
        li.net_amount,
        li.location,
        li?.vehicle_num,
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
  const generatepdf2 = useReactToPrint({
    documentTitle: "",
    content: () => ref_p.current,
  });

  useEffect(() => {
    if (print_comp) {
      generatepdf2();
      setprint_comp(false);
    }
  }, [print_comp, print_data]);

  const create_pdf2 = () => {
    setloader(true);
    const param = {
      search_query: search_text,
      class_id: classes,
      routes: selected_location,
      limit: total_count,
      offset: 0,
    };
    get_TransportOp_StudentList(param)
      .then((res) => {
        setloader(false);
        if (res?.data) {
          setprint_data(res?.data?.data);
          setprint_comp(true)
        } else {
          // OpenNotification("danger", "No data found");
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occurred!");
      });
  };
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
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
  const route_data = useLocation()
  useEffect(() => {
    if (route_data?.state?.vehicle_num) {
      setFilterIsOpen(true)
      setsearch_text(route_data?.state?.vehicle_num)
    }
  }, [route_data?.state?.vehicle_num])
  return (
    <>
      {print_comp && (
        <Transport_Opted_Comp fee_arr={print_data} ref_p={ref_p} />
      )}
      <NavHeading heading={"Transport Opted"} />
      <div className="flex w-full justify-between items-center px-4 py-1 bg-white border-b">
        <span style={{ fontSize: "18px" }}>
          {" "}
          {"Records"} {"(" + total_count + ")"}
        </span>
        <div className='flex items-center gap-2'>
          {matches && (
            <motion.div
              className="flex"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                transform: "translate(-50%, -50%)",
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
                <DDL
                  className={"w-[200px]"}
                  selected_arr={selected_location}
                  defaultTitle={"Select Location"}
                  options={pickup_list.sort()}
                  title={pickup_list
                    .filter((li) => {
                      return selected_location.includes(parseInt(li.value));
                    })
                    .map((li) => {
                      return li.label;
                    })
                    .toString()}
                  title_maxLength={16}
                  checkall={(el) => {
                    setselected_location(el);
                  }}
                  select_item={(el, status) => {
                    setselected_location([...selected_location, parseInt(el.value)]);
                  }}
                  remove_item={(el, status) => {
                    setselected_location(
                      selected_location.filter((li) => {
                        return li != parseInt(el.value);
                      })
                    );
                  }}
                  prefix="Select Location"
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
                    setclasses(el);
                  }}
                  select_item={(el, status) => {
                    setclasses([...classes, parseInt(el.value)]);
                  }}
                  remove_item={(el, status) => {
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
                    setoffset(0)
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
            onClick={matches ? openFilterDialog : handleModalOpen}

          >
            <Tooltip title={"Filter"}>
              <HiOutlineFilter size={24} />
            </Tooltip>
          </div>
          <div>
            {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
              <Dropdown
                disabled={fee_arr.length === 0}
                placement="middle-end-top"
                renderTitle={renderToggle}
              >
                {check_permission(permissions, '5') && (
                  <Dropdown.Item
                    onClick={() => {
                      // downloadXLS(fee_arr);
                      const param = {
                        search_query: search_text,
                        class_id: classes,
                        routes: selected_location,
                        limit: total_count,
                        offset: 0,
                      };
                      get_TransportOp_StudentList(param)
                        .then((res) => {
                          setloader(false);
                          if (res?.data) {
                            downloadXLS(res?.data?.data);
                            // setprint_comp(true)
                          } else {
                            // OpenNotification("danger", "No data found");
                          }
                        })
                        .catch((err) => {
                          console.log(err);
                          OpenNotification("danger", "Some error occurred!");
                        });
                    }}
                    eventKey="a"
                  >
                    <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
                  </Dropdown.Item>
                )}
                {check_permission(permissions, '4') && (
                  <Dropdown.Item eventKey="b">
                    <p
                      onClick={() => {
                        create_pdf2();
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
      <div className="w-full ">
        <div className="w-full px-2">
          <div style={{ width: "100%", height: "75vh", overflow: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr
                  style={{
                    backgroundColor: "#F9FAFC",
                    position: "sticky",
                    top: 0,
                    zIndex: 1,
                  }}
                  className={`${uiMatches ? "" : "text-[13px]"}`}
                >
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
                  {/* <th style={{ textAlign: "start" }}>
                    {"Father Name"}
                  </th> */}
                  {uiMatches ?
                    <th style={{ textAlign: "start" }}>
                      {"Father Name"}
                    </th>
                    : ""}
                  <th style={{ textAlign: "start" }}>
                    {"Class"}
                  </th>
                  <th style={{ textAlign: "start", }}>
                    {"Amount"}
                  </th>
                  <th style={{ textAlign: "start", }}>
                    {"Location | Disc"}
                  </th>
                  <th style={{ textAlign: "start", paddingRight: "10px" }}>
                    {"Month"}
                  </th>
                  <th style={{ textAlign: "start", paddingLeft: "10px" }}>
                    {"Vehicle"}
                  </th>
                </tr>
              </thead>
              {/* <tbody className="border-b bg-white">
                {fee_arr?.length > 0 &&
                  fee_arr?.map((el, index) => {
                    return (
                      <tr className={`border-b ${uiMatches ? "" : "text-[12px]"}`}>
                        <td
                          className="py-2"
                          style={{ textAlign: "end", paddingRight: "10px" }}
                        >
                          {get_table_index(pageSize, page, index)}
                        </td>
                        <td
                          style={{ textAlign: "start", }}
                        >
                          {el.regno}
                        </td>
                        <td style={{ textAlign: "start" }}>
                          {el.name}
                        </td>
                        {uiMatches ?
                          <td style={{ textAlign: "start" }}>
                            {el.father_name}
                          </td>
                          : ""}
                        <td style={{ textAlign: "start" }}>
                          {el.class_name}
                        </td>
                        <td
                          style={{ textAlign: "start", }}
                        >
                          {el?.net_amount}
                        </td>
                        <td
                          style={{ textAlign: "start", }}
                        >
                          {el?.pickup_point}
                          {el?.exemption ? " (" + el?.exemption + "%)" : null}
                        </td>
                        <td
                          style={{ textAlign: "start", }}
                        >
                          {el?.vehicle_num}
                        </td>
                      </tr>
                    );
                  })}
              </tbody> */}
              <tbody className="border-b bg-white">
                {loader ? (
                  <tr>
                    <td colSpan={8}>
                      <div className="flex justify-center items-center py-4 w-full">
                        <Spinner size={40} indicator={ImSpinner9} />
                      </div>
                    </td>
                  </tr>
                ) : fee_arr?.length > 0 ? (
                  fee_arr.map((el, index) => (
                    <tr
                      key={index}
                      className={`border-b transition duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"
                        }`}
                    >
                      <td className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>
                        {get_table_index(pageSize, page, index)}
                      </td>
                      <td style={{ textAlign: "start" }}>{el.regno}</td>
                      <td style={{ textAlign: "start" }}>{el.name}</td>
                      {uiMatches && (
                        <td style={{ textAlign: "start" }}>{el.father_name}</td>
                      )}
                      <td style={{ textAlign: "start" }}>{el.class_name}</td>
                      <td style={{ textAlign: "start" }}>{el?.net_amount}</td>
                      <td style={{ textAlign: "start" }}>
                        {el?.pickup_point}
                        {el?.exemption ? ` (${el?.exemption}%)` : null}
                      </td>
                      <td style={{ textAlign: "start" }}>
                        {el?.start_month
                          ? new Date(0, el.start_month - 1).toLocaleString("default", { month: "short" })
                          : ""}
                      </td>


                      <td style={{ textAlign: "start" }}>{el?.vehicle_num}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="text-center py-4">
                      <Not_found_comp />
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
            {/* {loader ? (
              <div className="flex flex-1 justify-center items-center">
                <Spinner size={40} indicator={ImSpinner9} />
              </div>
            ) : (
              fee_arr?.length == 0 && <Not_found_comp />
            )} */}
          </div>
          <div
            // className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
            // style={{
            //   position: "fixed",
            //   bottom: "0px",
            //   right: "16px",
            //   width: "80.3%",
            // }}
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
                defaultValue={options[0]}
                options={options}
                onChange={(selected) => onPageSelect(selected)}
              />
            </div>
          </div>
        </div>
      </div>
      {
        !matches &&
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

                <DDL
                  // className={"w-[200px]"}
                  selected_arr={selected_location}
                  defaultTitle={"Select Location"}
                  options={pickup_list.sort()}
                  title={pickup_list
                    .filter((li) => {
                      return selected_location.includes(parseInt(li.value));
                    })
                    .map((li) => {
                      return li.label;
                    })
                    .toString()}
                  title_maxLength={16}
                  checkall={(el) => {
                    setselected_location(el);
                  }}
                  select_item={(el, status) => {
                    setselected_location([...selected_location, parseInt(el.value)]);
                  }}
                  remove_item={(el, status) => {
                    // setselected_location([...classes, el.value]);
                    setselected_location(
                      selected_location.filter((li) => {
                        return li != parseInt(el.value);
                      })
                    );
                  }}
                  prefix="Select Location"
                />
                <DDL
                  // className={"w-[200px]"}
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
                <Input
                  size="sm"
                  placeholder="Search Here"
                  // className={"w-[200px]"}
                  value={search_text}
                  onChange={(e) => {
                    setsearch_text(e.target.value);
                  }}
                  type={"text"}
                />
                {/* 
                    
                                            </div> */}

              </div>

              {/* <div>
                {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
                  <Dropdown
                    disabled={fee_arr.length === 0}
                    placement="middle-end-top"
                    renderTitle={renderToggle}
                  >
                    {check_permission(permissions, '5') && (
                      <Dropdown.Item
                        onClick={() => {
                          downloadXLS(fee_arr);
                        }}
                        eventKey="a"
                      >
                        <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
                      </Dropdown.Item>
                    )}
                    {check_permission(permissions, '4') && (
                      <Dropdown.Item eventKey="b">
                        <p
                          onClick={() => {
                            create_pdf2();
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
        ))
      }
    </>
  );
};

export default Transport_op_List;