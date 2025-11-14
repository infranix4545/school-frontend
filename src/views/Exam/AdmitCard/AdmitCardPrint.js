import React from "react";
import "../../PDF/pdf_print.css";
import { AdmitCard } from ".";

const AdmitCardPrint = ({ student_list, selectedExam, ref_p }) => {
  const chunkData = (arr, size) => {
    let result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  const paginatedData = chunkData(student_list, 8);

  return (
    <div className="w-full hidden">
      <div
        ref={ref_p}
        className="w-full"
        style={{
          width: "100%",
          backgroundColor: "#fff",
          minHeight: "100%",
          position: "relative",
        }}
      >
        <div className="print-component-container">
          {paginatedData.map((pageData, pageIndex) => {

            return (
              <div
                key={pageIndex}
                className="print-page"
                style={{
                  minHeight: "100%",
                  backgroundColor: "#fff",
                  paddingTop: "25px",
                  paddingBottom: "25px",
                  paddingRight: "12px",
                  paddingLeft: "12px",


                }}
              >
                {/* <div className="grid grid-cols-2 gap-4 p-2">
                  {pageData.map((item, index) => (
                    <AdmitCard
                      key={index}
                      item={item}
                      selectedExam={selectedExam?.label}
                    />
                  ))}
                </div> */}
                <div className="grid grid-cols-2 gap-8 p-2 relative">
                  {pageData.map((item, index) => (
                    <AdmitCard
                      key={index}
                      item={item}
                      selectedExam={selectedExam?.label}
                    />
                  ))}

                  {/* Vertical perforated line (only if there are 2+ columns) */}
                  {pageData.length > 1 && (
                    <div
                      className="absolute top-0 bottom-0 left-1/2 w-px"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(black 0, black 2px, transparent 2px, transparent 6px)",
                      }}
                    ></div>
                  )}

                  {/* Horizontal perforated lines (only if there are 2+ rows) */}
                  {Array.from({ length: Math.floor(pageData.length / 2) - 1 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0 h-px"
                      style={{
                        top: `${((i + 1) / Math.ceil(pageData.length / 2)) * 100}%`,
                        backgroundImage:
                          "repeating-linear-gradient(to right, black 0, black 2px, transparent 2px, transparent 6px)",
                      }}
                    ></div>
                  ))}
                </div>



              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AdmitCardPrint;
