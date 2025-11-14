// import React, { useEffect, useRef, useState } from 'react'
// import img_logo from "assets/images/rlblogo.png"
// import { useReactToPrint } from 'react-to-print';
// import { AiFillPrinter } from 'react-icons/ai';
// import Header from '../Header';
// import Title from '../Title';
// import Footer from '../Footer';
// import '../pdf_print.css';
// import Content from '../Content';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import { get_class_wise_fees_api, get_balance_fee_api, class_wise_full_exam_report_api, get_exam_api, get_class_exams_api } from 'services/SchoolService';
// import OpenNotification from 'utilities/ToastNotification';
// import PDF_filter from '../PDF_filter';
// import { Button, DatePicker, InputGroup, Select } from 'components/ui';
// import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';
// import { useDispatch, useSelector } from 'react-redux';
// import { get_date_ist } from 'utilities/Getdate';
// import Class_wise_full_exam_report_comp from './Print_Comps/Class_wise_full_exam_comp';
// import DownloadDDL from 'utilities/DownloadDDL';
// import NavHeading from 'utilities/NavHeading';
// import { getSchoolDetails } from "store/base/classSlice";
// import CryptoJS from "crypto-js";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// const Class_wise_full_exam_report = ({ subNav }) => {
//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = user
//       ? JSON.parse(
//           CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//             CryptoJS.enc.Utf8
//           )
//         )
//       : {};
//     const db_name = parsed_user_data.db_name;
//     const ref_p = useRef(null);
//     const [marks_arr, setmarks_arr] = useState([]);
//     const [start_date, setstart_date] = useState(new Date())
//     const [end_date, setend_date] = useState(new Date());
//     const [class_id, setclass_id] = useState(0);
//     const [section_id, setsection_id] = useState(0);
//     const [section_list, setsection_list] = useState([]);
//     const [exam_options, setexam_options] = useState([]);
//     const [exam_id, setexam_id] = useState(0);
//     const [exam_name, setexam_name] = useState('');
//     const [class_name, setclass_name] = useState('');
//     const [section_name, setsection_name] = useState('');
//     const [print_comp, setprint_comp] = useState(false);
//     const [print_marks_arr, setprint_marks_arr] = useState([]);

//     useEffect(() => {
//         if (class_id > 0) {
//             // console.log();
//             const section_data = class_data.filter((item) => {
//                 return item.id == class_id;
//             }).map((item) => {
//                 return item.class_sections_tables.map((item) => {
//                     return {
//                         label: item.section,
//                         value: item.id
//                     }
//                 });
//             })[0]
//             console.log(section_data);
//             setsection_list(section_data)
//         }
//     }, [class_id])

//     const class_data = useSelector((state) => state.base.class_data.classes)
//     // console.log(class_data);

//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id
//         }
//     });

//     const class_wise_full_exam_report = (print) => {
//         class_wise_full_exam_report_api({
//             // start_date, end_date,
//             exam_id, class_id, section_id, print: print
//         }).then((res) => {
//             // console.log(res.data);
//             if ((res.data.status == 1) && (res.data.result.length > 0)) {
//                 const resultData = {};
//                 // Iterate through the input data
//                 res.data.result.forEach(entry => {
//                     const studentId = entry.id;
//                     const st_id = entry.st_id;
//                     const name = entry.name;
//                     const subject = entry.subject;
//                     const obtainedMarks = entry.obtained_marks;
//                     const roll_num = entry.roll_num;

//                     // Create or update the entry in the resultData object
//                     if (!resultData[studentId]) {
//                         resultData[studentId] = {
//                             name: name,
//                             roll_num: roll_num,
//                             st_id: st_id,
//                             total_max_marks: 0,
//                             total_obt_marks: 0
//                         };
//                     }

//                     resultData[studentId][subject] = obtainedMarks;
//                     resultData[studentId].total_max_marks += entry.max_marks;
//                     resultData[studentId].total_obt_marks += obtainedMarks;
//                 });

//                 // Convert the resultData object to an array of objects
//                 const finalResultArray = Object.values(resultData);

//                 // Get all unique subjects from the input data
//                 const allSubjects = [...new Set(res.data.result.map(entry => entry.subject))];

//                 // Format the data as per the specified structure
//                 const finalResult = {
//                     th: ['#', 'Roll No.', 'Reg No.', 'Name', ...allSubjects, 'Total Obt'],
//                     td: finalResultArray.map(entry => [
//                         entry.roll_num,
//                         entry.st_id,
//                         entry.name,
//                         ...allSubjects.map(subject => entry[subject] || 0),
//                         entry.total_obt_marks
//                     ])
//                 };

