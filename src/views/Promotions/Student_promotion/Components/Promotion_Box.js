// import { Checkbox } from "components/ui";
// import React, { useMemo, useState } from "react";
// import Promotion_popup from "./Promotion_popup";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// const Promotion_Box = ({
//   p_list,
//   setdemotion_list,
//   demotion_list,
//   get_demotion_list,
//   filterData,
//   setfilterData,
//   is_new_filter_created,
//   get_promotion_list
// }) => {
//   const [selected_list, setselected_list] = useState([]);
//   const navigate = useNavigate();
//   const [checked, setchecked] = useState(false);
//   const class_data = useSelector((state) => state.base.class_data.classes);
//   const uniqueClassOptions = [
//     ...new Map(
//       class_data.map((item) => [
//         item.id,
//         { label: item.class, value: item.id + '_' + item?.m_class_id }
//       ])
//     ).values(),
//   ];
//   const val = uniqueClassOptions?.length > 0
//     ? uniqueClassOptions?.filter((el) => {
//       return el.value?.split('_')[0] == filterData.class_id;
//     })
//     : ""
//   console.log("val", val);

//   function filterAndSortStudents(students, onlyFullyPaid) {
//     let filteredData = [...students];

//     if (!onlyFullyPaid) {
//       filteredData = filteredData.filter((student) => {
//         const installment = student.paid_student_installments?.[0];
//         return (
//           installment &&
//           installment.paid_installments === installment.max_installments &&
//           installment.fee_balance === 0
//         );
//       });
//     }

//     filteredData.sort((a, b) => {
//       const aInstallments = a.paid_student_installments?.[0]?.paid_installments || 0;
//       const bInstallments = b.paid_student_installments?.[0]?.paid_installments || 0;
//       return bInstallments - aInstallments;
//     });

//     return filteredData;
//   }

//   // ✅ useMemo to recalculate sortedAll when checked or p_list changes
//   const sortedAll = useMemo(() => {
//     return filterAndSortStudents(p_list, checked);
//   }, [p_list, checked]);

//   // console.log(filterAndSortStudents(p_list, checked));

//   function extractStudentData(ocrText) {
//     const lines = ocrText.split('\n').map(line => line.trim()).filter(Boolean);

//     const students = [];
//     const regNoRegex = /(ST-\d{6})/;
//     const obtainedMarksRegex = /\b20\s+50\s+(\d{1,3})\b/; // looks for "20 50 XX"

//     for (let i = 0; i < lines.length; i++) {
//       const regMatch = lines[i].match(regNoRegex);
//       const marksMatch = lines[i].match(obtainedMarksRegex);

//       if (regMatch && marksMatch) {
//         const reg_no = regMatch[1];
//         const obtained_marks = parseInt(marksMatch[1]);

//         students.push({ reg_no, obtained_marks });
//       }

//       // Some lines may have reg_no and marks on different lines (e.g., reg on next line)
//       if (!regMatch && i + 1 < lines.length) {
//         const nextRegMatch = lines[i + 1].match(regNoRegex);
//         const currentMarksMatch = lines[i].match(obtainedMarksRegex);

//         if (nextRegMatch && currentMarksMatch) {
//           const reg_no = nextRegMatch[1];
//           const obtained_marks = parseInt(currentMarksMatch[1]);
//           students.push({ reg_no, obtained_marks });
//         }
//       }
//     }

//     return students;
//   }
//   const ocrText = `# Reg No. Roll No Name Father Name Min Marks Max Marks Obtained Action
//   ST- n N x
//   1 ST-000834 Vivek Mr.Singh 20 50 34 =
//   000834
//   2 sr ST-000022  UZAIFA (MANGMENT) MOHD ARIF 20 50 34 <n
//   000022
//   3 oa S§T-000021 MOHD SAMIULLA KHAN MOHD YUSUF 20 50 23 <n
//   4 sr ST-000020  MARIYAH KHAN MOHD YUSUF 20 50 45 <n
//   000020
//   ST- x
//   5 ST-000019  ARHAN KHAN KALEEM 20 50 23 =
//   000019
//   6 Jo ST-000018  AREEBANOOR ANSARI ANSAR BABU 20 50 34 <n
//   ST- x
//   7 ST-000017  AMEERA FATIMA UWAIS KHAN 20 50 34 =
//   000017
//   8 Jin S§T-000016 MUHAMMAD ZUHAIB SHAH MOMEN 20 50 45 <n
//   ST- x
//   9 000015 ST-000015 SIMRAN SHARMA PAWAN KUMAR 20 50 45 =`;

