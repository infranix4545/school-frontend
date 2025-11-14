import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { get_table_index, getFormattedDate } from "constants/app.constant";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";

const Fee_cancel_Comp = ({
  fee_arr,
  ref_p,
  start_date,
  end_date,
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
                      title={"Cancelled Fee"}
                      subtitle={
                        "On dated " +
                        getFormattedDate(new Date(start_date)) +
                        " to " +
                        getFormattedDate(new Date(end_date))
                      }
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
                              {"RCTNo."}
                            </th>
                            <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                              {"Date"}
                            </th>
                            <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                              {"Reg"}
                            </th>
                            <th style={{ textAlign: "start", paddingLeft: "20px" }}>
                              {"Name"}
                            </th>
                            <th style={{ textAlign: "start", paddingRight: "10px" }}>
                              {"Class"}
                            </th>
                            <th style={{ textAlign: "center", paddingRight: "10px" }}>
                              {"Paid"}
                            </th>
                            <th style={{ textAlign: "center", paddingRight: "10px" }}>
                              {"Cancel Date"}
                            </th>
                            <th style={{ textAlign: "center", paddingRight: "10px" }}>
                              {"Cancel By"}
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
                                    {el?.rct_id}
                                  </td>
                                  <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                    {getFormattedDate(new Date(el?.txn_date))}
                                  </td>
                                  <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                    {el.regno}
                                  </td>
                                  <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                    {el.name}
                                  </td>
                                  <td

                                    style={{
                                      textAlign: "start",
                                      paddingRight: "10px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    {el.class_name}
                                  </td>
                                  <td style={{ textAlign: "center", paddingRight: "10px" }}>
                                    {Get_rounded_num_inr(el?.paid_amt)}
                                  </td>
                                  <td className=" text-center overflow-hidden truncate">
                                    {el?.cancel_date == null ? '-' :
                                      getFormattedDate(new Date(el?.cancel_date))}

                                  </td>
                                  <td style={{ textAlign: "center", }}>
                                    {el?.cancelled_by}
                                  </td>
                                  {/* <td style={{ textAlign: "center", }}>
                                                                        {el?.cancel_remark}
                                                                    </td> */}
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

export default Fee_cancel_Comp;
