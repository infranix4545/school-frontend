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
//   get_subject_names_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import PDF_filter from "../PDF_filter";
// import { Button, DatePicker, InputGroup, Select } from "components/ui";
// import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
// import { useDispatch, useSelector } from "react-redux";
// import { get_date_ist } from "utilities/Getdate";
// import Class_wise_full_test_report_comp from "./Print_Comps/Class_wise_test_report";
// import DownloadDDL from "utilities/DownloadDDL";
// import NavHeading from "utilities/NavHeading";
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// const Class_wise_full_test_report = ({ subNav }) => {
//   const ref_p = useRef(null);
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//         CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//           CryptoJS.enc.Utf8
//         )
//       )
//     : {};
//   const db_name = parsed_user_data.db_name;
//   const dispatch = useDispatch();
//   const [marks_arr, setmarks_arr] = useState([]);
//   const [start_date, setstart_date] = useState(new Date());
//   const [end_date, setend_date] = useState(new Date());
//   const [class_id, setclass_id] = useState(0);
//   const [section_id, setsection_id] = useState(0);
//   const [section_list, setsection_list] = useState([]);
//   const [subject_options, setsubject_options] = useState([]);
//   const [subject_id, setsubject_id] = useState(0);
//   const [subject_name, setsubject_name] = useState("");
//   const [class_name, setclass_name] = useState("");
//   const [section_name, setsection_name] = useState("");
//   const [print_comp, setprint_comp] = useState(false);
//   const [print_marks_arr, setprint_marks_arr] = useState([]);

//   useEffect(() => {
//     if (class_id > 0) {
//       // console.log();
//       const section_data = class_data
//         .filter((item) => {
//           return item.id == class_id;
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
//   }, [class_id]);

//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   const get_class_wise_test_report = (print) => {
//     class_wise_test_report_api({
//       // start_date, end_date,
//       subject_id,
//       class_id,
//       section_id,
//       print: print,
//     })
//       .then((res) => {
//         const allSubjects = [
//           ...new Set(res.data.result.map((entry) => entry.date_of_exam)),
//         ];
//         // console.log({ allSubjects });
//         if (res.data.status == 1 && res.data.result.length > 0) {
//           const resultData = {};
//           // Iterate through the input data
//           res.data.result.forEach((entry) => {
//             const studentId = entry.id;
//             const st_id = entry.st_id;
//             const name = entry.name;
//             const date_of_exam = entry.date_of_exam;
//             const obtainedMarks = entry.obtained_marks;
//             const subject = entry.subject;
//             const roll_num = entry.roll_num;

//             // Create or update the entry in the resultData object
//             if (!resultData[studentId]) {
//               resultData[studentId] = {
//                 name: name,
//                 roll_num: roll_num,
//                 st_id: st_id,
//                 total_max_marks: 0,
//                 total_obt_marks: 0,
//                 // total_percentage: 0,
//                 avg_marks: 0,
//               };
//             }

//             // console.log({ studentId, entry: entry.max_marks, res: resultData[studentId].total_max_marks, entry_obt: resultData[studentId].total_obt_marks, obtainedMarks });
//             resultData[studentId][date_of_exam] = obtainedMarks;
//             resultData[studentId]["subject"] = subject;
//             const increased_max_marks =
//               resultData[studentId].total_max_marks + entry.max_marks;
//             const increased_obt_marks =
//               resultData[studentId].total_obt_marks + obtainedMarks;
//             const avg_marks = increased_obt_marks / allSubjects.length;
//             resultData[studentId].total_max_marks = increased_max_marks;
//             resultData[studentId].total_obt_marks = increased_obt_marks;
//             resultData[studentId].avg_marks = avg_marks;
//             // resultData[studentId].total_percentage = (increased_obt_marks * 100) / increased_max_marks;
//             // console.log({ increased_max_marks, increased_obt_marks });
//           });

//           // Convert the resultData object to an array of objects
//           const finalResultArray = Object.values(resultData);

