// // import { Button, FormContainer, FormItem, Input, InputGroup, Select, Tooltip, Upload } from 'components/ui'
// // import Addon from 'components/ui/InputGroup/Addon'
// // import React, { useEffect, useRef, useState } from 'react'
// // import { FcCheckmark } from 'react-icons/fc'
// // import { HiCheck } from 'react-icons/hi'
// // import { useSelector } from 'react-redux'
// // import { get_st_marks_api } from 'services/SchoolService'
// // import OpenNotification from 'utilities/ToastNotification'
// // import check from "assets/images/check.jpg"
// // import { MdOutlineFileDownload, MdOutlineFileUpload } from 'react-icons/md'
// // import { useReactToPrint } from 'react-to-print'
// // import MarksEntryPdf from './MarksEntryPdf'
// // import { FiUpload } from "react-icons/fi";
// // import Tesseract from "tesseract.js";

// // const FilterMarks = ({ valChange, prop_data }) => {
// //     const [disVal, setDisVal] = useState(false);
// //     const { stateData, update_state_data, submit_values, reset_values, btn_flag, get_st_marks } = prop_data;
// //     const { stored_data, schedule_id, exam_dates, exam_type, exam_id, stored_exam_schedule_data, filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
// //     const { class_id, section_id } = filterData;
// //     const [section_list, setsection_list] = useState([]);
// //     const class_data = useSelector((state) => state.base.class_data.classes);

// //     const CustomOption = ({ innerProps, label, data, selectProps, isSelected, isDisabled }) => {
// //         const { themeColor } = selectProps
// //         return (
// //             <div
// //                 className={`select-option ${isSelected && 'selected'} ${isDisabled && 'disabled'}`}
// //                 {...innerProps}
// //             >
// //                 <span className="ml-2">{data.div_el}</span>
// //                 {isSelected && <HiCheck className={`text-${themeColor} dark:text-white text-xl`} />}
// //             </div>
// //         )
// //     }

// //     const get_Sections = (class_id) => {
// //         if (class_id > 0) {
// //             // console.log();
// //             const section_data = class_data.filter((item) => {
// //                 return item.id == class_id;
// //             }).map((item) => {
// //                 return item.class_sections_tables.map((item) => {
// //                     return {
// //                         label: item.section,
// //                         value: item.id
// //                     }
// //                 });
// //             })[0];
// //             setsection_list(section_data)
// //         }
// //     };

// //     const get_st_marks_func = (sub_id, selected_item, sub_selected) => {
// //         // console.log({ sub_id, selected_item });
// //         update_state_data({ st_marks_arr: [], stored_data: [] });
// //         get_st_marks_api({ ...filterData, exam_schedule_id: selected_item.schedule_id }).then((res) => {

// //             update_state_data({
// //                 st_marks_arr: res.data, stored_data: res.data,
// //                 // subject_options: res_data,
// //                 subject_id: sub_id,
// //                 selected_exam: selected_item.schedule_id,
// //                 schedule_id: selected_item.schedule_id,
// //                 selected_exam_obj: {
// //                     min_marks: selected_item.min_marks,
// //                     max_marks: selected_item.max_marks
// //                 }
// //             });
// //         }).catch((err) => {
// //             console.log(err);
// //             OpenNotification('danger', 'Some error occured!');
// //         })
// //     }


// //     const class_options = class_data.map((item) => {
// //         return {
// //             label: item.class,
// //             value: item.id
// //         }
// //     });

// //     // const exam_options = exam_schedules.map((el)=>{
// //     //     return
// //     // })

// //     function removeDuplicateLabels(array) {
// //         const uniqueLabels = {};
// //         return array.filter(obj => {
// //             if (!uniqueLabels.hasOwnProperty(obj.label)) {
// //                 uniqueLabels[obj.label] = true;
// //                 return true;
// //             }
// //             return false;
// //         });
// //     }
// //     const ref_p = useRef();
// //     const [print_flag, setprint_flag] = useState(false);

// //     const generatepdf = useReactToPrint({
// //         documentTitle: "Marks Entry",
// //         content: () => ref_p.current,
// //         onAfterPrint: () => setprint_flag(false),
// //     });

// //     useEffect(() => {
// //         if (print_flag && ref_p.current) {
// //             generatepdf();
// //         }
// //     }, [print_flag]);

// //     const create_pdf = () => {
// //         setprint_flag(true);
// //     };
// //     const handleFileChange = (file) => {
// //         // const file = e.target.files[0];
// //         if (file[0]) {
// //             extractText(file[0]);
// //         }
// //         // console.log("e", e);

// //     };


// //     const bulkUpdateStudentMarks = (marksArray) => {
// //         update_state_data({
// //             st_marks_arr: st_marks_arr.map((li) => {
// //                 const st_id = li.student?.st_id?.split('-')[1]; // e.g., '000015'

// //                 const matchingEntry = marksArray.find((m) => m.reg_no === st_id);

// //                 if (matchingEntry) {
// //                     return {
// //                         ...li,
// //                         student_marks: [{
// //                             ...li.student_marks[0],
// //                             exam_schedule_id: selected_exam,
// //                             obtained_marks: matchingEntry.obtained_marks,
// //                             promotion_id: li.id,
// //                             subject_id,
// //                         }]
// //                     };
// //                 }

// //                 return li; // no match, return unchanged
// //             })
// //         });
// //     };

// //     function extractStudentsData(text) {
// //         const lines = text.split('\n');
// //         const result = [];

// //         for (let i = 0; i < lines.length; i++) {
// //             const currentLine = lines[i].trim();
// //             const nextLine = lines[i + 1] ? lines[i + 1].trim() : '';

// //             const regNoMatch = nextLine.match(/\b\d{6}\b/); // Match 6-digit reg no
// //             const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

// //             if (regNoMatch && marksMatch) {
// //                 result.push({
// //                     reg_no: regNoMatch[0],
// //                     obtained_marks: parseInt(marksMatch[0], 10),
// //                 });
// //                 i++; // skip next line (already processed)
// //             }
// //         }

// //         return result;
// //     }


// //     const extractText = (file) => {

// //         Tesseract.recognize(file, "eng", {
// //             logger: (m) => console.log(m),
// //         })
// //             .then(({ data: { text } }) => {

// //                 // console.log(extractStudentMarks(text));       
// //                 bulkUpdateStudentMarks(extractStudentsData(text))

// //             })
// //             .catch((err) => {
// //                 console.error("OCR Error:", err);

// //             });
// //     };
// //     return (
// //         <>
// //             <div className='col-span-1 '>
// //                 <div className='flex center justify-between  items-center gap-3 m-2'>
// //                     <div className='flex center items-center gap-3'>

// //                         <InputGroup className="mb-0">
// //                             <Select
// //                                 className="w-[120px]"
// //                                 placeholder={<span className='text-[14px] font-normal'> Class </span>}
// //                                 options={class_options}
// //                                 value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
// //                                 onChange={(e) => {
// //                                     update_state_data({
// //                                         filterData: {
// //                                             class_id: e.value,
// //                                             section_id: ''
// //                                         },
// //                                         exam_schedules: [],
// //                                         selected_exam: ''
// //                                     });
// //                                     get_Sections(e.value);
// //                                 }}
// //                                 size="sm"
// //                             />

// //                             <Select
// //                                 className="w-[80px]"
// //                                 size="sm"
// //                                 placeholder={<span className='text-[14px] font-normal'> Sec </span>}
// //                                 options={section_list}
// //                                 value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
// //                                 onChange={(e) => {
// //                                     update_state_data({
// //                                         filterData: {
// //                                             ...filterData,
// //                                             section_id: e.value
// //                                         }
// //                                     });
// //                                 }}
// //                             />
// //                         </InputGroup>

// //                         <Select
// //                             components={{
// //                                 Option: CustomOption
// //                             }}
// //                             className="w-56"
// //                             placeholder={<span className='text-[14px] font-normal'> Exam </span>}
// //                             options={exam_schedules}
// //                             value={exam_id ? exam_schedules.filter((li) => { return li.value == exam_id })[0] : ""}
// //                             onChange={(e) => {
// //                                 // if (e.exam_type == 1) {
// //                                 //     get_st_marks(e);
// //                                 // }
// //                                 // else {
// //                                 const sub_arr = removeDuplicateLabels(stored_exam_schedule_data.filter((li) => {
// //                                     return li.exam_id == e.value
// //                                 }).map((li) => {
// //                                     return {
// //                                         label: li.m_subject_table.subject,
// //                                         value: li.m_subject_table.id,
// //                                         schedule_id: li.id,
// //                                         min_marks: li.min_marks,
// //                                         max_marks: li.max_marks,

// //                                     }
// //                                 }));

// //                                 // console.log({ sub_arr });
// //                                 update_state_data({
// //                                     exam_id: e.value,
// //                                     exam_type: e.exam_type,
// //                                     subject_options: sub_arr,
// //                                     st_marks_arr: [],
// //                                     stored_data: [],
// //                                     subject_id: 0,
// //                                     schedule_id: 0,
// //                                     exam_dates: []
// //                                     // selected_exam: e.value,
// //                                     // selected_exam_obj: e
// //                                 });
// //                                 // }
// //                             }}
// //                             size="sm"
// //                         />

// //                         <Select
// //                             className="w-[200px]"
// //                             // isDisabled={selected_exam_obj?.exam_type == 1}
// //                             placeholder={<span className='text-[14px] font-normal'>Subject </span>}
// //                             options={subject_options}
// //                             value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}
// //                             onChange={(e) => {
// //                                 if (exam_type == 1) {
// //                                     // update_state_data({
// //                                     //     subject_id: e.value
// //                                     // });

// //                                     const dates_arr = stored_exam_schedule_data
// //                                         .filter((li) => {
// //                                             return (li.exam_id == exam_id) && (li.m_subject_table.id == e.value)
// //                                         }).map((li) => {
// //                                             return {
// //                                                 label: li.date_of_exam,
// //                                                 div_el: <div className="flex justify-between items-center w-[115px]">
// //                                                     <span style={{ fontWeight: li.marks_entered == true ? "600" : "300" }}>{li.date_of_exam}</span>
// //                                                     {li.marks_entered == true && <img src={check} style={{ height: "15px" }} />}
// //                                                 </div>,
// //                                                 value: li.id,
// //                                                 subject_id: e.value,
// //                                                 schedule_id: li.id,
// //                                                 min_marks: li.min_marks,
// //                                                 max_marks: li.max_marks,
// //                                                 marks_entered: li.marks_entered
// //                                             }
// //                                         });

