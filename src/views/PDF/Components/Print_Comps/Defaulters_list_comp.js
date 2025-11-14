import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import Get_rounded_num from "utilities/GetRoundedNum";
import { get_month } from "utilities/GetMonths";
import { getFormattedDate } from "constants/app.constant";
const Defaulter_list_report_comp = ({
  ref_p,
  class_name,
  section_name,
  installment_months,
  defaulters_arr,
}) => {
  // Function to split data into chunks (35 for first page, 40 for the rest)
  const splitDataForPrinting = (data) => {
    let result = [];
    if (data.length <= 35) {
      result.push(data); // If total data is ≤ 35, print all in one page
    } else {
      result.push(data.slice(0, 35)); // First page with 35 records
      for (let i = 35; i < data.length; i += 40) {
        result.push(data.slice(i, i + 40)); // Next pages with 40 records each
      }
    }
    return result;
  };

  const paginatedData = splitDataForPrinting(defaulters_arr);

  return (
    <>
      <div style={{ width: "100%", display: "none" }}>
        <div
          ref={ref_p}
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
                          <Title
                            subtitle={
                              <div className="w-full flex justify-center items-center relative">
                                <div className="absolute left-4">
                                  Records ({defaulters_arr?.length})
                                </div>
                                {(() => {
                                  // const joined = class_name?.join(", ") || "";
                                  // const truncated = joined.length > 20 ? joined.slice(0, 20) + "..." : joined;
                                  return `${installment_months}`;
                                })()}
                              </div>
                            }
                            title="Fee Defaulter List"
                          />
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
                                      borderTop: "1px dashed #000",
                                      borderBottom: "1px dashed #000",
                                    }}
                                  >
                                    <th style={{ textAlign: "end", paddingRight: "10px" }}>#</th>
                                    <th style={{ textAlign: "start", paddingRight: "10px" }}>Reg No.</th>
                                    <th style={{ textAlign: "start", paddingLeft: "20px" }}>Name</th>
                                    <th style={{ textAlign: "start", paddingLeft: "20px" }}>Class</th>
                                    <th style={{ textAlign: "start", paddingLeft: "20px" }}>Due From</th>
                                    <th style={{ textAlign: "start", paddingRight: "10px" }}>Last Paid</th>
                                    <th style={{ textAlign: "end", paddingRight: "10px" }}>Balance</th>
                                  </tr>
                                </thead>

                                <tbody >
                                  {pageData.map((el, index) => (
                                    <tr key={index} style={{ color: "#000" }}>
                                      <td style={{ textAlign: "end", paddingRight: "10px" }}>
                                        {globalIndexOffset + index + 1}
                                      </td>
                                      <td style={{ textAlign: "start", paddingRight: "10px" }}>{el.regno}</td>
                                      <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.name}</td>
                                      <td style={{ textAlign: "start", paddingLeft: "20px" }}>{el.class_name}</td>
                                      <td style={{ textAlign: "start", paddingLeft: "20px" }}>
                                        {get_month(el?.due_from_month)}
                                      </td>
                                      <td style={{ textAlign: "start", paddingRight: "10px" }}>
                                        {el?.last_paid == null
                                          ? "-"
                                          : `${getFormattedDate(new Date(el?.last_paid))} `}
                                      </td>
                                      <td style={{ textAlign: "end", paddingRight: "10px" }}>
                                        {Get_rounded_num(el.fee_balance, 2)}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>

                                {isLastPage && (
                                  <tr className="font-semibold text-[16px] py-3" style={{ color: "#000" }}>
                                    <b className="text-lg">Total Due</b>
                                    <b>
                                      {isNaN(
                                        parseFloat(
                                          defaulters_arr.reduce((x, y) => x + parseFloat(y.fee_balance || 0), 0)
                                        )
                                      )
                                        ? "0"
                                        : parseFloat(
                                          defaulters_arr.reduce((x, y) => x + parseFloat(y.fee_balance || 0), 0)
                                        ).toFixed(2)}
                                    </b>
                                  </tr>
                                )}
                            </div>
                          </Content>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {isLastPage && (
                    <div className="table-footer">
                      <Footer top={true} />
                    </div>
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

export default Defaulter_list_report_comp;
