// // import React, { useState, useEffect, useRef } from 'react'

// // import { DatePicker, Input, Tooltip } from 'components/ui'
// // import { HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi'
// // import NumberFormat from 'react-number-format'
// // import Openconfirm_dialog from 'utilities/Confirm_Dialog'
// // import absent_icon from "assets/images/absent.png";
// // import absent_1_icon from "assets/images/absent_1.png";
// // import { useReactToPrint } from 'react-to-print'
// // import MarksEntryPdf from './MarksEntryPdf'
// // import { MdOutlineFileDownload } from "react-icons/md";
// // import pdfToText from "react-pdftotext";
// // import Tesseract from "tesseract.js";
// // const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
// //   const { stateData, update_state_data } = prop_data;
// //   const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
// //   const { class_id, section_id } = filterData;

// //   const update_st_marks = (item, val) => {
// //     update_state_data({
// //       st_marks_arr: st_marks_arr.map((li) => {


// //         if (li == item) {
// //           return {
// //             ...li,
// //             student_marks: [{
// //               ...li.student_marks[0],
// //               exam_schedule_id: selected_exam,
// //               obtained_marks: val,
// //               promotion_id: li.id,
// //               subject_id,
// //             }]
// //           }
// //         }
// //         else {
// //           return li
// //         }
// //       })
// //     })
// //   };

// //   const mark_absent = (item, status) => {
// //     const upd_data = st_marks_arr.map((li) => {
// //       if (li === item) {
// //         return {
// //           ...li,
// //           student_marks: [
// //             {
// //               ...li.student_marks[0],
// //               exam_schedule_id: selected_exam,
// //               obtained_marks: li.student_marks[0]?.obtained_marks || 0,
// //               promotion_id: li.id,
// //               absent: status, // Update the absent status
// //               subject_id
// //             },
// //           ],
// //         };
// //       } else {
// //         return li;
// //       }
// //     });

// //     // Update state after a short delay
// //     setTimeout(() => {
// //       update_state_data({
// //         st_marks_arr: upd_data,
// //       });
// //     }, 50);
// //   };

// //   const sort_text = (a, b, key) => {
// //     // here a , b is whole object, you can access its property
// //     //convert both to lowercase
// //     let x = a[key].toLowerCase();
// //     let y = b[key].toLowerCase();

// //     //compare the word which is comes first
// //     if (x > y) { return 1; }
// //     if (x < y) { return -1; }
// //     return 0;
// //   }

// //   const sort_num = (a, b, key) => {
// //     return a[key] - b[key];
// //   }




// //   const sort_arr = (arr, key, order, type) => {
// //     if (order == 'asc') {
// //       return arr.slice().sort((a, b) => type == 'text' ? sort_text(a, b, key) : sort_num(a, b, key))
// //     }
// //     else {
// //       return arr.slice().sort((a, b) => type == 'text' ? sort_text(b, a, key) : sort_num(b, a, key))
// //     }
// //   }

// //   const [order, setorder] = useState('');

// //   function enterKeyPressed(event, func) {
// //     // console.log(event);
// //     if (event.charCode == 13) {
// //       console.log("Enter key is pressed");
// //       func();
// //       // get_student_fee_func(reg_no);
// //       return true;
// //     } else {
// //       return false;
// //     }
// //   }

// //   function removeNegativeSign(str) {
// //     // Use the replace method with a regular expression to remove '-'
// //     return str.replace(/-/g, '');
// //   }
// //   const ref_p = useRef();
// //   const [print_flag, setprint_flag] = useState(false);

// //   const generatepdf = useReactToPrint({
// //     documentTitle: "Marks Entry",
// //     content: () => ref_p.current,
// //     onAfterPrint: () => setprint_flag(false),
// //   });

// //   useEffect(() => {
// //     if (print_flag && ref_p.current) {
// //       generatepdf();
// //     }
// //   }, [print_flag]);

// //   const create_pdf = () => {
// //     setprint_flag(true);
// //   };
// //   const [image, setImage] = useState(null);
// //   const [text, setText] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   const handleFileChange = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       setImage(URL.createObjectURL(file));
// //       extractText(file);
// //     }
// //   };


// //   const bulkUpdateStudentMarks = (marksArray) => {
// //     update_state_data({
// //       st_marks_arr: st_marks_arr.map((li) => {
// //         const st_id = li.student?.st_id?.split('-')[1]; // e.g., '000015'

// //         const matchingEntry = marksArray.find((m) => m.reg_no === st_id);

// //         if (matchingEntry) {
// //           return {
// //             ...li,
// //             student_marks: [{
// //               ...li.student_marks[0],
// //               exam_schedule_id: selected_exam,
// //               obtained_marks: matchingEntry.obtained_marks,
// //               promotion_id: li.id,
// //               subject_id,
// //             }]
// //           };
// //         }

// //         return li; // no match, return unchanged
// //       })
// //     });
// //   };

// //   function extractStudentsData(text) {
// //     const lines = text.split('\n');
// //     const result = [];

// //     for (let i = 0; i < lines.length; i++) {
// //       const currentLine = lines[i].trim();
// //       const nextLine = lines[i + 1] ? lines[i + 1].trim() : '';

// //       const regNoMatch = nextLine.match(/\b\d{6}\b/); // Match 6-digit reg no
// //       const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

// //       if (regNoMatch && marksMatch) {
// //         result.push({
// //           reg_no: regNoMatch[0],
// //           obtained_marks: parseInt(marksMatch[0], 10),
// //         });
// //         i++; // skip next line (already processed)
// //       }
// //     }

// //     return result;
// //   }


// //   const extractText = (file) => {
// //     setLoading(true);
// //     Tesseract.recognize(file, "eng", {
// //       logger: (m) => console.log(m),
// //     })
// //       .then(({ data: { text } }) => {
// //         setText(text);
// //         // console.log(extractStudentMarks(text));       
// //         bulkUpdateStudentMarks(extractStudentsData(text))
// //         setLoading(false);
// //       })
// //       .catch((err) => {
// //         console.error("OCR Error:", err);
// //         setLoading(false);
// //       });
// //   };



// //   return (
// //     <>
// //       <div className='col-span-1'>



// //         <div className="table-wrp block bg-white h-[77vh] overflow-auto  mx-2 ">
// //           <table className="w-full">
// //             <thead className="  border sticky -top-1 " style={{ backgroundColor: "#F9FAFC", zIndex: "10" }} >
// //               <tr >

