// import React, { useEffect, useRef, useState } from "react";
// import { useReactToPrint } from "react-to-print";
// import "../pdf_print.css";
// import {
//   get_class_wise_fees_api,
//   get_st_subject_report_api,
//   get_subject_names_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import { Button, DatePicker, Input, Tooltip } from "components/ui";
// import { add_days } from "utilities/Inc_dec_days";
// import DDL from "utilities/DDL";
// import { useDispatch, useSelector } from "react-redux";
// import St_subject_report_comp from "./Print_Comps/St_subject_report_comp";
// import DownloadDDL from "utilities/DownloadDDL";
// import Not_found_comp from "utilities/Not_found";
// import NavHeading from "utilities/NavHeading";
// import { getFormattedDate, getPermissionsByPath } from "constants/app.constant";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import { useLocation } from "react-router-dom";
// import { useMediaQuery } from "@mui/material";
// import { motion } from "framer-motion";
// import { HiOutlineFilter } from "react-icons/hi";
// const St_subject_report = ({ subNav, component_part, data }) => {
//   const ref_p = useRef(null);
//   const [fee_arr, setfee_arr] = useState([]);
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data.db_name;
//   const [print_fee_arr, setprint_fee_arr] = useState([]);
//   const [start_date, setstart_date] = useState(new Date());
//   const [end_date, setend_date] = useState(new Date());
//   const [date_changed, setdate_changed] = useState(false);
//   const [classes, setclasses] = useState([]);
//   const [section_options, setsection_options] = useState([]);
//   const [sections, setsections] = useState([]);
//   const [reg_no, setreg_no] = useState("");
//   const [subject_options, setsubject_options] = useState([]);
//   const [subjects, setsubjects] = useState([]);
//   const [class_names, setclass_names] = useState("");
//   const [section_names, setsection_names] = useState("");

//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   const get_subjects = () => {
//     if (classes.length > 0) {
//       get_subject_names_api({ classes })
//         .then((res) => {
//           setsubject_options(
//             res.data.map((el) => {
//               return {
//                 label: el.subject,
//                 value: "'" + el.subject + "'",
//               };
//             })
//           );
//         })
//         .catch((err) => {
//           console.log(err);
//         });
//     } else {
//       setsubject_options([]);
//     }
//   };

//   useEffect(() => {
//     get_subjects();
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
//       // console.log(section_data);
//       setsection_options(section_data);
//     } else {
//       setsection_options([]);
//       setsubjects([]);
//     }
//     setclass_names(
//       class_options
//         .filter((li) => {
//           return classes.includes(li.value);
//         })
//         .map((li) => {
//           return li.label;
//         })
//         .toString()
//     );
//     setsection_names("");
//   }, [classes]);

//   useEffect(() => {
//     setsection_names(
//       section_options
//         .filter((li) => {
//           return sections.includes(li.value);
//         })
//         .map((li) => {
//           return li.label;
//         })
//         .toString()
//     );
//   }, [sections]);

