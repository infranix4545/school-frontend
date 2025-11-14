
import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { useMediaQuery } from "@mui/material";


const Class_month_wise_attendance_comp = ({ ref_p, data }) => {
    const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
    const uiMatches = useMediaQuery("(min-width:1152px)");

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
                                            title={"Student-wise Attendance"}

                                        />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <Content >
                                        <div id="content_div" className="w-full py-2 px-2">
                                            <table className="min-w-full">
                                                <thead>
                                                    <tr
                                                        className={`font-semibold ${uiMatches ? "" : "text-[11px]"}`}
                                                        style={{
                                                            width: "100%",
                                                            tableLayout: "fixed",
                                                            color: "#000",
                                                            borderTop: "1px dashed black",
                                                            borderBottom: "1px dashed black",
                                                        }}
                                                    >
                                                        <th>#</th>
                                                        <th className="  text-left">Class</th>
                                                        {months.map((month) => (
                                                            <th key={month} className="px-4 text-[12px] py-2 text-center">
                                                                {month}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>

                                                <tbody
                                                    style={{
                                                        overflowY: "auto",
                                                        width: "100%",
                                                    }}

                                                >
                                                    {Object.entries(data)?.map(([className, row], index) => (
                                                        <tr key={className} className="hover:bg-gray-50 text-black">
                                                            <td className="text-center">{index + 1}</td>
                                                            <td className="  text-[11px] font-medium">{className}</td>
                                                            {months.map((month, index) => {


                                                                return (
                                                                    <>
                                                                        <td key={month} className={`px-1 text-[12px] py-1 text-center`}>
                                                                            {row[month] !== null && row[month] !== undefined
                                                                                ? row[month]
                                                                                : "-"}
                                                                        </td>
                                                                    </>
                                                                )
                                                            })}
                                                        </tr>
                                                    ))}
                                                </tbody>

                                                <tfoot
                                                    style={{

                                                        color: "#000",
                                                        borderTop: "1px dashed black",
                                                        borderBottom: "1px dashed black",
                                                    }}
                                                >
                                                    <tr className="font-semibold  text-black border-t border-dashed border-black">
                                                        <td className="px-4 py-2 text-left">Average</td>
                                                        {months.map((month) => {
                                                            let total = 0;
                                                            let count = 0;

                                                            Object.values(data).forEach((row) => {
                                                                if (row[month] !== null && row[month] !== undefined) {
                                                                    total += Number(row[month]);
                                                                    count += 1;
                                                                }
                                                            });

                                                            const average = count ? (total / count).toFixed(2) : "-";

                                                            return (
                                                                <td key={month} className="px-4 py-2 text-center">
                                                                    {average !== "-" ? average : "-"}
                                                                </td>
                                                            );
                                                        })}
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

export default Class_month_wise_attendance_comp;