// import React, { forwardRef } from "react";

// const Staff_Stats_PDF = forwardRef(({ data, date }, ref) => {
//     return (
//         <div ref={ref} style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
//             <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
//                 Staff Stats
//             </h2>
//             <p style={{ textAlign: "center", marginBottom: "10px" }}>
//                 Date: {date}
//             </p>

//             <table
//                 style={{
//                     width: "100%",
//                     borderCollapse: "collapse",
//                     textAlign: "center",
//                     fontSize: "13px",
//                 }}
//             >
//                 <thead>
//                     <tr style={{ backgroundColor: "#f1f1f1" }}>
//                         <th style={thStyle}>#</th>
//                         <th style={thStyle}>Department</th>
//                         <th style={thStyle}>Present</th>
//                         <th style={thStyle}>Absent</th>
//                         <th style={thStyle}>Total</th>
//                         <th style={thStyle}>Strength</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {data?.map((row, index) => {
//                         const absent = (row.total || 0) - (row.present || 0);
//                         return (
//                             <tr key={index}>
//                                 <td style={tdStyle}>{index + 1}</td>
//                                 <td style={tdStyle}>{row.department}</td>
//                                 <td style={tdStyle}>{row.present || 0}</td>
//                                 <td style={tdStyle}>{absent}</td>
//                                 <td style={tdStyle}>{row.total || 0}</td>
//                                 <td style={tdStyle}>
//                                     {row.total > 0
//                                         ? Math.round((row.present / row.total) * 100) + "%"
//                                         : "0%"}
//                                 </td>
//                             </tr>
//                         );
//                     })}
//                 </tbody>
//             </table>
//         </div>
//     );
// });

// const thStyle = {
//     border: "1px solid #ddd",
//     padding: "8px",
//     fontWeight: "bold",
// };

// const tdStyle = {
//     border: "1px solid #ddd",
//     padding: "6px",
// };

// export default Staff_Stats_PDF;


// import React, { forwardRef } from "react";
// import moment from "moment";

// const Staff_Stats_PDF = forwardRef(({ data, date }, ref) => {
//     // 🧮 Calculate Totals
//     const totalPresent = data.reduce((sum, row) => sum + (row.present || 0), 0);
//     const totalAbsent = data.reduce(
//         (sum, row) => sum + ((row.total || 0) - (row.present || 0)),
//         0
//     );
//     const totalStaff = data.reduce((sum, row) => sum + (row.total || 0), 0);
//     const overallStrength =
//         totalStaff > 0 ? ((totalPresent / totalStaff) * 100).toFixed(1) : 0;

//     // 🗓️ Format the date properly
//     const displayDate = date
//         ? moment(date).format("DD MMM YYYY")
//         : moment().format("DD MMM YYYY");

//     return (
//         <div ref={ref} style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
//             {/* Header */}
//             <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
//                 Staff Stats
//             </h2>

//             <p style={{ textAlign: "center", marginBottom: "10px", color: "#555" }}>
//                 Date: {displayDate}
//             </p>

//             <table
//                 style={{
//                     width: "100%",
//                     borderCollapse: "collapse",
//                     textAlign: "center",
//                     fontSize: "13px",
//                 }}
//             >
//                 <thead>
//                     <tr style={{ backgroundColor: "#f1f1f1" }}>
//                         <th style={thStyle}>#</th>
//                         <th style={thStyle}>Department</th>
//                         <th style={thStyle}>Present</th>
//                         <th style={thStyle}>Absent</th>
//                         <th style={thStyle}>Total</th>
//                         <th style={thStyle}>Strength (%)</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {data?.map((row, index) => {
//                         const present = row.present || 0;
//                         const total = row.total || 0;
//                         const absent = total - present;
//                         const strength =
//                             total > 0 ? ((present / total) * 100).toFixed(1) : 0;

//                         return (
//                             <tr key={index}>
//                                 <td style={tdStyle}>{index + 1}</td>
//                                 <td style={tdStyle}>{row.department}</td>
//                                 <td style={tdStyle}>{present}</td>
//                                 <td style={tdStyle}>{absent}</td>
//                                 <td style={tdStyle}>{total}</td>
//                                 <td style={tdStyle}>{strength}%</td>
//                             </tr>
//                         );
//                     })}

//                     {/* 🔹 Summary Row */}
//                     <tr style={{ backgroundColor: "#fafafa", fontWeight: "bold" }}>
//                         <td style={tdStyle}></td>
//                         <td style={tdStyle}>Total</td>
//                         <td style={tdStyle}>{totalPresent}</td>
//                         <td style={tdStyle}>{totalAbsent}</td>
//                         <td style={tdStyle}>{totalStaff}</td>
//                         <td style={tdStyle}>{overallStrength}%</td>
//                     </tr>
//                 </tbody>
//             </table>
//         </div>
//     );
// });

// const thStyle = {
//     border: "1px solid #ddd",
//     padding: "8px",
//     fontWeight: "bold",
// };

// const tdStyle = {
//     border: "1px solid #ddd",
//     padding: "6px",
// };

// export default Staff_Stats_PDF;


