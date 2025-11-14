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
//   get_st_paid_subject_report_api,
//   get_st_transport_report_api,
//   get_subject_names_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import PDF_filter from "../PDF_filter";
// import { Button, DatePicker, Input, Pagination, Select } from "components/ui";
// import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
// import { borderColors } from "utilities/color";
// import { HiOutlinePrinter } from "react-icons/hi";
// import { add_days } from "utilities/Inc_dec_days";
// import { useDispatch, useSelector } from "react-redux";
// import DDL from "utilities/DDL";
// import St_transport_report_comp from "./Print_Comps/St_transport_report_comp";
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
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import moment from "moment";
// const St_transport_report = ({ subNav, component_part, data }) => {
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
//   const [start_date, setstart_date] = useState(new Date());
//   const [end_date, setend_date] = useState(new Date());
//   const [date_changed, setdate_changed] = useState(false);
//   const [classes, setclasses] = useState([]);
//   const [section_options, setsection_options] = useState([]);
//   const [sections, setsections] = useState([]);
//   const [reg_no, setreg_no] = useState("");
//   const [class_names, setclass_names] = useState("");
//   const [section_names, setsection_names] = useState("");
//   const [print_fee_arr, setprint_fee_arr] = useState([]);
//   const [date_range, setdate_range] = useState([new Date(), new Date()]);

//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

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
//       // console.log(section_data);
//       setsection_options(section_data);
//     } else {
//       setsection_options([]);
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

//   const get_st_transport_report = (print) => {
//     get_st_paid_subject_report_api({
//       print: print,
//       reg_no,
//       classes,
//       sections,
//       // start_date: date_changed
//       //   ? add_days(start_date, 1).toISOString().slice(0, 10)
//       //   : start_date.toISOString().slice(0, 10),
//       // end_date: date_changed
//       //   ? add_days(end_date, 1).toISOString().slice(0, 10)
//       //   : end_date.toISOString().slice(0, 10),
//       start_date: start_date,
//       end_date: end_date,
//     })
//       .then((res) => {
//         console.log("====>",res?.data?.data);

//         if (res?.data?.status == 1) {
//           if (res?.data?.data?.length > 0) {
//             // OpenNotification('danger', ' data found');

//             if (print) {
//               setprint_fee_arr(res?.data?.data);
//               create_pdf();
//             } else {
//               // console.log("res.data",res?.data);
//               // console.log("okokok");

//               setfee_arr(res?.data?.data);
//             }
//           } else {
//             OpenNotification('danger', 'No data found');
//           }

//           // console.log("okokokokokoko");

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

//   useEffect(get_st_transport_report, [
//     reg_no,
//     classes,
//     sections,
//     start_date,
//     end_date,
//     // date_range
//   ]);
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
//   const [display_from_date, setdisplay_from_date] = useState(new Date());
//   const [display_end_date, setdisplay_end_date] = useState(new Date());
//   return (
//     <>
//       <St_transport_report_comp
//         ref_p={ref_p}
//         class_names={class_names}
//         classes={classes}
//         section_names={section_names}
//         fee_arr={fee_arr}
//         start_date={start_date}
//         end_date={end_date}
//       />
//       <NavHeading heading={"Paid Subject Collection"} />
//       <div className="p-2 flex w-full items-center mb-2 border-b bg-white">
//         <span className="text-[20px] flex-grow  whitespace-nowrap">
//           Records {"(" + fee_arr?.length + ")"}
//         </span>
//         <div className="flex items-center gap-2 w-full justify-end ">
//           <div className="flex items-center gap-4">
//             {/* <DatePickerRange
//               className="w-[230px]"
//               size="sm"
//               placeholder="Select dates range"
//               value={date_range.length > 0 ? date_range : []}
//               onChange={(e) => {
//                 setdate_range(e);
//                 setstart_date(e[0]);
//                 e[1] && setend_date(e[1]);
//               }}
//               clearable={false}
//             /> */}
//             <DatePicker
//               defaultValue={new Date()}
//               value={display_from_date}