// //                                     // console.log({ dates_arr });
// //                                     update_state_data({
// //                                         subject_id: e.value,
// //                                         exam_dates: dates_arr,
// //                                         st_marks_arr: [],
// //                                         schedule_id: 0
// //                                     })

// //                                 }
// //                                 else {
// //                                     get_st_marks_func(e.value, e, 'sub_selected');
// //                                 }
// //                             }}
// //                             size="sm"
// //                         />
// //                         <Select
// //                             className="w-[140px]"
// //                             components={{
// //                                 Option: CustomOption
// //                             }}
// //                             isDisabled={((exam_type == 1) ? !(subject_id > 0) : true)}
// //                             placeholder={<span className='text-[14px] font-normal'>Exam dates </span>}
// //                             options={exam_dates}
// //                             value={schedule_id ? exam_dates.filter((li) => { return li.value == schedule_id })[0] : ""}
// //                             onChange={(e) => {
// //                                 update_state_data({
// //                                     st_marks_arr: []
// //                                 })
// //                                 get_st_marks_func(e.subject_id, e);
// //                                 // update_state_data({
// //                                 //     schedule_id: e.value
// //                                 // });
// //                             }}
// //                             size="sm"
// //                         />
// //                     </div>

// //                     <div style={{ position: "absolute", top: "-10000px" }}>
// //                         {print_flag && <MarksEntryPdf st_marks_arr={st_marks_arr} ref={ref_p} selected_exam_obj={selected_exam_obj} />}
// //                     </div>
// //                     <div className='flex items-center gap-1' >
// //                         <Input
// //                             size="sm"
// //                             placeholder="Search here.."
// //                             onChange={(e) => {
// //                                 if (e.target.value) {
// //                                     const filtered_data = st_marks_arr.filter((li) => {
// //                                         const st_data = li.student;
// //                                         const text = e.target.value.toLowerCase();
// //                                         return (JSON.stringify(li.s_reg_no).toLowerCase().includes(text)) || (st_data?.name.toLowerCase().includes(text)) | (st_data?.father_name.toLowerCase().includes(text))
// //                                     });
// //                                     update_state_data({
// //                                         st_marks_arr: filtered_data
// //                                     })
// //                                 }
// //                                 else {
// //                                     update_state_data({
// //                                         st_marks_arr: stored_data
// //                                     })
// //                                 }
// //                             }}
// //                         />
// //                         {/*
// //                          <Button variant="solid" color="red-600" size="sm" disabled={btn_flag} onClick={reset_values} ><span className='m-3'>

// //                             Reset
// //                         </span>
// //                         </Button>
// //                         <Button variant="solid" size="sm" disabled={btn_flag} onClick={submit_values}><span className='m-3'>

// //                             Save
// //                         </span>
// //                         </Button>
// //                     */}
// //                         <Tooltip title={"Download"}>
// //                             <MdOutlineFileDownload className='cursor-pointer' onClick={create_pdf} size={30} />
// //                         </Tooltip>
// //                         <Tooltip title={"Upload"}>
// //                                 <Upload
// //                                     className="cursor-pointer"
// //                                     showList={false}
// //                                     uploadLimit={1}
// //                                     onChange={handleFileChange}
// //                                 >
// //                             <MdOutlineFileUpload className='cursor-pointer' size={30} />

// //                                 </Upload>

// //                             {/* </MdOutlineFileUpload> */}
// //                         </Tooltip>
// //                     </div>

// //                 </div>


// //             </div>


// //         </>
// //     )
// // }

// // export default FilterMarks





// import { Button, FormContainer, FormItem, Input, InputGroup, Select, Tooltip, Upload } from 'components/ui'
// import Addon from 'components/ui/InputGroup/Addon'
// import React, { useEffect, useRef, useState } from 'react'
// import { FcCheckmark } from 'react-icons/fc'
// import { HiCheck, HiOutlineFilter } from 'react-icons/hi'
// import { useSelector } from 'react-redux'
// import { get_st_marks_api } from 'services/SchoolService'
// import OpenNotification from 'utilities/ToastNotification'
// import check from "assets/images/check.jpg"
// import { MdOutlineFileDownload, MdOutlineFileUpload } from 'react-icons/md'
// import { useReactToPrint } from 'react-to-print'
// import MarksEntryPdf from './MarksEntryPdf'
// import { FiUpload } from "react-icons/fi";
// import Tesseract from "tesseract.js";
// import { useMediaQuery } from '@mui/material'
// import { motion } from "framer-motion";

// const FilterMarks = ({ valChange, prop_data }) => {
//     const [disVal, setDisVal] = useState(false);
//     const { stateData, update_state_data, submit_values, reset_values, btn_flag, get_st_marks } = prop_data;
//     const { stored_data, schedule_id, exam_dates, exam_type, exam_id, stored_exam_schedule_data, filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
//     const { class_id, section_id } = filterData;
//     const [section_list, setsection_list] = useState([]);
//     const class_data = useSelector((state) => state.base.class_data.classes);

//     const CustomOption = ({ innerProps, label, data, selectProps, isSelected, isDisabled }) => {
//         const { themeColor } = selectProps
//         return (
//             <div
//                 className={`select-option ${isSelected && 'selected'} ${isDisabled && 'disabled'}`}
//                 {...innerProps}
//             >
//                 <span className="ml-2">{data.div_el}</span>
//                 {isSelected && <HiCheck className={`text-${themeColor} dark:text-white text-xl`} />}
//             </div>
//         )
//     }

//     const get_Sections = (class_id) => {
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
//             })[0];
//             setsection_list(section_data)
//         }
//     };

//     const get_st_marks_func = (sub_id, selected_item, sub_selected) => {
//         // console.log({ sub_id, selected_item });
//         update_state_data({ st_marks_arr: [], stored_data: [] });
//         get_st_marks_api({ ...filterData, exam_schedule_id: selected_item.schedule_id }).then((res) => {

//             update_state_data({
//                 st_marks_arr: res.data, stored_data: res.data,
//                 // subject_options: res_data,
//                 subject_id: sub_id,
//                 selected_exam: selected_item.schedule_id,
//                 schedule_id: selected_item.schedule_id,
//                 selected_exam_obj: {
//                     min_marks: selected_item.min_marks,
//                     max_marks: selected_item.max_marks
//                 }
//             });
//         }).catch((err) => {
//             console.log(err);
//             OpenNotification('danger', 'Some error occured!');
//         })
//     }


//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id
//         }
//     });

//     // const exam_options = exam_schedules.map((el)=>{
//     //     return
//     // })

//     function removeDuplicateLabels(array) {
//         const uniqueLabels = {};
//         return array.filter(obj => {
//             if (!uniqueLabels.hasOwnProperty(obj.label)) {
//                 uniqueLabels[obj.label] = true;
//                 return true;
//             }
//             return false;
//         });
//     }
//     const ref_p = useRef();
//     const [print_flag, setprint_flag] = useState(false);

//     const generatepdf = useReactToPrint({
//         documentTitle: "Marks Entry",
//         content: () => ref_p.current,
//         onAfterPrint: () => setprint_flag(false),
//     });

//     useEffect(() => {
//         if (print_flag && ref_p.current) {
//             generatepdf();
//         }
//     }, [print_flag]);

//     const create_pdf = () => {
//         setprint_flag(true);
//     };
//     const handleFileChange = (file) => {
//         // const file = e.target.files[0];
//         if (file[0]) {
//             extractText(file[0]);
//         }
//         // console.log("e", e);

//     };


//     const bulkUpdateStudentMarks = (marksArray) => {
//         update_state_data({
//             st_marks_arr: st_marks_arr.map((li) => {
//                 const st_id = li.student?.st_id?.split('-')[1]; // e.g., '000015'

//                 const matchingEntry = marksArray.find((m) => m.reg_no === st_id);

//                 if (matchingEntry) {
//                     return {
//                         ...li,
//                         student_marks: [{
//                             ...li.student_marks[0],
//                             exam_schedule_id: selected_exam,
//                             obtained_marks: matchingEntry.obtained_marks,
//                             promotion_id: li.id,
//                             subject_id,
//                         }]
//                     };
//                 }

//                 return li; // no match, return unchanged
//             })
//         });
//     };

//     function extractStudentsData(text) {
//         const lines = text.split('\n');
//         const result = [];

//         for (let i = 0; i < lines.length; i++) {
//             const currentLine = lines[i].trim();
//             const nextLine = lines[i + 1] ? lines[i + 1].trim() : '';

//             const regNoMatch = nextLine.match(/\b\d{6}\b/); // Match 6-digit reg no
//             const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

//             if (regNoMatch && marksMatch) {
//                 result.push({
//                     reg_no: regNoMatch[0],
//                     obtained_marks: parseInt(marksMatch[0], 10),
//                 });
//                 i++; // skip next line (already processed)
//             }
//         }

//         return result;
//     }


//     const extractText = (file) => {

//         Tesseract.recognize(file, "eng", {
//             logger: (m) => console.log(m),
//         })
//             .then(({ data: { text } }) => {

//                 // console.log(extractStudentMarks(text));       
//                 bulkUpdateStudentMarks(extractStudentsData(text))

//             })
//             .catch((err) => {
//                 console.error("OCR Error:", err);

//             });
//     };

//     const [isModalOpen, setModalOpen] = useState(false)
//     const matches = useMediaQuery("(min-width:1350px)");
//     const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

//     const openFilterDialog = () => {

//         if (FilterDialogIsOpen) {
//             setFilterIsOpen(false);
//         } else {
//             setFilterIsOpen(true);
//         }
//     };
//     const handleModalOpen = () => {
//         setModalOpen(true)
//     }

//     const handleModalClose = () => {
//         setModalOpen(false)
//     }

//     return (
//         <>
//             <div className='col-span-1 '>
//                 {/* <div className='flex center justify-between  items-center gap-3 m-2'> */}
//                 <div className='flex justify-end gap-2 m-2'>

//                     {/* <div className='flex center items-center gap-3'>

//                         <InputGroup className="mb-0">
//                             <Select
//                                 className="w-[120px]"
//                                 placeholder={<span className='text-[14px] font-normal'> Class </span>}
//                                 options={class_options}
//                                 value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
//                                 onChange={(e) => {
//                                     update_state_data({
//                                         filterData: {
//                                             class_id: e.value,
//                                             section_id: ''
//                                         },
//                                         exam_schedules: [],
//                                         selected_exam: ''
//                                     });
//                                     get_Sections(e.value);
//                                 }}
//                                 size="sm"
//                             />

