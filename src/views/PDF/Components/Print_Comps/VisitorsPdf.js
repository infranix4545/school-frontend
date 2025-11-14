import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";

const VisitorPdf = ({ fee_arr, ref_p }) => {
    const splitTransportData = (data) => {
        let result = [];
        if (data.length <= 37) {
            result.push(data); // First page only
        } else {
            result.push(data.slice(0, 37)); // First page
            for (let i = 37; i < data.length; i += 41) {
                result.push(data.slice(i, i + 41)); // Next pages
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
                        minHeight: "100%",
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
                                                    <Title title={`Transport Opted`} />
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <Content>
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
                                                                        <th style={{ textAlign: "start", paddingRight: "0px" }}>Date & Time</th>
                                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>Visitor Name</th>
                                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>Phone</th>
                                                                        <th style={{ textAlign: "start", paddingRight: "10px" }}>Address</th>
                                                                        <th style={{ textAlign: "start", paddingRight: "10px" }}>Purpose</th>
                                                                        <th style={{ textAlign: "start", paddingRight: "6px" }}>
                                                                            {"By"}
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody >
                                                                    {/* {pageData.map((el, index) => (
                                                                        <tr key={index} style={{ color: "#000" }}>
                                                                            <td style={{ textAlign: "end", paddingRight: "10px" }}>
                                                                                {globalIndexOffset + index + 1}
                                                                            </td>
                                                                            <td style={{ textAlign: "start", paddingRight: "10px" }}>{el.regno}</td>
                                                                            <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.name}</td>
                                                                            <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.class_name}</td>
                                                                            <td style={{ textAlign: "start", paddingRight: "10px" }}>{el?.net_amount}</td>
                                                                            <td style={{ textAlign: "start", paddingRight: "10px" }}>{el?.location}</td>
                                                                            <td style={{ textAlign: "start", }}>{el?.vehicle_num}</td>

                                                                        </tr>
                                                                    ))} */}
                                                                    {pageData?.map((el, index) => {
                                                                        const row = el;
                                                                        const visitingTime = row?.visiting_time;
                                                                        const dateObj = new Date(visitingTime);

                                                                        const day = dateObj.getDate().toString().padStart(2, "0");
                                                                        const month = dateObj.toLocaleString("en-US", { month: "short" });
                                                                        const formatted = `${day} ${month}`;
                                                                        return (
                                                                            <>
                                                                                <tr key={index} style={{ color: "#000" }}>
                                                                                    <td style={{ textAlign: "end", paddingRight: "10px" }}>
                                                                                        {globalIndexOffset + index + 1}
                                                                                    </td>
                                                                                    <td style={{ textAlign: "start", paddingRight: "10px" }}>
                                                                                        {`${formatted} | ${row?.visit_in}${row?.visit_out ? " - " + row.visit_out : ""}`}
                                                                                    </td>

                                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                                                        {el.visitor_name?.length > 10 ? el.visitor_name.slice(0, 10) + "..." : el.visitor_name}
                                                                                    </td>

                                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                                                        {el.phone?.length > 10 ? el.phone.slice(0, 10) + "..." : el.phone}
                                                                                    </td>

                                                                                    <td style={{ textAlign: "start", paddingRight: "10px" }}>
                                                                                        {el?.address?.length > 10 ? el.address.slice(0, 10) + "..." : el.address}
                                                                                    </td>

                                                                                    <td style={{ textAlign: "start", paddingRight: "10px" }}>
                                                                                        {el?.to_meet_whom?.length > 10 ? el.to_meet_whom.slice(0, 10) + "..." : el.to_meet_whom}
                                                                                    </td>

                                                                                    <td style={{ textAlign: "start" }}>
                                                                                        {el?.staff?.name?.length > 10 ? el.staff.name.slice(0, 10) + "..." : el.staff?.name}
                                                                                    </td>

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
                                    {isLastPage && (
                                        <Footer top={true} />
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

export default VisitorPdf;