// //                 <th scope="col" className="pl-3 text-[14px] font-semibold px-2 py-[7px] text-left w-16 ">
// //                   {"#"}
// //                 </th>
// //                 <th
// //                   onClick={() => {
// //                     if (order == 'asc') {
// //                       const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'desc', 'num');
// //                       // console.log({ sorted_arr });
// //                       update_state_data({ st_marks_arr: sorted_arr });
// //                       setorder('desc')
// //                     }
// //                     else {
// //                       const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'asc', 'num');
// //                       // console.log({ sorted_arr });
// //                       update_state_data({ st_marks_arr: sorted_arr });
// //                       setorder('asc')
// //                     }
// //                   }}
// //                   scope="col" className="text-[14px] font-semibold hover:underline cursor-pointer px-2 py-[7px] text-left w-20 ">
// //                   {"Reg No."}
// //                 </th>
// //                 <th scope="col" className="text-[14px] font-semibold  px-2 py-[7px] text-center min-w-[100px] ">

// //                   {"Roll No"}
// //                 </th>
// //                 <th scope="col" className="text-[14px] font-semibold  px-2 py-[7px] text-start min-w-[100px] ">

// //                   {"Name"}
// //                 </th>
// //                 <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-start min-w-[100px]  ">

// //                   {"Father Name"}
// //                 </th>
// //                 <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center  w-36 ">

// //                   {"Min Marks"}
// //                 </th>
// //                 <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center w-36 ">

// //                   {"Max Marks"}
// //                 </th>
// //                 <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center w-24 ">

// //                   {"Obtained"}
// //                 </th>
// //                 <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-center w-24 ">
// //                   {"Action"}
// //                 </th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-gray-200 ">
// //               {
// //                 st_marks_arr.length > 0 &&
// //                 st_marks_arr.map((el, index) => {

// //                   const st_data = el.student;
// //                   const st_marks_data = el.student_marks.filter((li) => {
// //                     return li.exam_schedule_id == selected_exam
// //                   })[0];

// //                   return (
// //                     <tr key={index}
// //                       style={{ opacity: st_marks_data?.absent ? 0.7 : 1 }}
// //                       className={`bg-white cursor-pointer border transition  duration-300 ease-in-out hover:bg-gray-100`}>

// //                       <td className="pl-3 font-normal text-[14px]  px-2 py-[6px] text-left ">
// //                         {index + 1}
// //                       </td>
// //                       <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
// //                         {st_data?.st_id}
// //                       </td>
// //                       <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
// //                         {st_data?.st_id}
// //                       </td>
// //                       <td className="px-2 pl-2 py-[6px] text-left font-normal text-[14px]">
// //                         {st_data?.name}
// //                       </td>
// //                       <td className="px-2 pl-2 py-[6px] text-left font-normal text-[14px]">
// //                         {st_data?.father_name}
// //                       </td>
// //                       <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
// //                         {selected_exam_obj?.min_marks}
// //                       </td>
// //                       <td className="font-normal text-[14px]  px-2 py-[6px] text-center  ">
// //                         {selected_exam_obj?.max_marks}
// //                       </td>
// //                       <td className="font-normal text-[14px]  px-2 py-[6px] text-center  ">
// //                         {<NumberFormat
// //                           id={"selectInput" + index}
// //                           className="w-24 border-2 text-center rounded-sm "
// //                           size="sm"
// //                           name="inputValue"
// //                           value={st_marks_data?.obtained_marks}
// //                           onKeyPress={(e) => {
// //                             enterKeyPressed(e, () => {
// //                               document.getElementById("selectInput" + (index + 1)).focus();
// //                             })
// //                           }}
// //                           style={st_marks_data?.obtained_marks > selected_exam_obj?.max_marks ? { border: "2px solid red" } : {}}
// //                           onChange={(e) => {
// //                             // console.log({ e: e });

// //                             // document.querySelector("#selectInput" + index).autoFocus = "autoFocus"
// //                             update_st_marks(el, removeNegativeSign(e.target.value));

// //                           }}
// //                         />}
// //                       </td>
// //                       <td className=" font-normal text-[14px]  px-2 py-[6px] text-center">

// //                         <Tooltip title={"Absent"}>
// //                           <span
// //                             className={`cursor-pointer  hover:text-red-500  `}

// //                           >

// //                             <img src={st_marks_data?.absent ? absent_1_icon : absent_icon} style={{ height: "20px" }} className='text-lg ' onClick={() => {
// //                               // Openconfirm_dialog('delete', 'Do you want remove the marks of this student?', () => {
// //                               mark_absent(el, !el.student_marks[0]?.absent)
// //                               // })
// //                             }} />
// //                           </span>
// //                         </Tooltip>
// //                       </td>


// //                     </tr>
// //                   )
// //                 })
// //               }
// //             </tbody>
// //           </table>
// //         </div >
// //       </div>
// //     </>
// //   )
// // }

// // export default MarksTable






// import React, { useState, useEffect, useRef } from 'react'

// import { DatePicker, Input, Tooltip } from 'components/ui'
// import { HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi'
// import NumberFormat from 'react-number-format'
// import Openconfirm_dialog from 'utilities/Confirm_Dialog'
// import absent_icon from "assets/images/absent.png";
// import absent_1_icon from "assets/images/absent_1.png";
// import { useReactToPrint } from 'react-to-print'
// import MarksEntryPdf from './MarksEntryPdf'
// import { MdOutlineFileDownload } from "react-icons/md";
// import pdfToText from "react-pdftotext";
// import Tesseract from "tesseract.js";
// import { useMediaQuery } from '@mui/material'
// const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
//   const { stateData, update_state_data } = prop_data;
//   const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
//   const { class_id, section_id } = filterData;

//   // const update_st_marks = (item, val) => {
//   //   update_state_data({
//   //     st_marks_arr: mergeSubjectMarksIntoStudents(st_marks_arr, stateData?.subject_options?.filter((li) => { return li?.value == subject_id })?.[0])?.map((li) => {
//   //       if (li === item) {
//   //         const markEntry = li.student_marks?.[0] || {};

//   //         const hasDbRecord = !!markEntry.id; // true if record exists in DB
//   //         const hasExistingMarks =
//   //           Array.isArray(li.student_marks) &&
//   //           li.student_marks.length > 0 &&
//   //           markEntry.obtained_marks !== undefined;

