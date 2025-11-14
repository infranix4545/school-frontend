// import React from "react";
// import Header from "../../Header";
// import Title from "../../Title";
// import Footer from "../../Footer";
// import "../../pdf_print.css";
// import Content from "../../Content";
// import { useMediaQuery } from "@mui/material";
// const Student_Wise_Attendence_Comp = ({ orderedClassNames, attendanceDates, groupedStudents, ref_p }) => {
//     const parseAttendance = (summary) => {
//         const statusMap = {};
//         summary
//             .split(",")
//             .map((entry) => entry.trim())
//             .filter(Boolean)
//             .forEach((entry) => {
//                 const [date, , value] = entry.split(":");
//                 if (date) {
//                     statusMap[date] = value === "true" ? "P" : "A";
//                 }
//             });
//         return statusMap;
//     };
//     const uiMatches = useMediaQuery("(min-width:1152px)");

//     return (
//         <>
//             <div className="w-full hidden">
//                 <div
//                     ref={ref_p}
//                     style={{
//                         width: "100%",
//                         backgroundColor: "#fff",
//                         minHeight: "100vh",
//                         position: "relative",
//                     }}
//                 >
//                     <Header />
//                     <table className="print-component" style={{ width: "100%" }}>
//                         <thead>
//                             <tr>
//                                 <th>
//                                     <div>
//                                         <Title
//                                             title={"Student-wise Attendance"}

//                                         />
//                                     </div>
//                                 </th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             <tr>
//                                 <td>
//                                     <Content >
//                                         <div id="content_div" className="w-full py-2 px-2">
//                                             {orderedClassNames.map((className, index) => {
//                                                 const classStudents = groupedStudents[className];
//                                                 if (!classStudents) return null;

//                                                 return (
//                                                     <div key={className}
//                                                         className={
//                                                             " w-full " +
//                                                             (index > 0 ? "mt-4" : "") +
//                                                             (index != orderedClassNames.length - 1
//                                                                 ? " print_container"
//                                                                 : "")
//                                                         }
//                                                         style={{ color: "#000" }}>
//                                                         <h2 className="text-lg font-bold ">{className} Attendance</h2>
//                                                         <table className="w-full">
//                                                             <thead>
//                                                                 <tr style={{
//                                                                     color: "#000",
//                                                                     borderTop: "1px dashed #000",
//                                                                     borderBottom: "1px dashed #000",
//                                                                 }}>
//                                                                     <th>#</th>
//                                                                     <th>Reg No</th>
//                                                                     <th>Name</th>
//                                                                     {/* <th>Class</th> */}
//                                                                     {attendanceDates.map((date, idx) => (
//                                                                         <th key={idx}>{new Date(date).getDate()}</th>
//                                                                     ))}
//                                                                     <th>Attendance</th>
//                                                                 </tr>
//                                                             </thead>
//                                                             <tbody>
//                                                                 {classStudents.map((student, index) => {
//                                                                     // const attendance = parseAttendance(student.attendance_summary);
//                                                                     // const values = attendanceDates.map(date => attendance[date] || "A");
//                                                                     // const totalPresent = values.filter(val => val === "P").length;
//                                                                     // const totalDays = attendanceDates.length;
//                                                                     // const percent = ((totalPresent / totalDays) * 100).toFixed(2);
//                                                                     const attendance = parseAttendance(student.attendance_summary);
//                                                                     const values = attendanceDates.map(date => attendance[date] || "A");
//                                                                     const totalPresent = values.filter(val => val === "P").length;

//                                                                     const effectiveDays = attendanceDates.filter(date => {
//                                                                         const day = new Date(date).getDay(); // 0 = Sunday
//                                                                         const isSunday = day === 0;
//                                                                         const val = attendance[date] || "A";
//                                                                         const isHoliday = val === "H";
//                                                                         return !isSunday && !isHoliday;
//                                                                     }).length;

//                                                                     const percent = effectiveDays > 0 ? ((totalPresent / effectiveDays) * 100).toFixed(2) : "0.00";


//                                                                     return (
//                                                                         <tr key={student.stu_id} className={`h-[35px] ${uiMatches ? "" : "text-[10px]"}`}>
//                                                                             <td className="text-center">{index + 1}</td>
//                                                                             <td className="text-start">{student.regno}</td>
//                                                                             <td className="pl-2">{student.name}</td>
//                                                                             {/* <td className="text-start pl-2">{student.class}</td> */}
//                                                                             {values.map((val, idx) => {
//                                                                                 const date = attendanceDates[idx];
//                                                                                 const day = new Date(date).getDay();
//                                                                                 const isSunday = day === 0;
//                                                                                 const isHoliday = val === "H";
//                                                                                 const bgColorClass = isHoliday
//                                                                                     ? "bg-blue-100"
//                                                                                     : isSunday
//                                                                                         ? "bg-red-100"
//                                                                                         : idx % 2 === 0
//                                                                                             ? "bg-gray-100"
//                                                                                             : "bg-white";

