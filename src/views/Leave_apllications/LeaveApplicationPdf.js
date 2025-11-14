import React, { useEffect, useRef, useState } from "react";
import "views/PDF/pdf_print.css";
import Header from "views/PDF/Header";
import Content from "views/PDF/Content";
import Footer from "views/PDF/Footer";
import Title from "views/PDF/Title";
const LeaveApplicationPdf = ({ fee_arr, start_date, end_date, ref_p }) => {
    function getFormattedDate(date) {
        const options = {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        };

        const formatter = new Intl.DateTimeFormat("en-GB", options);
        const formattedDate = formatter.format(date);
        return formattedDate;
    }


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
                    <Header />
                    <table className="print-component" style={{ width: "100%" }}>
                        <thead>
                            <tr>
                                <th>
                                    <div>
                                        <Title
                                            title={"Leave Applications"}
                                        //   subtitle={
                                        //     "On dated " +
                                        //     FormatDateToDDMMYYYY(start_date) +
                                        //     " to " +
                                        //     FormatDateToDDMMYYYY(end_date)
                                        //   }
                                        />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <Content>
                                        <div id="content_div" className="w-full py-2 px-2">

                                            <table style={{ width: "100%" }}>
                                                <thead>
                                                    <tr style={{ backgroundColor: "#F9FAFC" }}>
                                                        <th
                                                            className="py-2"
                                                            style={{
                                                                textAlign: "end",
                                                                paddingRight: "10px",
                                                            }}
                                                        >
                                                            {"#"}
                                                        </th>
                                                        <th
                                                            style={{
                                                                textAlign: "start",
                                                                paddingRight: "0px",
                                                            }}
                                                        >
                                                            {"Reg/SR"}
                                                        </th>
                                                        <th
                                                            style={{
                                                                textAlign: "start",
                                                                paddingLeft: "20px",
                                                            }}
                                                        >
                                                            {"Name"}
                                                        </th>
                                                        <th
                                                            style={{
                                                                textAlign: "start",
                                                                paddingLeft: "20px",
                                                            }}
                                                        >
                                                            {"Class"}
                                                        </th>
                                                        <th
                                                            style={{
                                                                textAlign: "center",
                                                                paddingRight: "10px",
                                                            }}
                                                        >
                                                            {"Duration"}
                                                        </th>
                                                        <th
                                                            style={{
                                                                textAlign: "start",
                                                                paddingRight: "10px",
                                                            }}
                                                        >
                                                            {"From Date"}
                                                        </th>
                                                        <th
                                                            style={{
                                                                textAlign: "start",
                                                                paddingRight: "10px",
                                                            }}
                                                        >
                                                            {"Reason"}
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody className="border-b">
                                                    {fee_arr?.length > 0 &&
                                                        fee_arr?.map((el, index) => {
                                                            // console.log(el);
                                                            const row = el
                                                            const leave_from = new Date(row.leave_from).setHours(0, 0, 0, 0);
                                                            const leave_to = new Date(row.leave_to).setHours(0, 0, 0, 0);
                                                            const dur = (leave_to - leave_from) / (1000 * 60 * 60 * 24);
                                                            const Tooltip_test = row?.status == 1 ? "Approve" : row?.status == 2 ? "Reject" : "Pending"

                                                            return (
                                                                <tr
                                                                    key={index} // Add a key prop to each row
                                                                    className="border-b"
                                                                    style={{ color: "#000" }}
                                                                >
                                                                    <td
                                                                        className="py-2"
                                                                        style={{
                                                                            textAlign: "end",
                                                                            paddingRight: "10px",
                                                                        }}
                                                                    >
                                                                        {index + 1}
                                                                    </td>
                                                                    <td
                                                                        style={{
                                                                            textAlign: "start",
                                                                            paddingRight: "10px",
                                                                        }}
                                                                    >
                                                                        {el?.promotion_table?.student?.st_id}
                                                                    </td>
                                                                    <td
                                                                        style={{
                                                                            textAlign: "start",
                                                                            paddingLeft: "20px",
                                                                        }}
                                                                    >
                                                                        {el?.promotion_table?.student?.name}
                                                                    </td>

                                                                    <td
                                                                        style={{
                                                                            textAlign: "start",
                                                                            paddingLeft: "20px",
                                                                        }}
                                                                    >
                                                                        {/* {el.class_name} */}
                                                                        {el?.promotion_table?.class_name}{"/"}{el?.promotion_table?.section_name}

                                                                    </td>
                                                                    <td
                                                                        className="hover:underline"
                                                                        style={{
                                                                            textAlign: "center",
                                                                            paddingRight: "10px",
                                                                            cursor: "pointer",
                                                                        }}
                                                                    >
                                                                        {dur > 0 ? dur : 1}{" days"}
                                                                    </td>
                                                                    <td
                                                                        style={{
                                                                            textAlign: "start",
                                                                            paddingRight: "10px",
                                                                            width: "140px",
                                                                            overflowWrap: "break-word",
                                                                            wordBreak: "break-word",
                                                                        }}
                                                                    >
                                                                        {/* {el?.months} */}
                                                                        {getFormattedDate(new Date(el?.leave_from))}

                                                                    </td>

                                                                    <td
                                                                        style={{
                                                                            textAlign: "center",
                                                                            paddingRight: "10px",
                                                                        }}
                                                                    >
                                                                        {el?.leave_purpose}
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })}
                                                </tbody>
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

export default LeaveApplicationPdf;
