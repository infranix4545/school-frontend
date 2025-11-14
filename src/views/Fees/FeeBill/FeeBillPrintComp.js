import React from "react";
import Header from "../../PDF/Header";
import Title from "../../PDF/Title";
import Footer from "../../PDF/Footer";
import "../../PDF/pdf_print.css";
import Content from "../../PDF/Content";
import { Receipt } from ".";

const FeeBillPrintComp = ({ ref_p, students, school }) => {
  return (
    <>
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
          <div id="content_div" className="print-component-container" style={{ width: "100%" }}>
            <Content orientation={"landscape"}>
              <div className="flex flex-col">
                {students?.map((stu, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-2 gap-1 w-full mx-auto page-break"
                  >
                    {/* Left Copy */}
                    <div className="border rounded-lg p-4 shadow">
                      <Receipt student={stu} school={school} />
                    </div>

                    {/* Right Copy */}
                    <div className="border rounded-lg p-4 shadow">
                      <Receipt student={stu} school={school} />
                    </div>
                  </div>
                ))}
              </div>
            </Content>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeeBillPrintComp;

