import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { getFormattedDate } from "constants/app.constant";

const Transport_Collection_Comp = ({
  fee_arr,
  ref_p,
  start_date,
  end_date,
}) => {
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
                          <Title
                            title={"Transport Collection"}
                            subtitle={
                              "On dated " +
                              getFormattedDate(new Date(start_date)) +
                              " to " +
                              getFormattedDate(new Date(end_date))
                            }
                          />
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
                                        textAlign: "start",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {"Months"}
                                    </th>
                                    <th
                                      style={{
                                        textAlign: "start",
                                        paddingRight: "10px",
                                      }}
                                    >
                                      {"Amt"}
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
                                        {el.id}
                                        {" / "}
                                        {el?.scholar_no}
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
                                          textAlign: "start",
                                          paddingRight: "10px",
                                          width: "140px",
                                          overflowWrap: "break-word",
                                          wordBreak: "break-word",
                                        }}
                                      >
                                        {el?.months?.length > 15 ? `${el?.months.slice(0, 15)}...` : el?.months}
                                      </td>

                                      <td
                                        style={{
                                          textAlign: "center",
                                          paddingRight: "10px",
                                        }}
                                      >
                                        {el?.amount_paid}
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
      </div>
    </>
  );
};

export default Transport_Collection_Comp;
