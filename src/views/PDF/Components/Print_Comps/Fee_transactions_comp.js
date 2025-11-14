import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import Get_rounded_num from "utilities/GetRoundedNum";

const Fee_transaction_rct_comp = ({
  ref_p,
  transaction_arr,
  start_date,
  end_date,
}) => {
  const getTotal = (key) => {
  return transaction_arr.reduce((acc, curr) => acc + (parseFloat(curr[key]) || 0), 0);
};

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
          <div className="print_container" style={{ width: "100%" }}>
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
                              Records ({transaction_arr.length})
                            </div>
                            {/* {class_names.length > maxClassesToShow
                              ? class_names
                                .slice(0, maxClassesToShow)
                                .join(", ") + " + more"
                              : class_names.join(", ")} */}
                            {" From " +
                              FormatDateToDDMMYYYY(start_date) +
                              " to " +
                              FormatDateToDDMMYYYY(end_date)}
                          </div>
                        }
                        title={"Classwise Fee Collection"}
                      />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Content orientation="portrait">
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
                              <th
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
                                  paddingLeft: "20px",
                                }}
                              >
                                {"Class"}
                              </th>
                              <th
                                style={{
                                  textAlign: "end",
                                  paddingRight: "10px",
                                }}
                              >
                                {"Amt. Due"}
                              </th>
                              {/*<th style={{ textAlign: "start", paddingLeft: "20px" }}>{'Father'}</th>*/}
                              <th
                                style={{
                                  textAlign: "end",
                                  paddingRight: "10px",
                                }}
                              >
                                {"Rebate"}
                              </th>
                              <th
                                style={{
                                  textAlign: "end",
                                  paddingRight: "10px",
                                }}
                              >
                                {"Exemption"}
                              </th>
                              <th
                                style={{
                                  textAlign: "end",
                                  paddingRight: "10px",
                                }}
                              >
                                {"Balance"}
                              </th>
                              <th
                                style={{
                                  textAlign: "end",
                                  paddingRight: "10px",
                                }}
                              >
                                {"Recieved"}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="border-b">
                            {transaction_arr.length > 0 &&
                              transaction_arr.map((el, index) => {
                                return (
                                  <tr key={index} style={{ color: "#000" }} className="border-b border-b-[0.6px] border-gray-200" >
                                    <td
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
                                        paddingLeft: "20px",
                                      }}
                                    >
                                      {
                                        el.class_name
                                        //  + "/" + el.section_name
                                      }
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "end",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {Get_rounded_num(el.amt_due, 2)}
                                    </td>
                                    {/*<td style={{ textAlign: "end", paddingRight: "10px" }}>{el.fatder_name}</td>*/}
                                    <td
                                      style={{
                                        textAlign: "end",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {Get_rounded_num(el.rebate, 2)}
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "end",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {Get_rounded_num(el.exemption, 2)}
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "end",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {Get_rounded_num(el.total_balance, 2)}
                                    </td>
                                    <td
                                      style={{
                                        textAlign: "end",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {Get_rounded_num(el.received, 2)}
                                    </td>
                                  </tr>
                                );
                              })}
                          </tbody>
                        </table>
                        <div className="w-full flex  text-black ">
                          <table className="w-full table-fixed">
                            <thead>
                              {/* optional headers */}
                            </thead>
                            <tbody>
                              <tr>
                                <td colSpan="7" className="invisible h-0 p-0 m-0"></td>
                              </tr>
                            </tbody>
                            <tfoot>
                              <tr
                                style={{
                                  color: "#000",
                                  borderTop: "1px dashed #000",
                                  borderBottom: "1px dashed #000",
                                }}
                              >
                                <td
                                  colSpan={2}
                                  style={{
                                    textAlign: "end",
                                    paddingRight: "10px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  Total:
                                </td>
                                <td
                                  style={{
                                    textAlign: "end",
                                    paddingRight: "10px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {Get_rounded_num(getTotal("amt_due"), 2)}
                                </td>
                                <td
                                  style={{
                                    textAlign: "end",
                                    paddingRight: "10px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {Get_rounded_num(getTotal("rebate"), 2)}
                                </td>
                                <td
                                  style={{
                                    textAlign: "end",
                                    paddingRight: "10px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {Get_rounded_num(getTotal("exemption"), 2)}
                                </td>
                                <td
                                  style={{
                                    textAlign: "end",
                                    paddingRight: "10px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {Get_rounded_num(getTotal("total_balance"), 2)}
                                </td>
                                <td
                                  style={{
                                    textAlign: "end",
                                    paddingRight: "10px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {Get_rounded_num(getTotal("received"), 2)}
                                </td>
                              </tr>
                            </tfoot>

                          </table>
                        </div>

                      </div>
                    </Content>
                  </td>
                </tr>
              </tbody>
              <div className="table-footer">
                <Footer top={true} />
              </div>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Fee_transaction_rct_comp;
