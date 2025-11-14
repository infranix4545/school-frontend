// import { Avatar, Card } from "components/ui";
// import React, { useMemo } from "react";
// import { HiOutlinePrinter, HiOutlineUser } from "react-icons/hi";

// const ExamReportTable = ({ data }) => {
//     // 1. Get all unique subjects
//     const subjects = useMemo(() => {
//         return Array.from(new Set(data.map(item => item.subject).filter(Boolean)));
//     }, [data]);

//     // 2. Get all unique exam names with weightage
//     const exams = useMemo(() => {
//         const examMap = new Map();
//         data.forEach(item => {
//             if (item.exam_name) {
//                 if (!examMap.has(item.exam_name)) {
//                     examMap.set(item.exam_name, item.weightage ?? 0); // default to 0 if null
//                 }
//             }
//         });
//         return Array.from(examMap.entries()); // [ [exam_name, weightage], ... ]
//     }, [data]);

//     // 3. Get subject-wise, exam-wise data including weighted %
//     const getSubjectData = (subject) => {
//         const subjectExamData = {};

//         exams.forEach(([exam, weightage]) => {
//             const entries = data.filter(item =>
//                 item.subject === subject &&
//                 item.exam_name === exam &&
//                 item.obtained_marks != null &&
//                 item.absent === false
//             );

//             const totalObtained = entries.reduce((sum, item) => sum + item.obtained_marks, 0);
//             const totalMax = entries.reduce((sum, item) => sum + item.max_marks, 0);
//             const count = entries.length;

//             const percent = totalMax > 0 ? ((totalObtained / totalMax) * 100) : 0;
//             const weighted = parseFloat(((percent * weightage) / 100).toFixed(2));

//             subjectExamData[exam] = {
//                 count,
//                 percent: percent.toFixed(2) + "%",
//                 weightedPercent: weighted.toFixed(2) + "%"
//             };
//         });

//         return subjectExamData;
//     };

//     // 4. Render rows
//     const renderRows = () => {
//         return subjects.map((subject, index) => {
//             const subjectData = getSubjectData(subject);

//             let totalWeighted = 0;

//             exams.forEach(([exam]) => {
//                 const weighted = parseFloat(subjectData[exam]?.weightedPercent || "0");
//                 totalWeighted += weighted;
//             });

//             const total = totalWeighted.toFixed(2) + "%";

//             return (
//                 <tr key={subject}>
//                     <td>{index + 1}</td>
//                     <td>{subject}</td>
//                     {exams.map(([exam]) => (
//                         <td key={exam}>
//                             ({subjectData[exam]?.weightedPercent || "0.00%"}) / {subjectData[exam]?.percent || "0.00%"}
//                         </td>
//                     ))}
//                     <td><b>{total}</b></td>
//                 </tr>
//             );
//         });
//     };

//     return (
//         <div>

//             <table
//                 border="1"
//                 cellPadding="8"
//                 cellSpacing="0"
//                 style={{ borderCollapse: "collapse", width: "100%", textAlign: "center" }}
//             >
//                 <thead>
//                     <tr>
//                         <th>#</th>
//                         <th>Subject</th>
//                         {exams.map(([exam, weightage]) => (
//                             <th key={exam}>
//                                 {exam}<br />
//                                 ({weightage != null ? weightage + "%" : "0%"})
//                             </th>
//                         ))}
//                         <th>Total</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {renderRows()}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default ExamReportTable;


import { useMediaQuery } from "@mui/material";
import { Avatar, Card } from "components/ui";
import React, { useMemo } from "react";
import { HiOutlinePrinter, HiOutlineUser } from "react-icons/hi";

