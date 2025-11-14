import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";

const Bus_report_comp = ({ fee_arr, ref_p }) => {
    const splitTransportData = (data) => {
        let result = [];
        if (data.length <= 35) {
            result.push(data); // First page only
        } else {
            result.push(data.slice(0, 35)); // First page
            for (let i = 35; i < data.length; i += 40) {
                result.push(data.slice(i, i + 40)); // Next pages
            }
        }
        return result;
    };
    const paginatedData = splitTransportData(fee_arr);


    return (
        <>
            <div className="w-full hidden">
                <div
                    ref={ref_p}
                    className="w-full "
                    style={{
                        width: "100%",
                        backgroundColor: "#fff",
                        minHeight: "100%", // avoid 100vh
                        position: "relative",
                    }}
                >

                    <Header />
                    <div className="print-component-container">
                        {paginatedData.map((pageData, pageIndex) => {
                            const isLastPage = pageIndex === paginatedData.length - 1;
                            const globalIndexOffset = paginatedData
                                .slice(0, pageIndex)
                                .reduce((acc, curr) => acc + curr.length, 0);

                            return (
                                <div
                                    key={pageIndex}
                                    className="print-page"
                                    style={{
                                        minHeight: "100%",
                                        backgroundColor: "#fff",
                                    }}
                                >

                                    <table className="print-component" style={{ width: "100%" }}>
                                        <thead>
                                            <tr>
                                                <th>
                                                    <Title title={`Bus Report`} />
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <Content orientation="landscape">
                                                        <div className="w-full ">
                                                            <table style={{ width: "100%" }}>
                                                                <thead>
                                                                    <tr
                                                                        style={{
                                                                            borderTop: "1px dashed #000",
                                                                            borderBottom: "1px dashed #000",
                                                                            color: "#000",
                                                                        }}
                                                                    >
                                                                        <th style={{ textAlign: "end", paddingRight: "10px" }}>#</th>
                                                                        <th style={{ textAlign: "start", paddingRight: "0px" }}>Vehicle</th>
                                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>Driver Name</th>
                                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>Mobile</th>
                                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>Routes</th>
                                                                        <th style={{ textAlign: "start", paddingRight: "10px" }}>Students</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody >
                                                                    {pageData.map((el, index) => {
                                                                        // const truncateRoutes = (text) => {
                                                                        //     const items = text?.split(",").map(item => item.trim()) || [];
                                                                        //     return items;
                                                                        // };
                                                                        return (
                                                                            <>
                                                                                <tr key={index} style={{ color: "#000" }}>
                                                                                    <td style={{ textAlign: "end", paddingRight: "10px" }}>
                                                                                        {globalIndexOffset + index + 1}
                                                                                    </td>
                                                                                    <td style={{ textAlign: "start", paddingRight: "10px" }}>{el.vehicle_num}</td>
                                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.driver_name}</td>
                                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.phone}</td>
                                                                                    <td style={{ textAlign: "start", paddingRight: "10px", width:"290px" }}>{el?.routes}</td>
                                                                                    <td style={{ textAlign: "start", paddingRight: "10px" }}>{el?.student_summary}</td>
                                                                                </tr>
                                                                            </>
                                                                        )

                                                                    })}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </Content>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>

                                    {/* Optional: Add footer only on last page */}
                                    {isLastPage && (
                                        // <div className="table-footer">
                                        <Footer top={true} />
                                        // </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Bus_report_comp;