//                                                                                 return (
//                                                                                     <td key={idx} className={`text-center ${val === "A" ? "font-bold" : ""} ${bgColorClass}`}>
//                                                                                         {val}
//                                                                                     </td>
//                                                                                 );
//                                                                             })}
//                                                                             <td className="text-center">{`${totalPresent.toString().padStart(2, "0")}/${effectiveDays.toString().padStart(2, "0")} - ${percent}%`}</td>
//                                                                         </tr>
//                                                                     );
//                                                                 })}
//                                                             </tbody>

//                                                             {/* 👇 Add footer here, INSIDE table */}
//                                                             <tfoot>
//                                                                 <tr className="font-semibold border">
//                                                                     <td colSpan={4} className="text-right pr-2"> </td>
//                                                                     {attendanceDates.map((date, idx) => {
//                                                                         let totalP = 0, totalA = 0, totalS = 0, totalH = 0;

//                                                                         classStudents.forEach(student => {
//                                                                             const summary = parseAttendance(student.attendance_summary);
//                                                                             const val = summary[date] || "A";
//                                                                             if (val === "P") totalP++;
//                                                                             else if (val === "A") totalA++;
//                                                                             else if (val === "S") totalS++;
//                                                                             else if (val === "H") totalH++;
//                                                                         });

//                                                                         return (
//                                                                             <td key={idx} className="border-r border-gray-300 text-center">
//                                                                                 {`${totalP}`}
//                                                                             </td>
//                                                                         );
//                                                                     })}
//                                                                     <td>{ }</td>
//                                                                 </tr>
//                                                             </tfoot>
//                                                         </table>


//                                                     </div>
//                                                 );
//                                             })}
//                                         </div>
//                                     </Content>
//                                 </td>
//                             </tr>
//                         </tbody>
//                     </table>

//                     <div className="table-footer">
//                         <Footer top={true} />
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default Student_Wise_Attendence_Comp;


import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { useMediaQuery } from "@mui/material";
// const Student_Wise_Attendence_Comp = ({
//   orderedClassNames,
//   attendanceDates,
//   groupedStudents,
//   ref_p,
// }) => {
//   const parseAttendance = (summary) => {
//     const statusMap = {};
//     summary
//       .split(",")
//       .map((entry) => entry.trim())
//       .filter(Boolean)
//       .forEach((entry) => {
//         const [date, , value] = entry.split(":");
//         if (date) {
//           statusMap[date] = value === "true" ? "P" : "A";
//         }
//       });
//     return statusMap;
//   };
//   const uiMatches = useMediaQuery("(min-width:1152px)");

//   // ✅ format dates for subtitle
//   const formatDate = (dateStr) => {
//     const date = new Date(dateStr);
//     return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
//   };

//   const subtitleText =
//     attendanceDates.length > 0
//       ? `(${formatDate(attendanceDates[0])} - ${formatDate(
//         attendanceDates[attendanceDates.length - 1]
//       )})`
//       : "";

//   return (
//     <>
//       <div className="w-full hidden">
//         <div
//           ref={ref_p}
//           style={{
//             width: "100%",
//             backgroundColor: "#fff",
//             minHeight: "100vh",
//             position: "relative",
//           }}
//         >
//           <div className="print-header">
//             <Header />
//           </div>
//           <table className="print-component" style={{ width: "100%" }}>
//             <thead>
//               <tr>
//                 <th>
//                   <div>
//                     <Title title={"Student-wise Attendance"} dateRange={subtitleText} />
//                   </div>
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>
//                   <Content>
//                     <div id="content_div" className="w-full px-2">
//                       {orderedClassNames.map((className, index) => {
//                         const classStudents = groupedStudents[className];
//                         if (!classStudents) return null;