//   const students = extractStudentData(ocrText);

//   return (
//     <fieldset
//       className="mb-4 border"
//       style={{
//         backgroundColor: "#fff",
//         padding: "5px 20px 5px 20px",
//         height: "80vh",
//         width: "100%",
//         borderRadius: "6px",
//       }}
//     >
//       <legend
//         style={{
//           backgroundColor: "#fff",
//           padding: "2px 6px",
//           borderRadius: "4px",
//           border: "1px solid #D8D8D8",
//         }}
//       >
//         <b>Student for promotion</b>
//       </legend>
//       <div
//         className="mb-2"
//         style={{
//           width: "100%",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <div className="flex items-center">
//           <b>Total searched records : {p_list?.length}</b>
//           <Checkbox
//             className="ml-4"
//             value={checked}
//             onChange={(e) => {
//               setchecked(e)
//               setselected_list([]);
//             }}
//           >
//             All students
//           </Checkbox>
//         </div>
//         <Promotion_popup
//           selected_list={selected_list}
//           setselected_list={setselected_list}
//           setdemotion_list={setdemotion_list}
//           demotion_list={demotion_list}
//           get_demotion_list={get_demotion_list}
//           is_new_filter_created={is_new_filter_created}
//           get_promotion_list={get_promotion_list}
//           selected_class={val}
//         />
//       </div>
//       {/* <table style={{ width: "100%" }}>
//                 <thead>
//                     <tr
//                         style={{ backgroundColor: "#696969", color: "#fff", border: "1px solid #696969" }}                    
//                     >
//                         <th style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "30px" }}>
//                             <Checkbox
//                                 onClick={() => {
//                                     if (selected_list.length > 0 && (selected_list.length == p_list.length)) {
//                                         setselected_list([])
//                                     }
//                                     else {
//                                         setselected_list(p_list)
//                                     }
//                                 }}
//                                 checked={selected_list.length > 0 && (selected_list.length == p_list.length)} /></th>
//                         <th>Reg No.</th>
//                         <th>Name</th>
//                         <th>Class/Sec</th>
//                         <th>Dues</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {
//                         p_list?.length > 0 &&
//                         p_list?.map((el) => {
//                             const student = el.student;
//                             const installments = el.paid_student_installments[0];
//                             const paid = (installments.max_installments == installments.paid_installments) && (installments.fee_balance == 0);
//                             return (
//                                 <tr style={{ border: "1px solid #696969", cursor: "pointer" }}
//                                     onClick={() => {
//                                         if (selected_list.includes(el)) {
//                                             setselected_list(selected_list.filter((li) => {
//                                                 return li != el
//                                             }))
//                                         }
//                                         else {
//                                             setselected_list([el, ...selected_list])
//                                         }
//                                     }}
//                                 >
//                                     <td style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "30px" }}>
//                                         <Checkbox checked={selected_list.includes(el)} /></td>
//                                     <td style={{ textAlign: "center" }}>{student.id + (student.scholar_no > 0 ? " (" + student.scholar_no + ")" : "")}</td>
//                                     <td style={{ textAlign: "center" }}>{student.name}</td>
//                                     <td style={{ textAlign: "center" }}>{el.class_name + "/" + el.section_name}</td>
//                                     <td
//                                         className={paid ? "" : 'hover:underline'}
//                                         onClick={() => {
//                                             if (!paid) {
//                                                 navigate("/student-fees", {
//                                                     state: {
//                                                         reg_no: el.s_reg_no
//                                                     }
//                                                 })
//                                             }
//                                         }}
//                                         style={{ textAlign: "center", fontWeight: "600", color: paid ? "green" : "orange" }}>{
//                                             paid ? 'PAID' : 'DUE'
//                                         }</td>
//                                 </tr>
//                             )
//                         })
//                     }
//                 </tbody>
//             </table> */}
//       <div
//         style={{
//           width: "100%",
//           height: "65vh",
//           overflow: "auto",
//           position: "relative",
//         }}
//       >
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead
//             style={{
//               position: "sticky",
//               top: 0,
//               // backgroundColor: "#696969",
//               backgroundColor: "#F9FAFC",

//               // color: "#fff",
//               zIndex: 1,
//             }}
//           >
//             <tr
//               style={{
//                 // backgroundColor: "#696969",
//                 backgroundColor: "#F9FAFC",