//   //         const isFirstTime = !hasDbRecord; // No DB id = first time
//   //         const isUpdated =
//   //           hasDbRecord &&
//   //           markEntry.obtained_marks !== Number(val || 0);

//   //         return {
//   //           ...li,
//   //           marks_status_flag: isFirstTime
//   //             ? "first_time"
//   //             : isUpdated
//   //               ? "updated"
//   //               : "unchanged",
//   //           student_marks: [
//   //             {
//   //               ...markEntry,
//   //               exam_schedule_id: selected_exam,
//   //               obtained_marks: val !== "" ? Number(val) : 0,
//   //               promotion_id: li.id,
//   //               subject_id,
//   //             },
//   //           ],
//   //         };
//   //       }
//   //       return li;
//   //     }),
//   //   });
//   // };
//   // console.log("st_marks_arr", st_marks_arr);


//   const update_st_marks = (item, val) => {
//     console.log("▶️ update_st_marks called with:", { item, val });

//     const mergedData = mergeSubjectMarksIntoStudents(
//       st_marks_arr,
//       stateData?.subject_options?.find((li) => li?.value == subject_id)
//     );

//     console.log("🔀 After mergeSubjectMarksIntoStudents:", mergedData);

//     const updatedArr = mergedData?.map((li, idx) => {
//       if (li === item) {
//         console.log(`✏️ Updating item at index ${idx}:`, li);

//         const markEntry = li.student_marks?.[0] || {};
//         console.log("📌 Current markEntry:", markEntry);

//         const hasDbRecord = !!markEntry.id;
//         const hasExistingMarks =
//           Array.isArray(li.student_marks) &&
//           li.student_marks.length > 0 &&
//           markEntry.obtained_marks !== undefined;

//         const isFirstTime = !hasDbRecord;
//         const isUpdated =
//           hasDbRecord && markEntry.obtained_marks !== Number(val || 0);

//         console.log("✅ Flags:", {
//           hasDbRecord,
//           hasExistingMarks,
//           isFirstTime,
//           isUpdated,
//         });

//         const updatedObj = {
//           ...li,
//           marks_status_flag: isFirstTime
//             ? "first_time"
//             : isUpdated
//               ? "updated"
//               : "unchanged",
//           student_marks: [
//             {
//               ...markEntry,
//               exam_schedule_id: selected_exam,
//               obtained_marks: val !== "" ? Number(val) : 0,
//               promotion_id: li.id,
//               subject_id,
//             },
//           ],
//         };

//         console.log("🆕 Updated Object:", updatedObj);
//         return updatedObj;
//       }
//       return li;
//     });

//     console.log("✅ Final updatedArr:", updatedArr);

//     update_state_data({
//       st_marks_arr: updatedArr,
//     });

//     console.log("🚀 update_state_data called with:", updatedArr);
//   };

//   const mark_absent = (item, status) => {
//     const upd_data = st_marks_arr.map((li) => {
//       if (li === item) {
//         return {
//           ...li,
//           student_marks: [
//             {
//               ...li.student_marks[0],
//               exam_schedule_id: selected_exam,
//               obtained_marks: li.student_marks[0]?.obtained_marks || 0,
//               promotion_id: li.id,
//               absent: status, // Update the absent status
//               subject_id
//             },
//           ],
//         };
//       } else {
//         return li;
//       }
//     });

//     // Update state after a short delay
//     setTimeout(() => {
//       update_state_data({
//         st_marks_arr: upd_data,
//       });
//     }, 50);
//   };

//   const sort_text = (a, b, key) => {
//     // here a , b is whole object, you can access its property
//     //convert both to lowercase
//     let x = a[key].toLowerCase();
//     let y = b[key].toLowerCase();

//     //compare the word which is comes first
//     if (x > y) { return 1; }
//     if (x < y) { return -1; }
//     return 0;
//   }

//   const sort_num = (a, b, key) => {
//     return a[key] - b[key];
//   }




//   const sort_arr = (arr, key, order, type) => {
//     if (order == 'asc') {
//       return arr.slice().sort((a, b) => type == 'text' ? sort_text(a, b, key) : sort_num(a, b, key))
//     }
//     else {
//       return arr.slice().sort((a, b) => type == 'text' ? sort_text(b, a, key) : sort_num(b, a, key))
//     }
//   }

//   const [order, setorder] = useState('');

//   function enterKeyPressed(event, func) {
//     // console.log(event);
//     if (event.charCode == 13) {
//       console.log("Enter key is pressed");
//       func();
//       // get_student_fee_func(reg_no);
//       return true;
//     } else {
//       return false;
//     }
//   }

//   function removeNegativeSign(str) {
//     // Use the replace method with a regular expression to remove '-'
//     return str.replace(/-/g, '');
//   }
//   const ref_p = useRef();
//   const [print_flag, setprint_flag] = useState(false);

//   const generatepdf = useReactToPrint({
//     documentTitle: "Marks Entry",
//     content: () => ref_p.current,
//     onAfterPrint: () => setprint_flag(false),
//   });

//   useEffect(() => {
//     if (print_flag && ref_p.current) {
//       generatepdf();
//     }
//   }, [print_flag]);

//   const create_pdf = () => {
//     setprint_flag(true);
//   };
//   const [image, setImage] = useState(null);
//   const [text, setText] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(URL.createObjectURL(file));
//       extractText(file);
//     }
//   };


//   const bulkUpdateStudentMarks = (marksArray) => {
//     update_state_data({
//       st_marks_arr: st_marks_arr.map((li) => {
//         const st_id = li.student?.st_id?.split('-')[1];
//         const matchingEntry = marksArray.find((m) => m.reg_no === st_id);
//         if (matchingEntry) {
//           return {
//             ...li,
//             student_marks: [{
//               ...li.student_marks[0],
//               exam_schedule_id: selected_exam,
//               obtained_marks: matchingEntry.obtained_marks,
//               promotion_id: li.id,
//               subject_id,
//             }]
//           };
//         }

//         return li; // no match, return unchanged
//       })
//     });
//   };

//   function extractStudentsData(text) {
//     const lines = text.split('\n');
//     const result = [];

//     for (let i = 0; i < lines.length; i++) {
//       const currentLine = lines[i].trim();
//       const nextLine = lines[i + 1] ? lines[i + 1].trim() : '';

//       const regNoMatch = nextLine.match(/\b\d{6}\b/);
//       const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

