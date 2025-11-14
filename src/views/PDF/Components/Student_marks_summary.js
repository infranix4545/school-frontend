import React, { useEffect, useRef, useState } from "react";
import img_logo from "assets/images/rlblogo.png";
import { useReactToPrint } from "react-to-print";
import { AiFillPrinter } from "react-icons/ai";
import Header from "../Header";
import Title from "../Title";
import Footer from "../Footer";
import "../pdf_print.css";
import Content from "../Content";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  get_class_wise_fees_api,
  get_balance_fee_api,
  get_st_marks_report_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import PDF_filter from "../PDF_filter";
import { Button, DatePicker } from "components/ui";
import { FormatDateToDDMMYYYY } from "utilities/Formate_date";
import NavHeading from "utilities/NavHeading";
import { useDispatch, useSelector } from "react-redux";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
const Student_marks_summary = ({ subNav }) => {
  const ref_p = useRef(null);
  const [marks_arr, setmarks_arr] = useState([]);
  const [start_date, setstart_date] = useState(new Date());
  const [end_date, setend_date] = useState(new Date());

  const get_st_marks_report = (onDialogClose) => {
    get_st_marks_report_api({
      // start_date, end_date
    })
      .then((res) => {
        if (res.data.status == 1) {
          if (res.data.result.length > 0) {
            const subjectsSet = new Set();
            const marksData = new Map();
            res.data.result.forEach((entry) => {
              const subject = entry.subject;
              subjectsSet.add(subject);
            });
            res.data.result.forEach((entry) => {
              const regNo = entry.id;
              const studentName = entry.name;
              if (!marksData.has(regNo)) {
                marksData.set(regNo, { name: studentName, marks: {} });
              }
              subjectsSet.forEach((subject) => {
                marksData.get(regNo).marks[subject] = null;
              });
            });
            res.data.result.forEach((entry) => {
              const regNo = entry.id;
              const subject = entry.subject;
              const obtainedMarks = entry.obtained_marks;
              marksData.get(regNo).marks[subject] = obtainedMarks;
            });
            const subjectsList = [
              "Reg No.",
              "Name",
              ...Array.from(subjectsSet),
            ]
            const transformedData = Array.from(marksData).map(
              ([regNo, { name, marks }]) => ({
                marks_data: {
                  th: subjectsList,
                  td: [
                    regNo,
                    name,
                    ...subjectsList.slice(2).map((subject) => marks[subject]),
                  ],
                },
              })
            );
            const new_data = {
              th: transformedData[0].marks_data.th,
              td: transformedData.map((el) => {
                return el.marks_data.td;
              }),
            };
            
            setmarks_arr(new_data);
            create_pdf();
            if (onDialogClose) {
              onDialogClose();
            }
          } else {
            OpenNotification("danger", "No data found");
          }
        } else {
          // OpenNotification('danger', 'Some error occurred!');
        }
      })
      .catch((err) => {
        console.log(err);
        // OpenNotification('danger', 'Some error occurred!');
      });
  };

  const generatepdf = useReactToPrint({
    documentTitle: "",
    // pageStyle: `.divider { background-color:red }`,
    // onAfterPrint: () => {
    //     setprint_flag(false);
    // },
    content: () => ref_p.current,
  });

  const create_pdf = () => {
    // setprint_flag(true);
    setTimeout(() => {
      generatepdf();
    }, 200);
  };
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
        CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      )
    : {};
  const db_name = parsed_user_data.db_name;
  const dispatch = useDispatch();

  return (
    <>
      <PDF_filter func={get_st_marks_report} subNav={subNav}>
        <h5 className="mb-4">Student marks summary</h5>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <DatePicker
            value={start_date}
            clearable={false}
            onChange={(e) => {
              setstart_date(e);
            }}
          />
          <DatePicker
            value={end_date}
            clearable={false}
            onChange={(e) => {
              setend_date(e);
            }}
          />
        </div>
      </PDF_filter>
      <NavHeading heading={"Student marks summary"} />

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
                      title={"Student marks summary"}
                      border_b_null={true}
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
                      <table style={{ width: "100%" }}>
                        <thead>
                          <tr
                            style={{
                              color: "#000",
                              borderTop: "1px dashed  #000",
                              borderBottom: "1px dashed #000",
                            }}
                          >
                            {marks_arr?.th &&
                              marks_arr?.th?.length > 0 &&
                              marks_arr?.th.map((el, index) => {
                                return (
                                  <th
                                    style={
                                      index > 0
                                        ? {
                                            textAlign: "end",
                                            paddingRight: "20px",
                                          }
                                        : { textAlign: "center" }
                                    }
                                  >
                                    {el}
                                  </th>
                                );
                              })}
                          </tr>
                        </thead>
                        <tbody className="border-b">
                          {marks_arr?.td &&
                            marks_arr?.td?.length > 0 &&
                            marks_arr?.td.map((li) => {
                              return (
                                <tr style={{ color: "#000" }}>
                                  {li.map((el, index) => {
                                    return (
                                      <td
                                        style={
                                          index > 0
                                            ? {
                                                textAlign: "end",
                                                paddingRight: "20px",
                                              }
                                            : { textAlign: "center" }
                                        }
                                      >
                                        {el}
                                      </td>
                                    );
                                  })}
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
            <tfoot className="table-footer" style={{ border: "none" }}>
              <tr style={{ border: "none" }}>
                <td style={{ border: "none" }}>
                  <Footer />
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </>
  );
};

export default Student_marks_summary;
