import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";

const Fee_Balance_Comp = ({ fee_arr, ref_p }) => {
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
                    <Title title={"Balance Fee"} />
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
                              {"Balance"}
                            </th>
                            <th
                              style={{
                                textAlign: "center",
                                paddingRight: "10px",
                              }}
                            >
                              {"Due Days"}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="border-b">
                          {fee_arr?.length > 0 &&
                            fee_arr?.map((el, index) => {
                              return (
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
                                      paddingRight: "10px",
                                    }}
                                  >
                                    {el?.fee_balance}
                                  </td>
                                  <td
                                    style={{
                                      textAlign: "center",
                                      paddingRight: "10px",
                                    }}
                                  >
                                    {el?.due_days}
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
            <div className="table-footer">
              <Footer top={true} />
            </div>
          </table>
        </div>
      </div> */}
      {/* <div className="w-full hidden">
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
                                      {"Balance"}
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "center",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {"Due Days"}
                                    </th>
                                  </tr>

                                </thead>
                                <tbody >
                                  {pageData.map((el, index) => (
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
                                          paddingRight: "10px",
                                        }}
                                      >
                                        {el?.fee_balance}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "center",
                                          paddingRight: "10px",
                                        }}
                                      >
                                        {el?.due_days}
                                      </td>
                                    </tr>
                                  ))}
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
                          <Title title={`Balance Fee`} />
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
                                      {"Balance"}
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "center",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {"Due Days"}
                                    </th>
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
                                      <td style={{ textAlign: "start", paddingRight: "10px" }}>{el?.reciept_no}</td>
                                      <td style={{ textAlign: "start", paddingRight: "10px" }}>{el?.fee_balance}</td>
                                      <td style={{ textAlign: "start", paddingRight: "10px" }}>{el?.due_days}</td>

                                    </tr>
                                  ))}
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

export default Fee_Balance_Comp;