//       if (regNoMatch && marksMatch) {
//         result.push({
//           reg_no: regNoMatch[0],
//           obtained_marks: parseInt(marksMatch[0], 10),
//         });
//         i++;
//       }
//     }

//     return result;
//   }


//   const extractText = (file) => {
//     setLoading(true);
//     Tesseract.recognize(file, "eng", {
//       logger: (m) => console.log(m),
//     })
//       .then(({ data: { text } }) => {
//         setText(text);
//         bulkUpdateStudentMarks(extractStudentsData(text))
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("OCR Error:", err);
//         setLoading(false);
//       });
//   };

//   const uiMatches = useMediaQuery("(min-width:1152px)");
//   const mergeSubjectMarksIntoStudents = (students, subject) => {
//     return students.map(student => {
//       // find all marks that belong to this student by promotion_id
//       const matchedMarks = subject.marks
//         .filter(mark => mark.promotion_id === student.id)
//         .map(mark => ({
//           ...mark,
//           subject_id: subject.value,   // subject id
//           schedule_id: stateData?.exam_id,
//           min_marks: subject.min_marks,
//           max_marks: subject.max_marks
//         }));

//       // append to student's st_marks
//       return {
//         ...student,
//         student_marks: [...(student.student_marks || []), ...matchedMarks]
//       };
//     });
//   };


//   // useEffect(() => {
//   //   const updatedStudents = mergeSubjectMarksIntoStudents(st_marks_arr, stateData?.subject_options.filter((li) => { return li.value == subject_id })[0]);
//   //   // console.log("updatedStudents",updatedStudents);

//   //   update_state_data({
//   //     st_marks_arr: updatedStudents,
//   //   });
//   // }, [subject_id])

//   return (
//     <>
//       <div className='col-span-1'>



//         <div className="table-wrp block bg-white h-[77vh] overflow-auto  mx-2 ">
//           <table className="w-full">
//             <thead className="  border sticky -top-1 " style={{ backgroundColor: "#F9FAFC", zIndex: "10" }} >
//               <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`} >

//                 <th scope="col" className=" text-left pl-2">
//                   {"#"}
//                 </th>
//                 <th
//                   onClick={() => {
//                     if (order == 'asc') {
//                       const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'desc', 'num');
//                       // console.log({ sorted_arr });
//                       update_state_data({ st_marks_arr: sorted_arr });
//                       setorder('desc')
//                     }
//                     else {
//                       const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'asc', 'num');
//                       // console.log({ sorted_arr });
//                       update_state_data({ st_marks_arr: sorted_arr });
//                       setorder('asc')
//                     }
//                   }}
//                   scope="col" className=" hover:underline cursor-pointer text-left w-20 ">
//                   {"Reg#"}
//                 </th>
//                 <th scope="col" className="  text-center  ">

//                   {"Roll No"}
//                 </th>
//                 <th scope="col" className="  text-start  ">

//                   {"Name"}
//                 </th>
//                 {uiMatches ?
//                   <th scope="col" className=" text-start   ">

//                     {"Father Name"}
//                   </th>
//                   : ""}
//                 <th scope="col" className="   text-center ">

//                   {"Min"}
//                 </th>
//                 <th scope="col" className="   text-center">

//                   {"Max"}
//                 </th>
//                 <th scope="col" className="   text-center  ">

//                   {"Obtained"}
//                 </th>
//                 <th scope="col" className=" text-center  ">
//                   {"Action"}
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200 ">
//               {
//                 mergeSubjectMarksIntoStudents(st_marks_arr, stateData?.subject_options?.filter((li) => { return li?.value == subject_id })?.[0]).length > 0 &&
//                 mergeSubjectMarksIntoStudents(st_marks_arr, stateData?.subject_options?.filter((li) => { return li?.value == subject_id })?.[0])?.map((el, index) => {
//                   // console.log(el);

//                   const st_data = el.student;
//                   // const st_marks_data = el?.st_marks[0] || { obtained_marks: 0, absent: false };
//                   const st_marks_data = el?.student_marks[0] || { obtained_marks: "", absent: false };

//                   return (
//                     <tr key={index}
//                       style={{ opacity: st_marks_data?.absent ? 0.7 : 1 }}
//                       className={`h-[40px] bg-white cursor-pointer border transition  duration-300 ease-in-out hover:bg-gray-100  ${uiMatches ? "" : "text-[12px]"}`}>

//                       <td className=" pl-2  text-left ">
//                         {index + 1}
//                       </td>
//                       <td className="  ">
//                         {st_data?.st_id}
//                       </td>

//                       <td className=" text-center ">
//                         {st_data?.st_id}
//                       </td>
//                       <td className=" text-left ">
//                         {st_data?.name}
//                       </td>

//                       {uiMatches ?
//                         <td className="  text-left ">
//                           {st_data?.father_name}
//                         </td>
//                         : ""}
//                       <td className="  text-center ">
//                         {selected_exam_obj?.min_marks}
//                       </td>
//                       <td className="   text-center  ">
//                         {selected_exam_obj?.max_marks}
//                       </td>
//                       <td className="   text-center  ">
//                         <NumberFormat
//                           id={"selectInput" + index}
//                           className="w-24 border-2 text-center rounded-sm"
//                           size="sm"
//                           name="inputValue"
//                           value={st_marks_data?.obtained_marks}
//                           onKeyPress={(e) => {
//                             enterKeyPressed(e, () => {
//                               document.getElementById("selectInput" + (index + 1)).focus();
//                             });
//                           }}
//                           style={
//                             st_marks_data?.obtained_marks > selected_exam_obj?.max_marks
//                               ? { border: "2px solid red" }
//                               : {}
//                           }
//                           onValueChange={(values) => {
//                             console.log("onValueChange fired:", values);
//                             const { value, floatValue } = values;

//                             // Use floatValue if you want a proper number
//                             update_st_marks(el, removeNegativeSign(value));
//                           }}

//                         />
//                         {/* <NumberFormat id={"selectInput" + index} className="w-24 border-2 text-center rounded-sm" size="sm" name="inputValue" value={st_marks_data?.obtained_marks} onKeyPress={(e) => { enterKeyPressed(e, () => { document.getElementById("selectInput" + (index + 1)).focus(); }); }} style={st_marks_data?.obtained_marks > selected_exam_obj?.max_marks ? { border: "2px solid red" } : {}} onValueChange={(values) => {
//                           const { value } = values; update_st_marks(el, removeNegativeSign(value));
//                                                   }}
//                         /> */}
//                       </td>
//                       <td className="   text-center">

