// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//   get_feeExemption_StudentList,
//   get_exemptions_option,
// } from "services/SchoolService";
// import {
//   Dialog,
//   Dropdown,
//   Input,
//   Pagination,
//   Select,
//   Spinner,
//   Tooltip,
// } from "components/ui";
// import NavHeading from "utilities/NavHeading";
// import { borderColors } from "utilities/color";
// import { HiDownload, HiOutlineFilter } from "react-icons/hi";
// import Not_found_comp from "utilities/Not_found";
// import { ImSpinner9 } from "react-icons/im";
// import DDL from "utilities/DDL";
// import Papa from "papaparse";
// import { useDispatch, useSelector } from "react-redux";
// import Fee_Exempted_Student from "./Print_Comps/Fee_Exempted_Student";
// import CryptoJS from "crypto-js";
// import {
//   SCHOOL_DATA_ENCRYPTION_KEY,
//   check_permission,
//   getPermissionsByPath,
//   get_table_index,
//   page_options,
// } from "constants/app.constant";
// import { getSchoolDetails } from "store/base/classSlice";
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";
// import { useLocation } from "react-router-dom";
// import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'

// const options = page_options

// const FeeExemptionStudentList = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const [fee_arr, setfee_arr] = useState([]);
//   const [start_date, setstart_date] = useState(new Date());
//   const [end_date, setend_date] = useState(new Date());
//   const [print_comp, setprint_comp] = useState(false);
//   const [loader, setloader] = useState(false);
//   const { user } = useSelector((state) => state?.auth);
//   const [pageSize, setPageSize] = useState(options[0].value);
//   const [offset, setoffset] = useState(0);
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
//   const [total_count, setcount] = useState(0);
//   const [print_data, setprint_data] = useState([]);

//   const get_feeExemption = () => {
//     setloader(true);
//     const param = {
//       search_query: search_text,
//       class_id: classes,
//       limit: print_comp ? total_count : pageSize,
//       offset: print_comp ? 0 : offset,
//     };
//     get_feeExemption_StudentList(param)
//       .then((res) => {
//         setloader(false);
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
//         setloader(false);
//         console.log(err);
//         // OpenNotification("danger", "Some error occurred!");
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

//   const downloadXLS = (arr) => {
//     const key_array = [
//       "#",
//       "Reg/SR",
//       "Name",
//       "Father Name",
//       "Class",
//       "Exemptions (in %)",
//     ];
//     const xl_data = arr.map((li, index) => {
//       return [
//         index + 1,
//         li.regno,
//         li.name,
//         li.father_name,
//         li.class_name,
//         li.exemptions,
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

//   const onPageSelect = ({ value }) => {
//     setPageSize(value);
//     setpage(1);
//     setoffset(0);
//   };
//   const [page, setpage] = useState(1);
//   const onPaginationChange = (page) => {
//     // console.log(page * pageSize);
//     setpage(page);
//     setoffset((page - 1) * pageSize);
//   };
//   useEffect(() => {
//     get_feeExemption();
//   }, [search_text, classes, pageSize, offset]);

//   const [windowWidth, setWindowWidth] = useState(window.innerWidth);
//   useEffect(() => {
//     function handleResize() {
//       setWindowWidth(window.innerWidth);
//     }

//     window.addEventListener("resize", handleResize);

//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []);
//   const [dialogIsOpen, setIsOpen] = useState(false);