//               onChange={(e) => {
//                 // const adjustedDate = moment(e).startOf('day').toDate();
//                 // setstart_date(adjustedDate);
//                 const adjustedDate = moment(e).add(1, "days").toDate();
//                 setdisplay_from_date(e);
//                 setstart_date(adjustedDate);
//               }}
//               size="sm"
//               className="w-[130px]"
//               placeholder="Start date"
//             />

//             <DatePicker
//               // defaultValue={new Date()}
//               value={display_end_date}
//               onChange={(e) => {
//                 // const adjustedDate = moment(e).startOf('day').toDate();
//                 const adjustedDate = moment(e).add(1, "days").toDate();
//                 setdisplay_end_date(e);

//                 setend_date(adjustedDate);
//               }}
//               size="sm"
//               className="w-[130px]"
//               placeholder="End date"
//             />
//             <Input
//               size="sm"
//               placeholder="enter reg no.."
//               className="w-[150px]"
//               value={reg_no}
//               onChange={(e) => setreg_no(e.target.value)}
//             />
//           </div>
//           <div className="flex items-center">
//             <DDL
//               className="w-[130px] text-sm"
//               label_class="rounded-l-md"
//               selected_arr={classes}
//               defaultTitle={"Class"}
//               options={class_options}
//               title={class_options
//                 .filter((li) => classes.includes(li.value))
//                 .map((li) => li.label)
//                 .toString()}
//               title_maxLength={15}
//               checkall={(el) => setclasses(el)}
//               select_item={(el) => setclasses([...classes, el.value])}
//               remove_item={(el) =>
//                 setclasses(classes.filter((li) => li != el.value))
//               }
//               prefix={"classes"}
//             />
//             <DDL
//               className="w-[50px] text-sm"
//               label_class="rounded-r-md"
//               selected_arr={sections}
//               defaultTitle={"Sec"}
//               options={section_options}
//               title={
//                 sections.length > 0 &&
//                 section_options
//                   .filter((li) => sections.includes(li.value))
//                   .map((li) => li.label)
//                   .toString()
//               }
//               title_maxLength={10}
//               disabled={classes.length != 1}
//               checkall={(el) => setsections(el)}
//               select_item={(el) => setsections([...sections, el.value])}
//               remove_item={(el) =>
//                 setsections(sections.filter((li) => li != el.value))
//               }
//               prefix={"sections"}
//             />
//           </div>
//           <DownloadDDL
//             disabled={fee_arr.length == 0}
//             pdf_func={() => {
//               dispatch(getSchoolDetails(db_name));
//               get_st_transport_report("print");
//             }}
//           />
//         </div>
//       </div>

//       <div className="w-full px-2">
//         <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
//               <tr style={{ backgroundColor: "#F9FAFC" }}>
//                 <th className="pl-3 py-2" style={{ textAlign: "start" }}>
//                   #
//                 </th>
//                 {/* <th style={{ textAlign: "center" }}>Date</th> */}
//                 <th className="pl-3" style={{ textAlign: "start" }}>
//                   RegNo
//                 </th>
//                 <th className="pl-3" style={{ textAlign: "start" }}>
//                   Name
//                 </th>
//                 <th style={{ textAlign: "left" }}>Class</th>
//                 <th className="pl-3" style={{ textAlign: "start" }}>
//                   Month
//                 </th>
//                 <th className="pr-3" style={{ textAlign: "end" }}>
//                   Amount
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="border-b">
//               {fee_arr.length > 0 &&
//                 fee_arr.map((li, index) => {
//                   return (
//                     <tr className="border-b">
//                       <td className="pl-3 py-2" style={{ textAlign: "start" }}>
//                         {index + 1}
//                       </td>
//                       {/* <td style={{ textAlign: "center" }}>
//                         {FormatDateToDDMMYYYY(new Date(li.createdAt))}
//                       </td> */}
//                       <td className="pl-3" style={{ textAlign: "start" }}>
//                         {li.regno}
//                       </td>
//                       <td className="pl-3" style={{ textAlign: "start" }}>
//                         {li.name}
//                       </td>
//                       <td style={{ textAlign: "left" }}>
//                         {li?.class_name}
//                       </td>
//                       <td className="pl-3" style={{ textAlign: "start" }}>
//                         {li.months}
//                       </td>
//                       <td className="pr-3" style={{ textAlign: "end" }}>
//                         {Get_rounded_num_inr(li?.amount_paid)}
//                       </td>
//                     </tr>
//                   );
//                 })}
//             </tbody>
//           </table>
//           {fee_arr?.length == 0 ? (
//             <Not_found_comp />
//           ) : (
//             <div className="w-full flex justify-between items-center border-y py-2 text-black px-2">
//               <b className="text-lg">Total</b>
//               <b>
//                 {parseFloat(
//                   fee_arr.reduce((x, y) => x + parseInt(y.amount_paid), 0)
//                 ).toFixed(2)}
//               </b>
//             </div>
//           )}
//           <div
//             className="flex items-center justify-between flex-wrap py-3 pr-3 border-t bg-white"
//             style={{
//               position: "fixed",
//               bottom: "0px",
//               right: "16px",
//               width: "80.3%",
//             }}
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
//                 defaultValue={page_options[0]}
//                 options={page_options}
//                 onChange={(selected) => onPageSelect(selected)}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default St_transport_report;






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
  get_st_paid_subject_report_api,
  get_st_transport_report_api,
  get_subject_names_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import PDF_filter from "../PDF_filter";