//                         <Tooltip title={"Absent"}>
//                           <span
//                             className={`cursor-pointer  hover:text-red-500  `}

//                           >

//                             <img src={st_marks_data?.absent ? absent_1_icon : absent_icon} style={{ height: "20px" }} className='text-lg ' onClick={() => {
//                               // Openconfirm_dialog('delete', 'Do you want remove the marks of this student?', () => {
//                               mark_absent(el, !el.student_marks[0]?.absent)
//                               // })
//                             }} />
//                           </span>
//                         </Tooltip>
//                       </td>


//                     </tr>
//                   )
//                 })
//               }
//             </tbody>
//           </table>
//         </div >
//       </div>
//     </>
//   )
// }

// export default MarksTable


////////////////////////////////////////////////////////////////////////////////////////////////



// import React, { useState, useEffect, useRef } from 'react'

// import { DatePicker, Input, Tooltip } from 'components/ui'
// import { HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi'
// import NumberFormat from 'react-number-format'
// import Openconfirm_dialog from 'utilities/Confirm_Dialog'
// import absent_icon from "assets/images/absent.png";
// import absent_1_icon from "assets/images/absent_1.png";
// import { useReactToPrint } from 'react-to-print'
// import MarksEntryPdf from './MarksEntryPdf'
// import { MdOutlineFileDownload } from "react-icons/md";
// import pdfToText from "react-pdftotext";
// import Tesseract from "tesseract.js";
// const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
//   const { stateData, update_state_data } = prop_data;
//   const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
//   const { class_id, section_id } = filterData;

//   const update_st_marks = (item, val) => {
//     update_state_data({
//       st_marks_arr: st_marks_arr.map((li) => {


//         if (li == item) {
//           return {
//             ...li,
//             student_marks: [{
//               ...li.student_marks[0],
//               exam_schedule_id: selected_exam,
//               obtained_marks: val,
//               promotion_id: li.id,
//               subject_id,
//             }]
//           }
//         }
//         else {
//           return li
//         }
//       })
//     })
//   };

//   const mark_absent = (item, status) => {
//     const upd_data = st_marks_arr.map((li) => {
//       if (li === item) {
//         return {
//           ...li,
//           student_marks: [
//             {
//               ...li.student_marks[0],
//               exam_schedule_id: selected_exam,
//               obtained_marks: li.student_marks[0]?.obtained_marks || 0,
//               promotion_id: li.id,
//               absent: status, // Update the absent status
//               subject_id
//             },
//           ],
//         };
//       } else {
//         return li;
//       }
//     });

//     // Update state after a short delay
//     setTimeout(() => {
//       update_state_data({
//         st_marks_arr: upd_data,
//       });
//     }, 50);
//   };

//   const sort_text = (a, b, key) => {
//     // here a , b is whole object, you can access its property
//     //convert both to lowercase
//     let x = a[key].toLowerCase();
//     let y = b[key].toLowerCase();

//     //compare the word which is comes first
//     if (x > y) { return 1; }
//     if (x < y) { return -1; }
//     return 0;
//   }

//   const sort_num = (a, b, key) => {
//     return a[key] - b[key];
//   }




//   const sort_arr = (arr, key, order, type) => {
//     if (order == 'asc') {
//       return arr.slice().sort((a, b) => type == 'text' ? sort_text(a, b, key) : sort_num(a, b, key))
//     }
//     else {
//       return arr.slice().sort((a, b) => type == 'text' ? sort_text(b, a, key) : sort_num(b, a, key))
//     }
//   }

//   const [order, setorder] = useState('');

//   function enterKeyPressed(event, func) {
//     // console.log(event);
//     if (event.charCode == 13) {
//       console.log("Enter key is pressed");
//       func();
//       // get_student_fee_func(reg_no);
//       return true;
//     } else {
//       return false;
//     }
//   }

//   function removeNegativeSign(str) {
//     // Use the replace method with a regular expression to remove '-'
//     return str.replace(/-/g, '');
//   }
//   const ref_p = useRef();
//   const [print_flag, setprint_flag] = useState(false);

//   const generatepdf = useReactToPrint({
//     documentTitle: "Marks Entry",
//     content: () => ref_p.current,
//     onAfterPrint: () => setprint_flag(false),
//   });

//   useEffect(() => {
//     if (print_flag && ref_p.current) {
//       generatepdf();
//     }
//   }, [print_flag]);

//   const create_pdf = () => {
//     setprint_flag(true);
//   };
//   const [image, setImage] = useState(null);
//   const [text, setText] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(URL.createObjectURL(file));
//       extractText(file);
//     }
//   };


//   const bulkUpdateStudentMarks = (marksArray) => {
//     update_state_data({
//       st_marks_arr: st_marks_arr.map((li) => {
//         const st_id = li.student?.st_id?.split('-')[1]; // e.g., '000015'

//         const matchingEntry = marksArray.find((m) => m.reg_no === st_id);

//         if (matchingEntry) {
//           return {
//             ...li,
//             student_marks: [{
//               ...li.student_marks[0],
//               exam_schedule_id: selected_exam,
//               obtained_marks: matchingEntry.obtained_marks,
//               promotion_id: li.id,
//               subject_id,
//             }]
//           };
//         }

//         return li; // no match, return unchanged
//       })
//     });
//   };

//   function extractStudentsData(text) {
//     const lines = text.split('\n');
//     const result = [];

//     for (let i = 0; i < lines.length; i++) {
//       const currentLine = lines[i].trim();
//       const nextLine = lines[i + 1] ? lines[i + 1].trim() : '';

//       const regNoMatch = nextLine.match(/\b\d{6}\b/); // Match 6-digit reg no
//       const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

//       if (regNoMatch && marksMatch) {
//         result.push({
//           reg_no: regNoMatch[0],
//           obtained_marks: parseInt(marksMatch[0], 10),
//         });
//         i++; // skip next line (already processed)
//       }
//     }

//     return result;
//   }


//   const extractText = (file) => {
//     setLoading(true);
//     Tesseract.recognize(file, "eng", {
//       logger: (m) => console.log(m),
//     })
//       .then(({ data: { text } }) => {
//         setText(text);
//         // console.log(extractStudentMarks(text));       
//         bulkUpdateStudentMarks(extractStudentsData(text))
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("OCR Error:", err);
//         setLoading(false);
//       });
//   };



//   return (
//     <>
//       <div className='col-span-1'>



