import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";

const Fee_Exempted_Student = ({ fee_arr, ref_p }) => {
  const splitTransportData = (data) => {
    let result = [];
    if (data.length <= 37) {
      result.push(data); // First page only
    } else {
      result.push(data.slice(0, 37)); // First page
      for (let i = 37; i < data.length; i += 40) {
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
          className="w-full "
          style={{
            width: "100%",
            backgroundColor: "#fff",
            minHeight: "100%", // avoid 100vh
            position: "relative",
          }}
        >
          <Header />

          <div className="print-component-container" style={{ width: "100%" }}>
           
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
                                    <th style={{ textAlign: "start", paddingRight: "0px" }}>Reg/SR</th>
                                    <th style={{ textAlign: "start", paddingLeft: "20px" }}>Name</th>
                                    <th style={{ textAlign: "start", paddingLeft: "20px" }}>Class</th>
                                    <th style={{ textAlign: "start", paddingRight: "10px" }}>Exemptions (in %)</th>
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
                                      <td style={{ textAlign: "start", paddingRight: "10px" }}>{el?.exemptions}</td>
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

                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{
                        borderTop: "1px dashed #000",
                        borderBottom: "1px dashed #000",
                        color: "#000",
                      }}>
                        <th style={{ textAlign: "right", padding: "8px 10px" }}>#</th>
                        <th style={{ textAlign: "left", padding: "8px 10px" }}>Reg/SR</th>
                        <th style={{ textAlign: "left", padding: "8px 10px" }}>Name</th>
                        <th style={{ textAlign: "left", padding: "8px 10px" }}>Class</th>
                        <th style={{ textAlign: "left", padding: "8px 10px" }}>Exemptions (in %)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageData.map((el, index) => (
                        <tr key={index} style={{ color: "#000", padding: "3px" }}>
                          <td style={{ textAlign: "end", paddingRight: "10px" }}>
                            {globalIndexOffset + index + 1}
                          </td>
                          <td style={{ textAlign: "start", paddingRight: "10px" }}>{el.id + '/' + el?.scholar_no}</td>
                          <td style={{ textAlign: "start", paddingLeft: "12px" }}>{el.name}</td>
                          <td style={{ textAlign: "start", paddingLeft: "10px" }}>{el.class_name}</td>
                          <td style={{ textAlign: "start", paddingLeft: "10px" }}>{el?.exemptions?.replaceAll("Fee", "")}</td>
                        </tr>
                      ))}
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
              console.log("pageData", pageData);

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
                          <Title title={`Exempted`} />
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
                                      style={{
                                        textAlign: "end",
                                        // paddingRight: "10px",
                                        paddingLeft: "5px",
                                      }}
                                    >
                                      #
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "start",
                                        paddingLeft: "10px",
                                      }}
                                    >
                                      Reg/SR
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "start",
                                        paddingLeft: "10px",
                                      }}
                                    >
                                      Name
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "start",
                                        paddingLeft: "10px",
                                      }}
                                    >
                                      Class
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "start",
                                        paddingLeft: "10px",
                                      }}
                                    >
                                      Exemptions (in %)
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {pageData.map((el, index) => (
                                    <tr key={index} style={{ color: "#000" }}>
                                      <td
                                        style={{
                                          textAlign: "end",
                                          paddingLeft: "5px",
                                        }}
                                      >
                                        {globalIndexOffset + index + 1}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "start",
                                          paddingLeft: "10px",
                                        }}
                                      >
                                        {el.id + "/" + el?.scholar_no}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "start",
                                          paddingLeft: "10px",
                                        }}
                                      >
                                        {el.name}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "start",
                                          paddingLeft: "10px",
                                        }}
                                      >
                                        {el.class_name}
                                      </td>
                                      <td
                                        style={{
                                          textAlign: "start",
                                          paddingLeft: "10px",
                                        }}
                                      >
                                        {el?.exemptions
                                          ?.replaceAll("Fee", "")
                                          ?.replace(/\s*-\s*/g, "-")}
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
                  {isLastPage && <Footer top={true} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Fee_Exempted_Student;