//                         return (
//                           <div
//                             key={className}
//                             className={
//                               " w-full print-page" +
//                               (index > 0 ? "mt-4 page-break" : "") +
//                               (index != orderedClassNames.length - 1
//                                 ? " print_container"
//                                 : "")
//                             }
//                             style={{ color: "#000" }}
//                           >
//                             <h2 className="text-lg font-bold">
//                               {className} Attendance
//                             </h2>
//                             <table className="w-full">
//                               <thead>
//                                 <tr
//                                   style={{
//                                     color: "#000",
//                                     borderTop: "1px dashed #000",
//                                     borderBottom: "1px dashed #000",
//                                   }}
//                                 >
//                                   <th>#</th>
//                                   <th>Reg No</th>
//                                   <th>Name</th>
//                                   {/* <th>Class</th> */}
//                                   {attendanceDates.map((date, idx) => (
//                                     <th key={idx}>
//                                       {new Date(date).getDate()}
//                                     </th>
//                                   ))}
//                                   <th>Attendance</th>
//                                 </tr>
//                               </thead>
//                               <tbody>
//                                 {classStudents.map((student, index) => {
//                                   const attendance = parseAttendance(
//                                     student.attendance_summary
//                                   );
//                                   const values = attendanceDates.map(
//                                     (date) => attendance[date] || "A"
//                                   );
//                                   const totalPresent = values.filter(
//                                     (val) => val === "P"
//                                   ).length;

//                                   const effectiveDays = attendanceDates.filter(
//                                     (date) => {
//                                       const day = new Date(date).getDay(); // 0 = Sunday
//                                       const isSunday = day === 0;
//                                       const val = attendance[date] || "A";
//                                       const isHoliday = val === "H";
//                                       return !isSunday && !isHoliday;
//                                     }
//                                   ).length;

//                                   const percent =
//                                     effectiveDays > 0
//                                       ? (
//                                         (totalPresent / effectiveDays) *
//                                         100
//                                       ).toFixed(2)
//                                       : "0.00";

//                                   return (
//                                     <tr
//                                       key={student.stu_id}
//                                       className={`h-[35px] ${uiMatches ? "" : "text-[10px]"
//                                         }`}
//                                     >
//                                       <td className="text-center">
//                                         {index + 1}
//                                       </td>
//                                       <td className="text-start">
//                                         {student.regno}
//                                       </td>
//                                       <td className="pl-2">{student.name}</td>
//                                       {/* <td className="text-start pl-2">{student.class}</td> */}
//                                       {values.map((val, idx) => {
//                                         const date = attendanceDates[idx];
//                                         const day = new Date(date).getDay();
//                                         const isSunday = day === 0;
//                                         const isHoliday = val === "H";
//                                         const bgColorClass = isHoliday
//                                           ? "bg-blue-100"
//                                           : isSunday
//                                             ? "bg-red-100"
//                                             : idx % 2 === 0
//                                               ? "bg-gray-100"
//                                               : "bg-white";

//                                         return (
//                                           <td
//                                             key={idx}
//                                             className={`text-center ${val === "A" ? "font-bold" : ""
//                                               } ${bgColorClass}`}
//                                           >
//                                             {val}
//                                           </td>
//                                         );
//                                       })}
//                                       <td className="text-center">{`${totalPresent
//                                         .toString()
//                                         .padStart(2, "0")}/${effectiveDays
//                                           .toString()
//                                           .padStart(2, "0")} - ${percent}%`}</td>
//                                     </tr>
//                                   );
//                                 })}
//                               </tbody>

//                               {/* 👇 Add footer here, INSIDE table */}
//                               <tbody>
//                                 <tr className="font-semibold border">
//                                   <td
//                                     colSpan={2}
//                                     className="text-right pr-2"
//                                   ></td>
//                                   <td colSpan={1} className="text-center pr-2">
//                                     Total
//                                   </td>
//                                   {attendanceDates.map((date, idx) => {
//                                     let totalP = 0,
//                                       totalA = 0,
//                                       totalS = 0,
//                                       totalH = 0;

//                                     classStudents.forEach((student) => {
//                                       const summary = parseAttendance(
//                                         student.attendance_summary
//                                       );
//                                       const val = summary[date] || "A";
//                                       if (val === "P") totalP++;
//                                       else if (val === "A") totalA++;
//                                       else if (val === "S") totalS++;
//                                       else if (val === "H") totalH++;
//                                     });

//                                     return (
//                                       <td
//                                         key={idx}
//                                         className="border-l border-r border-gray-300 text-center"
//                                       >
//                                         {`${totalP}`}
//                                       </td>
//                                     );
//                                   })}
//                                   <td className="text-center">
//                                     {(() => {
//                                       let totalPercentage = 0;
//                                       let count = 0;

//                                       classStudents.forEach((student) => {
//                                         const attendance = parseAttendance(
//                                           student.attendance_summary
//                                         );
//                                         const values = attendanceDates.map(
//                                           (date) => attendance[date] || "A"
//                                         );
//                                         const totalPresent = values.filter(
//                                           (val) => val === "P"
//                                         ).length;