//                             <Select
//                                 className="w-[80px]"
//                                 size="sm"
//                                 placeholder={<span className='text-[14px] font-normal'> Sec </span>}
//                                 options={section_list}
//                                 value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
//                                 onChange={(e) => {
//                                     update_state_data({
//                                         filterData: {
//                                             ...filterData,
//                                             section_id: e.value
//                                         }
//                                     });
//                                 }}
//                             />
//                         </InputGroup>

//                         <Select
//                             components={{
//                                 Option: CustomOption
//                             }}
//                             className="w-56"
//                             placeholder={<span className='text-[14px] font-normal'> Exam </span>}
//                             options={exam_schedules}
//                             value={exam_id ? exam_schedules.filter((li) => { return li.value == exam_id })[0] : ""}
//                             onChange={(e) => {
//                                 // if (e.exam_type == 1) {
//                                 //     get_st_marks(e);
//                                 // }
//                                 // else {
//                                 const sub_arr = removeDuplicateLabels(stored_exam_schedule_data.filter((li) => {
//                                     return li.exam_id == e.value
//                                 }).map((li) => {
//                                     return {
//                                         label: li.m_subject_table.subject,
//                                         value: li.m_subject_table.id,
//                                         schedule_id: li.id,
//                                         min_marks: li.min_marks,
//                                         max_marks: li.max_marks,

//                                     }
//                                 }));

//                                 // console.log({ sub_arr });
//                                 update_state_data({
//                                     exam_id: e.value,
//                                     exam_type: e.exam_type,
//                                     subject_options: sub_arr,
//                                     st_marks_arr: [],
//                                     stored_data: [],
//                                     subject_id: 0,
//                                     schedule_id: 0,
//                                     exam_dates: []
//                                     // selected_exam: e.value,
//                                     // selected_exam_obj: e
//                                 });
//                                 // }
//                             }}
//                             size="sm"
//                         />

//                         <Select
//                             className="w-[200px]"
//                             // isDisabled={selected_exam_obj?.exam_type == 1}
//                             placeholder={<span className='text-[14px] font-normal'>Subject </span>}
//                             options={subject_options}
//                             value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}
//                             onChange={(e) => {
//                                 if (exam_type == 1) {
//                                     // update_state_data({
//                                     //     subject_id: e.value
//                                     // });

//                                     const dates_arr = stored_exam_schedule_data
//                                         .filter((li) => {
//                                             return (li.exam_id == exam_id) && (li.m_subject_table.id == e.value)
//                                         }).map((li) => {
//                                             return {
//                                                 label: li.date_of_exam,
//                                                 div_el: <div className="flex justify-between items-center w-[115px]">
//                                                     <span style={{ fontWeight: li.marks_entered == true ? "600" : "300" }}>{li.date_of_exam}</span>
//                                                     {li.marks_entered == true && <img src={check} style={{ height: "15px" }} />}
//                                                 </div>,
//                                                 value: li.id,
//                                                 subject_id: e.value,
//                                                 schedule_id: li.id,
//                                                 min_marks: li.min_marks,
//                                                 max_marks: li.max_marks,
//                                                 marks_entered: li.marks_entered
//                                             }
//                                         });

//                                     // console.log({ dates_arr });
//                                     update_state_data({
//                                         subject_id: e.value,
//                                         exam_dates: dates_arr,
//                                         st_marks_arr: [],
//                                         schedule_id: 0
//                                     })

//                                 }
//                                 else {
//                                     get_st_marks_func(e.value, e, 'sub_selected');
//                                 }
//                             }}
//                             size="sm"
//                         />
//                         <Select
//                             className="w-[140px]"
//                             components={{
//                                 Option: CustomOption
//                             }}
//                             isDisabled={((exam_type == 1) ? !(subject_id > 0) : true)}
//                             placeholder={<span className='text-[14px] font-normal'>Exam dates </span>}
//                             options={exam_dates}
//                             value={schedule_id ? exam_dates.filter((li) => { return li.value == schedule_id })[0] : ""}
//                             onChange={(e) => {
//                                 update_state_data({
//                                     st_marks_arr: []
//                                 })
//                                 get_st_marks_func(e.subject_id, e);
//                                 // update_state_data({
//                                 //     schedule_id: e.value
//                                 // });
//                             }}
//                             size="sm"
//                         />
//                     </div> */}
//                     <div className='flex items-center gap-2'>
//                         {matches && (
//                             <motion.div
//                                 className="flex"
//                                 // animate={{
//                                 //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
//                                 //   visibility: dialogIsOpen ? "visible" : "hidden",
//                                 // }}
//                                 initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
//                                 animate={{ x: FilterDialogIsOpen ? 0 : 100, opacity: FilterDialogIsOpen ? 1 : 0 }} // Animate right to left
//                                 exit={{ x: 100, opacity: 0 }} // Move back left when closing
//                                 transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
//                                 style={{
//                                     transform: "translate(-50%, -50%)",
//                                     borderRadius: "8px",
//                                     visibility: FilterDialogIsOpen ? "visible" : "hidden",
//                                 }}
//                             >
//                                 <div
//                                     style={{
//                                         display: "flex",
//                                         justifyContent: "center",
//                                         alignItems: "center",
//                                         gap: 4,
//                                     }}
//                                 >

//                                     <InputGroup className="mb-0">
//                                         <Select
//                                             className="w-[120px]"
//                                             placeholder={<span className='text-[14px] font-normal'> Class </span>}
//                                             options={class_options}
//                                             value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
//                                             onChange={(e) => {
//                                                 update_state_data({
//                                                     filterData: {
//                                                         class_id: e.value,
//                                                         section_id: ''
//                                                     },
//                                                     exam_schedules: [],
//                                                     selected_exam: ''
//                                                 });
//                                                 get_Sections(e.value);
//                                             }}
//                                             size="sm"
//                                         />

//                                         <Select
//                                             className="w-[80px]"
//                                             size="sm"
//                                             placeholder={<span className='text-[14px] font-normal'> Sec </span>}
//                                             options={section_list}
//                                             value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
//                                             onChange={(e) => {
//                                                 update_state_data({
//                                                     filterData: {
//                                                         ...filterData,
//                                                         section_id: e.value
//                                                     }
//                                                 });
//                                             }}
//                                         />
//                                     </InputGroup>

//                                     <Select
//                                         components={{
//                                             Option: CustomOption
//                                         }}
//                                         className="w-56"
//                                         placeholder={<span className='text-[14px] font-normal'> Exam </span>}
//                                         options={exam_schedules}
//                                         value={exam_id ? exam_schedules.filter((li) => { return li.value == exam_id })[0] : ""}
//                                         onChange={(e) => {
//                                             // if (e.exam_type == 1) {
//                                             //     get_st_marks(e);
//                                             // }
//                                             // else {
//                                             const sub_arr = removeDuplicateLabels(stored_exam_schedule_data.filter((li) => {
//                                                 return li.exam_id == e.value
//                                             }).map((li) => {
//                                                 return {
//                                                     label: li.m_subject_table.subject,
//                                                     value: li.m_subject_table.id,
//                                                     schedule_id: li.id,
//                                                     min_marks: li.min_marks,
//                                                     max_marks: li.max_marks,

//                                                 }
//                                             }));

//                                             // console.log({ sub_arr });
//                                             update_state_data({
//                                                 exam_id: e.value,
//                                                 exam_type: e.exam_type,
//                                                 subject_options: sub_arr,
//                                                 st_marks_arr: [],
//                                                 stored_data: [],
//                                                 subject_id: 0,
//                                                 schedule_id: 0,
//                                                 exam_dates: []
//                                                 // selected_exam: e.value,
//                                                 // selected_exam_obj: e
//                                             });
//                                             // }
//                                         }}
//                                         size="sm"
//                                     />

//                                     <Select
//                                         className="w-[200px]"
//                                         // isDisabled={selected_exam_obj?.exam_type == 1}
//                                         placeholder={<span className='text-[14px] font-normal'>Subject </span>}
//                                         options={subject_options}
//                                         value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}
//                                         onChange={(e) => {
//                                             if (exam_type == 1) {
//                                                 // update_state_data({
//                                                 //     subject_id: e.value
//                                                 // });

//                                                 const dates_arr = stored_exam_schedule_data
//                                                     .filter((li) => {
//                                                         return (li.exam_id == exam_id) && (li.m_subject_table.id == e.value)
//                                                     }).map((li) => {
//                                                         return {
//                                                             label: li.date_of_exam,
//                                                             div_el: <div className="flex justify-between items-center w-[115px]">
//                                                                 <span style={{ fontWeight: li.marks_entered == true ? "600" : "300" }}>{li.date_of_exam}</span>
//                                                                 {li.marks_entered == true && <img src={check} style={{ height: "15px" }} />}
//                                                             </div>,
//                                                             value: li.id,
//                                                             subject_id: e.value,
//                                                             schedule_id: li.id,
//                                                             min_marks: li.min_marks,
//                                                             max_marks: li.max_marks,
//                                                             marks_entered: li.marks_entered
//                                                         }
//                                                     });

//                                                 // console.log({ dates_arr });
//                                                 update_state_data({
//                                                     subject_id: e.value,
//                                                     exam_dates: dates_arr,
//                                                     st_marks_arr: [],
//                                                     schedule_id: 0
//                                                 })

//                                             }
//                                             else {
//                                                 get_st_marks_func(e.value, e, 'sub_selected');
//                                             }
//                                         }}
//                                         size="sm"
//                                     />
//                                     <Select
//                                         className="w-[140px]"
//                                         components={{
//                                             Option: CustomOption
//                                         }}
//                                         isDisabled={((exam_type == 1) ? !(subject_id > 0) : true)}
//                                         placeholder={<span className='text-[14px] font-normal'>Exam dates </span>}
//                                         options={exam_dates}
//                                         value={schedule_id ? exam_dates.filter((li) => { return li.value == schedule_id })[0] : ""}
//                                         onChange={(e) => {
//                                             update_state_data({
//                                                 st_marks_arr: []
//                                             })
//                                             get_st_marks_func(e.subject_id, e);
//                                             // update_state_data({
//                                             //     schedule_id: e.value
//                                             // });
//                                         }}
//                                         size="sm"
//                                     />
//                                 </div>
//                             </motion.div>
//                         )}
//                         {/* <div
//                             style={{
//                                 padding: "5px 5px 0px 5px",
//                                 borderRadius: "8px",
//                                 border: "1px solid #D1D5DB",
//                                 cursor: "pointer",
//                             }}
//                             // onClick={openDialog}
//                             onClick={matches ? openFilterDialog : handleModalOpen}