//                 // color: "#fff",
//                 // border: "1px solid #696969",
//               }}
//             >
//               <th
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   height: "30px",
//                 }}
//               >
//                 <Checkbox
//                   onClick={() => {
//                     if (
//                       selected_list.length > 0 &&
//                       selected_list.length === sortedAll.length
//                     ) {
//                       setselected_list([]);
//                     } else {
//                       setselected_list(sortedAll);
//                     }
//                   }}
//                   checked={
//                     selected_list.length > 0 &&
//                     selected_list.length === sortedAll.length
//                   }
//                 />
//               </th>
//               <th>Reg No.</th>
//               <th className="text-left">Name</th>
//               <th>Class/Sec</th>
//               <th>Dues</th>
//             </tr>
//           </thead>
//           <tbody>
//             {sortedAll?.length > 0 &&
//               sortedAll?.map((el) => {
//                 const student = el.student;
//                 const installments = el.paid_student_installments[0];
//                 const paid =
//                   installments.max_installments ===
//                   installments.paid_installments &&
//                   installments.fee_balance === 0;
//                 return (
//                   <tr
//                     key={student.id}
//                     className="border-b "
//                     style={{ cursor: "pointer" }}
//                     onClick={() => {
//                       if (selected_list.includes(el)) {
//                         setselected_list(
//                           selected_list.filter((li) => li !== el)
//                         );
//                       } else {
//                         setselected_list([el, ...selected_list]);
//                       }
//                     }}
//                   >
//                     <td
//                       style={{
//                         display: "flex",
//                         justifyContent: "center",
//                         alignItems: "center",
//                         height: "35px",
//                       }}
//                     >
//                       <Checkbox checked={selected_list.includes(el)} />
//                     </td>
//                     <td style={{ textAlign: "center" }}>
//                       {student.id +
//                         (student.scholar_no > 0
//                           ? ` (${student.scholar_no})`
//                           : "")}
//                     </td>
//                     <td style={{ textAlign: "left" }}>{student.name}</td>
//                     <td style={{ textAlign: "center" }}>
//                       {el.class_name + "/" + el.section_name}
//                     </td>
//                     <td
//                       className={paid ? "" : "hover:underline"}
//                       onClick={() => {
//                         if (!paid) {
//                           navigate("/student-fees", {
//                             state: {
//                               reg_no: el.s_reg_no,
//                             },
//                           });
//                         }
//                       }}
//                       style={{
//                         textAlign: "center",
//                         fontWeight: "600",
//                         color: paid ? "green" : "orange",
//                       }}
//                     >
//                       {paid ? "PAID" : "DUE"}
//                     </td>
//                   </tr>
//                 );
//               })}
//           </tbody>
//         </table>
//       </div>
//     </fieldset>
//   );
// };

// export default Promotion_Box;



import { Checkbox } from "components/ui";
import React, { useMemo, useState } from "react";
import Promotion_popup from "./Promotion_popup";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import useMediaQuery from "@mui/material/useMediaQuery";