//                                         const effectiveDays =
//                                           attendanceDates.filter((date) => {
//                                             const day = new Date(date).getDay();
//                                             const isSunday = day === 0;
//                                             const val = attendance[date] || "A";
//                                             const isHoliday = val === "H";
//                                             return !isSunday && !isHoliday;
//                                           }).length;

//                                         if (effectiveDays > 0) {
//                                           const percent =
//                                             (totalPresent / effectiveDays) *
//                                             100;
//                                           totalPercentage += percent;
//                                           count++;
//                                         }
//                                       });

//                                       const avgPercentage =
//                                         count > 0
//                                           ? (totalPercentage / count).toFixed(2)
//                                           : "0.00";
//                                       return `${avgPercentage}%`;
//                                     })()}
//                                   </td>
//                                 </tr>
//                               </tbody>
//                             </table>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </Content>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//           <Footer top={true} />
//         </div>
//       </div>
//     </>
//   );
// };
const Student_Wise_Attendence_Comp = ({
  orderedClassNames,
  attendanceDates,
  groupedStudents,
  ref_p,
}) => {
  const parseAttendance = (summary) => {
    const statusMap = {};
    summary
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean)
      .forEach((entry) => {
        const [date, , value] = entry.split(":");
        if (date) {
          statusMap[date] = value === "true" ? "P" : "A";
        }
      });
    return statusMap;
  };

  const uiMatches = useMediaQuery("(min-width:1152px)");
  const STUDENTS_PER_PAGE = 35;

  // Helper function to chunk students into pages
  const chunkStudents = (students, chunkSize) => {
    const chunks = [];
    for (let i = 0; i < students.length; i += chunkSize) {
      chunks.push(students.slice(i, i + chunkSize));
    }
    return chunks;
  };

  // ✅ format dates for subtitle
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  };

  const subtitleText =
    attendanceDates.length > 0
      ? `(${formatDate(attendanceDates[0])} - ${formatDate(
        attendanceDates[attendanceDates.length - 1]
      )})`
      : "";

  return (
    <>
      <div className="w-full hidden">
        <div
          ref={ref_p}
          style={{
            width: "100%",
            backgroundColor: "#fff",
            minHeight: "100vh",
            position: "relative",
          }}
        >
          <div className="print-header">
            <Header />
          </div>
          <table className="print-component" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>
                  <div>
                    <Title title={"Student-wise Attendance"} dateRange={subtitleText} />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Content>
                    <div id="content_div" className="w-full px-2">
                      {orderedClassNames.map((className, classIndex) => {
                        const classStudents = groupedStudents[className];
                        if (!classStudents) return null;

                        // Split students into pages of 35
                        const studentPages = chunkStudents(classStudents, STUDENTS_PER_PAGE);

                        return studentPages.map((studentsInPage, pageIndex) => (
                          <div
                            key={`${className}-page-${pageIndex}`}
                            className={
                              " w-full print-page" +
                              (classIndex > 0 || pageIndex > 0 ? " mt-4 page-break" : "") +
                              " print_container"
                            }
                            style={{ color: "#000" }}
                          >
                            <h2 className="text-lg font-bold">
                              {className} Attendance
                              {studentPages.length > 1 && (
                                <span className="text-sm font-normal ml-2">
                                  (Page {pageIndex + 1} of {studentPages.length})
                                </span>
                              )}
                            </h2>
                            <table className="w-full">
                              <thead>
                                <tr
                                  style={{
                                    color: "#000",
                                    borderTop: "1px dashed #000",
                                    borderBottom: "1px dashed #000",
                                  }}
                                >
                                  <th>#</th>
                                  <th>Reg No</th>
                                  <th>Name</th>
                                  {attendanceDates.map((date, idx) => (
                                    <th key={idx}>
                                      {new Date(date).getDate()}
                                    </th>
                                  ))}
                                  <th>Attendance</th>
                                </tr>
                              </thead>
                              <tbody>
                                {studentsInPage.map((student, index) => {
                                  // Calculate the actual student number across all pages
                                  const actualIndex = (pageIndex * STUDENTS_PER_PAGE) + index;

                                  const attendance = parseAttendance(
                                    student.attendance_summary
                                  );
                                  const values = attendanceDates.map(
                                    (date) => attendance[date] || "A"
                                  );
                                  const totalPresent = values.filter(
                                    (val) => val === "P"
                                  ).length;

                                  const effectiveDays = attendanceDates.filter(
                                    (date) => {
                                      const day = new Date(date).getDay(); // 0 = Sunday
                                      const isSunday = day === 0;
                                      const val = attendance[date] || "A";
                                      const isHoliday = val === "H";
                                      return !isSunday && !isHoliday;
                                    }
                                  ).length;

                                  const percent =
                                    effectiveDays > 0
                                      ? (
                                        (totalPresent / effectiveDays) *
                                        100
                                      ).toFixed(2)
                                      : "0.00";

                                  return (
                                    <tr key={student.stu_id} className={`${uiMatches ? "" : "text-[10px]"}`}>
                                      <td className="text-center">
                                        <div className="h-[29px] flex items-center justify-center">{actualIndex + 1}</div>
                                      </td>

                                      <td className="text-start">
                                        <div className="h-[29px] flex items-center">{student.regno}</div>
                                      </td>

                                      <td className="pl-2">
                                        <div className="h-[29px] flex items-center">{student.name}</div>
                                      </td>

                                      {values.map((val, idx) => {
                                        const date = attendanceDates[idx]; const day = new Date(date).getDay(); const isSunday = day === 0; const isHoliday = val === "H"; const bgColorClass = isHoliday ? "bg-blue-100" : isSunday ? "bg-red-100" : idx % 2 === 0 ? "bg-gray-100" : "bg-white";
                                        return (
                                          <td key={idx}
                                            className={`text-center ${val === "A" ? "font-bold" : ""} ${bgColorClass}`}>
                                            <div className="h-[29px] flex items-center px-1 justify-center overflow-hidden whitespace-nowrap">
                                              {val}
                                            </div>
                                          </td>
                                        )
                                      })}
                                      <td className="text-center">
                                        <div className="h-[29px] flex items-center justify-center">
                                          {`${totalPresent.toString().padStart(2, "0")}/${effectiveDays
                                            .toString()
                                            .padStart(2, "0")} - ${percent}%`}
                                        </div>
                                      </td>
                                    </tr>

                                  );
                                })}
                              </tbody>

                              {/* Footer only on the last page of each class */}
                              {pageIndex === studentPages.length - 1 && (
                                <tbody>
                                  <tr className="font-semibold border">
                                    <td
                                      colSpan={2}
                                      className="text-right pr-2"
                                    ></td>
                                    <td colSpan={1} className="text-center pr-2">
                                      Total
                                    </td>
                                    {attendanceDates.map((date, idx) => {
                                      let totalP = 0,
                                        totalA = 0,
                                        totalS = 0,
                                        totalH = 0;

                                      // Calculate totals for ALL students in the class, not just current page
                                      classStudents.forEach((student) => {
                                        const summary = parseAttendance(
                                          student.attendance_summary
                                        );
                                        const val = summary[date] || "A";
                                        if (val === "P") totalP++;
                                        else if (val === "A") totalA++;
                                        else if (val === "S") totalS++;
                                        else if (val === "H") totalH++;
                                      });

                                      return (
                                        <td
                                          key={idx}
                                          className="border-l border-r border-gray-300 text-center"
                                        >
                                          {`${totalP}`}
                                        </td>
                                      );
                                    })}
                                    <td className="text-center">
                                      {(() => {
                                        let totalPercentage = 0;
                                        let count = 0;

                                        // Calculate average for ALL students in the class
                                        classStudents.forEach((student) => {
                                          const attendance = parseAttendance(
                                            student.attendance_summary
                                          );
                                          const values = attendanceDates.map(
                                            (date) => attendance[date] || "A"
                                          );
                                          const totalPresent = values.filter(
                                            (val) => val === "P"
                                          ).length;

                                          const effectiveDays =
                                            attendanceDates.filter((date) => {
                                              const day = new Date(date).getDay();
                                              const isSunday = day === 0;
                                              const val = attendance[date] || "A";
                                              const isHoliday = val === "H";
                                              return !isSunday && !isHoliday;
                                            }).length;

                                          if (effectiveDays > 0) {
                                            const percent =
                                              (totalPresent / effectiveDays) *
                                              100;
                                            totalPercentage += percent;
                                            count++;
                                          }
                                        });

                                        const avgPercentage =
                                          count > 0
                                            ? (totalPercentage / count).toFixed(2)
                                            : "0.00";
                                        return `${avgPercentage}%`;
                                      })()}
                                    </td>
                                  </tr>
                                </tbody>
                              )}
                            </table>
                          </div>
                        ));
                      })}
                    </div>
                  </Content>
                </td>
              </tr>
            </tbody>
          </table>
          <Footer top={true} />
        </div>
      </div >
    </>
  );
};
export default Student_Wise_Attendence_Comp;