import { Button, DatePicker, Input, Pagination, Select, Tooltip } from "components/ui";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import { borderColors } from "utilities/color";
import { HiOutlineFilter, HiOutlinePrinter } from "react-icons/hi";
import { add_days } from "utilities/Inc_dec_days";
import { useDispatch, useSelector } from "react-redux";
import DDL from "utilities/DDL";
import St_transport_report_comp from "./Print_Comps/St_transport_report_comp";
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
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import moment from "moment";
import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import Papa from "papaparse";


const St_transport_report = ({ subNav, component_part, data }) => {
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
  const [start_date, setstart_date] = useState(new Date());
  const [end_date, setend_date] = useState(new Date());
  const [date_changed, setdate_changed] = useState(false);
  const [classes, setclasses] = useState([]);
  const [section_options, setsection_options] = useState([]);
  const [sections, setsections] = useState([]);
  const [reg_no, setreg_no] = useState("");
  const [class_names, setclass_names] = useState("");
  const [section_names, setsection_names] = useState("");
  const [print_fee_arr, setprint_fee_arr] = useState([]);
  const [date_range, setdate_range] = useState([new Date(), new Date()]);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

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
      // console.log(section_data);
      setsection_options(section_data);
    } else {
      setsection_options([]);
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

  const get_st_transport_report = (print) => {
    get_st_paid_subject_report_api({
      print: print,
      reg_no,
      classes,
      sections,
      start_date: moment(start_date)
        .toISOString()
        .split('T')[0],
      end_date: moment(end_date)
        .toISOString()
        .split('T')[0],
    })
      .then((res) => {
        if (res?.data?.status == 1) {
          if (res?.data?.data?.length > 0) {
            if (print) {
              if (print == "excel") {
                setprint_fee_arr(res?.data?.data);
                return
              }
              create_pdf();
            } else {
              // console.log("res.data",res?.data);
              // console.log("okokok");

              setfee_arr(res?.data?.data);
            }
          } else {
            // OpenNotification('danger', 'No data found');
          }

          // console.log("okokokokokoko");

        } else {
          OpenNotification("danger", "Some error occurred!");
        }
      })
      .catch((err) => {
        console.log(err);
        // OpenNotification("danger", "Some error occurred!");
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

  useEffect(get_st_transport_report, [
    reg_no,
    classes,
    sections,
    start_date,
    end_date,
    // date_range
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
  const [display_from_date, setdisplay_from_date] = useState(new Date());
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
  const downloadXLS = (arr) => {
    if (arr?.length == 0) {
      return;
    }
    const key_array = [
      "#",
      "RegNo",
      "Name",
      "Class",
      "Month",
      "Amount",
    ];
    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.regno,
        li.name,
        li.class_name,
        li.months,
        Get_rounded_num_inr(li?.amount_paid)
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
      <St_transport_report_comp
        ref_p={ref_p}
        class_names={class_names}
        classes={classes}
        section_names={section_names}
        fee_arr={fee_arr}
        start_date={start_date}
        end_date={end_date}
      />
      <NavHeading heading={"Paid Subject Collection"} />
      <div className="px-2 flex w-full items-center mb-2 border-b bg-white">
        <span className=" flex-grow  whitespace-nowrap" style={{ fontSize: "18px" }}>
          Records {"(" + fee_arr?.length + ")"}{"| Amount"}{" "}
          {"₹" +
            Get_rounded_num_inr(fee_arr?.reduce((accumulator, currentValue) => {
              return accumulator + currentValue.amount_paid;
            }, 0))}
        </span>
        <div className="flex items-center gap-2 w-full justify-end ">
          {/* <div className="flex items-center gap-4">
       
            <DatePicker
              defaultValue={new Date()}
              value={display_from_date}

              onChange={(e) => {
                // const adjustedDate = moment(e).startOf('day').toDate();
                // setstart_date(adjustedDate);
                const adjustedDate = moment(e).add(1, "days").toDate();
                setdisplay_from_date(e);
                setstart_date(adjustedDate);
              }}
              size="sm"
              className="w-[130px]"
              placeholder="Start date"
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
            />
            <Input
              size="sm"
              placeholder="enter reg no.."
              className="w-[150px]"
              value={reg_no}
              onChange={(e) => setreg_no(e.target.value)}
            />
          </div>
          <div className="flex items-center">
            <DDL
              className="w-[130px] text-sm"
              label_class="rounded-l-md"
              selected_arr={classes}
              defaultTitle={"Class"}
              options={class_options}
              title={class_options
                .filter((li) => classes.includes(li.value))
                .map((li) => li.label)
                .toString()}
              title_maxLength={15}
              checkall={(el) => setclasses(el)}
              select_item={(el) => setclasses([...classes, el.value])}
              remove_item={(el) =>
                setclasses(classes.filter((li) => li != el.value))
              }
              prefix={"classes"}
            />
            <DDL
              className="w-[50px] text-sm"
              label_class="rounded-r-md"
              selected_arr={sections}
              defaultTitle={"Sec"}
              options={section_options}
              title={
                sections.length > 0 &&
                section_options
                  .filter((li) => sections.includes(li.value))
                  .map((li) => li.label)
                  .toString()
              }
              title_maxLength={10}
              disabled={classes.length != 1}
              checkall={(el) => setsections(el)}
              select_item={(el) => setsections([...sections, el.value])}
              remove_item={(el) =>
                setsections(sections.filter((li) => li != el.value))
              }
              prefix={"sections"}
            />
          </div> */}
          {matches && (
            <motion.div
              className="flex relative z-10"
              // initial={{ x: 100, opacity: 0 }}
              animate={{
                // x: FilterDialogIsOpen ? 0 : 90, 
                opacity: FilterDialogIsOpen ? 1 : 0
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
                {/* <div className="flex items-center gap-4"> */}

                <DatePicker
                  defaultValue={new Date()}
                  value={display_from_date}

                  onChange={(e) => {
                    // const adjustedDate = moment(e).startOf('day').toDate();
                    // setstart_date(adjustedDate);
                    const adjustedDate = moment(e).add(1, "days").toDate();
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
                <Input
                  size="sm"
                  placeholder="enter reg no.."
                  className="w-[150px]"
                  value={reg_no}
                  onChange={(e) => setreg_no(e.target.value)}
                />
                {/* </div> */}
                <div className="flex items-center">
                  <DDL
                    className="w-[130px] text-sm"
                    label_class="rounded-l-md"
                    selected_arr={classes}
                    defaultTitle={"Class"}
                    options={class_options}
                    title={class_options
                      .filter((li) => classes.includes(li.value))
                      .map((li) => li.label)
                      .toString()}
                    title_maxLength={15}
                    checkall={(el) => setclasses(el)}
                    select_item={(el) => setclasses([...classes, el.value])}
                    remove_item={(el) =>
                      setclasses(classes.filter((li) => li != el.value))
                    }
                    prefix={"classes"}
                  />
                  <DDL
                    className="w-[60px] text-sm"
                    label_class="rounded-r-md"
                    selected_arr={sections}
                    defaultTitle={"Sec"}
                    options={section_options}
                    title={
                      sections.length > 0 &&
                      section_options
                        .filter((li) => sections.includes(li.value))
                        .map((li) => li.label)
                        .toString()
                    }
                    title_maxLength={10}
                    disabled={classes.length != 1}
                    checkall={(el) => setsections(el)}
                    select_item={(el) => setsections([...sections, el.value])}
                    remove_item={(el) =>
                      setsections(sections.filter((li) => li != el.value))
                    }
                    prefix={"sections"}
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
          <DownloadDDL
            csv_func={() => {
              get_st_transport_report("excel");
              downloadXLS(fee_arr)
            }}
            disabled={fee_arr.length == 0}
            pdf_func={() => {
              get_st_transport_report("print");
            }}
          />
        </div>
      </div>

      <div className="w-full px-2">
        <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 2 }}>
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
                <th style={{ textAlign: "left" }}>Class</th>
                <th className="pl-3" style={{ textAlign: "start" }}>
                  Month
                </th>
                <th className="pr-3" style={{ textAlign: "end" }}>
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="border-b">
              {fee_arr.length > 0 &&
                fee_arr.map((li, index) => {
                  return (
                    <tr className={`border-b ${uiMatches ? "" : "text-[12px]"}`}>
                      <td className="pl-3 py-2" style={{ textAlign: "start" }}>
                        {index + 1}
                      </td>
                      {/* <td style={{ textAlign: "center" }}>
                        {FormatDateToDDMMYYYY(new Date(li.createdAt))}
                      </td> */}
                      <td className="pl-3" style={{ textAlign: "start" }}>
                        {li.regno}
                      </td>
                      <td className="pl-3" style={{ textAlign: "start" }}>
                        {li.name}
                      </td>
                      <td style={{ textAlign: "left" }}>
                        {li?.class_name}
                      </td>
                      <td className="pl-3" style={{ textAlign: "start" }}>
                        {li.months}
                      </td>
                      <td className="pr-3" style={{ textAlign: "end" }}>
                        {Get_rounded_num_inr(li?.amount_paid)}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          {fee_arr?.length == 0 ? (
            <Not_found_comp />
          ) : (
            <div className="w-full flex justify-between items-center border-y py-2 text-black px-2">
              <b className="text-lg">Total</b>
              <b>
                {parseFloat(
                  fee_arr.reduce((x, y) => x + parseInt(y.amount_paid), 0)
                ).toFixed(2)}
              </b>
            </div>
          )}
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
                {/* <div className="flex items-center gap-4"> */}

                <DatePicker
                  defaultValue={new Date()}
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
                <Input
                  size="sm"
                  placeholder="enter reg no.."
                  // className="w-[150px]"
                  value={reg_no}
                  onChange={(e) => setreg_no(e.target.value)}
                />
                {/* </div> */}
                <div className="flex items-center">
                  <DDL
                    className="w-full text-sm"
                    label_class="rounded-l-md"
                    selected_arr={classes}
                    defaultTitle={"Class"}
                    options={class_options}
                    title={class_options
                      .filter((li) => classes.includes(li.value))
                      .map((li) => li.label)
                      .toString()}
                    title_maxLength={15}
                    checkall={(el) => setclasses(el)}
                    select_item={(el) => setclasses([...classes, el.value])}
                    remove_item={(el) =>
                      setclasses(classes.filter((li) => li != el.value))
                    }
                    prefix={"classes"}
                  />
                  <DDL
                    className="w-full text-sm"
                    label_class="rounded-r-md"
                    selected_arr={sections}
                    defaultTitle={"Sec"}
                    options={section_options}
                    title={
                      sections.length > 0 &&
                      section_options
                        .filter((li) => sections.includes(li.value))
                        .map((li) => li.label)
                        .toString()
                    }
                    title_maxLength={10}
                    disabled={classes.length != 1}
                    checkall={(el) => setsections(el)}
                    select_item={(el) => setsections([...sections, el.value])}
                    remove_item={(el) =>
                      setsections(sections.filter((li) => li != el.value))
                    }
                    prefix={"sections"}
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

export default St_transport_report;