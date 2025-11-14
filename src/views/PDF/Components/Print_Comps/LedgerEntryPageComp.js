import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { getFormattedDate } from "constants/app.constant";

const LedgerEntryPageComp = ({
    fee_arr,
    ref_p,
}) => {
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
                                            title={"Ledger Entry"}
                                        // subtitle={
                                        //     "On dated " +
                                        //     getFormattedDate(new Date(start_date)) +
                                        //     " to " +
                                        //     getFormattedDate(new Date(end_date))
                                        // }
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
                                                    <tr style={{
                                                        borderTop: "1px dashed #000",
                                                        borderBottom: "1px dashed #000",
                                                        color: "#000",
                                                    }}
                                                        className="text-[12px] text-black" >
                                                        <th
                                                            className="py-2"
                                                            style={{ textAlign: "end", paddingRight: "10px" }}
                                                        >
                                                            {"#"}
                                                        </th>
                                                        <th style={{ textAlign: "start", paddingRight: "0px" }}>
                                                            {"Date"}
                                                        </th>
                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                            {"Particulars"}
                                                        </th>
                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                            {"Amount"}
                                                        </th>
                                                        <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                            {"Type"}
                                                        </th>
                                                        <th style={{ textAlign: "start", paddingRight: "10px" }}>
                                                            {"Mode"}
                                                        </th>
                                                        <th style={{ textAlign: "center", paddingRight: "10px" }}>
                                                            {"Narration"}
                                                        </th>

                                                        {/* <th style={{ textAlign: "center", paddingRight: "10px" }}>
                                                            {"Remark"}
                                                        </th> */}
                                                    </tr>
                                                </thead>
                                                <tbody className=" text-black">
                                                    {fee_arr?.length > 0 &&
                                                        fee_arr?.map((el, index) => {
                                                            return (
                                                                <tr className="text-[11.5px]">
                                                                    <td
                                                                        className="py-2"
                                                                        style={{ textAlign: "end", paddingRight: "10px" }}
                                                                    >
                                                                        {index + 1}
                                                                    </td>
                                                                    <td style={{ textAlign: "start", paddingRight: "10px" }}>

                                                                        {getFormattedDate(new Date(el?.txn_date || new Date()))}

                                                                    </td>
                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                                        {el?.head_name}
                                                                    </td>
                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                                        {el.amount}
                                                                    </td>
                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                                        {el.head_type}
                                                                    </td>
                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                                        {el.pay_mode}
                                                                    </td>
                                                                    <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                                                        {el.txn_num}
                                                                    </td>
                                                                </tr>
                                                            );
                                                        })}
                                                </tbody>
                                            </table>
                                            {/* <tfoot>
                                                <tr>
                                                    <td
                                                        colSpan="7"
                                                        className="font-semibold text-[16px] py-3"
                                                        style={{
                                                            textAlign: "right",
                                                            paddingRight: "10px",
                                                            color: "#000",
                                                        }}
                                                    >
                                                        Total:{" "}
                                                        {fee_arr?.reduce((total, el) => {
                                                            return total + parseInt(el?.amount_paid, 10);
                                                        }, 0)}
                                                    </td>
                                                </tr>
                                            </tfoot> */}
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

export default LedgerEntryPageComp;