//                 console.log({ finalResult });
//                 if (print) {
//                     setprint_marks_arr(finalResult);
//                     create_pdf();
//                 }
//                 else {
//                     setmarks_arr(finalResult);
//                 }               //
//                 // if (onDialogClose) {
//                 //     onDialogClose();
//                 // }
//             }
//             else {
//                 // OpenNotification('danger', 'No data found!');
//             }
//         }).catch((err) => {
//             console.log(err);
//             // OpenNotification('danger', 'Some error occurred!');
//         })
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

//     const get_exams = (id) => {
//         get_class_exams_api({ class_id: id }).then((res) => {
//             setexam_options(res.data.result.map((el) => {
//                 return {
//                     label: el.exam_name,
//                     value: el.id
//                 }
//             }))
//         }).catch((err) => {
//             console.log(err);
//         })
//     };

//     useEffect(class_wise_full_exam_report, [class_id, section_id, exam_id]);

// const dispatch = useDispatch()
//     return (
//         <>
//             {
//                 print_comp &&
//                 <Class_wise_full_exam_report_comp
//                     ref_p={ref_p}
//                     marks_arr={print_marks_arr}
//                     class_name={class_name}
//                     section_name={section_name}
//                     exam_name={exam_name}
//                 />
//             }
//             <NavHeading heading={"Classwise Full Exam"}/>
//             <div className='px-2 flex w-full justify-between items-center mb-2 border-b bg-white py-2'>
//             <span className="text-[20px]">Records {"(" + marks_arr?.length  > 0 ? marks_arr?.td?.length +')' :  "("+ 0+")"}</span>
//                 <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
//                     <InputGroup>
//                         <Select
//                             placeholder="Class.."
//                             // className="w-[61%]"
//                             size="sm"
//                             options={class_options}
//                             value={class_id > 0 ? class_options.filter((el) => { return el.value == class_id }) : ""}
//                             onChange={(e) => {
//                                 setclass_id(e.value);
//                                 setsection_id(0);
//                                 get_exams(e.value);
//                                 setclass_name(e.label);
//                             }}
//                         />
//                         <Select
//                             placeholder="Sec.."
//                             size="sm"
//                             // className="w-[38.5%]"
//                             options={section_list}
//                             value={section_id > 0 ? section_list.filter((el) => { return el.value == section_id }) : ""}
//                             onChange={(e) => {
//                                 setsection_name(e.label);
//                                 setsection_id(e.value);
//                             }} />
//                     </InputGroup>
//                     <Select
//                         size="sm"
//                         options={exam_options}
//                         value={exam_id > 0 ? exam_options.filter((el) => { return el.value == exam_id })[0] : ""}
//                         onChange={(e) => {
//                             setexam_id(e.value);
//                             setexam_name(e.label);
//                         }}
//                         placeholder="Exam"
//                         // className="w-[49%]"
//                         isDisabled={!(class_id > 0)}
//                     />
//                     <DownloadDDL
//                     // disabled={marks_arr?.td?.length == 0 || marks_arr?.td?.length == undefined}
//                         pdf_func={() => {
//                             dispatch(getSchoolDetails(db_name))
//                             setprint_comp(true);
//                             class_wise_full_exam_report('print');
//                         }}
//                     />
//                 </div>
//             </div>
//             <div className='w-full px-2'>
//                 <table style={{ width: "100%" }}>
//                     <thead>
//                         <tr
//                             style={{
//                                 backgroundColor: "#F9FAFC"
//                             }}>
//                             {
//                                 (marks_arr?.th?.length > 0) &&
//                                 marks_arr?.th?.map((el) => {
//                                     return (
//                                         <th className='py-2' style={el == 'Name' ? { textAlign: "start", paddingLeft: "10px" } : { textAlign: "end", paddingRight: "10px" }}>{el}</th>
//                                     )
//                                 })
//                             }
//                         </tr>
//                     </thead>
//                     <tbody className='border-b bg-white'>
//                         {
//                             marks_arr?.td?.length > 0 &&
//                             marks_arr?.td?.map((el, index) => {
//                                 return (
//                                     <tr className='border-b' style={{ color: "#000" }}>
//                                         <td
//                                             className='py-2'
//                                             style={{ textAlign: "end", paddingRight: "10px" }}>
//                                             {index + 1}
//                                         </td>
//                                         {
//                                             el.map((li, id) => {
//                                                 return (
//                                                     <td
//                                                         style={id == 2 ? { textAlign: "start", paddingLeft: "10px" } : { textAlign: "end", paddingRight: "10px" }}>
//                                                         {li}
//                                                     </td>
//                                                 )
//                                             })
//                                         }
//                                     </tr>
//                                 )
//                             })
//                         }
//                     </tbody>
//                 </table>
//             </div>
//         </>
//     )
// }

// export default Class_wise_full_exam_report





