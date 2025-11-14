import React, { useEffect, useRef, useState } from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";

const St_transport_report_comp = ({
  ref_p,
  class_names,
  classes,
  section_names,
  fee_arr,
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
          <Header img_ml={"5px"} div_pl={"90px"} />
          <table className="print-component" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>
                  <div>
                    <Title
                      subtitle={
                        <div className="w-full flex justify-center items-center relative">
                          <div className="absolute left-4">
                            Records ({fee_arr.length})
                          </div>
                          {classes.length > 4
                            ? classes.slice(0, 4).join(", ") + " + more"
                            : classes.join(", ")}
                          {
                            " - From " +
                            FormatDateToDDMMYYYY(start_date) +
                            " to " +
                            FormatDateToDDMMYYYY(end_date)}
                        </div>
                      }
                      title={"Paid Subject Collection"}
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
                      <table style={{ width: "100%" }}>
                        <thead>
                          <tr
                            style={{
                              color: "#000",
                              borderTop: "1px dashed  #000",
                              borderBottom: "1px dashed #000",
                            }}
                          >
                            <th className="pl-3" style={{ textAlign: "start" }}>
                              #
                            </th>
                            <th className="pl-3" style={{ textAlign: "start" }}>
                              RegNo
                            </th>
                            <th className="pl-3" style={{ textAlign: "start" }}>
                              Name
                            </th>
                            <th className="pl-3" style={{ textAlign: "start" }}>
                              Class
                            </th>
                            <th className="pr-3" style={{ textAlign: "end" }}>
                              Month
                            </th>
                            <th className="pr-3" style={{ textAlign: "end" }}>
                              Amount
                            </th>
                          </tr>
                        </thead>
                        <tbody className="border-b">
                          {fee_arr.length > 0 &&
                            fee_arr.map((li, index) => {
                              return (
                                <tr style={{ color: "#000" }}>
                                  <td
                                    className="pl-3"
                                    style={{ textAlign: "start" }}
                                  >
                                    {index + 1}
                                  </td>

                                  <td
                                    className="pl-3"
                                    style={{ textAlign: "start" }}
                                  >
                                    {li.regno}
                                  </td>
                                  <td
                                    className="pl-3"
                                    style={{ textAlign: "start" }}
                                  >
                                    {li.name}
                                  </td>
                                  <td style={{ textAlign: "left" }}>
                                    {li.class_name}
                                  </td>
                                  <td
                                    className="pl-3"
                                    style={{ textAlign: "start" }}
                                  >
                                    {li.months}
                                  </td>
                                  <td
                                    className="pr-3"
                                    style={{ textAlign: "end" }}
                                  >
                                    {/* {li.amount} */}
                                    {Get_rounded_num_inr(li?.amount_paid)}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                      <div className="w-full flex justify-between items-center border-y py-2 text-black px-2">
                        <b className="text-lg">Total</b>
                        <b>
                          {parseFloat(
                            fee_arr.reduce((x, y) => x + parseInt(y.amount_paid), 0)
                          ).toFixed(2)}
                        </b>
                      </div>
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

export default St_transport_report_comp;