//   const openDialog = () => {
//     // settext("");
//     // setdate_range([]);
//     // setclass_id("");
//     // setclasses([]);
//     if (dialogIsOpen) {
//       setIsOpen(false);
//     } else {
//       setIsOpen(true);
//     }
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     setIsOpen(false);
//   };
//   const matches = useMediaQuery("(min-width:1023px)");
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
//       limit: total_count,
//       offset: 0,
//     };
//     get_feeExemption_StudentList(param)
//       .then((res) => {
//         setloader(false);
//         setprint_data(res?.data?.data);
//         setprint_comp(true);
//       })
//       .catch((err) => {
//         setloader(false);
//         console.log(err);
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
//   return (
//     <>
//       {print_comp && (
//         <Fee_Exempted_Student fee_arr={print_data} ref_p={ref_p} />
//       )}
//       <NavHeading heading={"Exempted"} />
//       <div className="flex w-full  items-center px-4 py-1 bg-white border-b">
//         <span className="text-[20px] flex flex-1 justify-start ">
//           {" "}
//           {"Records (" + (total_count ?? 0) + ")"}
//         </span>
//         <div>
//           {/* {matches && (
//             <motion.div
//               className="w-full mr-2 gap-4 flex items-center justify-end"
//               initial={{ opacity: 0, width: "0px", visibility: "hidden" }} // Initial state
//               animate={{
//                 opacity: dialogIsOpen ? 1 : 0,
//                 width: dialogIsOpen ? windowWidth - 550 : "0px",
//                 visibility: dialogIsOpen ? "visible" : "hidden",
//               }}
//               exit={{ opacity: 0, width: "0px", visibility: "hidden" }} // Exit state
//               transition={{ duration: 0.5 }} // Transition duration
//             >
//               <DDL
//                 className={"w-[200px]"}
//                 selected_arr={classes}
//                 defaultTitle={"Classes"}
//                 options={class_options}
//                 title={class_options
//                   .filter((li) => {
//                     return classes.includes(parseInt(li.value));
//                   })
//                   .map((li) => {
//                     return li.label;
//                   })
//                   .toString()}
//                 title_maxLength={16}
//                 checkall={(el) => {
//                   setclasses(el);
//                 }}
//                 select_item={(el, status) => {
//                   setclasses([...classes, parseInt(el.value)]);
//                 }}
//                 remove_item={(el, status) => {
//                   // setclasses([...classes, el.value]);
//                   setclasses(
//                     classes.filter((li) => {
//                       return li != parseInt(el.value);
//                     })
//                   );
//                 }}
//                 prefix="classes"
//               />
//               <Input
//                 size="sm"
//                 placeholder="Search Here"
//                 className={"w-[200px]"}
//                 value={search_text}
//                 onChange={(e) => {
//                   setsearch_text(e.target.value);
//                 }}
//                 type={"text"}
//               />
//             </motion.div>
//           )} */}
//           {matches && (
//             <motion.div
//               className="w-full mr-2 gap-4 flex items-center justify-end"
//               initial={{ opacity: 0, width: "0px", visibility: "hidden" }} // Initial state
//               animate={{
//                 opacity: dialogIsOpen ? 1 : 0,
//                 width: dialogIsOpen ? windowWidth - 550 : "0px",
//                 visibility: dialogIsOpen ? "visible" : "hidden",
//               }}
//               exit={{ opacity: 0, width: "0px", visibility: "hidden" }} // Exit state
//               transition={{ duration: 0.5 }} // Transition duration
//             >
//               <DDL
//                 className={"w-[200px]"}
//                 selected_arr={classes}
//                 defaultTitle={"Classes"}
//                 options={class_options}
//                 title={class_options
//                   .filter((li) => {
//                     return classes.includes(parseInt(li.value));
//                   })
//                   .map((li) => {
//                     return li.label;
//                   })
//                   .toString()}
//                 title_maxLength={16}
//                 checkall={(el) => {
//                   setclasses(el);
//                 }}
//                 select_item={(el, status) => {
//                   setclasses([...classes, parseInt(el.value)]);
//                 }}
//                 remove_item={(el, status) => {
//                   // setclasses([...classes, el.value]);
//                   setclasses(
//                     classes.filter((li) => {
//                       return li != parseInt(el.value);
//                     })
//                   );
//                 }}
//                 prefix="classes"
//               />
//               <Input
//                 size="sm"
//                 placeholder="Search Here"
//                 className={"w-[200px]"}
//                 value={search_text}
//                 onChange={(e) => {
//                   setsearch_text(e.target.value);
//                 }}
//                 type={"text"}
//               />
//             </motion.div>
//           )}
//         </div>

//         <div
//           style={{
//             padding: "5px 5px 0px 5px",
//             borderRadius: "8px",
//             border: "1px solid " + borderColors.gray,
//             cursor: "pointer",
//           }}
//           onClick={openDialog}
//         >
//           <Tooltip title={"Filter"}>
//             <HiOutlineFilter size={24} />
//           </Tooltip>
//         </div>
//         {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
//           <div className="mx-2">
//             <Dropdown
//               disabled={fee_arr?.length == 0}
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
//           </div>
//         )}

//       </div>
//       <div className="w-full">
//         <div className="w-full px-2">
//           {/* <div style={{ width: "100%", height: "70vh", overflow: "auto" }}>
//             <table style={{ width: "100%" }}>
//               <thead>
//                 <tr style={{ backgroundColor: "#F9FAFC" }}>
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
//                   <th style={{ textAlign: "left", paddingRight: "10px" }}>
//                     {"Exemptions (in %)"}
//                   </th>

