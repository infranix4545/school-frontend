import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";

const Exempted_Report_comp = ({ fee_arr, ref_p }) => {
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
      {/* <div className="w-full hidden">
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
                    <Title title={"Fee Rebate Report"} />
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
                          <tr style={{ borderTop: "1px dashed #000", borderBottom: "1px dashed #000", color: "#000" }}>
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
                              {"Reg/SR "}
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
                              {"RCTNo."}
                            </th>
                            <th
                              style={{
                                textAlign: "center",
                                paddingRight: "10px",
                              }}
                            >
                              {"Total Due"}
                            </th>
                            <th
                              style={{
                                textAlign: "center",
                                paddingRight: "10px",
                              }}
                            >
                              {"Exemption"}
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {fee_arr?.map((el, index) => {
                            const isLastRow = index === fee_arr.length - 1;
                            return (
                              <React.Fragment key={index}>
                                <tr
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
                                    {el.regno}
                                  </td>
                                  <td
                                    style={{
                                      textAlign: "start",
                                      paddingLeft: "20px",
                                    }}
                                  >
                                    {el.name}
                                  </td>
                                  <td
                                    style={{
                                      textAlign: "start",
                                      paddingLeft: "20px",
                                    }}
                                  >
                                    {el.class_name}
                                  </td>
                                  <td
                                    className="hover:underline"
                                    style={{
                                      textAlign: "center",
                                      paddingRight: "10px",
                                      cursor: "pointer",
                                    }}
                                  >
                                    {el?.reciept_no}
                                  </td>
                                  <td
                                    style={{
                                      textAlign: "center",
                                      paddingRight: "20px",
                                    }}
                                  >
                                    {el?.amt_due}
                                  </td>
                                  <td
                                    style={{
                                      textAlign: "center",
                                      paddingRight: "10px",
                                    }}
                                  >
                                    {el?.exemption_amt}
                                  </td>
                                </tr>

                                {isLastRow && (
                                  <tr className="font-semibold text-[16px] py-3" style={{ color: "#000" }}>
                                    <td colSpan="6" style={{ textAlign: "right", paddingRight: "10px" }}>
                                      {fee_arr.reduce((total, el) => total + parseInt(el?.amt_due || 0, 10), 0)}
                                    </td>
                                    <td colSpan="7" style={{ textAlign: "center", paddingRight: "10px" }}>
                                      {fee_arr.reduce((total, el) => total + parseInt(el?.exemption_amt || 0, 10), 0)}
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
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
            <Footer top={true} />
        </div>
      </div> */}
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
                          <Title title={`Fee Exemption Report`} />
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
                                      {"Reg/SR "}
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
                                      {"RCTNo."}
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "center",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {"Total Due"}
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "center",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {"Exemption"}
                                    </th>
                                  </tr>
                                </thead>
                                <tbody >
                                  {pageData.map((el, index) => (
                                    <tr key={index} style={{ color: "#000" }}>
                                      <td style={{ textAlign: "end", paddingRight: "10px" }}>
                                        {globalIndexOffset + index + 1}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "start",
                                          paddingRight: "10px",
                                        }}
                                      >
                                        {el.regno}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "start",
                                          paddingLeft: "20px",
                                        }}
                                      >
                                        {el.name}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "start",
                                          paddingLeft: "20px",
                                        }}
                                      >
                                        {el.class_name}
                                      </td>
                                      <td
                                        className="hover:underline"
                                        style={{
                                          textAlign: "center",
                                          paddingRight: "10px",
                                          cursor: "pointer",
                                        }}
                                      >
                                        {el?.reciept_no}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "center",
                                          paddingRight: "20px",
                                        }}
                                      >
                                        {el?.amt_due}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "center",
                                          paddingRight: "10px",
                                        }}
                                      >
                                        {el?.exemption_amt}
                                      </td>
                                    </tr>
                                  ))}

                                </tbody>
                                {isLastPage && (
                                  <tr className="font-semibold text-[16px] py-3" style={{ color: "#000" }}>
                                    <td colSpan="6" style={{ textAlign: "right", paddingRight: "10px" }}>
                                      {fee_arr.reduce((total, el) => total + parseInt(el?.amt_due || 0, 10), 0)}
                                    </td>
                                    <td colSpan="7" style={{ textAlign: "center", paddingRight: "10px" }}>
                                      {fee_arr.reduce((total, el) => total + parseInt(el?.exemption_amt || 0, 10), 0)}
                                    </td>
                                  </tr>
                                )}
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

export default Exempted_Report_comp;