//                         >
//                             <Tooltip title={"Filter"}>
//                                 <HiOutlineFilter size={24} />
//                             </Tooltip>
//                         </div>
//                         <div>
//                             {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
//                                 <Dropdown
//                                     disabled={!fee_arr?.length}
//                                     placement="middle-end-top"
//                                     renderTitle={renderToggle}
//                                 >
//                                     {check_permission(permissions, EXCEL) && (
//                                         <Dropdown.Item
//                                             onClick={() => {
//                                                 downloadXLS(print_data);
//                                             }}
//                                             eventKey="a"
//                                         >
//                                             <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
//                                         </Dropdown.Item>
//                                     )}
//                                     {check_permission(permissions, PDF) && (
//                                         <Dropdown.Item eventKey="b">
//                                             <p
//                                                 onClick={() => {
//                                                     setprint_comp(true);
//                                                     get_feeExemption("print");
//                                                 }}
//                                                 style={{ textAlign: "center", width: "100%" }}
//                                             >
//                                                 PDF
//                                             </p>
//                                         </Dropdown.Item>
//                                     )}
//                                 </Dropdown>
//                             )}
//                         </div> */}
//                     </div>

//                     <div
//                         style={{
//                             padding: "5px 5px 0px 5px",
//                             borderRadius: "8px",
//                             border: "1px solid #D1D5DB",
//                             cursor: "pointer",
//                         }}
//                         // onClick={openDialog}
//                         onClick={matches ? openFilterDialog : handleModalOpen}

//                     >
//                         <Tooltip title={"Filter"}>
//                             <HiOutlineFilter size={24} />
//                         </Tooltip>
//                     </div>
//                     <div style={{ position: "absolute", top: "-10000px" }}>
//                         {print_flag && <MarksEntryPdf st_marks_arr={st_marks_arr} ref={ref_p} selected_exam_obj={selected_exam_obj} />}
//                     </div>
//                     <div className='flex items-center gap-1' >
//                         <Input
//                             size="sm"
//                             placeholder="Search here.."
//                             onChange={(e) => {
//                                 if (e.target.value) {
//                                     const filtered_data = st_marks_arr.filter((li) => {
//                                         const st_data = li.student;
//                                         const text = e.target.value.toLowerCase();
//                                         return (JSON.stringify(li.s_reg_no).toLowerCase().includes(text)) || (st_data?.name.toLowerCase().includes(text)) | (st_data?.father_name.toLowerCase().includes(text))
//                                     });
//                                     update_state_data({
//                                         st_marks_arr: filtered_data
//                                     })
//                                 }
//                                 else {
//                                     update_state_data({
//                                         st_marks_arr: stored_data
//                                     })
//                                 }
//                             }}
//                         />
//                         {/*
//                          <Button variant="solid" color="red-600" size="sm" disabled={btn_flag} onClick={reset_values} ><span className='m-3'>

//                             Reset
//                         </span>
//                         </Button>
//                         <Button variant="solid" size="sm" disabled={btn_flag} onClick={submit_values}><span className='m-3'>

//                             Save
//                         </span>
//                         </Button>
//                     */}
//                         <Tooltip title={"Download"}>
//                             <MdOutlineFileDownload className='cursor-pointer' onClick={create_pdf} size={30} />
//                         </Tooltip>
//                         <Tooltip title={"Upload"}>
//                             <Upload
//                                 className="cursor-pointer"
//                                 showList={false}
//                                 uploadLimit={1}
//                                 onChange={handleFileChange}
//                             >
//                                 <MdOutlineFileUpload className='cursor-pointer' size={30} />

//                             </Upload>

//                             {/* </MdOutlineFileUpload> */}
//                         </Tooltip>
//                     </div>

//                 </div>


//             </div>

//             {!matches &&
//                 (isModalOpen && (

//                     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                         <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
//                             {/* Close Button */}


//                             <div className="flex justify-between items-center pb-2">
//                                 <h4 className="">Filters</h4>
//                                 <button
//                                     className="text-gray-600 hover:text-gray-800  "
//                                     onClick={handleModalClose}
//                                 >
//                                     <svg
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         fill="none"
//                                         viewBox="0 0 24 24"
//                                         strokeWidth={2}
//                                         stroke="currentColor"
//                                         className="w-6 h-6"
//                                     >
//                                         <path
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             d="M6 18L18 6M6 6l12 12"
//                                         />
//                                     </svg>
//                                 </button>
//                             </div>

//                             {/* Modal Content */}
//                             <div className="grid grid-cols-2 gap-4 p-2">
//                                 <InputGroup className="mb-0">
//                                     <Select
//                                         // className="w-[120px]"
//                                         className="w-full"
//                                         placeholder={<span className='text-[14px] font-normal'> Class </span>}
//                                         options={class_options}
//                                         value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
//                                         onChange={(e) => {
//                                             update_state_data({
//                                                 filterData: {
//                                                     class_id: e.value,
//                                                     section_id: ''
//                                                 },
//                                                 exam_schedules: [],
//                                                 selected_exam: ''
//                                             });
//                                             get_Sections(e.value);
//                                         }}
//                                         size="sm"
//                                     />

//                                     <Select
//                                         // className="w-[80px]"
//                                         className="w-full"
//                                         size="sm"
//                                         placeholder={<span className='text-[14px] font-normal'> Sec </span>}
//                                         options={section_list}
//                                         value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
//                                         onChange={(e) => {
//                                             update_state_data({
//                                                 filterData: {
//                                                     ...filterData,
//                                                     section_id: e.value
//                                                 }
//                                             });
//                                         }}
//                                     />
//                                 </InputGroup>

//                                 <Select
//                                     components={{
//                                         Option: CustomOption
//                                     }}
//                                     // className="w-56"
//                                     placeholder={<span className='text-[14px] font-normal'> Exam </span>}
//                                     options={exam_schedules}
//                                     value={exam_id ? exam_schedules.filter((li) => { return li.value == exam_id })[0] : ""}
//                                     onChange={(e) => {
//                                         // if (e.exam_type == 1) {
//                                         //     get_st_marks(e);
//                                         // }
//                                         // else {
//                                         const sub_arr = removeDuplicateLabels(stored_exam_schedule_data.filter((li) => {
//                                             return li.exam_id == e.value
//                                         }).map((li) => {
//                                             return {
//                                                 label: li.m_subject_table.subject,
//                                                 value: li.m_subject_table.id,
//                                                 schedule_id: li.id,
//                                                 min_marks: li.min_marks,
//                                                 max_marks: li.max_marks,

//                                             }
//                                         }));

//                                         // console.log({ sub_arr });
//                                         update_state_data({
//                                             exam_id: e.value,
//                                             exam_type: e.exam_type,
//                                             subject_options: sub_arr,
//                                             st_marks_arr: [],
//                                             stored_data: [],
//                                             subject_id: 0,
//                                             schedule_id: 0,
//                                             exam_dates: []
//                                             // selected_exam: e.value,
//                                             // selected_exam_obj: e
//                                         });
//                                         // }
//                                     }}
//                                     size="sm"
//                                 />

//                                 <Select
//                                     // className="w-[200px]"
//                                     // isDisabled={selected_exam_obj?.exam_type == 1}
//                                     placeholder={<span className='text-[14px] font-normal'>Subject </span>}
//                                     options={subject_options}
//                                     value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}
//                                     onChange={(e) => {
//                                         if (exam_type == 1) {
//                                             // update_state_data({
//                                             //     subject_id: e.value
//                                             // });

//                                             const dates_arr = stored_exam_schedule_data
//                                                 .filter((li) => {
//                                                     return (li.exam_id == exam_id) && (li.m_subject_table.id == e.value)
//                                                 }).map((li) => {
//                                                     return {
//                                                         label: li.date_of_exam,
//                                                         div_el: <div className="flex justify-between items-center w-[115px]">
//                                                             <span style={{ fontWeight: li.marks_entered == true ? "600" : "300" }}>{li.date_of_exam}</span>
//                                                             {li.marks_entered == true && <img src={check} style={{ height: "15px" }} />}
//                                                         </div>,
//                                                         value: li.id,
//                                                         subject_id: e.value,
//                                                         schedule_id: li.id,
//                                                         min_marks: li.min_marks,
//                                                         max_marks: li.max_marks,
//                                                         marks_entered: li.marks_entered
//                                                     }
//                                                 });

//                                             // console.log({ dates_arr });
//                                             update_state_data({
//                                                 subject_id: e.value,
//                                                 exam_dates: dates_arr,
//                                                 st_marks_arr: [],
//                                                 schedule_id: 0
//                                             })

//                                         }
//                                         else {
//                                             get_st_marks_func(e.value, e, 'sub_selected');
//                                         }
//                                     }}
//                                     size="sm"
//                                 />
//                                 <Select
//                                     // className="w-[140px]"
//                                     components={{
//                                         Option: CustomOption
//                                     }}
//                                     isDisabled={((exam_type == 1) ? !(subject_id > 0) : true)}
//                                     placeholder={<span className='text-[14px] font-normal'>Exam dates </span>}
//                                     options={exam_dates}
//                                     value={schedule_id ? exam_dates.filter((li) => { return li.value == schedule_id })[0] : ""}
//                                     onChange={(e) => {
//                                         update_state_data({
//                                             st_marks_arr: []
//                                         })
//                                         get_st_marks_func(e.subject_id, e);
//                                         // update_state_data({
//                                         //     schedule_id: e.value
//                                         // });
//                                     }}
//                                     size="sm"
//                                 />

//                             </div>
//                         </div>
//                     </div>
//                 ))
//             }
//         </>
//     )
// }

// export default FilterMarks









// import { Button, FormContainer, FormItem, Input, InputGroup, Select, Tooltip, Upload } from 'components/ui'
// import Addon from 'components/ui/InputGroup/Addon'
// import React, { useEffect, useRef, useState } from 'react'
// import { FcCheckmark } from 'react-icons/fc'
// import { HiCheck } from 'react-icons/hi'
// import { useSelector } from 'react-redux'
// import { get_st_marks_api } from 'services/SchoolService'
// import OpenNotification from 'utilities/ToastNotification'
// import check from "assets/images/check.jpg"
// import { MdOutlineFileDownload, MdOutlineFileUpload } from 'react-icons/md'
// import { useReactToPrint } from 'react-to-print'
// import MarksEntryPdf from './MarksEntryPdf'
// import { FiUpload } from "react-icons/fi";
// import Tesseract from "tesseract.js";

