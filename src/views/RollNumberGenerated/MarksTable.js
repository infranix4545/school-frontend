// import React, { useState, useEffect, useRef } from 'react'

// import { Table } from 'components/ui'

// import { useReactToPrint } from 'react-to-print'


// const { Tr, Th, Td, THead, TBody } = Table
// const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
//   const { stateData, update_state_data, student_list } = prop_data;
//   const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
//   const { class_id, section_id } = filterData;


//   const handleRollChange = (studentId, newRoll) => {
//     console.log(`Student ID ${studentId} updated with Roll No: ${newRoll}`);
//     // You can update state or send to backend here
//   };

//   return (
//     <>
//       <div className='col-span-1'>


//         <div className="table-wrp block bg-white h-[77vh] overflow-auto  mx-2 ">
//           <Table>
//             <THead>
//               <Tr>
//                 <Th>#</Th>
//                 <Th>Scholar No</Th>
//                 <Th>Student ID</Th>
//                 <Th>Name</Th>
//                 <Th>FaTher Name</Th>
//                 <Th>Class</Th>
//                 <Th>Section</Th>
//                 <Th>Roll Number</Th>
//               </Tr>
//             </THead>
//             <TBody>
//               {student_list?.map((student, index) => (
//                 <Tr key={student.id}>
//                   <Td>{index + 1}</Td>
//                   <Td>{student.scholar_no}</Td>
//                   <Td>{student.st_id}</Td>
//                   <Td>{student.name}</Td>
//                   <Td>{student.father_name}</Td>
//                   <Td>{student.promotion_table?.class_name}</Td>
//                   <Td>{student.promotion_table?.section_name}</Td>
//                   <Td>
//                     <input
//                       type="number"
//                       value={index + 1}
//                       onChange={(e) => handleRollChange(student.id, e.target.value)}
//                       style={{
//                         width: '60px',
//                         padding: '6px 10px',
//                         border: '1px solid #ccc',
//                         borderRadius: '6px',
//                         fontSize: '14px',
//                         outline: 'none',
//                         boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
//                         transition: 'border-color 0.3s, box-shadow 0.3s',
//                       }}
//                       onFocus={(e) => (e.target.style.borderColor = '#007BFF')}
//                       onBlur={(e) => (e.target.style.borderColor = '#ccc')}
//                     />

//                   </Td>
//                 </Tr>
//               ))}
//             </TBody>
//           </Table>
//         </div >
//       </div>
//     </>
//   )
// }

// export default MarksTable


// import React, { useState, useEffect, useRef } from 'react'

// import { Table } from 'components/ui'

// import { useReactToPrint } from 'react-to-print'
// import { useMediaQuery } from '@mui/material'


// const { Tr, Th, Td, THead, TBody } = Table
// const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
//   const { stateData, update_state_data, student_list } = prop_data;
//   const { filterData, exam_schedules, selected_exam, subject_options, subject_id, st_marks_arr, selected_exam_obj } = stateData;
//   const { class_id, section_id } = filterData;


//   const handleRollChange = (studentId, newRoll) => {
//     console.log(`Student ID ${studentId} updated with Roll No: ${newRoll}`);
//     // You can update state or send to backend here
//   };

//       const uiMatches = useMediaQuery("(min-width:1152px)");

//   return (
//     <>
//       {/* <div className='col-span-1'> */}
//       <div className=''>


//         {/* <div className="table-wrp block bg-white h-[77vh] overflow-auto  mx-2 "> */}
//         <div className="bg-white h-[77vh] overflow-auto  mx-2 ">
//           <table className='w-full'>
//             <thead>
//               <tr className={`h-[35px] bg-[#F9FAFC] border-b ${uiMatches ? "" : "text-[13px]"}`}>
//                 <th className='text-left'>#</th>
//                 <th className='text-left'>Scholar#</th>
//                 {/* <th className='text-left'>Student ID</th> */}
//                 <th className='text-left pl-1'>ID</th>
//                 <th className='text-left pl-1'>Name</th>
//                 <th className='text-left'>Father Name</th>
//                 <th className='text-left pr-1'>Class</th>
//                 {/* <th className='text-left px-1'>Section</th> */}
//                 {/* <th className='text-left'>Roll Number</th> */}
//                 <th className='text-left'>Roll#</th>
//               </tr>
//             </thead>
//             <tbody>
//               {student_list?.map((student, index) => (
//                 <tr key={student.id} className={`h-[40px] border-b ${uiMatches ? "" : "text-[12px]"}`}>
//                   <td>{index + 1}</td>
//                   <td>{student.scholar_no}</td>
//                   <td>{student.st_id}</td>
//                   <td className='pl-1'>{student.name}</td>
//                   <td>{student.father_name}</td>
//                   <td className='pr-1'>{student.promotion_table?.class_name} / {student.promotion_table?.section_name}</td>
//                   {/* <td className='px-1'>{student.promotion_table?.section_name}</td> */}
//                   <td>
//                     <input
//                       type="number"
//                       value={index + 1}
//                       onChange={(e) => handleRollChange(student.id, e.target.value)}
//                       style={{
//                         width: '60px',
//                         padding: '6px 10px',
//                         border: '1px solid #ccc',
//                         borderRadius: '6px',
//                         fontSize: '14px',
//                         outline: 'none',
//                         boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
//                         transition: 'border-color 0.3s, box-shadow 0.3s',
//                       }}
//                       onFocus={(e) => (e.target.style.borderColor = '#007BFF')}
//                       onBlur={(e) => (e.target.style.borderColor = '#ccc')}
//                     />