import React, { useEffect, useRef, useState } from 'react'
import img_logo from "assets/images/rlblogo.png"
import { useReactToPrint } from 'react-to-print';
import '../pdf_print.css';
import { get_class_wise_fees_api, get_balance_fee_api, class_wise_full_exam_report_api, get_exam_api, get_class_exams_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import PDF_filter from '../PDF_filter';
import { Button, DatePicker, InputGroup, Select } from 'components/ui';
import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';
import { useDispatch, useSelector } from 'react-redux';
import { get_date_ist } from 'utilities/Getdate';
import Class_wise_full_exam_report_comp from './Print_Comps/Class_wise_full_exam_comp';
import DownloadDDL from 'utilities/DownloadDDL';
import NavHeading from 'utilities/NavHeading';
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useMediaQuery } from '@mui/material';
import Papa from "papaparse";

const Class_wise_full_exam_report = ({ subNav }) => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user
        ? JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        )
        : {};
    const db_name = parsed_user_data.db_name;
    const ref_p = useRef(null);
    const [marks_arr, setmarks_arr] = useState([]);
    const [start_date, setstart_date] = useState(new Date())
    const [end_date, setend_date] = useState(new Date());
    const [class_id, setclass_id] = useState(0);
    const [section_id, setsection_id] = useState(0);
    const [section_list, setsection_list] = useState([]);
    const [exam_options, setexam_options] = useState([]);
    const [exam_id, setexam_id] = useState(0);
    const [exam_name, setexam_name] = useState('');
    const [class_name, setclass_name] = useState('');
    const [section_name, setsection_name] = useState('');
    const [print_comp, setprint_comp] = useState(false);
    const [print_marks_arr, setprint_marks_arr] = useState([]);

    useEffect(() => {
        if (class_id > 0) {
            // console.log();
            const section_data = class_data.filter((item) => {
                return item.id == class_id;
            }).map((item) => {
                return item.class_sections_tables.map((item) => {
                    return {
                        label: item.section,
                        value: item.id
                    }
                });
            })[0]
            console.log(section_data);
            setsection_list(section_data)
        }
    }, [class_id])

    const class_data = useSelector((state) => state.base.class_data.classes)
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    const class_wise_full_exam_report = (print) => {
        if (!class_id || !section_id) {
            return
        }
        class_wise_full_exam_report_api({
            // start_date, end_date,
            exam_id, class_id, section_id, print: print
        }).then((res) => {
            // console.log(res.data);
            if ((res.data.status == 1) && (res.data.result.length > 0)) {
                const resultData = {};
                // Iterate through the input data
                res.data.result.forEach(entry => {
                    const studentId = entry.id;
                    const st_id = entry.st_id;
                    const name = entry.name;
                    const subject = entry.subject;
                    const obtainedMarks = entry.obtained_marks;
                    const roll_num = entry.roll_num;

                    // Create or update the entry in the resultData object
                    if (!resultData[studentId]) {
                        resultData[studentId] = {
                            name: name,
                            roll_num: roll_num,
                            st_id: st_id,
                            total_max_marks: 0,
                            total_obt_marks: 0
                        };
                    }

                    resultData[studentId][subject] = obtainedMarks;
                    resultData[studentId].total_max_marks += entry.max_marks;
                    resultData[studentId].total_obt_marks += obtainedMarks;
                });

                // Convert the resultData object to an array of objects
                const finalResultArray = Object.values(resultData);

                // Get all unique subjects from the input data
                const allSubjects = [...new Set(res.data.result.map(entry => entry.subject))];

                // Format the data as per the specified structure
                const finalResult = {
                    th: ['#', 'Roll No.', 'Reg No.', 'Name', ...allSubjects, 'Total Obt'],
                    td: finalResultArray.map(entry => [
                        entry.roll_num,
                        entry.st_id,
                        entry.name,
                        ...allSubjects.map(subject => entry[subject] || 0),
                        entry.total_obt_marks
                    ])
                };

                if (print) {
                    if (print == "excel") {
                        setprint_marks_arr(finalResult);
                    }
                    setprint_marks_arr(finalResult);
                    create_pdf();
                }
                else {
                    setmarks_arr(finalResult);
                }               //
                // if (onDialogClose) {
                //     onDialogClose();
                // }
            }
            else {
                // OpenNotification('danger', 'No data found!');
            }
        }).catch((err) => {
            console.log(err);
            // OpenNotification('danger', 'Some error occurred!');
        })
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
        get_class_exams_api({ class_id: id }).then((res) => {
            setexam_options(res.data.result.map((el) => {
                return {
                    label: el.exam_name,
                    value: el.id
                }
            }))
        }).catch((err) => {
            console.log(err);
        })
    };

    useEffect(class_wise_full_exam_report, [class_id, section_id, exam_id]);

    const dispatch = useDispatch()

    const uiMatches = useMediaQuery("(min-width:1152px)");


    const downloadXLS = (marks_arr) => {
        if (!marks_arr?.th || !marks_arr?.td) return;

        // Add '#' as the first column of the header
        const headers = ["#", ...marks_arr.th];

        // Prepare data rows with index (just like in your <td>)
        const rows = marks_arr.td.map((row, index) => [index + 1, ...row]);

        // Combine headers and rows
        const csvData = [headers, ...rows];

        // Convert to CSV
        const csv = Papa.unparse(csvData);

        // Create a blob and trigger download
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "report.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <>
            {
                print_comp &&
                <Class_wise_full_exam_report_comp
                    ref_p={ref_p}
                    marks_arr={print_marks_arr}
                    class_name={class_name}
                    section_name={section_name}
                    exam_name={exam_name}
                />
            }
            <NavHeading heading={"Classwise Full Exam"} />
            <div className='px-2 flex w-full justify-between items-center mb-2 border-b bg-white '>
                {/* <span style={{ fontSize: "18px" }}>Records {"(" + marks_arr?.td?.length > 0 ? marks_arr?.td?.length + ')' : "(" + 0 + ")"}</span> */}
                <span style={{ fontSize: "18px" }}>
                    Records ({marks_arr?.td?.length > 0 ? marks_arr?.td?.length : 0})
                </span>

                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
                    <InputGroup>
                        <Select
                            placeholder="Class.."
                            className="w-[100px]"
                            size="sm"
                            options={class_options}
                            value={class_id > 0 ? class_options.filter((el) => { return el.value == class_id }) : ""}
                            onChange={(e) => {
                                setclass_id(e.value);
                                setsection_id(0);
                                get_exams(e.value);
                                setclass_name(e.label);
                            }}
                        />
                        <Select
                            placeholder="Sec.."
                            size="sm"
                            // className="w-[38.5%]"
                            options={section_list}
                            value={section_id > 0 ? section_list.filter((el) => { return el.value == section_id }) : ""}
                            onChange={(e) => {
                                setsection_name(e.label);
                                setsection_id(e.value);
                            }} />
                    </InputGroup>
                    <Select
                        size="sm"
                        options={exam_options}
                        value={exam_id > 0 ? exam_options.filter((el) => { return el.value == exam_id })[0] : ""}
                        onChange={(e) => {
                            setexam_id(e.value);
                            setexam_name(e.label);
                        }}
                        placeholder="Exam"
                        className="w-[150px]"
                        isDisabled={!(class_id > 0)}
                    />
                    <DownloadDDL
                        // disabled={marks_arr?.td?.length == 0 || marks_arr?.td?.length == undefined}
                        csv_func={() => {
                            class_wise_full_exam_report('excel');
                            downloadXLS(print_marks_arr)
                        }}
                        pdf_func={() => {
                            dispatch(getSchoolDetails(db_name))
                            setprint_comp(true);
                            class_wise_full_exam_report('print');
                        }}
                    />
                </div>
            </div>
            <div className='w-full px-2'>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr
                            className={`${uiMatches ? "" : "text-[13px]"}`}
                            style={{ backgroundColor: "#F9FAFC" }}
                        >
                            {marks_arr?.th?.length > 0 &&
                                marks_arr?.th?.map((el, idx) => (
                                    <th
                                        key={idx}
                                        className="py-2"
                                        style={{
                                            position: "sticky",
                                            top: 0,
                                            zIndex: 1,
                                            backgroundColor: "#F9FAFC",
                                            ...(el === "Name"
                                                ? { textAlign: "start", paddingLeft: "10px" }
                                                : { textAlign: "end", paddingRight: "10px" }),
                                        }}
                                    >
                                        {el}
                                    </th>
                                ))}
                        </tr>
                    </thead>
                    <tbody className="border-b bg-white"

                        style={{
                            // display: "block",
                            maxHeight: "500px",
                            overflowY: "auto",
                            // width: "100%",
                        }}
                    >
                        {marks_arr?.td?.length > 0 &&
                            marks_arr?.td?.map((el, index) => (
                                <tr key={index} className={`border-b ${uiMatches ? "" : "text-[12px]"}`}>
                                    <td className="py-2" style={{ textAlign: "end", paddingRight: "10px" }}>
                                        {index + 1}
                                    </td>
                                    {el.map((li, id) => (
                                        <td
                                            key={id}
                                            style={
                                                id === 2
                                                    ? { textAlign: "start", paddingLeft: "10px" }
                                                    : { textAlign: "end", paddingRight: "10px" }
                                            }
                                        >
                                            {li}
                                        </td>
                                    ))}

                                </tr>
                            ))}
                    </tbody>

                </table>

            </div>
        </>
    )
}

export default Class_wise_full_exam_report