// const FilterMarks = ({ valChange, prop_data }) => {
//     const [disVal, setDisVal] = useState(false);
//     const { stateData, update_state_data, submit_values, reset_values, btn_flag, get_st_marks } = prop_data;
//     const { stored_data, schedule_id, exam_dates, exam_type, exam_id, stored_exam_schedule_data, filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
//     const { class_id, section_id } = filterData;
//     const [section_list, setsection_list] = useState([]);
//     const class_data = useSelector((state) => state.base.class_data.classes);

//     const CustomOption = ({ innerProps, label, data, selectProps, isSelected, isDisabled }) => {
//         const { themeColor } = selectProps
//         return (
//             <div
//                 className={`select-option ${isSelected && 'selected'} ${isDisabled && 'disabled'}`}
//                 {...innerProps}
//             >
//                 <span className="ml-2">{data.div_el}</span>
//                 {isSelected && <HiCheck className={`text-${themeColor} dark:text-white text-xl`} />}
//             </div>
//         )
//     }

//     const get_Sections = (class_id) => {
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
//             })[0];
//             setsection_list(section_data)
//         }
//     };

//     const get_st_marks_func = (sub_id, selected_item, sub_selected) => {
//         // console.log({ sub_id, selected_item });
//         update_state_data({ st_marks_arr: [], stored_data: [] });
//         get_st_marks_api({ ...filterData, exam_schedule_id: selected_item.schedule_id }).then((res) => {

//             update_state_data({
//                 st_marks_arr: res.data, stored_data: res.data,
//                 // subject_options: res_data,
//                 subject_id: sub_id,
//                 selected_exam: selected_item.schedule_id,
//                 schedule_id: selected_item.schedule_id,
//                 selected_exam_obj: {
//                     min_marks: selected_item.min_marks,
//                     max_marks: selected_item.max_marks
//                 }
//             });
//         }).catch((err) => {
//             console.log(err);
//             OpenNotification('danger', 'Some error occured!');
//         })
//     }


//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id
//         }
//     });

//     // const exam_options = exam_schedules.map((el)=>{
//     //     return
//     // })

//     function removeDuplicateLabels(array) {
//         const uniqueLabels = {};
//         return array.filter(obj => {
//             if (!uniqueLabels.hasOwnProperty(obj.label)) {
//                 uniqueLabels[obj.label] = true;
//                 return true;
//             }
//             return false;
//         });
//     }
//     const ref_p = useRef();
//     const [print_flag, setprint_flag] = useState(false);

//     const generatepdf = useReactToPrint({
//         documentTitle: "Marks Entry",
//         content: () => ref_p.current,
//         onAfterPrint: () => setprint_flag(false),
//     });

//     useEffect(() => {
//         if (print_flag && ref_p.current) {
//             generatepdf();
//         }
//     }, [print_flag]);

//     const create_pdf = () => {
//         setprint_flag(true);
//     };
//     const handleFileChange = (file) => {
//         // const file = e.target.files[0];
//         if (file[0]) {
//             extractText(file[0]);
//         }
//         // console.log("e", e);

//     };


//     const bulkUpdateStudentMarks = (marksArray) => {
//         update_state_data({
//             st_marks_arr: st_marks_arr.map((li) => {
//                 const st_id = li.student?.st_id?.split('-')[1]; // e.g., '000015'

//                 const matchingEntry = marksArray.find((m) => m.reg_no === st_id);

//                 if (matchingEntry) {
//                     return {
//                         ...li,
//                         student_marks: [{
//                             ...li.student_marks[0],
//                             exam_schedule_id: selected_exam,
//                             obtained_marks: matchingEntry.obtained_marks,
//                             promotion_id: li.id,
//                             subject_id,
//                         }]
//                     };
//                 }

//                 return li; // no match, return unchanged
//             })
//         });
//     };

//     function extractStudentsData(text) {
//         const lines = text.split('\n');
//         const result = [];

//         for (let i = 0; i < lines.length; i++) {
//             const currentLine = lines[i].trim();
//             const nextLine = lines[i + 1] ? lines[i + 1].trim() : '';

//             const regNoMatch = nextLine.match(/\b\d{6}\b/); // Match 6-digit reg no
//             const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

//             if (regNoMatch && marksMatch) {
//                 result.push({
//                     reg_no: regNoMatch[0],
//                     obtained_marks: parseInt(marksMatch[0], 10),
//                 });
//                 i++; // skip next line (already processed)
//             }
//         }

//         return result;
//     }


//     const extractText = (file) => {

//         Tesseract.recognize(file, "eng", {
//             logger: (m) => console.log(m),
//         })
//             .then(({ data: { text } }) => {

//                 // console.log(extractStudentMarks(text));       
//                 bulkUpdateStudentMarks(extractStudentsData(text))

//             })
//             .catch((err) => {
//                 console.error("OCR Error:", err);

//             });
//     };
//     return (
//         <>
//             <div className='col-span-1 '>
//                 <div className='flex center justify-between  items-center gap-3 m-2'>
//                     <div className='flex center items-center gap-3'>

//                         <InputGroup className="mb-0">
//                             <Select
//                                 className="w-[120px]"
//                                 placeholder={<span className='text-[14px] font-normal'> Class </span>}
//                                 options={class_options}
//                                 value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
//                                 onChange={(e) => {
//                                     update_state_data({
//                                         filterData: {
//                                             class_id: e.value,
//                                             section_id: ''
//                                         },
//                                         exam_schedules: [],
//                                         selected_exam: ''
//                                     });
//                                     get_Sections(e.value);
//                                 }}
//                                 size="sm"
//                             />

//                             <Select
//                                 className="w-[80px]"
//                                 size="sm"
//                                 placeholder={<span className='text-[14px] font-normal'> Sec </span>}
//                                 options={section_list}
//                                 value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
//                                 onChange={(e) => {
//                                     update_state_data({
//                                         filterData: {
//                                             ...filterData,
//                                             section_id: e.value
//                                         }
//                                     });
//                                 }}
//                             />
//                         </InputGroup>

//                         <Select
//                             components={{
//                                 Option: CustomOption
//                             }}
//                             className="w-56"
//                             placeholder={<span className='text-[14px] font-normal'> Exam </span>}
//                             options={exam_schedules}
//                             value={exam_id ? exam_schedules.filter((li) => { return li.value == exam_id })[0] : ""}
//                             onChange={(e) => {
//                                 // if (e.exam_type == 1) {
//                                 //     get_st_marks(e);
//                                 // }
//                                 // else {
//                                 const sub_arr = removeDuplicateLabels(stored_exam_schedule_data.filter((li) => {
//                                     return li.exam_id == e.value
//                                 }).map((li) => {
//                                     return {
//                                         label: li.m_subject_table.subject,
//                                         value: li.m_subject_table.id,
//                                         schedule_id: li.id,
//                                         min_marks: li.min_marks,
//                                         max_marks: li.max_marks,

//                                     }
//                                 }));

//                                 // console.log({ sub_arr });
//                                 update_state_data({
//                                     exam_id: e.value,
//                                     exam_type: e.exam_type,
//                                     subject_options: sub_arr,
//                                     st_marks_arr: [],
//                                     stored_data: [],
//                                     subject_id: 0,
//                                     schedule_id: 0,
//                                     exam_dates: []
//                                     // selected_exam: e.value,
//                                     // selected_exam_obj: e
//                                 });
//                                 // }
//                             }}
//                             size="sm"
//                         />

//                         <Select
//                             className="w-[200px]"
//                             // isDisabled={selected_exam_obj?.exam_type == 1}
//                             placeholder={<span className='text-[14px] font-normal'>Subject </span>}
//                             options={subject_options}
//                             value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}
//                             onChange={(e) => {
//                                 if (exam_type == 1) {
//                                     // update_state_data({
//                                     //     subject_id: e.value
//                                     // });

//                                     const dates_arr = stored_exam_schedule_data
//                                         .filter((li) => {
//                                             return (li.exam_id == exam_id) && (li.m_subject_table.id == e.value)
//                                         }).map((li) => {
//                                             return {
//                                                 label: li.date_of_exam,
//                                                 div_el: <div className="flex justify-between items-center w-[115px]">
//                                                     <span style={{ fontWeight: li.marks_entered == true ? "600" : "300" }}>{li.date_of_exam}</span>
//                                                     {li.marks_entered == true && <img src={check} style={{ height: "15px" }} />}
//                                                 </div>,
//                                                 value: li.id,
//                                                 subject_id: e.value,
//                                                 schedule_id: li.id,
//                                                 min_marks: li.min_marks,
//                                                 max_marks: li.max_marks,
//                                                 marks_entered: li.marks_entered
//                                             }
//                                         });

//                                     // console.log({ dates_arr });
//                                     update_state_data({
//                                         subject_id: e.value,
//                                         exam_dates: dates_arr,
//                                         st_marks_arr: [],
//                                         schedule_id: 0
//                                     })

//                                 }
//                                 else {
//                                     get_st_marks_func(e.value, e, 'sub_selected');
//                                 }
//                             }}
//                             size="sm"
//                         />
//                         <Select
//                             className="w-[140px]"
//                             components={{
//                                 Option: CustomOption
//                             }}
//                             isDisabled={((exam_type == 1) ? !(subject_id > 0) : true)}
//                             placeholder={<span className='text-[14px] font-normal'>Exam dates </span>}
//                             options={exam_dates}
//                             value={schedule_id ? exam_dates.filter((li) => { return li.value == schedule_id })[0] : ""}
//                             onChange={(e) => {
//                                 update_state_data({
//                                     st_marks_arr: []
//                                 })
//                                 get_st_marks_func(e.subject_id, e);
//                                 // update_state_data({
//                                 //     schedule_id: e.value
//                                 // });
//                             }}
//                             size="sm"
//                         />
//                     </div>

//                     <div style={{ position: "absolute", top: "-10000px" }}>
//                         {print_flag && <MarksEntryPdf st_marks_arr={st_marks_arr} ref={ref_p} selected_exam_obj={selected_exam_obj} />}
//                     </div>
//                     <div className='flex items-center gap-1' >
//                         <Input
//                             size="sm"
//                             placeholder="Search here.."
//                             onChange={(e) => {
//                                 if (e.target.value) {
//                                     const filtered_data = st_marks_arr.filter((li) => {
//                                         const st_data = li.student;
//                                         const text = e.target.value.toLowerCase();
//                                         return (JSON.stringify(li.s_reg_no).toLowerCase().includes(text)) || (st_data?.name.toLowerCase().includes(text)) | (st_data?.father_name.toLowerCase().includes(text))
//                                     });
//                                     update_state_data({
//                                         st_marks_arr: filtered_data
//                                     })
//                                 }
//                                 else {
//                                     update_state_data({
//                                         st_marks_arr: stored_data
//                                     })
//                                 }
//                             }}
//                         />
//                         {/*
//                          <Button variant="solid" color="red-600" size="sm" disabled={btn_flag} onClick={reset_values} ><span className='m-3'>