const ExamReportTable = ({ data }) => {
    // 1. Get all unique subjects
    const subjects = useMemo(() => {
        return Array.from(new Set(data.map(item => item.subject).filter(Boolean)));
    }, [data]);

    // 2. Get all unique exam names with weightage
    const exams = useMemo(() => {
        const examMap = new Map();
        data.forEach(item => {
            if (item.exam_name) {
                if (!examMap.has(item.exam_name)) {
                    examMap.set(item.exam_name, item.weightage ?? 0); // default to 0 if null
                }
            }
        });
        return Array.from(examMap.entries()); // [ [exam_name, weightage], ... ]
    }, [data]);

    // 3. Get subject-wise, exam-wise data including weighted %
    const getSubjectData = (subject) => {
        const subjectExamData = {};

        exams.forEach(([exam, weightage]) => {
            const entries = data.filter(item =>
                item.subject === subject &&
                item.exam_name === exam &&
                item.obtained_marks != null &&
                item.absent === false
            );

            const totalObtained = entries.reduce((sum, item) => sum + item.obtained_marks, 0);
            const totalMax = entries.reduce((sum, item) => sum + item.max_marks, 0);
            const count = entries.length;

            const percent = totalMax > 0 ? ((totalObtained / totalMax) * 100) : 0;
            const weighted = parseFloat(((percent * weightage) / 100).toFixed(2));

            subjectExamData[exam] = {
                count,
                // percent: percent.toFixed(2) + "%",
                // weightedPercent: weighted.toFixed(2) + "%"
                percent: percent.toFixed(2),
                weightedPercent: weighted.toFixed(2)
            };
        });

        return subjectExamData;
    };

    // 4. Render rows
    // const renderRows = () => {
    //     return subjects.map((subject, index) => {
    //         const subjectData = getSubjectData(subject);

    //         let totalWeighted = 0;

    //         exams.forEach(([exam]) => {
    //             const weighted = parseFloat(subjectData[exam]?.weightedPercent || "0");
    //             totalWeighted += weighted;
    //         });

    //         const total = totalWeighted.toFixed(2) + "%";

    //         return (
    //             <tr key={subject}>
    //                 <td>{index + 1}</td>
    //                 <td>{subject}</td>
    //                 {exams.map(([exam]) => (
    //                     <td key={exam}>
    //                         ({subjectData[exam]?.weightedPercent || "0.00%"}) / {subjectData[exam]?.percent || "0.00%"}
    //                     </td>
    //                 ))}
    //                 <td><b>{total}</b></td>
    //             </tr>
    //         );
    //     });
    // };

    const uiMatches = useMediaQuery("(min-width:1152px)");

    const thStyle = {
        // padding: "10px",
        fontWeight: "600",
        border: "1px solid #E5E7EB",
        // whiteSpace: "nowrap",
    };

    const tdStyle = {
        // padding: "10px",
        border: "1px solid #E5E7EB",
    };

    const calculateColumnTotals = () => {
        const totals = {};

        exams.forEach(([exam]) => {
            let weightedSum = 0;
            let percentSum = 0;

            subjects.forEach((subject) => {
                const subjectData = getSubjectData(subject);

                const weighted = parseFloat(subjectData[exam]?.weightedPercent || "0");
                const percent = parseFloat(subjectData[exam]?.percent?.replace("%", "") || "0");

                weightedSum += weighted;
                percentSum += percent;
            });

            totals[exam] = {
                weighted: weightedSum.toFixed(2),
                percent: percentSum.toFixed(2),
            };
        });

        return totals;
    };

    // console.log("subjects",subjects);

    const renderRows = () => {
        const totals = calculateColumnTotals();

        const rows = subjects.map((subject, index) => {
            const subjectData = getSubjectData(subject);
            let totalWeighted = 0;

            exams.forEach(([exam]) => {
                const weighted = parseFloat(subjectData[exam]?.weightedPercent || "0");
                totalWeighted += weighted;
            });

            const total = totalWeighted.toFixed(2) + "%";

            return (
                <tr
                    key={subject}
                    style={{ borderBottom: "1px solid #E5E7EB" }}
                    className={`${uiMatches ? "" : "text-[12px]"}`}
                >
                    <td style={{ ...tdStyle, textAlign: "left", backgroundColor: "#F9FAFC" }}>{subject}</td>

                    {exams.map(([exam]) => (
                        <td key={exam} style={tdStyle}>
                            <div
                                style={{
                                    display: "flex",
                                    height: "100%",
                                }}
                            >
                                <div
                                    style={{
                                        flex: 1,
                                        padding: "4px 0",
                                        borderRight: "1px solid #D1D5DB",
                                    }}
                                >
                                    {subjectData[exam]?.weightedPercent?.replace("%", "") || "0"}
                                </div>
                                <div style={{ flex: 1, padding: "4px 0" }}>
                                    {subjectData[exam]?.percent || "90%"}
                                </div>
                            </div>
                        </td>
                    ))}

                    <td style={{ ...tdStyle, backgroundColor: "#F9FAFC" }}>
                        <b>{total}</b>
                    </td>
                </tr>
            );
        });

        // 🔽 Total Row (final row)
        const grandTotal = Object.values(totals).reduce(
            (acc, t) => acc + parseFloat(t.weighted),
            0
        );

        rows.push(
            <tr key="totals" style={{ fontWeight: "bold", backgroundColor: "#F9FAFC" }}>
                <td style={tdStyle}>Total</td>
                {exams.map(([exam]) => (
                    <td key={exam} style={tdStyle}>
                        <div
                            style={{
                                display: "flex",
                                height: "100%",
                            }}
                        >
                            <div
                                style={{
                                    flex: 1,
                                    padding: "4px 0",
                                    borderRight: "1px solid #D1D5DB",
                                }}
                            >
                                {totals[exam].weighted}
                            </div>
                            <div style={{ flex: 1, padding: "4px 0" }}>
                                {totals[exam].percent / subjects?.length}%
                            </div>
                        </div>
                    </td>
                ))}
                <td style={tdStyle}>
                    <b>{parseFloat(grandTotal / subjects?.length).toFixed(2)}%</b>
                </td>
            </tr>
        );

        return rows;
    };



    // const renderRows = () => {
    //     return subjects.map((subject, index) => {
    //         const subjectData = getSubjectData(subject);

    //         let totalWeighted = 0;

    //         exams.forEach(([exam]) => {
    //             const weighted = parseFloat(subjectData[exam]?.weightedPercent || "0");
    //             totalWeighted += weighted;
    //         });

    //         const total = totalWeighted.toFixed(2) + "%";

    //         return (
    //             <tr key={subject} style={{ borderBottom: "1px solid #E5E7EB" }} className={`${uiMatches ? "" : "text-[12px]"}`}>
    //                 {/* <td style={tdStyle}>{index + 1}</td> */}
    //                 <td style={tdStyle}>{subject}</td>
    //                 {exams.map(([exam]) => (
    //                     // <td key={exam} style={tdStyle}>
    //                     //   ({subjectData[exam]?.weightedPercent || "0.00%"}) /{" "}
    //                     //   {subjectData[exam]?.percent || "0.00%"}
    //                     // </td>
    //                     <td key={exam} style={tdStyle}>
    //                         <div
    //                             style={{
    //                                 display: "flex",
    //                                 height: "100%",
    //                                 // justifyContent: "center",
    //                                 // alignItems: "center",
    //                                 // border: "1px solid #E5E7EB",
    //                             }}
    //                         >
    //                             <div
    //                                 style={{
    //                                     flex: 1,
    //                                     padding: "4px 0",
    //                                     borderRight: "1px solid #D1D5DB",
    //                                 }}
    //                             >
    //                                 {subjectData[exam]?.weightedPercent?.replace("%", "") || "0"}
    //                             </div>
    //                             <div
    //                                 style={{
    //                                     flex: 1,
    //                                     padding: "4px 0",
    //                                 }}
    //                             >
    //                                 {/* {subjectData[exam]?.percent || "90%"} */}
    //                                 {subjectData[exam]?.percent || "90%"}
    //                             </div>
    //                         </div>
    //                     </td>



    //                 ))}
    //                 <td style={tdStyle}>
    //                     <b>{total}</b>
    //                 </td>
    //             </tr>
    //         );
    //     });
    // };




    return (
        <div>
            {/* <table
                border="1"
                cellPadding="8"
                cellSpacing="0"
                style={{ borderCollapse: "collapse", width: "100%", textAlign: "center", }}
            >
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Subject</th>
                        {exams.map(([exam, weightage]) => (
                            <th key={exam}>
                                {exam}<br />
                                ({weightage != null ? weightage + "%" : "0%"})
                            </th>
                        ))}
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {renderRows()}
                </tbody>
            </table>
             */}
            <table
                border="1"
                cellPadding="8"
                cellSpacing="0"
                style={{
                    borderCollapse: "collapse",
                    width: "100%",
                    textAlign: "center",
                    fontFamily: "sans-serif",
                    // fontSize: "13px",
                    color: "#374151",
                }}
            >
                <thead>
                    <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
                        {/* <th style={thStyle}>#</th> */}
                        <th style={{ ...thStyle, textAlign: "left" }}>Subject</th>
                        {exams.map(([exam, weightage], idx) => (
                            <th key={idx} style={thStyle}>
                                {exam} <br />
                                ({weightage != null ? weightage + "%" : "0%"})
                            </th>
                        ))}
                        <th style={thStyle}>Total  <br /><span className="text-center">(100%)</span></th>
                    </tr>
                </thead>
                <tbody>
                    {renderRows()}
                </tbody>
            </table>


        </div>
    );
};

export default ExamReportTable;