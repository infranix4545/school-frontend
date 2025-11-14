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






import React, { useState, useEffect, useRef } from 'react'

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
import { ImClearFormatting } from "react-icons/im";
const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
  const { stateData, update_state_data } = prop_data;
  const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
  const { class_id, section_id } = filterData;

  // const update_st_marks = (item, val) => {
  //   update_state_data({
  //     st_marks_arr: st_marks_arr.map((li) => {
  //       if (li.student.st_id === item.student.st_id) {
  //         const markEntry = li.student_marks?.[0] || {};
  //         const hasDbRecord = !!markEntry.id;
  //         const prevMarks = markEntry.obtained_marks ?? null;

  //         const isFirstTime = !hasDbRecord;
  //         const isUpdated = hasDbRecord && prevMarks !== Number(val || 0);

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






  ////////////////////////////////////////////////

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
  // const mark_absent = (item, status) => {
  //   const upd_data = st_marks_arr.map((li) => {
  //     if (li.student.st_id === item.student.st_id) {
  //       const markEntry = li.student_marks?.[0] || {};
  //       return {
  //         ...li,
  //         student_marks: [
  //           {
  //             ...markEntry,
  //             exam_schedule_id: selected_exam,
  //             obtained_marks: markEntry.obtained_marks ?? 0,
  //             promotion_id: li.id,
  //             absent: status, // ✅ toggle absent flag
  //             subject_id,
  //           },
  //         ],
  //       };
  //     }
  //     return li;
  //   });

  //   update_state_data({
  //     st_marks_arr: upd_data,
  //   });
  // };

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
  //       ?.filter(mark => mark.promotion_id == student.id)
  //       .map(mark => ({
  //         id: mark.id, // ✅ keep existing mark id if present
  //         promotion_id: student.id,
  //         subject_id: subject.value,
  //         exam_schedule_id: stateData?.exam_id, // ✅ make naming consistent
  //         min_marks: subject.min_marks,
  //         max_marks: subject.max_marks,
  //         absent: mark.absent || false,
  //         obtained_marks: mark.absent ? null : mark.obtained_marks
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
  //         obtained_marks: null,
  //       }];

  //     return {
  //       ...student,
  //       student_marks: finalMarks
  //     };
  //   });
  // };




  // const updatedStudents = mergeSubjectMarksIntoStudents(st_marks_arr, stateData?.subject_options.filter((li) => { return li.value == subject_id })[0]);
  // // console.log("updatedStudents", updatedStudents);


  // const update_st_marks = (item, val) => {
  //   const newVal = val !== "" ? Number(val) : 0;

  //   update_state_data({
  //     st_marks_arr: st_marks_arr?.map((li) => {
  //       if (li.student.st_id === item.student.st_id) {
  //         let marks_status_flag = "unchanged";

  //         // pick correct mark object (prefer the one with id)
  //         const existingArr = li.student_marks || [];
  //         let existing =
  //           existingArr.find((m) => m.id) || existingArr[0] || null;

  //         let updatedMark;

  //         if (existing) {
  //           updatedMark = {
  //             ...existing,
  //             obtained_marks: newVal,
  //             exam_schedule_id: selected_exam,
  //             subject_id,
  //             promotion_id: li.id,
  //           };

  //           const prevVal = existing.obtained_marks ?? null;
  //           const hasDbRecord = !!existing.id;

  //           if (!hasDbRecord) {
  //             marks_status_flag = "first_time";
  //           } else if (prevVal !== newVal) {
  //             marks_status_flag = "updated";
  //           }
  //         } else {
  //           // inserting first time (no marks at all)
  //           updatedMark = {
  //             exam_schedule_id: selected_exam,
  //             obtained_marks: newVal,
  //             promotion_id: li.id,
  //             subject_id,
  //           };
  //           marks_status_flag = "first_time";
  //         }

  //         return {
  //           ...li,
  //           marks_status_flag,
  //           student_marks: [updatedMark], // overwrite to single mark object
  //         };
  //       }
  //       return li;
  //     }),
  //   });
  // };

  // console.log("st_marks_arr", st_marks_arr);

  // Update marks (called from NumberFormat)
  const update_st_marks = (item, val) => {
    const newVal = val === "" ? null : Number(val); // keep blank as null

    update_state_data({
      st_marks_arr: st_marks_arr?.map((li) => {
        if (li.id === item.id) {
          let marks_status_flag = "unchanged";

          const existingArr = li.student_marks || [];
          let existing = existingArr.find((m) => m.id) || existingArr[0] || null;

          let updatedMark;
          if (existing) {
            updatedMark = {
              ...existing,
              obtained_marks: newVal,
              absent: false, // typing means present
              exam_schedule_id: selected_exam,
              subject_id,
              promotion_id: li.id,
            };

            const prevVal = existing.obtained_marks ?? null;
            const hasDbRecord = !!existing.id;

            if (!hasDbRecord) marks_status_flag = "first_time";
            else if (prevVal !== newVal) marks_status_flag = "updated";
          } else {
            updatedMark = {
              exam_schedule_id: selected_exam,
              obtained_marks: newVal,
              absent: false,
              promotion_id: li.id,
              subject_id,
            };
            marks_status_flag = "first_time";
          }

          return { ...li, marks_status_flag, student_marks: [updatedMark] };
        }
        return li;
      }),
    });
  };

  // Toggle absent (called from icon click)
  const mark_absent = (item, absentStatus) => {
    update_state_data({
      st_marks_arr: st_marks_arr?.map((li) => {
        if (li.id === item.id) {
          let marks_status_flag = "unchanged";
          const existingArr = li.student_marks || [];
          // pick the existing mark object if present
          let existing = existingArr.find((m) => m.id) || existingArr[0] || null;

          let updatedMark;

          if (existing) {
            updatedMark = {
              ...existing,
              obtained_marks: absentStatus ? null : existing.obtained_marks ?? null,
              absent: absentStatus,
              exam_schedule_id: selected_exam,
              subject_id,
              promotion_id: li.id,
            };

            const prevVal = existing.obtained_marks ?? null;
            const hasDbRecord = !!existing.id;

            if (!hasDbRecord) {
              marks_status_flag = "first_time";
            } else if ((prevVal !== updatedMark.obtained_marks) || existing.absent !== absentStatus) {
              marks_status_flag = "updated";
            }
          } else {
            // No marks yet, first time entry
            updatedMark = {
              exam_schedule_id: selected_exam,
              obtained_marks: null,
              absent: absentStatus,
              promotion_id: li.id,
              subject_id,
            };
            marks_status_flag = "first_time";
          }

          return {
            ...li,
            marks_status_flag,
            student_marks: [updatedMark], // overwrite
          };
        }
        return li;
      }),
    });
  };

  const clear_value = (item) => {
    update_state_data({
      st_marks_arr: st_marks_arr?.map((li) => {
        if (li.id === item.id) {
          const existingArr = li.student_marks || [];
          let existing = existingArr.find(m => m.id) || existingArr[0] || null;

          let marks_status_flag = "unchanged";
          let updatedMark;

          if (existing) {
            updatedMark = {
              ...existing,
              obtained_marks: null,
              absent: false,
              exam_schedule_id: selected_exam,
              subject_id,
              promotion_id: li.id,
            };

            const prevVal = existing.obtained_marks ?? null;
            const hasDbRecord = !!existing.id;

            if (!hasDbRecord) {
              marks_status_flag = "first_time";
            } else if (prevVal !== null) {
              marks_status_flag = "updated";
            }
          } else {
            updatedMark = {
              obtained_marks: null,
              absent: false,
              exam_schedule_id: selected_exam,
              promotion_id: li.id,
              subject_id,
            };
            marks_status_flag = "first_time";
          }

          return {
            ...li,
            marks_status_flag,
            student_marks: [updatedMark], // overwrite with single mark object
          };
        }
        return li;
      }),
    });
  };
  const filter_selected_subject_students = (st_marks_arr, subject_id) => {
    // Step 1: Filter students that have this subject_id
    const filtered = st_marks_arr.filter((item) =>
      Array.isArray(item.student_subjects) &&
      item.student_subjects.some((subj) => subj.subject_id === subject_id)
    );

    // Step 2: If none matched OR all student_subjects are empty → return all students
    if (filtered.length === 0) {
      const allEmpty = st_marks_arr.every(
        (item) => !item.student_subjects || item.student_subjects.length === 0
      );
      if (allEmpty) {
        return st_marks_arr;
      }
      return st_marks_arr; // no match found → return all
    }

    // Step 3: Return matched students
    return filtered;
  };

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
            <tbody className="divide-y divide-gray-200 ">
              {
                st_marks_arr?.length > 0 &&
                filter_selected_subject_students(st_marks_arr, subject_id)?.map((el, index) => {
                  const st_data = el.student;
                  const st_marks_data = el?.student_marks[0] || {}

                  return (
                    <tr key={index}
                      style={{ opacity: st_marks_data?.absent ? 0.7 : 1 }}
                      className={`h-[40px] bg-white cursor-pointer border transition  duration-300 ease-in-out hover:bg-gray-100  ${uiMatches ? "" : "text-[12px]"}`}>

                      <td className=" pl-2  text-left ">
                        {index + 1}
                      </td>
                      <td className="  ">
                        {st_data?.st_id}
                      </td>

                      <td className=" text-center ">
                        {st_data?.st_id}
                      </td>
                      <td className=" text-left ">
                        {st_data?.name}
                      </td>

                      {uiMatches ?
                        <td className="  text-left ">
                          {st_data?.father_name}
                        </td>
                        : ""}
                      <td className="  text-center ">
                        {selected_exam_obj?.min_marks}
                      </td>
                      <td className="   text-center  ">
                        {selected_exam_obj?.max_marks}
                      </td>

                      <td className="text-center">
                        <NumberFormat
                          id={"selectInput" + index}
                          className={`w-24 border-2 text-center rounded-sm ${Number(st_marks_data?.obtained_marks) > Number(selected_exam_obj?.max_marks)
                            ? "border-red-500 bg-red-100"
                            : "border-gray-300"
                            }`}
                          value={st_marks_data?.obtained_marks ?? ""}
                          disabled={st_marks_data?.absent === true}
                          onValueChange={({ value }) => {
                            const safeValue = removeNegativeSign(value);

                            if (
                              safeValue === "" && st_marks_data?.obtained_marks == null
                            ) return;

                            if (
                              safeValue !== "" &&
                              Number(safeValue) === st_marks_data?.obtained_marks
                            ) return;

                            update_st_marks(el, safeValue);
                          }}
                          onKeyPress={(e) => {
                            enterKeyPressed(e, () => {
                              document.getElementById("selectInput" + (index + 1)).focus();
                            });
                          }}
                        />
                      </td>

                      <td className="gap-2   text-center">

                        <Tooltip title={"Absent"}>
                          <span
                            className={`cursor-pointer  hover:text-red-500  `}

                          >
                            <img
                              src={st_marks_data?.absent ? absent_1_icon : absent_icon}
                              style={{ height: "20px" }}
                              className="text-lg"
                              onClick={() => {
                                mark_absent(el, !el.student_marks?.[0]?.absent);
                              }}
                            />

                          </span>
                        </Tooltip>
                        <Tooltip title={"Clear"}>
                          <span
                            className={`cursor-pointer  ml-2 `}

                          >
                            <ImClearFormatting
                              onClick={() => {
                                clear_value(el);
                              }}
                              size={18} color='#333' />

                          </span>

                        </Tooltip>
                      </td>


                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        </div >
      </div>
    </>
  )
}

export default MarksTable