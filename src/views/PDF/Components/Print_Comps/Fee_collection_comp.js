import React, { useEffect, useRef, useState } from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useMediaQuery } from "@mui/material";

const Fee_collection_chart_comp = ({
  ref_p,
  classes,
  class_names,
  section_names,
  fee_arr,
}) => {

  const uiMatches = useMediaQuery("(min-width:1152px)");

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
                      title={"Head-wise Collection"}
                      border_b_null={true}
                      subtitle={
                        <div className="w-full flex justify-center items-center relative">
                          <div className="absolute left-4 mb-2">
                            Records ({fee_arr &&
                              fee_arr?.length - 1})
                          </div>
                          {/* {'For ' + class_names + (classes.length == 1 ? " / " + section_names : '')} */}
                        </div>
                      }
                    />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Content orientation="landscape">
                    <div className="w-full">
                      <div style={{ overflowX: "auto", maxWidth: "100%" }}>
                        <table style={{ width: "100%" }}>
                          <thead>
                            <tr style={{ color: "#000" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
                              {fee_arr?.header?.map((el, index) => {
                                return (
                                  <th
                                    key={index}
                                    className="py-2"
                                    style={
                                      index > 0
                                        ? { textAlign: "end", paddingRight: "20px" }
                                        : { textAlign: "center" }
                                    }
                                  >
                                    {el?.replaceAll("Fee", "")}
                                  </th>
                                );
                              })}
                            </tr>
                          </thead>
                          <tbody className={`border-b  ${uiMatches ? "" : "text-[12px]"}`}>
                            {fee_arr?.result.map((li, rowIndex) => {
                              const result = fee_arr?.result;
                              const isLastRow = rowIndex === result.length - 1;

                              return (
                                <tr key={rowIndex} style={{ color: "#000" }} className={`border-b ${isLastRow ? "font-bold" : ""}`}>
                                  {li.map((el, index) => {
                                    const commonStyle = {
                                      // background: isLastRow ? "#f9fafc" : index === 0 ? "#f9fafc" : "transparent",
                                      textAlign: index > 0 ? "end" : "center",
                                      paddingRight: index > 0 ? "20px" : "0px",
                                      fontWeight: index === 0 || isLastRow ? "bold" : "normal",
                                    };

                                    return (
                                      <td key={index} className="py-2" style={commonStyle}>
                                        {index === 0 ? el : Get_rounded_num_inr(el)}
                                      </td>
                                    );
                                  })}
                                </tr>
                              );
                            })}


                          </tbody>
                        </table>

                      </div>  </div>
                  </Content>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="table-footer">
            <Footer top={true} />
          </div>
        </div>
      </div >
    </>
  );
};

export default Fee_collection_chart_comp;