//           // Get all unique date_of_exams from the input data

//           // Format the data as per the specified structure
//           const finalResult = {
//             th: [
//               "#",
//               "Roll No.",
//               "Reg No.",
//               "Name",
//               "Subject",
//               ...allSubjects,
//               "Avg",
//               "%",
//             ],
//             td: finalResultArray.map((entry) => [
//               entry.roll_num,
//               entry.st_id,
//               entry.name,
//               entry.subject,
//               ...allSubjects.map((date_of_exam) => entry[date_of_exam] || 0),
//               parseFloat(entry.avg_marks).toFixed(2),
//               parseFloat((entry.total_obt_marks * 100) / entry.total_max_marks).toFixed(
//                 2
//               ),
//             ]),
//           };

//           // console.log({ finalResult });
//           if (print) {
//             setprint_marks_arr(finalResult);
//             create_pdf();
//           } else {
//             setmarks_arr(finalResult);
//           }
//           // create_pdf();
//           // if (onDialogClose) {
//           //     onDialogClose();
//           // }
//         } else {
//           setmarks_arr([]);
//           // OpenNotification('danger', 'No data found!');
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

//   const get_exams = (id) => {
//     get_subject_names_api({ classes: [id] })
//       .then((res) => {
//         setsubject_options(
//           res.data.map((el) => {
//             return {
//               label: el.subject,
//               value: el.id,
//             };
//           })
//         );
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   useEffect(get_class_wise_test_report, [subject_id, class_id, section_id]);

//   return (
//     <>
//       {print_comp && (
//         <Class_wise_full_test_report_comp
//           ref_p={ref_p}
//           marks_arr={print_marks_arr}
//           class_name={class_name}
//           section_name={section_name}
//           subject_name={subject_name}
//         />
//       )}
//       <NavHeading heading={"Classwise Test "} />

//       <div className="px-2 flex w-full justify-between items-center mb-2 border-b bg-white py-2">
//         <span className="text-[20px]">
//           Records
//           {"(" + marks_arr?.length > 0
//             ? marks_arr?.td?.length + ")"
//             : " (" + 0 + ")"}
//         </span>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             gap: 4,
//           }}
//         >
//           <InputGroup size="sm">
//             <Select
//               placeholder="Class.."
//               className="w-[200px]"
//               options={class_options}
//               value={
//                 class_id > 0
//                   ? class_options.filter((el) => {
//                       return el.value == class_id;
//                     })
//                   : ""
//               }
//               onChange={(e) => {
//                 setclass_id(e.value);
//                 setsection_id(0);
//                 get_exams(e.value);
//                 setclass_name(e.label);
//               }}
//             />
//             <Select
//               placeholder="Sec.."
//               className="w-[100px]"
//               options={section_list}
//               value={
//                 section_id > 0
//                   ? section_list.filter((el) => {
//                       return el.value == section_id;
//                     })
//                   : ""
//               }
//               onChange={(e) => {
//                 setsection_name(e.label);
//                 setsection_id(e.value);
//               }}
//             />
//           </InputGroup>
//           <Select
//             options={subject_options}
//             size="sm"
//             value={
//               subject_id > 0
//                 ? subject_options.filter((el) => {
//                     return el.value == subject_id;
//                   })[0]
//                 : ""
//             }
//             onChange={(e) => {
//               setsubject_id(e.value);
//               setsubject_name(e.label);
//             }}
//             placeholder="Subject"
//             className="w-[200px]"
//             isDisabled={!(class_id > 0)}
//           />
//           <DownloadDDL
//             disabled={
//               marks_arr?.td?.length == 0 || marks_arr?.td?.length == undefined
//             }
//             pdf_func={() => {
//               dispatch(getSchoolDetails(db_name));
//               setprint_comp(true);
//               get_class_wise_test_report("print");
//             }}
//           />
//         </div>
//       </div>
//       <div className="w-full px-2">
//         <table style={{ width: "100%" }}>
//           <thead>
//             <tr style={{ backgroundColor: "#F9FAFC" }}>
//               {marks_arr?.th?.length > 0 &&
//                 marks_arr?.th?.map((el) => {
//                   return (
//                     <th
//                       className="py-2"
//                       style={
//                         el == "Name"
//                           ? { textAlign: "start", paddingLeft: "10px" }
//                           : { textAlign: "end", paddingRight: "10px" }
//                       }
//                     >
//                       {el}
//                     </th>
//                   );
//                 })}
//             </tr>
//           </thead>
//           <tbody className="border-b bg-white">
//             {marks_arr?.td?.length > 0 &&
//               marks_arr?.td?.map((el, index) => {
//                 return (
//                   <tr className="border-b" style={{ color: "#000" }}>
//                     <td
//                       className="py-2"
//                       style={{ textAlign: "end", paddingRight: "10px" }}
//                     >
//                       {index + 1}
//                     </td>
//                     {el.map((li, id) => {
//                       return (
//                         <td
//                           style={
//                             id == 2
//                               ? { textAlign: "start", paddingLeft: "10px" }
//                               : { textAlign: "end", paddingRight: "10px" }
//                           }
//                         >
//                           {li}
//                         </td>
//                       );
//                     })}
//                   </tr>
//                 );
//               })}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// };