//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div >
//       </div>
//     </>
//   )
// }

// export default MarksTable


import React, { useState, useEffect, useRef } from "react";

import { Table } from "components/ui";

import { useReactToPrint } from "react-to-print";
import { useMediaQuery } from "@mui/material";

const { Tr, Th, Td, THead, TBody } = Table;
const MarksTable = ({ handleChange, valChange, setValChange, prop_data }) => {
  const { stateData, update_state_data, student_list } = prop_data;
  const {
    filterData,
    exam_schedules,
    selected_exam,
    subject_options,
    subject_id,
    st_marks_arr,
    selected_exam_obj,
  } = stateData;
  const { class_id, section_id } = filterData;

  const handleRollChange = (studentId, newRoll) => {
    console.log(`Student ID ${studentId} updated with Roll No: ${newRoll}`);
    // You can update state or send to backend here
  };

  const uiMatches = useMediaQuery("(min-width:1152px)");

  return (
    <>
      {/* <div className='col-span-1'> */}
      <div className="">
        {/* <div className="table-wrp block bg-white h-[77vh] overflow-auto  mx-2 "> */}
        <div className="w-full px-2 ">
          <table
            // className="w-full"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              tableLayout: "fixed",
            }}
          >
            <colgroup>
              <col style={{ width: "5%" }} />
              <col style={{ width: "10%" }} />
              <col style={{ width: "12.5%" }} />
              <col style={{ width: "20%" }} />
              {uiMatches ? <col style={{ width: "20%" }} /> : ""}
              <col style={{ width: "10%" }} />

              <col style={{ width: "10%" }} />
            </colgroup>
            <thead
              style={{
                position: "sticky",
                top: 0,
                backgroundColor: "#F9FAFC",
                zIndex: 10,
              }}
            >
              <tr
                className={`h-[35px] bg-[#F9FAFC] border-b ${
                  uiMatches ? "" : "text-[13px]"
                }`}
              >
                <th className="text-center">#</th>
                <th className="text-left">Scholar#</th>
                {/* <th className='text-left'>Student ID</th> */}
                <th className="text-left pl-1">ID</th>
                <th className="text-left pl-1">Name</th>
                {uiMatches ? (
                  <th className="text-left pl-1">Father Name</th>
                ) : (
                  ""
                )}
                <th className="text-left pr-1">Class</th>
                {/* <th className='text-left px-1'>Section</th> */}
                {/* <th className='text-left'>Roll Number</th> */}
                <th className="text-left">Roll#</th>
              </tr>
            </thead>
          </table>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              height: "calc(100dvh - 212px)",
            }}
          >
            <div style={{ flex: 1, overflowY: "auto" }}>
              <table
                style={{
                  width: "100%",
                  tableLayout: "fixed",
                  borderCollapse: "collapse",
                }}
              >
                <colgroup>
                  <col style={{ width: "5%" }} />
                  <col style={{ width: "10%" }} />
                  <col style={{ width: "12.5%" }} />
                  <col style={{ width: "20%" }} />
                  {uiMatches ? <col style={{ width: "20%" }} /> : ""}
                  <col style={{ width: "10%" }} />
                  <col style={{ width: "10%" }} />
                </colgroup>
                <tbody>
                  {student_list?.map((student, index) => (
                    <tr
                      key={student.id}
                      className={`h-[40px] border-b ${
                        uiMatches ? "" : "text-[12px]"
                      }`}
                    >
                      <td className="text-center">{index + 1}</td>
                      <td className="text-left">{student.scholar_no}</td>
                      <td className="text-left pl-1">{student.st_id}</td>
                      <td className="text-left pl-1">{student.name}</td>
                      {uiMatches ? (
                        <td className="text-left pl-1">
                          {student.father_name}
                        </td>
                      ) : (
                        ""
                      )}
                      <td className="pr-1">
                        {student.promotion_table?.class_name} /{" "}
                        {student.promotion_table?.section_name}
                      </td>
                      {/* <td className='px-1'>{student.promotion_table?.section_name}</td> */}
                      <td className="text-left">
                        <input
                          type="number"
                          value={index + 1}
                          onChange={(e) =>
                            handleRollChange(student.id, e.target.value)
                          }
                          style={{
                            width: "60px",
                            padding: "6px 10px",
                            border: "1px solid #ccc",
                            borderRadius: "6px",
                            fontSize: "14px",
                            outline: "none",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                            transition: "border-color 0.3s, box-shadow 0.3s",
                          }}
                          onFocus={(e) =>
                            (e.target.style.borderColor = "#007BFF")
                          }
                          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MarksTable;