//         <div className="table-wrp block bg-white h-[77vh] overflow-auto  mx-2 ">
//           <table className="w-full">
//             <thead className="  border sticky -top-1 " style={{ backgroundColor: "#F9FAFC", zIndex: "10" }} >
//               <tr >

//                 <th scope="col" className="pl-3 text-[14px] font-semibold px-2 py-[7px] text-left w-16 ">
//                   {"#"}
//                 </th>
//                 <th
//                   onClick={() => {
//                     if (order == 'asc') {
//                       const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'desc', 'num');
//                       // console.log({ sorted_arr });
//                       update_state_data({ st_marks_arr: sorted_arr });
//                       setorder('desc')
//                     }
//                     else {
//                       const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'asc', 'num');
//                       // console.log({ sorted_arr });
//                       update_state_data({ st_marks_arr: sorted_arr });
//                       setorder('asc')
//                     }
//                   }}
//                   scope="col" className="text-[14px] font-semibold hover:underline cursor-pointer px-2 py-[7px] text-left w-20 ">
//                   {"Reg No."}
//                 </th>
//                 <th scope="col" className="text-[14px] font-semibold  px-2 py-[7px] text-center min-w-[100px] ">

//                   {"Roll No"}
//                 </th>
//                 <th scope="col" className="text-[14px] font-semibold  px-2 py-[7px] text-start min-w-[100px] ">

//                   {"Name"}
//                 </th>
//                 <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-start min-w-[100px]  ">

//                   {"Father Name"}
//                 </th>
//                 <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center  w-36 ">

//                   {"Min Marks"}
//                 </th>
//                 <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center w-36 ">

//                   {"Max Marks"}
//                 </th>
//                 <th scope="col" className="text-[14px] font-semibold   px-2 py-[7px] text-center w-24 ">

//                   {"Obtained"}
//                 </th>
//                 <th scope="col" className="text-[14px] font-semibold px-2 py-[7px] text-center w-24 ">
//                   {"Action"}
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200 ">
//               {
//                 st_marks_arr.length > 0 &&
//                 st_marks_arr.map((el, index) => {

//                   const st_data = el.student;
//                   const st_marks_data = el.student_marks.filter((li) => {
//                     return li.exam_schedule_id == selected_exam
//                   })[0];

//                   return (
//                     <tr key={index}
//                       style={{ opacity: st_marks_data?.absent ? 0.7 : 1 }}
//                       className={`bg-white cursor-pointer border transition  duration-300 ease-in-out hover:bg-gray-100`}>

//                       <td className="pl-3 font-normal text-[14px]  px-2 py-[6px] text-left ">
//                         {index + 1}
//                       </td>
//                       <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
//                         {st_data?.st_id}
//                       </td>
//                       <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
//                         {st_data?.st_id}
//                       </td>
//                       <td className="px-2 pl-2 py-[6px] text-left font-normal text-[14px]">
//                         {st_data?.name}
//                       </td>
//                       <td className="px-2 pl-2 py-[6px] text-left font-normal text-[14px]">
//                         {st_data?.father_name}
//                       </td>
//                       <td className="px-2 pl-3 py-[6px] text-center font-normal text-[14px]">
//                         {selected_exam_obj?.min_marks}
//                       </td>
//                       <td className="font-normal text-[14px]  px-2 py-[6px] text-center  ">
//                         {selected_exam_obj?.max_marks}
//                       </td>
//                       <td className="font-normal text-[14px]  px-2 py-[6px] text-center  ">
//                         {<NumberFormat
//                           id={"selectInput" + index}
//                           className="w-24 border-2 text-center rounded-sm "
//                           size="sm"
//                           name="inputValue"
//                           value={st_marks_data?.obtained_marks}
//                           onKeyPress={(e) => {
//                             enterKeyPressed(e, () => {
//                               document.getElementById("selectInput" + (index + 1)).focus();
//                             })
//                           }}
//                           style={st_marks_data?.obtained_marks > selected_exam_obj?.max_marks ? { border: "2px solid red" } : {}}
//                           onChange={(e) => {
//                             // console.log({ e: e });

//                             // document.querySelector("#selectInput" + index).autoFocus = "autoFocus"
//                             update_st_marks(el, removeNegativeSign(e.target.value));

//                           }}
//                         />}
//                       </td>
//                       <td className=" font-normal text-[14px]  px-2 py-[6px] text-center">

//                         <Tooltip title={"Absent"}>
//                           <span
//                             className={`cursor-pointer  hover:text-red-500  `}

//                           >

//                             <img src={st_marks_data?.absent ? absent_1_icon : absent_icon} style={{ height: "20px" }} className='text-lg ' onClick={() => {
//                               // Openconfirm_dialog('delete', 'Do you want remove the marks of this student?', () => {
//                               mark_absent(el, !el.student_marks[0]?.absent)
//                               // })
//                             }} />
//                           </span>
//                         </Tooltip>
//                       </td>


//                     </tr>
//                   )
//                 })
//               }
//             </tbody>
//           </table>
//         </div >
//       </div>
//     </>
//   )
// }

// export default MarksTable






import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'

