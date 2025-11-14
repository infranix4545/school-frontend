import React, { useEffect, useRef, useState } from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { getFormattedDate } from "constants/app.constant";

const Class_wise_attendance_comp = ({
    ref_p,
    data
}) => {

    const totalSummary = data?.reduce(
        (acc, item) => {
            acc.present += parseInt(item.present) || 0;
            acc.absent += parseInt(item.absent) || 0;
            acc.total += parseInt(item.total) || 0;
            acc.totalStrength += parseFloat(item.strength || 0);
            acc.count += 1;
            return acc;
        },
        { present: 0, absent: 0, total: 0, totalStrength: 0, count: 0 }
    );
    console.log(data[0]?.date);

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
                    <Header img_ml={"5px"} div_pl={"90px"} />
                    <table className="print-component" style={{ width: "100%" }}>
                        <thead>
                            <tr>
                                <th>
                                    <div>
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
                                                    <div>Class Attendance</div>
                                                    <div className="text-sm">
                                                        as on {getFormattedDate(new Date(data[0]?.date))}
                                                    </div>
                                                </div>
                                            }
                                            border_b_null={true}
                                        />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <Content>
                                        <div className="w-full">
                                            <table style={{ width: "100%", marginTop: "5px" }}>
                                                <thead>
                                                    <tr
                                                        style={{
                                                            color: "#000",
                                                            borderTop: "1px dashed #000",
                                                            borderBottom: "1px dashed #000",
                                                        }}
                                                    >
                                                        <th
                                                            style={{
                                                                textAlign: "start",
                                                                paddingLeft: "12px",
                                                            }}
                                                        >
                                                            #
                                                        </th>
                                                        {/* <th style={{ textAlign: "start", paddingLeft: "12px" }}>Date</th> */}
                                                        <th
                                                            style={{
                                                                textAlign: "start",
                                                                paddingLeft: "12px",
                                                            }}
                                                        >
                                                            Class
                                                        </th>
                                                        <th style={{ textAlign: "center" }}>Present</th>
                                                        <th style={{ textAlign: "center" }}>Absent</th>
                                                        <th
                                                            style={{ textAlign: "end", paddingRight: "12px" }}
                                                        >
                                                            Total
                                                        </th>
                                                        <th
                                                            style={{ textAlign: "end", paddingRight: "12px" }}
                                                        >
                                                            Strength
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {data?.length > 0 &&
                                                        data.map((li, index) => (
                                                            <tr key={index} style={{ color: "#000" }}>
                                                                <td
                                                                    style={{
                                                                        textAlign: "start",
                                                                        // paddingLeft: "12px",
                                                                        padding: "4px 0 4px 12px",
                                                                    }}
                                                                >
                                                                    {index + 1}
                                                                </td>
                                                                {/* <td style={{ textAlign: "start", paddingLeft: "12px" }}>{li.date}</td> */}
                                                                <td
                                                                    style={{
                                                                        textAlign: "start",
                                                                        // paddingLeft: "12px",
                                                                        padding: "4px 0 4px 12px",
                                                                    }}
                                                                >
                                                                    {li.class_section}
                                                                </td>
                                                                <td
                                                                    style={{
                                                                        textAlign: "center",
                                                                        padding: "4px 0",
                                                                    }}
                                                                >
                                                                    {li.present}
                                                                </td>
                                                                <td
                                                                    style={{
                                                                        textAlign: "center",
                                                                        padding: "4px 0",
                                                                    }}
                                                                >
                                                                    {li.absent}
                                                                </td>
                                                                <td
                                                                    style={{
                                                                        textAlign: "end",
                                                                        // paddingRight: "12px",
                                                                        padding: "4px 12px 4px 0",
                                                                    }}
                                                                >
                                                                    {li.total}
                                                                </td>
                                                                <td
                                                                    style={{
                                                                        textAlign: "end",
                                                                        // paddingRight: "12px",
                                                                        padding: "4px 12px 4px 0",
                                                                    }}
                                                                >
                                                                    {li.strength}
                                                                </td>
                                                            </tr>
                                                        ))}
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
                                                            style={{ textAlign: "end", paddingRight: "12px" }}
                                                        >
                                                            {totalSummary.total}
                                                        </td>
                                                        <td
                                                            style={{ textAlign: "end", paddingRight: "12px" }}
                                                        >
                                                            {/* {totalSummary.totalStrength} */}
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
            </div>
        </>
    );
};

export default Class_wise_attendance_comp;