//                             Reset
//                         </span>
//                         </Button>
//                         <Button variant="solid" size="sm" disabled={btn_flag} onClick={submit_values}><span className='m-3'>

//                             Save
//                         </span>
//                         </Button>
//                     */}
//                         <Tooltip title={"Download"}>
//                             <MdOutlineFileDownload className='cursor-pointer' onClick={create_pdf} size={30} />
//                         </Tooltip>
//                         <Tooltip title={"Upload"}>
//                                 <Upload
//                                     className="cursor-pointer"
//                                     showList={false}
//                                     uploadLimit={1}
//                                     onChange={handleFileChange}
//                                 >
//                             <MdOutlineFileUpload className='cursor-pointer' size={30} />

//                                 </Upload>

//                             {/* </MdOutlineFileUpload> */}
//                         </Tooltip>
//                     </div>

//                 </div>


//             </div>


//         </>
//     )
// }

// export default FilterMarks





import { Button, FormContainer, FormItem, Input, InputGroup, Select, Tooltip, Upload } from 'components/ui'
import Addon from 'components/ui/InputGroup/Addon'
import React, { useEffect, useRef, useState } from 'react'
import { FcCheckmark } from 'react-icons/fc'
import { HiCheck, HiOutlineFilter } from 'react-icons/hi'
import { useSelector } from 'react-redux'
import { get_st_marks_api, upload_st_marks } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import check from "assets/images/check.jpg"
import { MdOutlineFileDownload, MdOutlineFileUpload } from 'react-icons/md'
import { useReactToPrint } from 'react-to-print'
import MarksEntryPdf from './MarksEntryPdf'
import { FiUpload } from "react-icons/fi";
import Tesseract from "tesseract.js";
import { useMediaQuery } from '@mui/material'
import { motion } from "framer-motion";
import * as XLSX from 'xlsx';
import Papa from "papaparse";