import { DatePicker, Input, Tooltip } from 'components/ui'
import { HiOutlinePencilAlt, HiOutlineTrash } from 'react-icons/hi'
import NumberFormat from 'react-number-format'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import absent_icon from "assets/images/absent.png";
import absent_1_icon from "assets/images/absent_1.png";
import { useReactToPrint } from 'react-to-print'
import MarksEntryPdf from './MarksEntryPdf'
import { MdOutlineFileDownload } from "react-icons/md";
import pdfToText from "react-pdftotext";
import Tesseract from "tesseract.js";
import { useMediaQuery } from '@mui/material'
const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
  const { stateData, update_state_data } = prop_data;
  const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
  const { class_id, section_id } = filterData;


  // const update_st_marks = (item, val) => {

  //   update_state_data({
  //     st_marks_arr: st_marks_arr.map((li) => {
  //       if (li === item) {
  //         const markEntry = li.student_marks?.[0] || {};

  //         const hasDbRecord = !!markEntry.id; // true if record exists in DB
  //         const hasExistingMarks =
  //           Array.isArray(li.student_marks) &&
  //           li.student_marks.length > 0 &&
  //           markEntry.obtained_marks !== undefined;

  //         const isFirstTime = !hasDbRecord; // No DB id = first time
  //         const isUpdated =
  //           hasDbRecord &&
  //           markEntry.obtained_marks !== Number(val || 0);

  //         return {
  //           ...li,
  //           marks_status_flag: isFirstTime
  //             ? "first_time"
  //             : isUpdated
  //               ? "updated"
  //               : "unchanged",
  //           student_marks: [
  //             {
  //               ...markEntry,
  //               exam_schedule_id: selected_exam,
  //               obtained_marks: val !== "" ? Number(val) : 0,
  //               promotion_id: li.id,
  //               subject_id,
  //             },
  //           ],
  //         };
  //       }
  //       return li;
  //     }),
  //   });
  // };
  // console.log("st_marks_arr", st_marks_arr);



  // const mark_absent = (item, status) => {
  //   const upd_data = st_marks_arr.map((li) => {
  //     if (li === item) {
  //       return {
  //         ...li,
  //         student_marks: [
  //           {
  //             ...li.student_marks[0],
  //             exam_schedule_id: selected_exam,
  //             obtained_marks: li.student_marks[0]?.obtained_marks || 0,
  //             promotion_id: li.id,
  //             absent: status, // Update the absent status
  //             subject_id
  //           },
  //         ],
  //       };
  //     } else {
  //       return li;
  //     }
  //   });

  //   // Update state after a short delay
  //   setTimeout(() => {
  //     update_state_data({
  //       st_marks_arr: upd_data,
  //     });
  //   }, 50);
  // };
  const mark_absent = (item, status) => {
    const upd_data = st_marks_arr.map((li) => {
      if (li.student.st_id === item.student.st_id) {
        const markEntry = li.student_marks?.[0] || {};
        return {
          ...li,
          student_marks: [
            {
              ...markEntry,
              exam_schedule_id: selected_exam,
              obtained_marks: markEntry.obtained_marks ?? 0,
              promotion_id: li.id,
              absent: status, // ✅ toggle absent flag
              subject_id,
            },
          ],
        };
      }
      return li;
    });

    update_state_data({
      st_marks_arr: upd_data,
    });
  };

  const sort_text = (a, b, key) => {
    // here a , b is whole object, you can access its property
    //convert both to lowercase
    let x = a[key].toLowerCase();
    let y = b[key].toLowerCase();

    //compare the word which is comes first
    if (x > y) { return 1; }
    if (x < y) { return -1; }
    return 0;
  }

  const sort_num = (a, b, key) => {
    return a[key] - b[key];
  }




  const sort_arr = (arr, key, order, type) => {
    if (order == 'asc') {
      return arr.slice().sort((a, b) => type == 'text' ? sort_text(a, b, key) : sort_num(a, b, key))
    }
    else {
      return arr.slice().sort((a, b) => type == 'text' ? sort_text(b, a, key) : sort_num(b, a, key))
    }
  }

  const [order, setorder] = useState('');

  function enterKeyPressed(event, func) {
    // console.log(event);
    if (event.charCode == 13) {
      console.log("Enter key is pressed");
      func();
      // get_student_fee_func(reg_no);
      return true;
    } else {
      return false;
    }
  }

  function removeNegativeSign(str) {
    // Use the replace method with a regular expression to remove '-'
    return str.replace(/-/g, '');
  }
  const ref_p = useRef();
  const [print_flag, setprint_flag] = useState(false);

  const generatepdf = useReactToPrint({
    documentTitle: "Marks Entry",
    content: () => ref_p.current,
    onAfterPrint: () => setprint_flag(false),
  });

  useEffect(() => {
    if (print_flag && ref_p.current) {
      generatepdf();
    }
  }, [print_flag]);

  const create_pdf = () => {
    setprint_flag(true);
  };
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      extractText(file);
    }
  };


  const bulkUpdateStudentMarks = (marksArray) => {
    update_state_data({
      st_marks_arr: st_marks_arr.map((li) => {
        const st_id = li.student?.st_id?.split('-')[1];
        const matchingEntry = marksArray.find((m) => m.reg_no === st_id);
        if (matchingEntry) {
          return {
            ...li,
            student_marks: [{
              ...li.student_marks[0],
              exam_schedule_id: selected_exam,
              obtained_marks: matchingEntry.obtained_marks,
              promotion_id: li.id,
              subject_id,
            }]
          };
        }

        return li; // no match, return unchanged
      })
    });
  };

  function extractStudentsData(text) {
    const lines = text.split('\n');
    const result = [];

    for (let i = 0; i < lines.length; i++) {
      const currentLine = lines[i].trim();
      const nextLine = lines[i + 1] ? lines[i + 1].trim() : '';

      const regNoMatch = nextLine.match(/\b\d{6}\b/);
      const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

      if (regNoMatch && marksMatch) {
        result.push({
          reg_no: regNoMatch[0],
          obtained_marks: parseInt(marksMatch[0], 10),
        });
        i++;
      }
    }

    return result;
  }


  const extractText = (file) => {
    setLoading(true);
    Tesseract.recognize(file, "eng", {
      logger: (m) => console.log(m),
    })
      .then(({ data: { text } }) => {
        setText(text);
        bulkUpdateStudentMarks(extractStudentsData(text))
        setLoading(false);
      })
      .catch((err) => {
        console.error("OCR Error:", err);
        setLoading(false);
      });
  };

  const uiMatches = useMediaQuery("(min-width:1152px)");
  // const mergeSubjectMarksIntoStudents = (students, subject) => {
  //   return students.map(student => {
  //     // find all marks that belong to this student by promotion_id
  //     const matchedMarks = subject?.marks
  //       ?.filter(mark => mark.promotion_id === student.id)
  //       .map(mark => ({
  //         ...mark,
  //         subject_id: subject.value,
  //         schedule_id: stateData?.exam_id,
  //         min_marks: subject.min_marks,
  //         max_marks: subject.max_marks,
  //         obtained_marks: mark.absent ? null : mark.obtained_marks // ensure null if absent
  //       })) || [];

  //     // If no marks found, create a default "null marks" entry
  //     const finalMarks = matchedMarks.length > 0
  //       ? matchedMarks
  //       : [{
  //         exam_schedule_id: stateData?.exam_id,
  //         promotion_id: student.id,
  //         subject_id: subject.value,
  //         min_marks: subject.min_marks,
  //         max_marks: subject.max_marks,
  //         obtained_marks: null,   // ✅ force null if no marks
  //         marks_status_flag: "unchanged"
  //       }];

  //     return {
  //       ...student,
  //       student_marks: [...(student.student_marks || []), ...finalMarks]
  //     };
  //   });
  // };



  // const updatedStudents = mergeSubjectMarksIntoStudents(st_marks_arr, stateData?.subject_options.filter((li) => { return li.value == subject_id })[0]);

  // utility
  const mergeSubjectMarksIntoStudents = (students, subject, exam_id) => {
    if (!subject) return students;

    return students.map(student => {
      const matchedMarks = subject?.marks
        ?.filter(mark => mark.promotion_id === student.id)
        .map(mark => ({
          ...mark,
          subject_id: subject.value,
          schedule_id: exam_id,
          min_marks: subject.min_marks,
          max_marks: subject.max_marks,
          obtained_marks: mark.obtained_marks != null ? String(mark.obtained_marks) : "", // string for input
        })) || [];

      // default if no marks
      const finalMarks = matchedMarks.length > 0
        ? matchedMarks
        : [{
          exam_schedule_id: exam_id,
          promotion_id: student.id,
          subject_id: subject.value,
          min_marks: subject.min_marks,
          max_marks: subject.max_marks,
          obtained_marks: "", // empty string for input
          marks_status_flag: "unchanged",
        }];

      return {
        ...student,
        student_marks: finalMarks,
      };
    });
  };

  // ✅ Update marks properly
  // --- update_st_marks
  const update_st_marks = (item, val) => {
    const newArr = st_marks_arr.map((li) => {
      if (li.student.st_id === item.student.st_id) {
        const markEntry = li.student_marks?.[0] || {};
        const hasDbRecord = !!markEntry.id;
        const prevMarks = markEntry.obtained_marks ?? "";

        const newVal = val === "" ? "" : val; // keep as string

        const isFirstTime = !hasDbRecord;
        const isUpdated = hasDbRecord && prevMarks !== newVal;

        return {
          ...li,
          marks_status_flag: isFirstTime
            ? "first_time"
            : isUpdated
              ? "updated"
              : "unchanged",
          student_marks: [
            {
              ...markEntry,
              exam_schedule_id: selected_exam,
              obtained_marks: newVal,
              promotion_id: li.id,
              subject_id,
            },
          ],
        };
      }
      return li;
    });

    update_state_data({ st_marks_arr: newArr });
  };


  // ✅ Derived students with subject marks merged
  const updatedStudents = useMemo(() => {
    return mergeSubjectMarksIntoStudents(
      st_marks_arr,
      stateData?.subject_options?.find((li) => li.value === subject_id),
      stateData?.exam_id
    );
  }, [st_marks_arr, subject_id, stateData?.subject_options, stateData?.exam_id]);

  // --- MarksInput
  const MarksInput = React.memo(
    ({ el, st_marks_data, index, update_st_marks, enterKeyPressed }) => {
      const handleChange = useCallback(
        (values) => {
          const { value } = values;
          // Send raw string to parent to prevent input reset/focus loss
          update_st_marks(el, value);
        },
        [el, update_st_marks]
      );

      return (
        <NumberFormat
          id={`selectInput${index}`}
          className="w-24 border-2 text-center rounded-sm"
          value={st_marks_data?.obtained_marks ?? ""} // always string
          onValueChange={handleChange}
          allowNegative={false}
          onKeyPress={(e) => {
            enterKeyPressed(e, () => {
              document.getElementById(`selectInput${index + 1}`)?.focus();
            });
          }}
        />
      );
    }
  )


  return (
    <>
      <div className='col-span-1'>



        <div className="table-wrp block bg-white h-[77vh] overflow-auto  mx-2 ">
          <table className="w-full">
            <thead className="  border sticky -top-1 " style={{ backgroundColor: "#F9FAFC", zIndex: "10" }} >
              <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`} >

                <th scope="col" className=" text-left pl-2">
                  {"#"}
                </th>
                <th
                  onClick={() => {
                    if (order == 'asc') {
                      const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'desc', 'num');
                      // console.log({ sorted_arr });
                      update_state_data({ st_marks_arr: sorted_arr });
                      setorder('desc')
                    }
                    else {
                      const sorted_arr = sort_arr(st_marks_arr, 's_reg_no', 'asc', 'num');
                      // console.log({ sorted_arr });
                      update_state_data({ st_marks_arr: sorted_arr });
                      setorder('asc')
                    }
                  }}
                  scope="col" className=" hover:underline cursor-pointer text-left w-20 ">
                  {"Reg#"}
                </th>
                <th scope="col" className="  text-center  ">

                  {"Roll No"}
                </th>
                <th scope="col" className="  text-start  ">

                  {"Name"}
                </th>
                {uiMatches ?
                  <th scope="col" className=" text-start   ">

                    {"Father Name"}
                  </th>
                  : ""}
                <th scope="col" className="   text-center ">

                  {"Min"}
                </th>
                <th scope="col" className="   text-center">

                  {"Max"}
                </th>
                <th scope="col" className="   text-center  ">

                  {"Obtained"}
                </th>
                <th scope="col" className=" text-center  ">
                  {"Action"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {updatedStudents?.map((el, index) => {
                const st_data = el.student;
                const st_marks_data = el.student_marks?.[0] || {};

                return (
                  <tr key={index} style={{ opacity: st_marks_data?.absent ? 0.7 : 1 }} className="h-[40px] bg-white cursor-pointer border hover:bg-gray-100">
                    <td className="pl-2">{index + 1}</td>
                    <td>{st_data?.st_id}</td>
                    <td className="text-center">{st_data?.st_id}</td>
                    <td>{st_data?.name}</td>
                    {uiMatches && <td>{st_data?.father_name}</td>}
                    <td className="text-center">{selected_exam_obj?.min_marks}</td>
                    <td className="text-center">{selected_exam_obj?.max_marks}</td>
                    <td className="text-center">
                      <MarksInput
                        el={el}
                        st_marks_data={st_marks_data}
                        index={index}
                        update_st_marks={update_st_marks}
                        enterKeyPressed={enterKeyPressed}
                      />
                    </td>
                    <td className="text-center">
                      <Tooltip title="Absent">
                        <span className="cursor-pointer hover:text-red-500">
                          <img
                            src={st_marks_data?.absent ? absent_1_icon : absent_icon}
                            style={{ height: "20px" }}
                            onClick={() => mark_absent(el, !st_marks_data?.absent)}
                          />
                        </span>
                      </Tooltip>
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div >
      </div>
    </>
  )
}

export default MarksTable