import React, { forwardRef } from "react";
import Header from "views/PDF/Header";
import Title from "views/PDF/Title";
import Footer from "views/PDF/Footer";
import "views/PDF/pdf_print.css";
import Content from "views/PDF/Content";
import { getFormattedDate } from "constants/app.constant";

const Staff_Stats_PDF = forwardRef(({ data, date }, ref) => {
    // 🧮 Calculate total summary
    const totalSummary = data?.reduce(
        (acc, item) => {
            const present = parseInt(item.present) || 0;
            const total = parseInt(item.total) || 0;
            const absent = total - present;
            const strength = total > 0 ? (present / total) * 100 : 0;

            acc.present += present;
            acc.absent += absent;
            acc.total += total;
            acc.totalStrength += strength;
            acc.count += 1;
            return acc;
        },
        { present: 0, absent: 0, total: 0, totalStrength: 0, count: 0 }
    );

    return (
        <div
            ref={ref}
            style={{
                width: "100%",
                backgroundColor: "#fff",
                minHeight: "100vh",
                position: "relative",
            }}
        >
            <Header img_ml={"5px"} div_pl={"90px"} />

            <table className="print-component" style={{ width: "100%" }}>
                <thead>
                    <tr>
                        <th>
                            <Title
                                subtitle={
                                    <div className="w-full flex justify-center items-center relative">
                                        <div className="absolute left-4 bottom-[9.5px]">
                                            Records ({data?.length})
                                        </div>
                                    </div>
                                }
                                title={
                                    <div className="text-center">
                                        <div>Staff Attendance</div>
                                        <div className="text-sm">
                                            as on {getFormattedDate(new Date(date))}
                                        </div>
                                    </div>
                                }
                                border_b_null={true}
                            />
                        </th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td>
                            <Content>
                                <div className="w-full">
                                    <table
                                        style={{
                                            width: "100%",
                                            marginTop: "5px",
                                        }}
                                    >
                                        <thead>
                                            <tr
                                                style={{
                                                    color: "#000",
                                                    borderTop: "1px dashed #000",
                                                    borderBottom: "1px dashed #000",
                                                }}
                                            >
                                                <th style={{ textAlign: "start", paddingLeft: "12px" }}>#</th>
                                                <th style={{ textAlign: "start", paddingLeft: "12px" }}>
                                                    Department
                                                </th>
                                                <th style={{ textAlign: "center" }}>Present</th>
                                                <th style={{ textAlign: "center" }}>Absent</th>
                                                <th style={{ textAlign: "end", paddingRight: "12px" }}>
                                                    Total
                                                </th>
                                                <th style={{ textAlign: "end", paddingRight: "12px" }}>
                                                    Strength
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {data?.map((row, index) => {
                                                const present = parseInt(row.present) || 0;
                                                const total = parseInt(row.total) || 0;
                                                const absent = total - present;
                                                const strength =
                                                    total > 0
                                                        ? ((present / total) * 100).toFixed(2)
                                                        : "0.00";
                                                return (
                                                    <tr key={index} style={{ color: "#000" }}>
                                                        <td style={{ textAlign: "start", padding: "4px 0 4px 12px" }}>
                                                            {index + 1}
                                                        </td>
                                                        <td style={{ textAlign: "start", padding: "4px 0 4px 12px" }}>
                                                            {row.department}
                                                        </td>
                                                        <td style={{ textAlign: "center", padding: "4px 0" }}>
                                                            {present}
                                                        </td>
                                                        <td style={{ textAlign: "center", padding: "4px 0" }}>
                                                            {absent}
                                                        </td>
                                                        <td style={{ textAlign: "end", padding: "4px 12px 4px 0" }}>
                                                            {total}
                                                        </td>
                                                        <td style={{ textAlign: "end", padding: "4px 12px 4px 0" }}>
                                                            {strength}%
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>

                                        <tfoot>
                                            <tr
                                                style={{
                                                    color: "#000",
                                                    borderTop: "1px dashed #000",
                                                    borderBottom: "1px dashed #000",
                                                    fontWeight: "bold",
                                                }}
                                            >
                                                <td
                                                    colSpan={2}
                                                    style={{
                                                        textAlign: "right",
                                                        padding: "8px 12px",
                                                    }}
                                                >
                                                    Total:
                                                </td>
                                                <td style={{ textAlign: "center" }}>
                                                    {totalSummary.present}
                                                </td>
                                                <td style={{ textAlign: "center" }}>
                                                    {totalSummary.absent}
                                                </td>
                                                <td
                                                    style={{
                                                        textAlign: "end",
                                                        paddingRight: "12px",
                                                    }}
                                                >
                                                    {totalSummary.total}
                                                </td>
                                                <td
                                                    style={{
                                                        textAlign: "end",
                                                        paddingRight: "12px",
                                                    }}
                                                >
                                                    {(
                                                        (totalSummary.present * 100) /
                                                        totalSummary.total
                                                    ).toFixed(2)}
                                                    %
                                                </td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </Content>
                        </td>
                    </tr>
                </tbody>
            </table>

            <div className="table-footer">
                <Footer top={true} />
            </div>
        </div>
    );
});

export default Staff_Stats_PDF;