const FilterMarks = ({ valChange, prop_data }) => {
    const [disVal, setDisVal] = useState(false);
    const { stateData, update_state_data, submit_values, reset_values, btn_flag, get_st_marks } = prop_data;
    const { stored_data, schedule_id, exam_dates, exam_type, exam_id, stored_exam_schedule_data, filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
    const { class_id, section_id } = filterData;
    const [section_list, setsection_list] = useState([]);
    const class_data = useSelector((state) => state.base.class_data.classes);

    const CustomOption = ({ innerProps, label, data, selectProps, isSelected, isDisabled }) => {
        const { themeColor } = selectProps
        return (
            <div
                className={`select-option ${isSelected && 'selected'} ${isDisabled && 'disabled'}`}
                {...innerProps}
            >
                <span className="ml-2">{data.div_el}</span>
                {isSelected && <HiCheck className={`text-${themeColor} dark:text-white text-xl`} />}
            </div>
        )
    }

    const get_Sections = (class_id) => {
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
            })[0];
            setsection_list(section_data)
        }
    };

    const get_st_marks_func = (sub_id, selected_item, sub_selected) => {
        // console.log({ sub_id, selected_item });
        update_state_data({ st_marks_arr: [], stored_data: [] });
        get_st_marks_api({ ...filterData, exam_schedule_id: selected_item.schedule_id }).then((res) => {

            update_state_data({
                st_marks_arr: res.data, stored_data: res.data,
                // subject_options: res_data,
                subject_id: sub_id,
                selected_exam: selected_item.schedule_id,
                schedule_id: selected_item.schedule_id,
                selected_exam_obj: {
                    min_marks: selected_item.min_marks,
                    max_marks: selected_item.max_marks
                }
            });
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured!');
        })
    }


    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    // const exam_options = exam_schedules.map((el)=>{
    //     return
    // })

    function removeDuplicateLabels(array) {
        const uniqueLabels = {};
        return array.filter(obj => {
            if (!uniqueLabels.hasOwnProperty(obj.label)) {
                uniqueLabels[obj.label] = true;
                return true;
            }
            return false;
        });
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


    const bulkUpdateStudentMarks = (marksArray) => {
        update_state_data({
            st_marks_arr: st_marks_arr.map((li) => {
                const st_id = li.student?.st_id?.split('-')[1]; // e.g., '000015'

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

            const regNoMatch = nextLine.match(/\b\d{6}\b/); // Match 6-digit reg no
            const marksMatch = currentLine.match(/\b\d{2,3}\b$/); // Get last number (marks)

            if (regNoMatch && marksMatch) {
                result.push({
                    reg_no: regNoMatch[0],
                    obtained_marks: parseInt(marksMatch[0], 10),
                });
                i++; // skip next line (already processed)
            }
        }

        return result;
    }


    const extractText = (file) => {

        Tesseract.recognize(file, "eng", {
            logger: (m) => console.log(m),
        })
            .then(({ data: { text } }) => {

                // console.log(extractStudentMarks(text));       
                bulkUpdateStudentMarks(extractStudentsData(text))

            })
            .catch((err) => {
                console.error("OCR Error:", err);

            });
    };

    const [isModalOpen, setModalOpen] = useState(false)
    const matches = useMediaQuery("(min-width:1350px)");
    const [FilterDialogIsOpen, setFilterIsOpen] = useState(true);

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
    function updateStudentMarksFromBackend(st_marks_arr, backendData) {
        if (!Array.isArray(st_marks_arr)) return [];

        // Create a map from backend data for O(1) access
        const backendMap = new Map(
            backendData.map(item => [item.promotion_id, item])
        );

        return st_marks_arr.map(student => {
            const backendMark = backendMap.get(student.id);

            // Update marks if backend has data for this student
            const updatedStudentMarks = backendMark ? [{ ...backendMark }] : student.student_marks || [];

            // Destructure to remove marks_status_flag
            const { marks_status_flag, ...rest } = student;

            return {
                ...rest,
                student_marks: updatedStudentMarks
            };
        });
    }

    const handleFileChange = async (file) => {
        if (file[0]) {
            const files = file[0];
            const data = await files.arrayBuffer();
            const workbook = XLSX.read(data);

            // Get selected class name
            const classObj = class_options.find((li) => li.value == class_id);
            const sectionObj = section_list.filter((li) => { return li.value == section_id })
            // console.log("sectionObj", sectionObj);

            const sectionName = sectionObj ? String(sectionObj[0]?.label).trim().toLowerCase() : "";
            const className = classObj ? String(classObj.label).trim().toLowerCase() + '-' + sectionName : "";
            // console.log("className", className);

            const excelDataObj = workbook.SheetNames.map((sheetName) => {
                const worksheet = workbook.Sheets[sheetName];
                const sheetData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

                const headers = sheetData[0] || [];
                const mappedHeaders = headers.map((header) => {
                    const foundSubject = subject_options?.find(
                        (sub) => sub.label.toLowerCase() === String(header).trim().toLowerCase()
                    );
                    return foundSubject ? { ...foundSubject, columnName: header } : header;
                });

                return {
                    sheetName,
                    sheetData,
                    mappedHeaders
                };
            });


            // Check if first sheet name matches selected class name
            const firstSheetName = String(excelDataObj[0]?.sheetName || "").trim().toLowerCase();


            if (firstSheetName != className) {
                alert(`Invalid sheet name! Expected "${className?.toLocaleUpperCase()}" but found "${excelDataObj[0]?.sheetName}".`);
                return;
            }

            const excelData = excelDataObj[0]?.sheetData;

            // Validate subject headers
            const headers = excelData[0];
            const normalize = (str) =>
                String(str).replace(/\s+/g, "").toLowerCase(); // remove ALL spaces

            const invalidSubjects = headers.slice(4).filter((header) => {
                return !subject_options.some(
                    (sub) => normalize(sub.label) === normalize(header)
                );
            });

            if (invalidSubjects.length > 0) {
                alert(
                    `These subjects are not found in the subject list: ${invalidSubjects.join(", ")}`
                );
                return; // stop execution if mismatch found
            }

            // Build subjectMap dynamically from subject_options
            // const subjectMap = subject_options.reduce((acc, sub) => {
            //     acc[sub.label.toLowerCase()?.replaceAll(" ", "")] = { subject_id: sub.value, schedule_id: sub.schedule_id };
            //     return acc;
            // }, {});

            const subjectMap = subject_options.reduce((acc, sub) => {
                const norm = String(sub.label).replace(/\s+/g, "").toLowerCase();
                acc[norm] = { subject_id: sub.value, schedule_id: sub.schedule_id };
                return acc;
            }, {});


            // Convert Excel to objects
            const rows = excelData.slice(1);
            const excelObjects = rows.map(row => {
                let obj = {};
                headers.forEach((header, i) => {
                    obj[header] = row[i];
                });
                return obj;
            });


            // const all_st_marks = st_marks_arr?.map(student => {
            //     const match = excelObjects.find(e => e.st_no == student.s_reg_no);
            //     if (match) {
            //         const subjects = headers.slice(4); // from Hindi onward
            //         const marks = subjects.map(sub => {
            //             const key = sub.toLowerCase();
            //             return {
            //                 subject: sub,
            //                 marks: match[sub],
            //                 subject_id: subjectMap[key]?.subject_id || null,
            //                 schedule_id: subjectMap[key]?.schedule_id || null,
            //             };
            //         });
            //         return {
            //             promotion_id: student.id, // keep promotion id here
            //             s_reg_no: student.s_reg_no,
            //             student: student.student,
            //             student_marks: marks
            //         };
            //     }
            //     return {
            //         promotion_id: student.id,
            //         s_reg_no: student.s_reg_no,
            //         student: student.student,
            //         student_marks: []
            //     };
            // });

            // const filteredStudents = all_st_marks?.filter(
            //     student => student.student_marks && student.student_marks.length > 0
            // );
            // console.log("filteredStudents", filteredStudents);

            const all_st_marks = st_marks_arr?.map(student => {
                const match = excelObjects.find(e => e.st_no == student.s_reg_no);
                if (match) {
                    const subjects = headers.slice(4); // from Hindi onward
                    // const marks = subjects
                    //     .map(sub => {
                    //         const key = sub.toLowerCase();
                    //         const value = match[sub];

                    //         // Skip if marks is "_" or null/undefined/empty
                    //         if (value === "_" || value === "" || value == null) {
                    //             return null;
                    //         }

                    //         return {
                    //             subject: sub?.replaceAll(" ", ""),
                    //             marks: value,
                    //             subject_id: subjectMap[key]?.subject_id || null,
                    //             schedule_id: subjectMap[key]?.schedule_id || null,
                    //         };
                    //     })
                    //     .filter(Boolean); // remove nulls

                    const marks = subjects
                        .map(sub => {
                            const key = String(sub).replace(/\s+/g, "").toLowerCase(); // normalize the same way
                            const value = match[sub];

                            if (value === "_" || value === "" || value == null) return null;

                            return {
                                subject: sub.trim(), // keep subject readable
                                marks: value,
                                subject_id: subjectMap[key]?.subject_id || null,
                                schedule_id: subjectMap[key]?.schedule_id || null,
                            };
                        })
                        .filter(Boolean);
                    return {
                        promotion_id: student.id, // keep promotion id here
                        s_reg_no: student.s_reg_no,
                        student: student.student,
                        student_marks: marks
                    };
                }
                return {
                    promotion_id: student.id,
                    s_reg_no: student.s_reg_no,
                    student: student.student,
                    student_marks: []
                };
            });

            // Keep only students with at least one valid mark
            const filteredStudents = all_st_marks?.filter(
                student => student.student_marks && student.student_marks.length > 0
            );


            const res = await upload_st_marks({ marks_data: filteredStudents })
            if (res?.data?.status) {
                OpenNotification('success', 'Successfully entered marks!');
                const submittedMarks = res.data.data; // array of marks with ids

                const updatedSubjectOptions = stateData?.subject_options.map(subject => {
                    // Check if this subject is the one we just submitted
                    const isUpdatedSubject = submittedMarks.some(
                        mark => mark.subject_id === subject.value
                    );

                    if (!isUpdatedSubject) return subject; // skip subjects not updated

                    // Update marks array for this subject
                    const updatedMarks = subject.marks?.map(existingMark => {
                        const newMark = submittedMarks.find(
                            m => m.promotion_id === existingMark.promotion_id
                        );
                        return newMark ? { ...existingMark, ...newMark } : existingMark;
                    }) || [];

                    // If marks array was empty, just use the submittedMarks for this subject
                    const finalMarks =
                        updatedMarks.length > 0 ? updatedMarks : submittedMarks.filter(m => m.subject_id === subject.value);

                    return {
                        ...subject,
                        marks: finalMarks
                    };
                });
                const updatedStudents = updateStudentMarksFromBackend(st_marks_arr, submittedMarks);
                // update_state_data({});

                update_state_data({
                    subject_options: updatedSubjectOptions,
                    st_marks_arr: updatedStudents
                });
            }
        }
    };



    // const mergeSubjectMarksIntoStudents = (students, subject) => {
    //     return students?.map(student => {
    //         // find all marks that belong to this student by promotion_id
    //         const matchedMarks = (subject?.marks || [])
    //             .filter(mark => mark.promotion_id === student.id)
    //             .map(mark => ({
    //                 ...mark,
    //                 subject_id: subject.value,   // subject id
    //                 schedule_id: stateData?.exam_id,
    //                 min_marks: subject.min_marks,
    //                 max_marks: subject.max_marks
    //             }));

    //         // append to student's st_marks
    //         return {
    //             ...student,
    //             student_marks: [...(student.student_marks || []), ...matchedMarks]
    //         };
    //     });
    // };



    // const updatedStudents = mergeSubjectMarksIntoStudents(st_marks_arr, stateData?.subject_options.filter((li) => { return li.value == subject_id })[0]);

    function mergeMarksIntoStudents(students, marks = []) {
        if (!Array.isArray(students)) return [];
        if (!Array.isArray(marks) || marks.length === 0) {
            // no marks for this subject -> clear all
            return students.map(st => ({ ...st, student_marks: [] }));
        }

        // O(1) lookup for marks
        const marksMap = new Map(marks.map(m => [m.promotion_id, m]));

        return students.map(st => {
            const mark = marksMap.get(st.id);
            return {
                ...st,
                student_marks: mark ? [mark] : []
            };
        });
    }
    function exportMarksToCSV(students = [], subjects = []) {
        const rows = students?.map((student, index) => {
            const row = {
                "#": index + 1,
                "st_no": student?.s_reg_no ?? "",
                "sr_no": student?.student?.st_id ?? "",
                "Name of Student": student?.student?.name ?? "",
            };

            // Add each subject as a column
            subjects?.forEach((subj) => {
                const mark = subj?.marks?.find((m) => m?.promotion_id == student?.id);
                row[subj?.label ?? ""] = mark
                    ? mark?.absent
                        ? "A"
                        : mark?.obtained_marks ?? ""
                    : "";
            });

            return row;
        });

        // ✅ Clean: remove null/undefined/nested objects
        const cleanedRows = rows.map((row) => {
            const cleanRow = {};
            Object.keys(row).forEach((key) => {
                const val = row[key];
                cleanRow[key] =
                    val === null || val === undefined
                        ? ""
                        : typeof val === "object"
                            ? JSON.stringify(val)
                            : val;
            });
            return cleanRow;
        });

        // Convert to CSV
        const csv = Papa.unparse(cleanedRows);
        const classObj = class_options.find((li) => li.value == class_id);
        const sectionObj = section_list.filter((li) => { return li.value == section_id })
        // console.log("sectionObj", sectionObj);

        const sectionName = sectionObj ? String(sectionObj[0]?.label).trim().toLocaleUpperCase() : "";
        const className = classObj ? String(classObj.label).trim().toLocaleUpperCase() + '-' + sectionName : "";
        // Trigger download in browser
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${className}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    return (
        <>
            <div className='col-span-1 '>
                {/* <div className='flex center justify-between  items-center gap-3 m-2'> */}
                <div className='flex justify-end gap-2 m-1'>
                    <div className='flex flex-1'>
                        <span style={{ fontSize: "18px", color: "#6E7176", marginTop: "6px" }}>
                            Records {"(" + st_marks_arr?.length + ")"}
                        </span>
                        {/* <input type="file" onChange={handleFile} /> */}

                    </div>
                    <div className='flex  gap-2'>
                        {matches && (
                            <motion.div
                                className="flex z-100"
                                animate={{
                                    opacity: FilterDialogIsOpen ? 1 : 0
                                }}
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

                                    <InputGroup className="mb-0">
                                        <Select
                                            className="w-[110px]"
                                            placeholder={<span className='text-[14px] font-normal'> Class </span>}
                                            options={class_options}
                                            value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
                                            onChange={(e) => {
                                                update_state_data({
                                                    filterData: {
                                                        class_id: e.value,
                                                        section_id: ''
                                                    },
                                                    exam_schedules: [],
                                                    selected_exam: ''
                                                });
                                                get_Sections(e.value);
                                            }}
                                            size="sm"
                                        />

                                        <Select
                                            className="w-[70px]"
                                            size="sm"
                                            placeholder={<span className='text-[14px] font-normal'> Sec </span>}
                                            // options={section_list}
                                            options={section_list?.sort((a, b) => a.label.toLowerCase().localeCompare(b.label.toLowerCase()))}

                                            value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
                                            onChange={(e) => {
                                                update_state_data({
                                                    filterData: {
                                                        ...filterData,
                                                        section_id: e.value
                                                    }
                                                });
                                            }}
                                        />
                                    </InputGroup>

                                    <Select
                                        components={{
                                            Option: CustomOption
                                        }}
                                        className="w-44"
                                        placeholder={<span className='text-[14px] font-normal'> Exam </span>}
                                        options={exam_schedules}
                                        value={
                                            exam_id && exam_schedules.some(li => li.value == exam_id)
                                                ? exam_schedules.find(li => li.value == exam_id)
                                                : null // ✅ pass null if no match
                                        }
                                        onChange={(e) => {
                                            const sub_arr = removeDuplicateLabels(
                                                stored_exam_schedule_data
                                                    ?.filter((li) => li.exam_id == e.value)
                                                    .map((li) => ({
                                                        label: li.m_subject_table.subject,
                                                        value: li.m_subject_table.id,
                                                        schedule_id: li.id,
                                                        min_marks: li.min_marks,
                                                        marks: li?.marks,
                                                        max_marks: li.max_marks
                                                    })).sort((a, b) => a?.label?.localeCompare(b?.label))
                                            )
                                            const firstSubject = sub_arr[0];


                                            if (e.exam_type == 1) {
                                                const dates_arr = removeDuplicateLabels(stored_exam_schedule_data
                                                    .filter(li => li.exam_id == e.value && li.m_subject_table.id == firstSubject?.value)
                                                    .map(li => ({
                                                        label: li.date_of_exam,
                                                        div_el: (
                                                            <div className="flex justify-between items-center w-[115px]">
                                                                <span style={{ fontWeight: li.marks_entered ? "600" : "300" }}>
                                                                    {li.date_of_exam}
                                                                </span>
                                                                {li.marks_entered && <img src={check} style={{ height: "15px" }} />}
                                                            </div>
                                                        ),
                                                        value: li.id,
                                                        subject_id: e.value,
                                                        schedule_id: li.id,
                                                        min_marks: li.min_marks,
                                                        max_marks: li.max_marks,
                                                        marks_entered: li.marks_entered,
                                                        marks: li?.marks,
                                                    })));

                                                update_state_data({
                                                    exam_id: e.value,
                                                    exam_type: e.exam_type,
                                                    subject_id: firstSubject?.value || null,
                                                    subject_options: sub_arr,
                                                    subject_id: sub_arr[0]?.value,
                                                    st_marks_arr: mergeMarksIntoStudents(st_marks_arr, dates_arr[0]?.marks || []),
                                                    exam_dates: dates_arr,
                                                    schedule_id: dates_arr[0]?.value,
                                                    selected_exam_obj: {
                                                        min_marks: firstSubject?.min_marks || 0,
                                                        max_marks: firstSubject?.max_marks || 0
                                                    }
                                                });
                                            } else {

                                                update_state_data({
                                                    exam_id: e.value,
                                                    exam_type: e.exam_type,
                                                    subject_id: firstSubject?.value || null,
                                                    subject_options: sub_arr,
                                                    subject_id: sub_arr[0]?.value,
                                                    st_marks_arr: mergeMarksIntoStudents(st_marks_arr, firstSubject?.marks || []),
                                                    selected_exam_obj: {
                                                        min_marks: firstSubject?.min_marks || 0,
                                                        max_marks: firstSubject?.max_marks || 0
                                                    }
                                                });
                                            }
                                        }}
                                        size="sm"
                                    />


                                    <Select
                                        className="w-[130px]"
                                        // isDisabled={selected_exam_obj?.exam_type == 1}
                                        placeholder={<span className='text-[14px] font-normal'>Subject </span>}
                                        // options={subject_options}
                                        options={subject_options?.sort((a, b) =>
                                            a?.label?.localeCompare(b?.label)
                                        )}

                                        value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}



                                        onChange={(e) => {
                                            if (exam_type == 1) {

                                                const dates_arr = stored_exam_schedule_data
                                                    .filter(li => li.exam_id == exam_id && li.m_subject_table.id == e.value)
                                                    .map(li => ({
                                                        label: li.date_of_exam,
                                                        div_el: (
                                                            <div className="flex justify-between items-center w-[115px]">
                                                                <span style={{ fontWeight: li.marks_entered ? "600" : "300" }}>
                                                                    {li.date_of_exam}
                                                                </span>
                                                                {li.marks_entered && <img src={check} style={{ height: "15px" }} />}
                                                            </div>
                                                        ),
                                                        value: li.id,
                                                        subject_id: e.value,
                                                        schedule_id: li.id,
                                                        min_marks: li.min_marks,
                                                        max_marks: li.max_marks,
                                                        marks_entered: li.marks_entered,
                                                        marks: li?.marks,
                                                    }));

                                                update_state_data({
                                                    subject_id: e.value,
                                                    exam_dates: dates_arr,
                                                    schedule_id: dates_arr[0]?.value,
                                                    st_marks_arr: mergeMarksIntoStudents(st_marks_arr, dates_arr[0].marks)

                                                });
                                            } else {
                                                update_state_data({
                                                    subject_id: e.value,
                                                    st_marks_arr: mergeMarksIntoStudents(st_marks_arr, e.marks),
                                                });
                                            }
                                        }}

                                        size="sm"
                                    />
                                    <Select
                                        className="w-[140px]"
                                        components={{
                                            Option: CustomOption
                                        }}
                                        isDisabled={((exam_type == 1) ? !(subject_id > 0) : true)}
                                        placeholder={<span className='text-[14px] font-normal'>Exam dates </span>}
                                        options={exam_dates}
                                        value={schedule_id ? exam_dates.filter((li) => { return li.value == schedule_id })[0] : ""}
                                        onChange={(e) => {
                                            update_state_data({
                                                schedule_id: e?.value,
                                                st_marks_arr: mergeMarksIntoStudents(st_marks_arr, e.marks)
                                            });
                                        }}
                                        size="sm"
                                    />

                                    <Input
                                        size="sm"
                                        className="w-[140px]"
                                        placeholder="Search here.."
                                        onChange={(e) => {
                                            if (e.target.value) {
                                                const filtered_data = st_marks_arr.filter((li) => {
                                                    const st_data = li.student;
                                                    const text = e.target.value.toLowerCase();
                                                    return (JSON.stringify(li.s_reg_no).toLowerCase().includes(text)) || (st_data?.name.toLowerCase().includes(text)) | (st_data?.father_name.toLowerCase().includes(text))
                                                });
                                                update_state_data({
                                                    st_marks_arr: filtered_data
                                                })
                                            }
                                            else {
                                                update_state_data({
                                                    st_marks_arr: stored_data
                                                })
                                            }
                                        }}
                                    />
                                </div>
                            </motion.div>
                        )}
                        {/* <div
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
                                    disabled={!fee_arr?.length}
                                    placement="middle-end-top"
                                    renderTitle={renderToggle}
                                >
                                    {check_permission(permissions, EXCEL) && (
                                        <Dropdown.Item
                                            onClick={() => {
                                                downloadXLS(print_data);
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
                                                    get_feeExemption("print");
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
                    </div>

                    <div style={{ position: "absolute", top: "-10000px" }}>
                        {print_flag && <MarksEntryPdf st_marks_arr={st_marks_arr} ref={ref_p} selected_exam_obj={selected_exam_obj} />}
                    </div>
                    <div className='flex items-center gap-1' >
                        {/* <Tooltip title={"Download"}>
                            <MdOutlineFileDownload className='cursor-pointer' onClick={create_pdf} size={30} />
                        </Tooltip> */}
                        <Tooltip title={"Upload"}>
                            <Upload
                                className="cursor-pointer"
                                showList={false}
                                uploadLimit={1}
                                onChange={handleFileChange}
                            >
                                <MdOutlineFileUpload className='cursor-pointer' size={30} />

                            </Upload>
                        </Tooltip>
                    </div>
                    <div className='flex items-center gap-1' >
                        {/* <Tooltip title={"Download"}>
                            <MdOutlineFileDownload className='cursor-pointer' onClick={create_pdf} size={30} />
                        </Tooltip> */}
                        <Tooltip title={"Download"}>

                            <MdOutlineFileDownload onClick={() => {
                                if (st_marks_arr?.length > 0 && subject_options?.length > 0)
                                    exportMarksToCSV(st_marks_arr, subject_options)
                            }} className='cursor-pointer' size={30} />

                        </Tooltip>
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
                                <InputGroup className="mb-0">
                                    <Select
                                        // className="w-[120px]"
                                        className="w-full"
                                        placeholder={<span className='text-[14px] font-normal'> Class </span>}
                                        options={class_options}
                                        value={class_id ? class_options.filter((li) => { return li.value == class_id }) : ""}
                                        onChange={(e) => {
                                            update_state_data({
                                                filterData: {
                                                    class_id: e.value,
                                                    section_id: ''
                                                },
                                                exam_schedules: [],
                                                selected_exam: '',
                                                exam_id: ''
                                            });
                                            get_Sections(e.value);
                                        }}
                                        size="sm"
                                    />

                                    <Select
                                        // className="w-[80px]"
                                        className="w-full"
                                        size="sm"
                                        placeholder={<span className='text-[14px] font-normal'> Sec </span>}
                                        options={section_list}
                                        value={section_id ? section_list.filter((li) => { return li.value == section_id }) : ""}
                                        onChange={(e) => {
                                            update_state_data({
                                                filterData: {
                                                    ...filterData,
                                                    section_id: e.value
                                                }
                                            });
                                        }}
                                    />
                                </InputGroup>

                                <Select
                                    components={{
                                        Option: CustomOption
                                    }}
                                    // className="w-56"
                                    placeholder={<span className='text-[14px] font-normal'> Exam </span>}
                                    options={exam_schedules}
                                    value={exam_id ? exam_schedules.filter((li) => { return li.value == exam_id })[0] : ""}
                                    onChange={(e) => {
                                        // if (e.exam_type == 1) {
                                        //     get_st_marks(e);
                                        // }
                                        // else {
                                        const sub_arr = removeDuplicateLabels(stored_exam_schedule_data.filter((li) => {
                                            return li.exam_id == e.value
                                        }).map((li) => {
                                            return {
                                                label: li.m_subject_table.subject,
                                                value: li.m_subject_table.id,
                                                schedule_id: li.id,
                                                min_marks: li.min_marks,
                                                max_marks: li.max_marks,

                                            }
                                        }));

                                        // console.log({ sub_arr });
                                        update_state_data({
                                            exam_id: e.value,
                                            exam_type: e.exam_type,
                                            subject_options: sub_arr,
                                            st_marks_arr: [],
                                            stored_data: [],
                                            subject_id: 0,
                                            schedule_id: 0,
                                            exam_dates: []
                                            // selected_exam: e.value,
                                            // selected_exam_obj: e
                                        });
                                        // }
                                    }}
                                    size="sm"
                                />

                                <Select
                                    // className="w-[200px]"
                                    // isDisabled={selected_exam_obj?.exam_type == 1}
                                    placeholder={<span className='text-[14px] font-normal'>Subject </span>}
                                    // options={subject_options}
                                    options={subject_options?.sort((a, b) =>
                                        a?.label?.localeCompare(b?.label)
                                    )}
                                    value={subject_id ? subject_options.filter((li) => { return li.value == subject_id })[0] : ""}
                                    onChange={(e) => {
                                        if (exam_type == 1) {
                                            // update_state_data({
                                            //     subject_id: e.value
                                            // });

                                            const dates_arr = stored_exam_schedule_data
                                                .filter((li) => {
                                                    return (li.exam_id == exam_id) && (li.m_subject_table.id == e.value)
                                                }).map((li) => {
                                                    return {
                                                        label: li.date_of_exam,
                                                        div_el: <div className="flex justify-between items-center w-[115px]">
                                                            <span style={{ fontWeight: li.marks_entered == true ? "600" : "300" }}>{li.date_of_exam}</span>
                                                            {li.marks_entered == true && <img src={check} style={{ height: "15px" }} />}
                                                        </div>,
                                                        value: li.id,
                                                        subject_id: e.value,
                                                        schedule_id: li.id,
                                                        min_marks: li.min_marks,
                                                        max_marks: li.max_marks,
                                                        marks_entered: li.marks_entered
                                                    }
                                                });

                                            // console.log({ dates_arr });
                                            update_state_data({
                                                subject_id: e.value,
                                                exam_dates: dates_arr,
                                                st_marks_arr: [],
                                                schedule_id: 0
                                            })

                                        }
                                        else {
                                            get_st_marks_func(e.value, e, 'sub_selected');
                                        }
                                    }}
                                    size="sm"
                                />
                                <Select
                                    // className="w-[140px]"
                                    components={{
                                        Option: CustomOption
                                    }}
                                    isDisabled={((exam_type == 1) ? !(subject_id > 0) : true)}
                                    placeholder={<span className='text-[14px] font-normal'>Exam dates </span>}
                                    options={exam_dates}
                                    value={schedule_id ? exam_dates.filter((li) => { return li.value == schedule_id })[0] : ""}
                                    onChange={(e) => {
                                        update_state_data({
                                            st_marks_arr: []
                                        })
                                        get_st_marks_func(e.subject_id, e);
                                        // update_state_data({
                                        //     schedule_id: e.value
                                        // });
                                    }}
                                    size="sm"
                                />
                                <Input
                                    size="sm"
                                    placeholder="Search here.."
                                    onChange={(e) => {
                                        if (e.target.value) {
                                            const filtered_data = st_marks_arr.filter((li) => {
                                                const st_data = li.student;
                                                const text = e.target.value.toLowerCase();
                                                return (JSON.stringify(li.s_reg_no).toLowerCase().includes(text)) || (st_data?.name.toLowerCase().includes(text)) | (st_data?.father_name.toLowerCase().includes(text))
                                            });
                                            update_state_data({
                                                st_marks_arr: filtered_data
                                            })
                                        }
                                        else {
                                            update_state_data({
                                                st_marks_arr: stored_data
                                            })
                                        }
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default FilterMarks