// export default Class_wise_full_test_report;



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
  get_subject_names_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import PDF_filter from "../PDF_filter";
import { Button, DatePicker, InputGroup, Select } from "components/ui";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import { useDispatch, useSelector } from "react-redux";
import { get_date_ist } from "utilities/Getdate";
import Class_wise_full_test_report_comp from "./Print_Comps/Class_wise_test_report";
import DownloadDDL from "utilities/DownloadDDL";
import NavHeading from "utilities/NavHeading";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useMediaQuery } from "@mui/material";
import Papa from "papaparse";

const Class_wise_full_test_report = ({ subNav }) => {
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
  const dispatch = useDispatch();
  const [marks_arr, setmarks_arr] = useState([]);
  const [start_date, setstart_date] = useState(new Date());
  const [end_date, setend_date] = useState(new Date());
  const [class_id, setclass_id] = useState(0);
  const [section_id, setsection_id] = useState(0);
  const [section_list, setsection_list] = useState([]);
  const [subject_options, setsubject_options] = useState([]);
  const [subject_id, setsubject_id] = useState(0);
  const [subject_name, setsubject_name] = useState("");
  const [class_name, setclass_name] = useState("");
  const [section_name, setsection_name] = useState("");
  const [print_comp, setprint_comp] = useState(false);
  const [print_marks_arr, setprint_marks_arr] = useState([]);

  useEffect(() => {
    if (class_id > 0) {
      // console.log();
      const section_data = class_data
        .filter((item) => {
          return item.id == class_id;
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
  }, [class_id]);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const get_class_wise_test_report = (print) => {
    if (!class_id ||
      !section_id) {
      return
    }
    class_wise_test_report_api({
      // start_date, end_date,
      subject_id,
      class_id,
      section_id,
      print: print,
    })
      .then((res) => {
        const allSubjects = [
          ...new Set(res.data.result.map((entry) => entry.date_of_exam)),
        ];
        // console.log({ allSubjects });
        if (res.data.status == 1 && res.data.result.length > 0) {
          const resultData = {};
          // Iterate through the input data
          res.data.result.forEach((entry) => {
            const studentId = entry.id;
            const st_id = entry.st_id;
            const name = entry.name;
            const date_of_exam = entry.date_of_exam;
            const obtainedMarks = entry.obtained_marks;
            const subject = entry.subject;
            const roll_num = entry.roll_num;

            // Create or update the entry in the resultData object
            if (!resultData[studentId]) {
              resultData[studentId] = {
                name: name,
                roll_num: roll_num,
                st_id: st_id,
                total_max_marks: 0,
                total_obt_marks: 0,
                // total_percentage: 0,
                avg_marks: 0,
              };
            }

            // console.log({ studentId, entry: entry.max_marks, res: resultData[studentId].total_max_marks, entry_obt: resultData[studentId].total_obt_marks, obtainedMarks });
            resultData[studentId][date_of_exam] = obtainedMarks;
            resultData[studentId]["subject"] = subject;
            const increased_max_marks =
              resultData[studentId].total_max_marks + entry.max_marks;
            const increased_obt_marks =
              resultData[studentId].total_obt_marks + obtainedMarks;
            const avg_marks = increased_obt_marks / allSubjects.length;
            resultData[studentId].total_max_marks = increased_max_marks;
            resultData[studentId].total_obt_marks = increased_obt_marks;
            resultData[studentId].avg_marks = avg_marks;
            // resultData[studentId].total_percentage = (increased_obt_marks * 100) / increased_max_marks;
            // console.log({ increased_max_marks, increased_obt_marks });
          });

          // Convert the resultData object to an array of objects
          const finalResultArray = Object.values(resultData);

          // Get all unique date_of_exams from the input data

          // Format the data as per the specified structure
          const finalResult = {
            th: [
              "#",
              "Roll No.",
              "Reg No.",
              "Name",
              "Subject",
              ...allSubjects,
              "Avg",
              "%",
            ],
            td: finalResultArray.map((entry) => [
              entry.roll_num,
              entry.st_id,
              entry.name,
              entry.subject,
              ...allSubjects.map((date_of_exam) => entry[date_of_exam] || 0),
              parseFloat(entry.avg_marks).toFixed(2),
              parseFloat((entry.total_obt_marks * 100) / entry.total_max_marks).toFixed(
                2
              ),
            ]),
          };

          // console.log({ finalResult });
          if (print) {
            if (print == "excel") {
              setprint_marks_arr(finalResult);
              return
            }
            setprint_marks_arr(finalResult);
            create_pdf();
          } else {
            setmarks_arr(finalResult);
          }
          // create_pdf();
          // if (onDialogClose) {
          //     onDialogClose();
          // }
        } else {
          setmarks_arr([]);
          // OpenNotification('danger', 'No data found!');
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

  const get_exams = (id) => {
    get_subject_names_api({ classes: [id] })
      .then((res) => {
        setsubject_options(
          res.data.map((el) => {
            return {
              label: el.subject,
              value: el.id,
            };
          })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(get_class_wise_test_report, [subject_id, class_id, section_id]);

  const uiMatches = useMediaQuery("(min-width:1152px)");


  const downloadXLS = (marks_arr) => {
    if (!marks_arr?.th || !marks_arr?.td) return;

    // Prepare header
    const headers = marks_arr.th;

    // Prepare rows
    const rows = marks_arr.td.map((row, index) => [...row]);

    // Final data: add "#" column to headers
    const csvData = [[...headers], ...rows];

    // Convert to CSV
    const csv = Papa.unparse(csvData);

    // Create Blob and trigger download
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
      {print_comp && (
        <Class_wise_full_test_report_comp
          ref_p={ref_p}
          marks_arr={print_marks_arr}
          class_name={class_name}
          section_name={section_name}
          subject_name={subject_name}
        />
      )}
      <NavHeading heading={"Classwise Test"} />

      <div className="px-2 flex w-full justify-between items-center mb-2 border-b bg-white ">
        <span style={{ fontSize: "18px" }}>
          Records
          {"(" + marks_arr?.length > 0
            ? marks_arr?.td?.length + ")"
            : " (" + 0 + ")"}
        </span>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <InputGroup size="sm">
            <Select
              placeholder="Class.."
              className="w-[100px]"
              options={class_options}
              value={
                class_id > 0
                  ? class_options.filter((el) => {
                    return el.value == class_id;
                  })
                  : ""
              }
              onChange={(e) => {
                setclass_id(e.value);
                setsection_id(0);
                get_exams(e.value);
                setclass_name(e.label);
              }}
            />
            <Select
              placeholder="Sec.."
              className="w-[80px]"
              options={section_list}
              value={
                section_id > 0
                  ? section_list.filter((el) => {
                    return el.value == section_id;
                  })
                  : ""
              }
              onChange={(e) => {
                setsection_name(e.label);
                setsection_id(e.value);
              }}
            />
          </InputGroup>
          <Select
            options={[{ label: "All", value: 0 }, ...subject_options]}
            size="sm"
            value={
              subject_id >= 0
                ? [{ label: "All", value: 0 }, ...subject_options].find(
                  (el) => el.value == subject_id
                )
                : ""
            }
            onChange={(e) => {
              setsubject_id(e.value);
              setsubject_name(e.label);
            }}
            placeholder="Subject"
            className="w-[140px]"
            isDisabled={!(class_id > 0)}
          />

          <DownloadDDL
            disabled={
              marks_arr?.td?.length == 0 || marks_arr?.td?.length == undefined
            }
            csv_func={() => {
              get_class_wise_test_report("excel");
              downloadXLS(print_marks_arr)
            }}
            pdf_func={() => {
              dispatch(getSchoolDetails(db_name));
              setprint_comp(true);
              get_class_wise_test_report("print");
            }}
          />
        </div>
      </div>
      {/* <div className="w-full px-2">
        <table style={{ width: "100%" }}>
          <thead>
            <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
              {marks_arr?.th?.length > 0 &&
                marks_arr?.th?.map((el, idx) => {
                  const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el); // check if it's a date
                  const formatted = isDate
                    ? (() => {
                      const date = new Date(el);
                      const day = date.getDate().toString().padStart(2, "0");
                      const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                      return `${day}-${month}`;
                    })()
                    : el;

                  return (
                    <th
                      key={idx}
                      className="py-2"
                      style={
                        el === "Name"
                          ? { textAlign: "start", paddingLeft: "10px" }
                          : { textAlign: "end", paddingRight: "10px" }
                      }
                    >
                      {formatted}
                    </th>
                  );
                })}


            </tr>
          </thead>
          <tbody className="border-b bg-white">
            {marks_arr?.td?.length > 0 &&
              marks_arr?.td?.map((el, index) => {
                // console.log("table body", el);

                return (
                  <tr className={`border-b ${uiMatches ? "" : "text-[12px]"}`} >
                    <td
                      className="py-2"
                      style={{ textAlign: "end", paddingRight: "10px" }}
                    >
                      {index + 1}
                    </td>
                    {el.map((li, id) => {
                      return (
                        <td
                          style={
                            id == 2
                              ? { textAlign: "start", paddingLeft: "10px" }
                              : { textAlign: "end", paddingRight: "10px" }
                          }
                        >
                          {li}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div> */}



      {/* <div className="flex w-full ">

        <div className="min-w-max  bg-white">
          <table className="table-fixed border-collapse">
            <thead>
              <tr className={`${uiMatches ? "" : "text-[13px]"}`} style={{backgroundColor: "#F9FAFC"}}>
                {marks_arr?.th?.slice(2, 5).map((el, idx) => {
                  const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el);
                  const formatted = isDate
                    ? (() => {
                      const date = new Date(el);
                      const day = date.getDate().toString().padStart(2, "0");
                      const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                      return `${day}-${month}`;
                    })()
                    : el;

                  return (
                    <th
                      key={idx}
                      // className="py-2 px-3 text-sm font-medium whitespace-nowrap border-b text-left"
                      className="h-[35px] px-2 whitespace-nowrap border-b text-left"
                    >
                      {formatted}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {marks_arr?.td?.map((el, index) => (
                <tr key={index} className={`${uiMatches ? "" : "text-[12px]"} border-b`}>
                  {el.slice(1, 4).map((li, id) => (
                    <td
                      key={id}
                      // className="py-2 px-3 text-sm whitespace-nowrap"
                      className="h-[40px] px-2 whitespace-nowrap text-left"
                      // style={{
                      //   textAlign: id === 2 ? "start" : "end",
                      // }}
                    >
                      {li}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        <div className="overflow-x-auto ">
          <table className="table-fixed border-collapse min-w-max bg-white">
            <thead>
              <tr className={` ${uiMatches ? "" : "text-[12px]"}`} style={{backgroundColor: "#F9FAFC"}}>
                {marks_arr?.th?.slice(5, -2).map((el, idx) => {
                  const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el);
                  const formatted = isDate
                    ? (() => {
                      const date = new Date(el);
                      const day = date.getDate().toString().padStart(2, "0");
                      const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                      return `${day}${month}`;
                    })()
                    : el;

                  return (
                    <th key={idx}
                      //  className="py-2 px-3 text-sm font-medium text-right whitespace-nowrap border-b"
                      className="h-[35px] px-2 text-right whitespace-nowrap border-b"
                    >
                      {formatted}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {marks_arr?.td?.map((el, index) => (
                <tr key={index} className={`${uiMatches ? "" : "text-[12px]"} border-b`}>
                  {el.slice(4, -2).map((li, id) => (
                    <td key={id}
                      // className="py-2 px-3 text-sm text-right whitespace-nowrap"
                      className="h-[40px] px-2 text-right whitespace-nowrap"
                    >
                      {li}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

   
        <div className="min-w-max bg-white">
          <table className="table-fixed border-collapse">
            <thead>
              <tr className={`${uiMatches ? "" : "text-[13px]"}`} style={{backgroundColor: "#F9FAFC"}}>
                {marks_arr?.th?.slice(-2).map((el, idx) => {
                  const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el);
                  const formatted = isDate
                    ? (() => {
                      const date = new Date(el);
                      const day = date.getDate().toString().padStart(2, "0");
                      const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                      return `${day}-${month}`;
                    })()
                    : el;

                  return (
                    <th key={idx}
                      //  className="py-2 px-3 text-sm font-medium text-right whitespace-nowrap border-b"
                      className="h-[35px] px-2 text-right whitespace-nowrap border-b"
                    >
                      {formatted}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {marks_arr?.td?.map((el, index) => (
                <tr key={index} className={`${uiMatches ? "" : "text-[12px]"} border-b`} style={{backgroundColor: "#f5f5fb"}}>
                  {el.slice(-2).map((li, id) => (
                    <td key={id}
                      // className="py-2 px-3 text-sm text-right whitespace-nowrap"
                      className="h-[40px] px-2 text-right whitespace-nowrap"
                    >
                      {li}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div> */}


      <div className="w-full overflow-x-auto">
        <div className="flex w-full min-w-0">

          {/* Left Fixed Section */}
          {/* <div className="shrink-0 bg-white">
            <table className="table-fixed border-collapse">
              <thead>
                <tr className={`${uiMatches ? "" : "text-[13px]"}`} style={{ backgroundColor: "#F9FAFC" }}>
                  {marks_arr?.th?.slice(2, 5).map((el, idx) => {
                    const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el);
                    const formatted = isDate
                      ? (() => {
                        const date = new Date(el);
                        const day = date.getDate().toString().padStart(2, "0");
                        const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                        return `${day}-${month}`;
                      })()
                      : el;

                    return (
                      <th
                        key={idx}
                        className="h-[35px] px-2 whitespace-nowrap border-b text-left"
                      >
                        {formatted}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {marks_arr?.td?.map((el, index) => (
                  <tr key={index} className={`${uiMatches ? "" : "text-[12px]"} border-b`}>
                    {el.slice(1, 4).map((li, id) => (
                      <td
                        key={id}
                        className="h-[40px] px-2 whitespace-nowrap text-left"
                      >
                        {li}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div> */}

          <div className="shrink-0 bg-white">
            <table className="table-fixed border-collapse">
              <thead>
                <tr className={`${uiMatches ? "" : "text-[13px]"}`} style={{ backgroundColor: "#F9FAFC" }}>
                  {marks_arr?.th?.slice(2, 5).map((el, idx) => {
                    // 👇 Check if this is Reg NO. column
                    const isRegNo = el.toLowerCase().includes("reg");

                    const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el);
                    const formatted = isRegNo
                      ? "Reg#"
                      : isDate
                        ? (() => {
                          const date = new Date(el);
                          const day = date.getDate().toString().padStart(2, "0");
                          const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                          return `${day}-${month}`;
                        })()
                        : el;

                    return (
                      <th
                        key={idx}
                        className="h-[35px] px-2 whitespace-nowrap border-b text-left"
                      >
                        {formatted}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {marks_arr?.td?.map((el, index) => (
                  <tr key={index} className={`${uiMatches ? "" : "text-[12px]"} border-b`}>
                    {el.slice(1, 4).map((li, id) => {
                      const isRegValue = id === 0; // first column = Reg#

                      const formattedValue = isRegValue && !uiMatches
                        ? parseInt(li.replace("ST-", ""), 10)
                        : li;

                      return (
                        <td
                          // key={id}
                          // className="h-[40px] px-2 whitespace-nowrap text-left"
                          key={id}
                          className={`h-[40px] px-2 whitespace-nowrap ${id === 0 && !uiMatches ? "text-center" : "text-left"}`}
                        >
                          {formattedValue}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>




          {/* Middle Scrollable Section */}
          <div className="flex-1 overflow-x-auto">
            <table className="table-fixed border-collapse min-w-full bg-white">
              <thead>
                <tr className={`${uiMatches ? "" : "text-[12px]"}`} style={{ backgroundColor: "#F9FAFC" }}>
                  {marks_arr?.th?.slice(5, -2).map((el, idx) => {
                    const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el);
                    const formatted = isDate
                      ? (() => {
                        const date = new Date(el);
                        const day = date.getDate().toString().padStart(2, "0");
                        const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                        return `${day}${month}`;
                      })()
                      : el;

                    return (
                      <th
                        key={idx}
                        className="h-[35px] px-2 text-right whitespace-nowrap border-b"
                      >
                        {formatted}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {marks_arr?.td?.map((el, index) => (
                  <tr key={index} className={`${uiMatches ? "" : "text-[12px]"} border-b`}>
                    {el.slice(4, -2).map((li, id) => (
                      <td
                        key={id}
                        className="h-[40px] px-2 text-right whitespace-nowrap"
                      >
                        {li}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right Fixed Section */}
          <div className="shrink-0 bg-white">
            <table className="table-fixed border-collapse">
              <thead>
                <tr className={`${uiMatches ? "" : "text-[13px]"}`} style={{ backgroundColor: "#F9FAFC" }}>
                  {marks_arr?.th?.slice(-2).map((el, idx) => {
                    const isDate = /^\d{4}-\d{2}-\d{2}$/.test(el);
                    const formatted = isDate
                      ? (() => {
                        const date = new Date(el);
                        const day = date.getDate().toString().padStart(2, "0");
                        const month = date.toLocaleString("en-GB", { month: "short" }).slice(0, 3);
                        return `${day}-${month}`;
                      })()
                      : el;

                    return (
                      <th
                        key={idx}
                        className="h-[35px] px-2 text-right whitespace-nowrap border-b"
                      >
                        {formatted}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {marks_arr?.td?.map((el, index) => (
                  <tr key={index} className={`${uiMatches ? "" : "text-[12px]"} border-b`} style={{ backgroundColor: "#f5f5fb" }}>
                    {el.slice(-2).map((li, id) => (
                      <td
                        key={id}
                        className="h-[40px] px-2 text-right whitespace-nowrap"
                      >
                        {li}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>


    </>
  );
};

export default Class_wise_full_test_report;