//                 </tr>
//               </thead>
//               <tbody className="border-b bg-white">
//                 {fee_arr?.length > 0 &&
//                   fee_arr?.map((el, index) => {
//                     return (
//                       <tr className="border-b" style={{ color: "#000" }}>
//                         <td
//                           className="py-2"
//                           style={{ textAlign: "end", paddingRight: "10px" }}
//                         >
//                           {index + 1}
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
//                           style={{
//                             textAlign: "left",
//                             paddingRight: "10px",
//                             maxWidth: "250px",
//                             fontSize: "13px",
//                           }}
//                         >
//                           {el?.exempt_reason ? (
//                             <Tooltip
//                               title={getExemptionLabelById(el?.exempt_reason)}
//                             >
//                               {el?.exemptions}
//                             </Tooltip>
//                           ) : (
//                             <>{el?.exemptions}</>
//                           )}
//                         </td>

//                       </tr>
//                     );
//                   })}
//               </tbody>
//             </table>
//           </div> */}
//           <div style={{ width: "100%", height: "75vh", overflowY: "auto" }}>
//             <table style={{ width: "100%", borderCollapse: "collapse" }}>
//               <thead style={{ position: "sticky", top: 0, zIndex: 1 }}>
//                 <tr style={{ backgroundColor: "#F9FAFC" }}>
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
//                   <th style={{ textAlign: "left", paddingRight: "10px" }}>
//                     {"Exemptions (in %)"}
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="border-b bg-white">
//                 {fee_arr?.length > 0 &&
//                   fee_arr?.map((el, index) => (
//                     <tr className="border transition duration-300 ease-in-out hover:bg-gray-100">
//                       <td
//                         className="py-2"
//                         style={{ textAlign: "end", paddingRight: "10px" }}
//                       >
//                         {get_table_index(pageSize, page, index)}
//                       </td>
//                       <td style={{ textAlign: "start", paddingRight: "10px" }}>
//                         {el.regno}
//                       </td>
//                       <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                         {el.name}
//                       </td>
//                       <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                         {el.father_name}
//                       </td>
//                       <td style={{ textAlign: "start", paddingLeft: "20px" }}>
//                         {el.class_name}
//                       </td>
//                       <td
//                         style={{
//                           textAlign: "left",
//                           paddingRight: "10px",
//                           maxWidth: "250px",
//                           fontSize: "13px",
//                         }}
//                       >
//                         {el?.exempt_options ? (
//                           <Tooltip
//                             title={el?.exempt_options}
//                           >
//                             {el?.exemptions}
//                           </Tooltip>
//                         ) : (
//                           <>{el?.exemptions}</>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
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
//         {/* {!matches && (
//           <Dialog
//             isOpen={dialogIsOpen}
//             onClose={onDialogClose}
//             onRequestClose={onDialogClose}
//             width={660}
//           >
//             <h4 className="mb-4">Filters</h4>
//             <div>
//               <DDL
//                 className={"w-[200px]"}
//                 selected_arr={classes}
//                 defaultTitle={"Classes"}
//                 options={class_options}
//                 title={class_options
//                   .filter((li) => {
//                     return classes.includes(parseInt(li.value));
//                   })
//                   .map((li) => {
//                     return li.label;
//                   })
//                   .toString()}
//                 title_maxLength={16}
//                 checkall={(el) => {
//                   setclasses(el);
//                 }}
//                 select_item={(el, status) => {
//                   setclasses([...classes, parseInt(el.value)]);
//                 }}
//                 remove_item={(el, status) => {
//                   // setclasses([...classes, el.value]);
//                   setclasses(
//                     classes.filter((li) => {
//                       return li != parseInt(el.value);
//                     })
//                   );
//                 }}
//                 prefix="classes"
//               />
//               <Input
//                 size="sm"
//                 placeholder="Search Here"
//                 className={"w-[200px]"}
//                 value={search_text}
//                 onChange={(e) => {
//                   setsearch_text(e.target.value);
//                 }}
//                 type={"text"}
//               />
//             </div>
//           </Dialog>
//         )} */}
//         {!matches && (
//           <Dialog
//             isOpen={dialogIsOpen}
//             onClose={onDialogClose}
//             onRequestClose={onDialogClose}
//             width={660}
//           >
//             <h4 className="mb-4">Filters</h4>
//             <div className="grid grid-cols-2 gap-4">
//               <DDL
//                 // className={"w-[200px]"}
//                 selected_arr={classes}
//                 defaultTitle={"Classes"}
//                 options={class_options}
//                 title={class_options
//                   .filter((li) => {
//                     return classes.includes(parseInt(li.value));
//                   })
//                   .map((li) => {
//                     return li.label;
//                   })
//                   .toString()}
//                 title_maxLength={16}
//                 checkall={(el) => {
//                   setclasses(el);
//                 }}
//                 select_item={(el, status) => {
//                   setclasses([...classes, parseInt(el.value)]);
//                 }}
//                 remove_item={(el, status) => {
//                   // setclasses([...classes, el.value]);
//                   setclasses(
//                     classes.filter((li) => {
//                       return li != parseInt(el.value);
//                     })
//                   );
//                 }}
//                 prefix="classes"
//               />
//               <Input
//                 size="sm"
//                 placeholder="Search Here"
//                 // className={"w-[200px]"}
//                 value={search_text}
//                 onChange={(e) => {
//                   setsearch_text(e.target.value);
//                 }}
//                 type={"text"}
//               />
//             </div>
//           </Dialog>
//         )}
//       </div>
//     </>
//   );
// };