const Promotion_Box = ({
  p_list,
  setdemotion_list,
  demotion_list,
  get_demotion_list,
  filterData,
  setfilterData,
  is_new_filter_created,
  get_promotion_list,
}) => {
  const [selected_list, setselected_list] = useState([]);
  const navigate = useNavigate();
  const [checked, setchecked] = useState(false);
  const class_data = useSelector((state) => state.base.class_data.classes);
  const uniqueClassOptions = [
    ...new Map(
      class_data.map((item) => [
        item.id,
        { label: item.class, value: item.id + "_" + item?.m_class_id },
      ])
    ).values(),
  ];
  const val =
    uniqueClassOptions?.length > 0
      ? uniqueClassOptions?.filter((el) => {
          return el.value?.split("_")[0] == filterData.class_id;
        })
      : "";
  console.log("val", val);

  function filterAndSortStudents(students, onlyFullyPaid) {
    let filteredData = [...students];

    if (!onlyFullyPaid) {
      filteredData = filteredData.filter((student) => {
        const installment = student.paid_student_installments?.[0];
        return (
          installment &&
          installment.paid_installments === installment.max_installments &&
          installment.fee_balance === 0
        );
      });
    }

    filteredData.sort((a, b) => {
      const aInstallments =
        a.paid_student_installments?.[0]?.paid_installments || 0;
      const bInstallments =
        b.paid_student_installments?.[0]?.paid_installments || 0;
      return bInstallments - aInstallments;
    });

    return filteredData;
  }

  // ✅ useMemo to recalculate sortedAll when checked or p_list changes
  const sortedAll = useMemo(() => {
    return filterAndSortStudents(p_list, checked);
  }, [p_list, checked]);

  // console.log(filterAndSortStudents(p_list, checked));

  function extractStudentData(ocrText) {
    const lines = ocrText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const students = [];
    const regNoRegex = /(ST-\d{6})/;
    const obtainedMarksRegex = /\b20\s+50\s+(\d{1,3})\b/; // looks for "20 50 XX"

    for (let i = 0; i < lines.length; i++) {
      const regMatch = lines[i].match(regNoRegex);
      const marksMatch = lines[i].match(obtainedMarksRegex);

      if (regMatch && marksMatch) {
        const reg_no = regMatch[1];
        const obtained_marks = parseInt(marksMatch[1]);

        students.push({ reg_no, obtained_marks });
      }

      // Some lines may have reg_no and marks on different lines (e.g., reg on next line)
      if (!regMatch && i + 1 < lines.length) {
        const nextRegMatch = lines[i + 1].match(regNoRegex);
        const currentMarksMatch = lines[i].match(obtainedMarksRegex);

        if (nextRegMatch && currentMarksMatch) {
          const reg_no = nextRegMatch[1];
          const obtained_marks = parseInt(currentMarksMatch[1]);
          students.push({ reg_no, obtained_marks });
        }
      }
    }

    return students;
  }
  const ocrText = `# Reg No. Roll No Name Father Name Min Marks Max Marks Obtained Action
  ST- n N x
  1 ST-000834 Vivek Mr.Singh 20 50 34 =
  000834
  2 sr ST-000022  UZAIFA (MANGMENT) MOHD ARIF 20 50 34 <n
  000022
  3 oa S§T-000021 MOHD SAMIULLA KHAN MOHD YUSUF 20 50 23 <n
  4 sr ST-000020  MARIYAH KHAN MOHD YUSUF 20 50 45 <n
  000020
  ST- x
  5 ST-000019  ARHAN KHAN KALEEM 20 50 23 =
  000019
  6 Jo ST-000018  AREEBANOOR ANSARI ANSAR BABU 20 50 34 <n
  ST- x
  7 ST-000017  AMEERA FATIMA UWAIS KHAN 20 50 34 =
  000017
  8 Jin S§T-000016 MUHAMMAD ZUHAIB SHAH MOMEN 20 50 45 <n
  ST- x
  9 000015 ST-000015 SIMRAN SHARMA PAWAN KUMAR 20 50 45 =`;

  const students = extractStudentData(ocrText);
  const matches = useMediaQuery("(min-width:1220px)");
  return (
    <fieldset
      className="mb-4 border"
      style={{
        backgroundColor: "#fff",
        padding: "5px 20px 5px 20px",
        height: "80vh",
        width: "100%",
        borderRadius: "6px",
      }}
    >
      <legend
        style={{
          backgroundColor: "#fff",
          padding: "2px 6px",
          borderRadius: "4px",
          border: "1px solid #D8D8D8",
        }}
      >
        <b>For promotion</b>
      </legend>
      <div
        className="mb-2"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className="flex items-center">
          <b>Records ({p_list?.length})</b>
          <Checkbox
            className="ml-4"
            value={checked}
            onChange={(e) => {
              setchecked(e);
              setselected_list([]);
            }}
          >
            All students
          </Checkbox>
        </div>
        <Promotion_popup
          selected_list={selected_list}
          setselected_list={setselected_list}
          setdemotion_list={setdemotion_list}
          demotion_list={demotion_list}
          get_demotion_list={get_demotion_list}
          is_new_filter_created={is_new_filter_created}
          get_promotion_list={get_promotion_list}
          selected_class={val}
        />
      </div>
      {/* <table style={{ width: "100%" }}>
                <thead>
                    <tr
                        style={{ backgroundColor: "#696969", color: "#fff", border: "1px solid #696969" }}                    
                    >
                        <th style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "30px" }}>
                            <Checkbox
                                onClick={() => {
                                    if (selected_list.length > 0 && (selected_list.length == p_list.length)) {
                                        setselected_list([])
                                    }
                                    else {
                                        setselected_list(p_list)
                                    }
                                }}
                                checked={selected_list.length > 0 && (selected_list.length == p_list.length)} /></th>
                        <th>Reg No.</th>
                        <th>Name</th>
                        <th>Class/Sec</th>
                        <th>Dues</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        p_list?.length > 0 &&
                        p_list?.map((el) => {
                            const student = el.student;
                            const installments = el.paid_student_installments[0];
                            const paid = (installments.max_installments == installments.paid_installments) && (installments.fee_balance == 0);
                            return (
                                <tr style={{ border: "1px solid #696969", cursor: "pointer" }}
                                    onClick={() => {
                                        if (selected_list.includes(el)) {
                                            setselected_list(selected_list.filter((li) => {
                                                return li != el
                                            }))
                                        }
                                        else {
                                            setselected_list([el, ...selected_list])
                                        }
                                    }}
                                >
                                    <td style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "30px" }}>
                                        <Checkbox checked={selected_list.includes(el)} /></td>
                                    <td style={{ textAlign: "center" }}>{student.id + (student.scholar_no > 0 ? " (" + student.scholar_no + ")" : "")}</td>
                                    <td style={{ textAlign: "center" }}>{student.name}</td>
                                    <td style={{ textAlign: "center" }}>{el.class_name + "/" + el.section_name}</td>
                                    <td
                                        className={paid ? "" : 'hover:underline'}
                                        onClick={() => {
                                            if (!paid) {
                                                navigate("/student-fees", {
                                                    state: {
                                                        reg_no: el.s_reg_no
                                                    }
                                                })
                                            }
                                        }}
                                        style={{ textAlign: "center", fontWeight: "600", color: paid ? "green" : "orange" }}>{
                                            paid ? 'PAID' : 'DUE'
                                        }</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table> */}
      <div
        style={{
          width: "100%",
          height: "65vh",
          overflow: "auto",
          position: "relative",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead
            style={{
              position: "sticky",
              top: 0,
              // backgroundColor: "#696969",
              backgroundColor: "#F9FAFC",

              // color: "#fff",
              zIndex: 1,
            }}
          >
            <tr
              // className={matches ? "" : "text-[13px]"}
              style={{
                // backgroundColor: "#696969",
                backgroundColor: "#F9FAFC",

                // color: "#fff",
                // border: "1px solid #696969",
              }}
            >
              <th
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "30px",
                }}
              >
                <Checkbox
                  onClick={() => {
                    if (
                      selected_list.length > 0 &&
                      selected_list.length === sortedAll.length
                    ) {
                      setselected_list([]);
                    } else {
                      setselected_list(sortedAll);
                    }
                  }}
                  checked={
                    selected_list.length > 0 &&
                    selected_list.length === sortedAll.length
                  }
                />
              </th>
              {/* <th>Reg No.</th> */}
              <th className="text-left">Name</th>
              <th>Class/Sec</th>
              <th>Dues</th>
            </tr>
          </thead>
          <tbody>
            {sortedAll?.length > 0 &&
              sortedAll?.map((el) => {
                const student = el.student;
                const installments = el.paid_student_installments[0];
                const paid =
                  installments.max_installments ===
                    installments.paid_installments &&
                  installments.fee_balance === 0;
                return (
                  <tr
                    key={student.id}
                    className={matches ? "" : "text-[13px]"}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      if (selected_list.includes(el)) {
                        setselected_list(
                          selected_list.filter((li) => li !== el)
                        );
                      } else {
                        setselected_list([el, ...selected_list]);
                      }
                    }}
                  >
                    <td
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "35px",
                      }}
                    >
                      <Checkbox checked={selected_list.includes(el)} />
                    </td>
                    {/* <td style={{ textAlign: "center" }}>
                      {student.id +
                        (student.scholar_no > 0
                          ? ` (${student.scholar_no})`
                          : "")}
                    </td> */}
                    <td style={{ textAlign: "left" }}>
                      {student.name}
                      <br />
                      {student.id +
                        (student.scholar_no > 0
                          ? ` (${student.scholar_no})`
                          : "")}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {el.class_name + "/" + el.section_name}
                    </td>
                    <td
                      className={paid ? "" : "hover:underline"}
                      onClick={() => {
                        if (!paid) {
                          navigate("/student-fees", {
                            state: {
                              reg_no: el.s_reg_no,
                            },
                          });
                        }
                      }}
                      style={{
                        textAlign: "center",
                        fontWeight: "600",
                        color: paid ? "green" : "orange",
                      }}
                    >
                      {paid ? "PAID" : "DUE"}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </fieldset>
  );
};

export default Promotion_Box;
