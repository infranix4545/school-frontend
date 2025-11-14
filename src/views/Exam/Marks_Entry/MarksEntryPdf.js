import { Table } from "components/ui";
import TBody from "components/ui/Table/TBody";
import Td from "components/ui/Table/Td";
import Th from "components/ui/Table/Th";
import THead from "components/ui/Table/THead";
import Tr from "components/ui/Table/Tr";
import React, { forwardRef } from 'react';

const MarksEntryPdf = forwardRef((props, ref) => {

    const { st_marks_arr, selected_exam_obj } = props
    const tdStyle = {
        // border: "1px solid gray",
        padding: "4px",
        textAlign: "center",
        fontSize: "16px",
        fontWeight: "700",
        border: "none",
    };

    return (
        <div
            ref={ref}
            style={{
                width: "100%",
                backgroundColor: "#fff",
                minHeight: "100vh",
                padding: "20px",
                fontFamily: "Arial, sans-serif",
                color: "gray",
            }}
        >
            {/* Center Heading */}
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <h2 style={{ fontSize: "28px", fontWeight: "bold", textTransform: "uppercase", margin: 0 }}>
                    Marks Register
                </h2>
            </div>

            {/* Info Row Styled as Table */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "10px",
                    marginBottom: "20px",
                    border: "1px solid #000",
                    padding: "10px",
                    fontSize: "16px",
                    fontWeight: 600,
                }}
            >
                <div><strong>Class:</strong> XA</div>
                <div><strong>Subject:</strong> Mathematics</div>
                <div><strong>Exam Date:</strong> 01/05/2025</div>
                <div><strong>Exam Name:</strong> Mid-Term</div>
            </div>

            {/* Table */}
                <table style={{ width: "100%"}}>
                    <thead>
                        <tr>
                            {["#", "Reg No", "Roll No.", "Name", "Father", "Min", "Max", "Obtain"].map((head, idx) => (
                                <th
                                    key={idx}
                                    style={{
                                        // border: "1px solid #000",
                                        padding: "8px",
                                        textAlign: "center",
                                        backgroundColor: "#f2f2f2",
                                        fontSize: "14px",
                                    }}
                                >
                                    {head}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {st_marks_arr?.map((item, index) => (
                            <tr key={index}>
                                <td style={tdStyle}>{index + 1}</td>
                                <td style={tdStyle}>{item?.student?.st_id}</td>
                                <td style={tdStyle}>{index + 1}</td>
                                <td style={tdStyle}>{item?.student?.name}</td>
                                <td style={tdStyle}>{item?.student?.father_name}</td>
                                <td style={tdStyle}>{selected_exam_obj?.min_marks}</td>
                                <td style={tdStyle}>{selected_exam_obj?.max_marks}</td>
                                <td style={tdStyle}>
                                    <input
                                        type="text"
                                        value={Math.floor(Math.random() * (100 - 35 + 1)) + 35} // Random marks between 35 and 100
                                        readOnly
                                        style={{
                                            // border: "1px solid gray",
                                            width: "60px",
                                            height: "28px",
                                            fontSize: "16px",
                                            textAlign: "center",
                                            fontFamily: "monospace",
                                            // backgroundColor: "#f9f9f9",
                                        }}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            {/* Optional Footer for Signatures */}
            <div style={{ marginTop: "60px", display: "flex", justifyContent: "space-between" }}>
                <div style={{ textAlign: "center" }}>
                    ______________________<br />
                    <strong>Teacher's Signature</strong>
                </div>
                <div style={{ textAlign: "center" }}>
                    ______________________<br />
                    <strong>Principal's Signature</strong>
                </div>
            </div>
        </div>


    );
});

export default MarksEntryPdf