// export default FeeExemptionStudentList;





//-----------------------------------



import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_feeExemption_StudentList,
  get_exemptions_option,
} from "services/SchoolService";
import {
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
import { HiDownload, HiOutlineFilter } from "react-icons/hi";
import Not_found_comp from "utilities/Not_found";
import { ImSpinner9 } from "react-icons/im";
import DDL from "utilities/DDL";
import Papa from "papaparse";
import { useSelector } from "react-redux";
import Fee_Exempted_Student from "./Print_Comps/Fee_Exempted_Student";
import CryptoJS from "crypto-js";
import {
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getPermissionsByPath,
  get_table_index,
  page_options,
} from "constants/app.constant";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
const options = page_options
const FeeExemptionStudentList = ({ subNav }) => {
  const ref_p = useRef(null);
  const [fee_arr, setfee_arr] = useState([]);
  const [print_comp, setprint_comp] = useState(false);
  const [loader, setloader] = useState(false);
  const { user } = useSelector((state) => state?.auth);
  const [pageSize, setPageSize] = useState(options[0].value);
  const [offset, setoffset] = useState(0);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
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
  const [total_count, setcount] = useState(0);
  const [print_data, setprint_data] = useState([]);
  const get_feeExemption = () => {
    setloader(true);
    const param = {
      search_query: search_text,
      class_id: classes,
      limit: print_comp ? total_count : pageSize,
      offset: print_comp ? 0 : offset,
    };
    get_feeExemption_StudentList(param)
      .then((res) => {
        setloader(false);
        if (res?.data) {
          if (!print_comp) {
            setfee_arr(res?.data?.data);
            setcount(res?.data?.total_count);
          } else {
            setprint_data(res?.data?.data);
            setprint_comp(false);
          }
        } else {
          setprint_data([])
        }
      })
      .catch((err) => {
        setloader(false);
        console.log(err);
      });
  };

  const generatepdf = useReactToPrint({
    documentTitle: "",
    content: () => ref_p.current,
  });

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
      "Reg/SR",
      "Name",
      "Father Name",
      "Class",
      "Exemptions (in %)",
    ];
    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.regno,
        li.name,
        li.father_name,
        li.class_name,
        li.exemptions,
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

  const onPageSelect = ({ value }) => {
    setPageSize(value);
    setpage(1);
    setoffset(0);
  };
  const [page, setpage] = useState(1);
  const onPaginationChange = (page) => {
    setloader(true)
    setpage(page);
    setoffset((page - 1) * pageSize);
  };
  const timeoutRef = useRef();
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return; // skip initial run
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      get_feeExemption();
    }, 500);

    return () => clearTimeout(timeoutRef.current);
  }, [search_text, classes]);

  useEffect(() => {
    get_feeExemption();
  }, [pageSize, offset]);


  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    if (dialogIsOpen) {
      setIsOpen(false);
    } else {
      setIsOpen(true);
    }
  };

  const onDialogClose = (e) => {
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    setIsOpen(false);
  };
  const matches = useMediaQuery("(min-width:1023px)");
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
      limit: total_count,
      offset: 0,
    };
    get_feeExemption_StudentList(param)
      .then((res) => {
        setloader(false);
        setprint_data(res?.data?.data);
        setprint_comp(true);
      })
      .catch((err) => {
        setloader(false);
        console.log(err);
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

  const uiMatches = useMediaQuery("(min-width:1152px)");


  return (
    <>
      {print_comp && (
        <Fee_Exempted_Student fee_arr={print_data} ref_p={ref_p} />
      )}
      <NavHeading heading={"Exempted"} />
      <div className="flex w-full  items-center px-4 bg-white border-b py-1">
        <span className=" flex flex-1 justify-start " style={{ fontSize: "18px" }}>
          {" "}
          {"Records (" + (total_count ?? 0) + ")"}
        </span>
        <div>
          {matches && (
            <motion.div
              className="w-full mr-2 gap-4 flex items-center justify-end"
              initial={{ opacity: 0, width: "0px", visibility: "hidden" }} // Initial state
              animate={{
                opacity: dialogIsOpen ? 1 : 0,
                width: dialogIsOpen ? windowWidth - 550 : "0px",
                visibility: dialogIsOpen ? "visible" : "hidden",
              }}
              exit={{ opacity: 0, width: "0px", visibility: "hidden" }} // Exit state
              transition={{ duration: 0.5 }} // Transition duration
            >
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
            </motion.div>
          )}
        </div>

        <div
          style={{
            padding: "5px 5px 0px 5px",
            borderRadius: "8px",
            border: "1px solid " + borderColors.gray,
            cursor: "pointer",
          }}
          onClick={openDialog}
        >
          <Tooltip title={"Filter"}>
            <HiOutlineFilter size={24} />
          </Tooltip>
        </div>
        {(check_permission(permissions, '5') || check_permission(permissions, '4')) && (
          <div className="mx-2">
            <Dropdown
              disabled={fee_arr?.length == 0}
              placement="middle-end-top"
              renderTitle={renderToggle}
            >
              {check_permission(permissions, '5') && (
                <Dropdown.Item
                  onClick={() => {
                    const param = {
                      search_query: search_text,
                      class_id: classes,
                      limit: total_count,
                      offset: 0,
                    };
                    get_feeExemption_StudentList(param)
                      .then((res) => {
                        setloader(false);
                        downloadXLS(res?.data?.data);
                      })
                      .catch((err) => {
                        setloader(false);
                        console.log(err);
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
          </div>
        )}

      </div>
      <div className="w-full">
        <div className="w-full px-2">
          <div style={{ width: "100%", height: "75vh", overflowY: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ position: "sticky", top: 0, zIndex: 1 }}>
                <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
                  <th
                    className="py-2"
                    style={{ textAlign: "end", paddingRight: "10px" }}
                  >
                    {"#"}
                  </th>
                  <th style={{ textAlign: "start" }}>
                    {"Reg/SR "}
                  </th>
                  <th style={{ textAlign: "start" }}>
                    {"Name"}
                  </th>
                  {uiMatches ?
                    <th style={{ textAlign: "start" }}>
                      {"Father Name"}
                    </th>
                    : ""}
                  <th style={{ textAlign: "start" }}>
                    {"Class"}
                  </th>
                  <th style={{ textAlign: "left" }}>
                    {"Exemptions (in %)"}
                  </th>
                </tr>
              </thead>
              <tbody className="border-b bg-white">
                {loader ? (
                  <tr>
                    <td colSpan={uiMatches ? 6 : 5}>
                      <div className="flex justify-center items-center py-6">
                        <Spinner size={40} indicator={ImSpinner9} />
                      </div>
                    </td>
                  </tr>
                ) : fee_arr?.length === 0 ? (
                  <tr>
                    <td colSpan={uiMatches ? 6 : 5}>
                      <Not_found_comp />
                    </td>
                  </tr>
                ) : (
                  fee_arr.map((el, index) => (
                    <tr
                      key={index}
                      className={`border transition duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"
                        }`}
                    >
                      <td
                        className="py-2"
                        style={{ textAlign: "end", paddingRight: "10px" }}
                      >
                        {get_table_index(pageSize, page, index)}
                      </td>
                      <td style={{ textAlign: "start" }}>{el.regno}</td>
                      <td style={{ textAlign: "start" }}>{el.name}</td>
                      {uiMatches && (
                        <td style={{ textAlign: "start" }}>{el.father_name}</td>
                      )}
                      <td style={{ textAlign: "start" }}>{el.class_name}</td>
                      <td style={{ textAlign: "left", maxWidth: "250px" }}>
                        {el?.exempt_options ? (
                          <Tooltip title={el?.exempt_options}>{el?.exemptions}</Tooltip>
                        ) : (
                          <>{el?.exemptions}</>
                        )}
                      </td>
                    </tr>
                  ))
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
        {!matches && (
          <Dialog
            isOpen={dialogIsOpen}
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
            width={660}
          >
            <h4 className="mb-4">Filters</h4>
            <div className="grid grid-cols-2 gap-4">
              <DDL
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
                value={search_text}
                onChange={(e) => {
                  setsearch_text(e.target.value);
                }}
                type={"text"}
              />
            </div>
          </Dialog>
        )}
      </div>
    </>
  );
};

export default FeeExemptionStudentList;