//   const get_st_subject_report = (print) => {
//     get_st_subject_report_api({
//       print: print,
//       reg_no,
//       classes,
//       sections,
//       subjects,
//       start_date: date_changed
//         ? add_days(start_date, 1).toISOString().slice(0, 10)
//         : start_date.toISOString().slice(0, 10),
//       end_date: date_changed
//         ? add_days(end_date, 1).toISOString().slice(0, 10)
//         : end_date.toISOString().slice(0, 10),
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           if (res.data.result.length > 0) {
//             if (print) {
//               setprint_fee_arr(res.data.result);
//               create_pdf();
//             } else {
//               setfee_arr(res.data.result);
//             }
//             // onDialogClose();
//           } else {
//             // OpenNotification("danger", "No data found");
//           }
//         } else {
//           OpenNotification("danger", "Some error occurred!");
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

//   useEffect(() => {

//     get_st_subject_report();

//   }, [reg_no, classes, sections, start_date, end_date, subjects?.length]);
//   // subjects, start_date, end_date

//   const removeDuplicates = (options) => {
//     const uniqueValues = new Set();
//     return options.filter(option => {
//       if (uniqueValues.has(option.value)) {
//         return false;
//       } else {
//         uniqueValues.add(option.value);
//         return true;
//       }
//     });
//   };
//   const dispatch = useDispatch()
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
// <St_subject_report_comp
//   ref_p={ref_p}
//   class_names={class_names}
//   section_names={section_names}
//   start_date={start_date}
//   end_date={end_date}
//   classes={classes}
//   fee_arr={print_fee_arr}
// />
//       <NavHeading heading={"Subject Choice"} />

//       <div className="p-2 flex w-full justify-between items-center mb-2 border-b bg-white">
//         <span className="text-[20px]">
//           Records {"(" + fee_arr?.length + ")"}
//         </span>
//         <div className="flex items-center gap-4">
//           {/* <div
//             style={{
//               display: "flex",
//               width: "100%",
//               justifyContent: "justify-between",
//               alignItems: "center",
//               gap: 4,
//             }}
//           >
//             <Input
//               size="sm"
//               placeholder="enter reg no.."
//               className="w-[50%]"
//               value={reg_no}
//               onChange={(e) => {
//                 setreg_no(e.target.value);
//               }}
//             />
//             <div
//               style={{
//                 display: "flex",
//                 width: "50%",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <DDL
//                 className={"w-[70%]"}
//                 label_class={"rounded-l-md"}
//                 selected_arr={classes}
//                 defaultTitle={"Class"}
//                 options={class_options}
//                 title={class_options
//                   .filter((li) => {
//                     return classes.includes(li.value);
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
//                   setclasses([...classes, el.value]);
//                 }}
//                 remove_item={(el, status) => {
//                   setclasses(
//                     classes.filter((li) => {
//                       return li != el.value;
//                     })
//                   );
//                 }}
//                 prefix={"classes"}
//               />

//               {(classes?.length === 1) && (
//                 <DDL
//                   className={"w-[30%]"}
//                   label_class={"rounded-r-md"}
//                   selected_arr={sections}
//                   defaultTitle={"Sec"}
//                   options={removeDuplicates(section_options)}
//                   title={
//                     sections.length > 0 &&
//                     section_options
//                       .filter((li) => sections.includes(li.value))
//                       .map((li) => li.label)
//                       .toString()
//                   }
//                   title_maxLength={10}
//                   disabled={classes.length !== 1}
//                   checkall={(el) => setsections(el)}
//                   select_item={(el, status) => {
//                     setsections([...sections, el.value]);
//                   }}
//                   remove_item={(el, status) => {
//                     setsections(
//                       classes.filter((li) => li !== el.value)
//                     );
//                   }}
//                   prefix={"sections"}
//                 />
//               )}



//             </div>
//           </div> */}
//           {/* <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               gap: 4,
//               width: "100%",
//             }}
//           >
//             <DatePicker
//               value={start_date}
//               className="w-[32%]"
//               size="sm"
//               clearable={false}
//               onChange={(e) => {
//                 setdate_changed(true);
//                 // console.log(e);
//                 setstart_date(e);
//               }}
//             />
//             <DatePicker
//               value={end_date}
//               className="w-[32%]"
//               size="sm"
//               clearable={false}
//               onChange={(e) => {
//                 // console.log(e);
//                 setdate_changed(true);
//                 setend_date(e);
//               }}
//             />

//           </div> */}
//           {/* <DDL
//             className={"w-[250px]"}
//             selected_arr={subjects}
//             defaultTitle={"Subject"}
//             options={removeDuplicates(subject_options)}
//             title={
//               subject_options.length > 0 &&
//               subject_options
//                 .filter((li) => {
//                   return subjects.includes(li.value);
//                 })
//                 .map((li) => {
//                   return li.label;
//                 })
//                 .toString()
//             }
//             title_maxLength={10}
//             disabled={classes.length == 0}
//             checkall={(el) => {

//               setsubjects(el);
//             }}
//             select_item={(el, status) => {
//               setsubjects([...subjects, el.value]);
//             }}
//             remove_item={(el, status) => {
//               setsubjects(
//                 subjects.filter((li) => {
//                   return li != el.value;
//                 })
//               );
//             }}
//             prefix={"subjects"}
//           />
// <DownloadDDL
//   disabled={fee_arr.length == 0}
//   pdf_func={() => {
//     dispatch(getSchoolDetails(db_name));
//     get_st_subject_report("print");
//   }}
// /> */}
//           {matches && FilterDialogIsOpen && (
//             <motion.div
//               className="flex gap-2 w-full"
//               initial={{ x: 100, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               exit={{ x: 100, opacity: 0 }}
//               transition={{ duration: 0.3, ease: "easeInOut" }}
//               style={{
//                 borderRadius: "8px",
//                 visibility: FilterDialogIsOpen ? "visible" : "hidden",
//               }}
//             >

//               <Input
//                 size="sm"
//                 placeholder="enter reg no.."
//                 className="w-[50%]"
//                 value={reg_no}
//                 onChange={(e) => {
//                   setreg_no(e.target.value);
//                 }}
//               />

//               <DDL
//                 className={"w-[70%]"}
//                 label_class={"rounded-l-md"}
//                 selected_arr={classes}
//                 defaultTitle={"Class"}
//                 options={class_options}
//                 title={class_options
//                   .filter((li) => {
//                     return classes.includes(li.value);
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
//                   setclasses([...classes, el.value]);
//                 }}
//                 remove_item={(el, status) => {
//                   setclasses(
//                     classes.filter((li) => {
//                       return li != el.value;
//                     })
//                   );
//                 }}
//                 prefix={"classes"}
//               />

//               {(classes?.length === 1) && (
//                 <DDL
//                   className={"w-[30%]"}
//                   label_class={"rounded-r-md"}
//                   selected_arr={sections}
//                   defaultTitle={"Sec"}
//                   options={removeDuplicates(section_options)}
//                   title={
//                     sections.length > 0 &&
//                     section_options
//                       .filter((li) => sections.includes(li.value))
//                       .map((li) => li.label)
//                       .toString()
//                   }
//                   title_maxLength={10}
//                   disabled={classes.length !== 1}
//                   checkall={(el) => setsections(el)}
//                   select_item={(el, status) => {
//                     setsections([...sections, el.value]);
//                   }}
//                   remove_item={(el, status) => {
//                     setsections(
//                       classes.filter((li) => li !== el.value)
//                     );
//                   }}
//                   prefix={"sections"}
//                 />
//               )}


//               <DDL
//                 className={"w-[250px]"}
//                 selected_arr={subjects}
//                 defaultTitle={"Subject"}
//                 options={removeDuplicates(subject_options)}
//                 title={
//                   subject_options.length > 0 &&
//                   subject_options
//                     .filter((li) => {
//                       return subjects.includes(li.value);
//                     })
//                     .map((li) => {
//                       return li.label;
//                     })
//                     .toString()
//                 }
//                 title_maxLength={10}
//                 disabled={classes.length == 0}
//                 checkall={(el) => {

//                   setsubjects(el);
//                 }}
//                 select_item={(el, status) => {
//                   setsubjects([...subjects, el.value]);
//                 }}
//                 remove_item={(el, status) => {
//                   setsubjects(
//                     subjects.filter((li) => {
//                       return li != el.value;
//                     })
//                   );
//                 }}
//                 prefix={"subjects"}
//               />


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
//             <HiOutlineFilter size={24} />
//             </Tooltip>
//           </div>

//       </div>
//     </div >
//       <div className="w-full px-2">
//         <table style={{ width: "100%" }}>
//           <thead>
//             <tr style={{ backgroundColor: "#F9FAFC" }}>
//               <th className="pl-3 py-2" style={{ textAlign: "start" }}>
//                 #
//               </th>
//               {/* <th style={{ textAlign: "center" }}>Date</th> */}
//               <th className="pl-3" style={{ textAlign: "start" }}>
//                 RegNo
//               </th>
//               <th className="pl-3" style={{ textAlign: "start" }}>
//                 Name
//               </th>
//               <th style={{ textAlign: "center" }}>Class</th>
//               <th className="pl-3" style={{ textAlign: "start" }}>
//                 Subject
//               </th>
//               <th className="pr-3" style={{ textAlign: "end" }}>
//                 Amount
//               </th>
//             </tr>
//           </thead>
//           <tbody className="border-b bg-white">
//             {fee_arr.length > 0 &&
//               fee_arr.map((li, index) => {
//                 return (
//                   <tr className="border-b" style={{ color: "#000" }}>
//                     <td className="pl-3 py-2" style={{ textAlign: "start" }}>
//                       {index + 1}
//                     </td>
//                     {/* <td style={{ textAlign: "center" }}>
//                       {getFormattedDate(new Date(li.createdAt))}
//                     </td> */}
//                     <td className="pl-3" style={{ textAlign: "start" }}>
//                       {li.regno}
//                     </td>
//                     <td className="pl-3" style={{ textAlign: "start" }}>
//                       {li.name}
//                     </td>
//                     <td style={{ textAlign: "center" }}>
//                       {li.class_name}
//                     </td>
//                     <td className="pl-3" style={{ textAlign: "start" }}>
//                       {li.subject_name}
//                     </td>
//                     <td className="pr-3" style={{ textAlign: "end" }}>
//                       {li.amount}
//                     </td>
//                   </tr>
//                 );
//               })}
//           </tbody>
//         </table>
//         {fee_arr?.length == 0 ? (
//           <Not_found_comp />
//         ) : (
//           <div className="w-full flex justify-between items-center border-y py-1 text-black px-2">
//             <b className="text-lg">Total</b>
//             <b>
//               {parseFloat(
//                 fee_arr.reduce((x, y) => x + parseInt(y.amount), 0)
//               ).toFixed(2)}
//             </b>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default St_subject_report;







import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
  get_class_wise_fees_api,
  get_st_subject_report_api,
  get_subject_names_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { Button, DatePicker, Dropdown, Input, Spinner, Tooltip } from "components/ui";
import { add_days } from "utilities/Inc_dec_days";
import DDL from "utilities/DDL";
import { useDispatch, useSelector } from "react-redux";
import St_subject_report_comp from "./Print_Comps/St_subject_report_comp";
import DownloadDDL from "utilities/DownloadDDL";
import Not_found_comp from "utilities/Not_found";
import NavHeading from "utilities/NavHeading";
import { check_permission, getFormattedDate, getPermissionsByPath } from "constants/app.constant";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { HiDownload, HiOutlineFilter } from "react-icons/hi";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { borderColors } from "utilities/color";
import Papa from "papaparse";
import { ImSpinner9 } from "react-icons/im";

const St_subject_report = ({ subNav, component_part, data }) => {
  const ref_p = useRef(null);
  const [fee_arr, setfee_arr] = useState([]);
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const [print_fee_arr, setprint_fee_arr] = useState([]);
  const [start_date, setstart_date] = useState(new Date());
  const [end_date, setend_date] = useState(new Date());
  const [date_changed, setdate_changed] = useState(false);
  const [classes, setclasses] = useState([]);
  const [section_options, setsection_options] = useState([]);
  const [sections, setsections] = useState([]);
  const [reg_no, setreg_no] = useState("");
  const [subject_options, setsubject_options] = useState([]);
  const [subjects, setsubjects] = useState([]);
  const [class_names, setclass_names] = useState("");
  const [section_names, setsection_names] = useState("");

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const get_subjects = () => {
    if (classes.length > 0) {
      get_subject_names_api({ classes })
        .then((res) => {
          setsubject_options(
            res.data.map((el) => {
              return {
                label: el.subject,
                value: el.subject,
              };
            })
          );
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      setsubject_options([]);
    }
  };

  useEffect(() => {
    get_subjects();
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
      // console.log(section_data);
      setsection_options(section_data);
    } else {
      setsection_options([]);
      setsubjects([]);
    }
    setclass_names(
      class_options
        .filter((li) => {
          return classes.includes(li.value);
        })
        .map((li) => {
          return li.label;
        })
        .toString()
    );
    setsection_names("");
  }, [classes]);

  useEffect(() => {
    setsection_names(
      section_options
        .filter((li) => {
          return sections.includes(li.value);
        })
        .map((li) => {
          return li.label;
        })
        .toString()
    );
  }, [sections]);
  const [loader, setloader] = useState(false);

  const get_st_subject_report = (print, subject_flag) => {
    setloader(true)
    get_st_subject_report_api({
      print: print,
      reg_no,
      classes,
      sections,
      subjects,
      start_date: date_changed
        ? add_days(start_date, 1).toISOString().slice(0, 10)
        : start_date.toISOString().slice(0, 10),
      end_date: date_changed
        ? add_days(end_date, 1).toISOString().slice(0, 10)
        : end_date.toISOString().slice(0, 10),
      subject_flag: subject_flag
    })
      .then((res) => {
        setloader(false)
        if (res.data.status == 1) {
          if (res.data.result.length > 0) {
            if (print) {
              setprint_fee_arr(res.data.result);
              if (print == "excel") {
                downloadXLS(res.data.result)
                return
              }
              create_pdf();
            } else {
              setfee_arr(res.data.result);
            }
            // onDialogClose();
          } else {
            setfee_arr([])
            // OpenNotification("danger", "No data found");
          }
        } else {
          OpenNotification("danger", "Some error occurred!");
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
  const didMountRef = useRef(false);
  const timeoutRef = useRef(null);

  // Main effect
  useEffect(() => {
    if (!didMountRef.current) {
      // First time on mount, call immediately
      get_st_subject_report('', true);
      didMountRef.current = true;
    } else {
      // On filters change, debounce the call
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
        get_st_subject_report();
      }, 500); // Adjust delay as needed
    }

    return () => clearTimeout(timeoutRef.current);
  }, [classes, sections, start_date, end_date, subjects?.length]);
  // subjects, start_date, end_date

  const removeDuplicates = (options) => {
    const uniqueValues = new Set();
    return options.filter(option => {
      if (uniqueValues.has(option.value)) {
        return false;
      } else {
        uniqueValues.add(option.value);
        return true;
      }
    });
  };
  const dispatch = useDispatch()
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
  const { pathname } = useLocation();

  const permissions = getPermissionsByPath(pathname);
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
    const key_array = [
      "#",
      "Reg/SR",
      "Name",
      "Father Name",
      "Class",
      "Subject",
      "Amount",
    ];
    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.regno,
        li.name,
        li.father_name,
        li.class_name,
        li.subject_name,
        li.amount,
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
  return (
    <>
      <St_subject_report_comp
        ref_p={ref_p}
        class_names={class_names}
        section_names={section_names}
        start_date={start_date}
        end_date={end_date}
        classes={classes}
        fee_arr={print_fee_arr}
      />
      <NavHeading heading={"Subject Choice"} />

      <div className="px-2 py-1 flex w-full justify-between items-center  border-b bg-white">
        <span style={{ fontSize: "18px" }}>
          Records {"(" + fee_arr?.length + ")"}
        </span>
        <div className="flex items-center gap-4">

          {matches && FilterDialogIsOpen && (
            <motion.div
              className="flex gap-2 w-full"
              // initial={{ x: 100, opacity: 0 }}
              animate={{
                // x: 0, 
                opacity: 1
              }}
              // exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                borderRadius: "8px",
                visibility: FilterDialogIsOpen ? "visible" : "hidden",
              }}
            >

              <Input
                size="sm"
                placeholder="enter reg no.."
                className="w-[50%]"
                value={reg_no}
                onChange={(e) => {
                  setreg_no(e.target.value);
                }}
              />

              <DDL
                size="sm"
                className={"w-[50%] h-9 rounded-l-md"}
                selected_arr={classes}
                defaultTitle={"Class"}
                options={class_options}
                title={class_options
                  .filter((li) => {
                    return classes.includes(li.value);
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
                  setclasses([...classes, el.value]);
                }}
                remove_item={(el, status) => {
                  setclasses(
                    classes.filter((li) => {
                      return li != el.value;
                    })
                  );
                }}
                prefix={"classes"}
              />

              {(classes?.length === 1) && (
                <DDL
                  className={"w-[30%] rounded-r-md"}

                  selected_arr={sections}
                  defaultTitle={"Sec"}
                  size="sm"

                  options={removeDuplicates(section_options)}
                  title={
                    sections.length > 0 &&
                    section_options
                      .filter((li) => sections.includes(li.value))
                      .map((li) => li.label)
                      .toString()
                  }
                  title_maxLength={10}
                  disabled={classes.length !== 1}
                  checkall={(el) => setsections(el)}
                  select_item={(el, status) => {
                    setsections([...sections, el.value]);
                  }}
                  remove_item={(el, status) => {
                    setsections(
                      classes.filter((li) => li !== el.value)
                    );
                  }}
                  prefix={"sections"}
                />
              )}


              <DDL
                className={"w-[250px] h-9"}
                selected_arr={subjects}
                defaultTitle={"Subject"}
                size="sm"

                options={removeDuplicates(subject_options)}
                title={
                  subject_options.length > 0 &&
                  subject_options
                    .filter((li) => {
                      return subjects.includes(li.value);
                    })
                    .map((li) => {
                      return li.label;
                    })
                    .toString()
                }
                title_maxLength={10}
                disabled={classes.length == 0}
                checkall={(el) => {


                  setsubjects(el);
                }}
                select_item={(el, status) => {
                  console.log(el);

                  setsubjects([...subjects, el.value]);
                }}
                remove_item={(el, status) => {
                  setsubjects(
                    subjects.filter((li) => {
                      return li != el.value;
                    })
                  );
                }}
                prefix={"subjects"}
              />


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
                    // const param = {
                    //   search_query: search_text,
                    //   class_id: classes,
                    //   routes: selected_location,
                    //   limit: total_count,
                    //   offset: 0,
                    // };
                    // get_TransportOp_StudentList(param)
                    //   .then((res) => {
                    //     setloader(false);
                    //     if (res?.data) {
                    //       downloadXLS(res?.data?.data);
                    //       // setprint_comp(true)
                    //     } else {
                    //       // OpenNotification("danger", "No data found");
                    //     }
                    //   })
                    //   .catch((err) => {
                    //     console.log(err);
                    //     OpenNotification("danger", "Some error occurred!");
                    //   });
                    get_st_subject_report("excel");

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
                      get_st_subject_report("print");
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
      </div >
      <div className="w-full px-2">
        <table style={{ width: "100%" }}>
          <thead>
            <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
              <th className="pl-3 py-2" style={{ textAlign: "start" }}>
                #
              </th>
              {/* <th style={{ textAlign: "center" }}>Date</th> */}
              <th className="pl-3" style={{ textAlign: "start" }}>
                RegNo
              </th>
              <th className="pl-3" style={{ textAlign: "start" }}>
                Name
              </th>
              <th className="pl-3" style={{ textAlign: "start" }}>
                Father Name
              </th>
              <th style={{ textAlign: "center" }}>Class</th>
              <th className="pl-3" style={{ textAlign: "start" }}>
                Subject
              </th>
              <th className="pr-3" style={{ textAlign: "end" }}>
                Amount
              </th>
            </tr>
          </thead>
          {/* <tbody className="border-b bg-white">
            {fee_arr.length > 0 &&
              fee_arr.map((li, index) => {
                return (
                  <tr className={`border-b ${uiMatches ? "" : "text-[12px]"}`}>
                    <td className="pl-3 py-2" style={{ textAlign: "start" }}>
                      {index + 1}
                    </td>
                    <td className="pl-3" style={{ textAlign: "start" }}>
                      {li.regno}
                    </td>
                    <td className="pl-3" style={{ textAlign: "start" }}>
                      {li.name}
                    </td>
                    <td className="pl-3" style={{ textAlign: "start" }}>
                      {li.father_name}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {li.class_name}
                    </td>
                    <td className="pl-3" style={{ textAlign: "start" }}>
                      {li.subject_name}
                    </td>
                    <td className="pr-3" style={{ textAlign: "end" }}>
                      {Get_rounded_num_inr(li.amount)}
                    </td>
                  </tr>
                );
              })}
          </tbody> */}
          {fee_arr?.length === 0 && !loader ? (
            <tbody>
              <tr>
                <td colSpan={7}>
                  <Not_found_comp />
                </td>
              </tr>
            </tbody>
          ) : loader ? (
            <tr>
              <td colSpan={8}>
                <div className="flex justify-center items-center py-4 w-full">
                  <Spinner size={40} indicator={ImSpinner9} />
                </div>
              </td>
            </tr>
          ) : (
            <>
              <tbody className="border-b bg-white">
                {fee_arr.map((li, index) => (
                  <tr
                    key={index}
                    className={`border-b transition duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"
                      }`}
                  >
                    <td className="pl-3 py-2 text-left">{index + 1}</td>
                    <td className="pl-3 text-left">{li.regno}</td>
                    <td className="pl-3 text-left">{li.name}</td>
                    <td className="pl-3 text-left">{li.father_name}</td>
                    <td className="text-center">{li.class_name}</td>
                    <td className="pl-3 text-left">{li.subject_name}</td>
                    <td className="pr-3 text-right">
                      {Get_rounded_num_inr(li.amount)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-50 font-semibold text-black">
                  <td colSpan={6} className="text-left pl-3 py-2">
                    Total
                  </td>
                  <td className="pr-3 text-right">
                    {parseFloat(
                      fee_arr.reduce((x, y) => x + parseInt(y.amount), 0)
                    ).toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </>
          )}


        </table>
        {/* {fee_arr?.length == 0 ? (
          <Not_found_comp />
        ) : (
          <div className="w-full flex justify-between items-center border-y py-1 text-black px-2">
            <b className="text-lg">Total</b>
            <b>
              {parseFloat(
                fee_arr.reduce((x, y) => x + parseInt(y.amount), 0)
              ).toFixed(2)}
            </b>
          </div>
        )} */}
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
                <Input
                  size="sm"
                  placeholder="enter reg no.."
                  // className="w-[50%]"
                  value={reg_no}
                  onChange={(e) => {
                    setreg_no(e.target.value);
                  }}
                />

                <DDL
                  // className={"w-[70%]"}
                  label_class={"rounded-l-md"}
                  selected_arr={classes}
                  defaultTitle={"Class"}
                  options={class_options}
                  title={class_options
                    .filter((li) => {
                      return classes.includes(li.value);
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
                    setclasses([...classes, el.value]);
                  }}
                  remove_item={(el, status) => {
                    setclasses(
                      classes.filter((li) => {
                        return li != el.value;
                      })
                    );
                  }}
                  prefix={"classes"}
                />

                {(classes?.length === 1) && (
                  <DDL
                    // className={"w-[30%]"}
                    label_class={"rounded-r-md"}
                    selected_arr={sections}
                    defaultTitle={"Sec"}
                    options={removeDuplicates(section_options)}
                    title={
                      sections.length > 0 &&
                      section_options
                        .filter((li) => sections.includes(li.value))
                        .map((li) => li.label)
                        .toString()
                    }
                    title_maxLength={10}
                    disabled={classes.length !== 1}
                    checkall={(el) => setsections(el)}
                    select_item={(el, status) => {
                      setsections([...sections, el.value]);
                    }}
                    remove_item={(el, status) => {
                      setsections(
                        classes.filter((li) => li !== el.value)
                      );
                    }}
                    prefix={"sections"}
                  />
                )}


                {/* </div> */}

                <DDL
                  // className={"w-[250px]"}
                  selected_arr={subjects}
                  defaultTitle={"Subject"}
                  options={removeDuplicates(subject_options)}
                  title={
                    subject_options.length > 0 &&
                    subject_options
                      .filter((li) => {
                        return subjects.includes(li.value);
                      })
                      .map((li) => {
                        return li.label;
                      })
                      .toString()
                  }
                  title_maxLength={10}
                  disabled={classes.length == 0}
                  checkall={(el) => {

                    setsubjects(el);
                  }}
                  select_item={(el, status) => {
                    setsubjects([...subjects, el.value]);
                  }}
                  remove_item={(el, status) => {
                    setsubjects(
                      subjects.filter((li) => {
                        return li != el.value;
                      })
                    );
                  }}
                  prefix={"subjects"}
                />


              </div>
            </div>
          </div>
        ))
      }
    </>
  );
};

export default St_subject_report;