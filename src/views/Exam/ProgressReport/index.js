import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import CryptoJS from "crypto-js";
import {
  Avatar,
  Button,
  Dialog,
  Input,
  Select,
  Spinner,
  Tooltip,
} from "components/ui";
import useMediaQuery from "@mui/material/useMediaQuery";
import { HiOutlinePrinter, HiOutlineSearch, HiOutlineX } from "react-icons/hi";
import NavHeading from "utilities/NavHeading";
import { useReactToPrint } from "react-to-print";
import ProgressReportPrint from "./ProgresReportPrint";
import {
  get_student_report_card,
  get_student_table_list,
} from "services/SchoolService";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { get_unique_arr_of_obj } from "utilities/Get_arr_sum";
import DDL from "utilities/DDL";
import Not_found_comp from "utilities/Not_found";
import { get_st_img_name } from "utilities/getst_img_name";
import doodle from "assets/ui/doodle.png";

export const ReportCard = ({ reportData, loading = false }) => {
  const [data, setData] = useState([]);
  const matches = useMediaQuery("(min-width:1220px)");
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = useMemo(() => {
    if (!user) return {};
    return JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    );
  }, [user]);

  const db_name = parsed_user_data.db_name;
  useEffect(() => {
    if (reportData && reportData.length > 0) {
      setData(reportData);
    } else {
      setData([]);
    }
  }, [reportData]);

  if (loading) {
    return (
      <div className="flex flex-1 justify-center items-center">
        <Spinner size="3.25rem" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="p-4 text-center">
        <Not_found_comp />
      </div>
    );
  }

  // ---------- build tables only if data exists ----------
  const apiData = data;

  const exams = Object.values(
    apiData.reduce((acc, row) => {
      if (!acc[row.exam_term]) {
        acc[row.exam_term] = {
          term: row.exam_term,
          parts: [],
        };
      }
      if (!acc[row.exam_term].parts.find((p) => p.name === row.exam_name)) {
        acc[row.exam_term].parts.push({
          name: row.exam_name,
          max: row.max_marks,
        });
      }
      return acc;
    }, {})
  );

  // Add dynamic "Term Total" part for each term with summed max
  exams.forEach((term) => {
    const totalMax = term.parts.reduce((sum, p) => sum + (p.max || 0), 0);
    term.parts.push({
      name: `Total`,
      isTotal: true,
      max: totalMax, // total max marks for the term
    });
  });

  const subjects = [...new Set(apiData.map((row) => row.subject))];

  const studentMarks = {};
  apiData.forEach((row) => {
    if (!studentMarks[row.subject]) {
      studentMarks[row.subject] = {};
    }
    if (!studentMarks[row.subject][row.exam_term]) {
      studentMarks[row.subject][row.exam_term] = {};
    }
    studentMarks[row.subject][row.exam_term][row.exam_name] =
      row.obtained_marks;
  });

  // calculate term totals for each subject
  // calculate term totals for each subject
  for (const subject of subjects) {
    for (const term of Object.keys(studentMarks[subject])) {
      const termMarks = studentMarks[subject][term];
      const total = Object.values(termMarks).reduce((sum, m) => {
        if (m === "" || m === -1 || m == null) return sum; // 🚫 skip invalid
        return sum + Number(m);
      }, 0);
      termMarks[`${term} Total`] = total; // add dynamic total obtained
    }
  }

  const studentInfo = apiData[0] || {};
  const studentName = studentInfo.name || "";
  const fatherName = studentInfo.father_name || "";
  const motherName = studentInfo.mother_name || "";
  const dob = studentInfo.dob || "";
  const srNo =
    studentInfo?.st_id && studentInfo?.scholar_no
      ? `${studentInfo.st_id}/${studentInfo.scholar_no}`
      : "";

  const studentClass = studentInfo.class_name || "";
  const photoUrl = get_st_img_name(studentInfo.profile_pic, db_name);
  const overallMax = exams.reduce((sum, term) => {
    if (term === "" || term === -1 || term == null) return Number(sum);
    const termTotal = term.parts.find((p) => p.isTotal);
    return sum + (Number(termTotal?.max) || 0);
  }, 0);


  return (
    // <div className="w-full p-2 bg-white text-black">
    <div
      className={`w-full py-2 ${matches ? "px-6" : "px-4"
        } bg-white text-black overflow-y-auto`}
      style={{ height: "calc(100dvh - 105px)" }}
    >
      {/* Student Info */}
      <div
        style={{
          backgroundImage: `url(${doodle})`,
          backgroundRepeat: "repeat",
          backgroundSize: "670px 100px",
          // backgroundColor:"#f5f5f5"
        }}
      >
        <div className="flex gap-2 justify-between  border-t border-black pl-1">
          <div className="flex w-[80%] gap-4">
            {/* Column 1 */}
            <table
              className="text-sm w-[40%]"
              style={{
                borderCollapse: "collapse",
                marginTop: "5px",
                marginBottom: "5px",
              }}
            >
              <colgroup>
                <col style={{ width: "23%" }} /> {/* Label column */}
                <col style={{ width: "10%", textAlign: "center" }} />{" "}
                {/* Colon */}
                <col style={{ width: "72%" }} /> {/* Value column */}
              </colgroup>
              <tbody>
                <tr>
                  <td>
                    <strong>Reg/SR</strong>
                  </td>
                  <td>:</td>
                  <td>{srNo}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Name</strong>
                  </td>
                  <td>:</td>
                  <td>{studentName}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Class</strong>
                  </td>
                  <td>:</td>
                  <td>{studentClass}</td>
                </tr>
              </tbody>
            </table>

            {/* Column 2 */}
            <table
              className="text-sm w-[55%]"
              style={{ borderCollapse: "collapse" }}
            >
              <colgroup>
                <col style={{ width: "23%" }} /> {/* Label column */}
                <col style={{ width: "10%", textAlign: "center" }} />{" "}
                {/* Colon */}
                <col style={{ width: "72%" }} /> {/* Value column */}
              </colgroup>
              <tbody>
                <tr>
                  <td>
                    <strong>Father</strong>
                  </td>
                  <td>:</td>
                  <td>{fatherName}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Mother</strong>
                  </td>
                  <td>:</td>
                  <td>{motherName}</td>
                </tr>
                <tr>
                  <td>
                    <strong>{matches ? "Date of Birth" : "DOB"}</strong>
                  </td>
                  <td>:</td>
                  <td>{dob}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* <div className="w-32 h-32 border border-black flex items-center justify-center text-xs ">
          PHOTO
        </div> */}
          <div
            className="mr-1 "
            style={{
              border: "1px solid #000",
              height: 75, //110
              width: 62, //97
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: 16,
              marginTop: "6px",
              marginBottom: "6px",
            }}
          >
            {photoUrl ? (
              <img
                src={photoUrl}
                alt="Student"
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
              />
            ) : (
              <span style={{ fontSize: 12, textAlign: "center" }}>PHOTO</span>
            )}
          </div>
        </div>
      </div>
      {/* Scholastic Table */}
      <table className="w-full border border-black text-sm text-center mb-6">
        <thead>
          <tr>
            <th rowSpan={3} className="border border-black p-1 w-32">
              SUBJECTS
            </th>
            {exams.map((exam, i) => (
              <th
                key={i}
                colSpan={exam.parts.length}
                className="border border-black p-1 uppercase"
              >
                {exam.term}
              </th>
            ))}
            <th rowSpan={3} className="border border-black p-1 w-16">
              {overallMax}
            </th>
            <th rowSpan={3} className="border border-black p-1 w-16">
              GRADE
            </th>
          </tr>

          <tr className="text-[13px]">
            {exams.flatMap((exam) =>
              exam.parts.map((part, j) => (
                <th key={j} className="border border-black p-1 w-16 uppercase">
                  {part.name?.replaceAll("Exam", "")}
                </th>
              ))
            )}
          </tr>

          {/* <tr className="text-[12px]">
            {exams.flatMap((exam) =>
              exam.parts.map((part, j) => (
                <td key={j} className="border border-black p-1 w-16">
                  {part.max}
                </td>
              ))
            )}

          </tr> */}
        </thead>

        <tbody>
          {subjects.map((subject, i) => {
            const marks = studentMarks[subject] || {};

            // Calculate subject grand total (sum of all terms & exams for this subject)
            const subjectTotal = Object.values(marks).reduce(
              (termSum, term) => {
                return (
                  termSum +
                  Object.entries(term)
                    .filter(([examName]) => !examName.includes("Total")) // 🚫 skip term totals
                    .reduce((examSum, [, val]) => {
                      const num = Number(val); // make sure it's a number if possible
                      return examSum + (num > -1 ? num : 0); // skip -1 and invalid
                    }, 0)
                );
              },
              0
            );

            return (
              <tr key={i}>
                <td className="border border-black font-bold p-1 text-left">
                  {subject}
                </td>

                {/* All exams + term totals dynamically */}
                {exams.flatMap((exam) =>
                  exam.parts.map((part, j) => (
                    <td key={j} className="border border-black p-1">
                      {/* {marks?.[exam.term]?.[part.name] ?? "-"} */}
                      {marks?.[exam.term]?.[part.name] === -1
                        ? "-"
                        : marks?.[exam.term]?.[part.name] ?? "-"}
                    </td>
                  ))
                )}

                {/* Subject grand total (Term-1 + Term-2 + …) */}
                <td className="border border-black p-1">{subjectTotal}</td>

                {/* Grade logic based on grand total */}
                <td className="border border-black p-1">
                  {(() => {
                    if (subjectTotal >= 180) return "A+";
                    if (subjectTotal >= 160) return "A";
                    if (subjectTotal >= 140) return "B+";
                    return "C";
                  })()}
                </td>
              </tr>
            );
          })}

          {/* Footer Row */}
          <tr>
            <td className="border border-black p-1 font-bold">TOTAL</td>

            {/* Per exam/part totals */}
            {exams.flatMap((exam) =>
              exam.parts.map((part, j) => (
                <td key={j} className="border border-black p-1 font-bold">
                  {subjects.reduce((sum, subject) => {
                    const val = studentMarks[subject]?.[exam.term]?.[part.name];
                    if (val === "" || val === -1 || val == null) return sum; // 🚫 skip invalid
                    return sum + Number(val);
                  }, 0)}
                </td>
              ))
            )}

            {/* Grand total across all subjects & all exams (no duplicate Term Totals) */}
            <td className="border border-black p-1 font-bold">
              {subjects.reduce((sum, subject) => {
                const subjectMarks = studentMarks[subject] || {};
                const subjectTotal = Object.values(subjectMarks).reduce(
                  (termSum, term) =>
                    termSum +
                    Object.entries(term)
                      .filter(([examName]) => !examName.includes("Total")) // 🚫 skip "Term Total"
                      .reduce((examSum, [, val]) => {
                        if (val === "" || val === -1 || val == null)
                          return examSum; // 🚫 skip invalid
                        return examSum + Number(val);
                      }, 0),
                  0
                );
                return sum + subjectTotal;
              }, 0)}
            </td>

            <td className="border border-black p-1 font-bold">N/A</td>
          </tr>
        </tbody>
      </table>

      {/* Co-Scholastic Areas + Right Section */}
      <div className="flex justify-between gap-6 mb-4">
        <table className="border border-black w-1/2 text-sm">
          <thead>
            <tr>
              <th className="border border-black p-1 w-[65%]">
                Co - Scholastic Areas
              </th>
              <th className="border border-black p-1 w-[35%]">Grade</th>
            </tr>
          </thead>
          <tbody>
            {[
              { area: "Work Education", grade: "A" },
              { area: "Games", grade: "B" },
              { area: "Health & Fitness", grade: "A+" },
              { area: "Discipline", grade: "A" },
            ].map((item, i) => (
              <tr key={i}>
                <td className="border border-black p-1">{item.area}</td>
                <td className="border border-black p-1 text-center">
                  {item.grade}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <table className="border border-black w-1/2 text-sm">
          {/* <tbody>
            <tr>
              <td className="border border-black p-1 w-36">Total Marks</td>
              <td className="border border-black p-1"></td>
            </tr>
            <tr>
              <td className="border border-black p-1">Percentage</td>
              <td className="border border-black p-1"></td>
            </tr>
            <tr>
              <td className="border border-black p-1">Rank</td>
              <td className="border border-black p-1"></td>
            </tr>
            <tr>
              <td className="border border-black p-1">Attendance</td>
              <td className="border border-black p-1"></td>
            </tr>
            <tr>
              <td className="border border-black p-1">Results</td>
              <td className="border border-black p-1"></td>
            </tr>
            <tr>
              <td className="border border-black p-1">Promoted to Class</td>
              <td className="border border-black p-1"></td>
            </tr>
          </tbody> */}
          <tbody>
            {[
              { label: "Total Marks", value: "240" },
              { label: "Percentage", value: "76%" },
              { label: "Rank", value: "1" },
              { label: "Attendance", value: "88%" },
              { label: "Results", value: "Pass" },
              { label: "Promoted to Class", value: "10th" },
            ].map((item, i) => (
              <tr key={i}>
                <td className="border border-black p-1 w-36">{item.label}</td>
                <td className="border border-black p-1 text-center">{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex flex-col text-sm mx-1 font-bold">
        <div>Date :</div>
        <div className="flex justify-between mt-6 mb-2">
          <p>Signature of Class Teacher</p>
          <p>Signature of Principal</p>
        </div>
      </div>
    </div>
  );
};

const ProgressReport = () => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const data = getKeyData("sd");
  const parseData = data;
  const [school_json, setschool_json] = useState(
    parseData?.id ? parseData : ""
  );

  const inputIcon = (
    <span className="cursor-pointer">
      <HiOutlineSearch size={20} />
    </span>
  );
  const ref_print = useRef(null);
  const [print_comp, setprint_comp] = useState(false);
  const generatepdf = useReactToPrint({
    documentTitle: "",
    content: () => ref_print.current,
  });

  const create_pdf = () => {
    setTimeout(() => {
      generatepdf();
    }, 200);
  };

  const [Data, setData] = useState([]);
  const [paging_ids, setpaging_ids] = useState([]);
  const class_data = useSelector((state) => state.base.class_data.classes);
  const [class_name, setclass_name] = useState("");
  const [section_id, setsection_id] = useState("");
  const [section_list, setsection_list] = useState([]);
  const [offset, setoffset] = useState(0);
  const [st_filter, setst_filter] = useState("");
  const [st_id, setst_id] = useState("");
  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });
  const [class_id, setclass_id] = useState(class_options[0]?.value);

  useEffect(() => {
    if (class_id > 0) {
      // console.log();
      const section_data = class_data
        ?.filter((item) => {
          return item?.id == class_id;
        })
        ?.map((item) => {
          return item?.class_sections_tables?.map((item) => {
            return {
              label: item?.section,
              value: item?.id,
            };
          });
        })?.[0];
      setsection_list(section_data);
    }
  }, [class_id]);
  const p_ids = paging_ids
    .filter((li) => {
      if (st_filter) {
        const filter_flag =
          li.name.toLowerCase().includes(st_filter.toLowerCase()) ||
          li.st_id.toLowerCase().includes(st_filter.toLowerCase());
        return filter_flag;
      } else {
        return true;
      }
    })
    .slice(offset, parseInt(offset) + 10);
  const [loader, setloader] = useState(false);
  const get_data = async (s_reg_no) => {
    setloader(true);
    const res = await get_student_report_card({ s_reg_no: [s_reg_no] });
    setData(res?.data?.rows);
    setloader(false);
  };
  const get_student_list = async (class_id) => {
    const result = await get_student_table_list({
      query: "",
      class_text: class_id,
      section_text: "",
    });
    setpaging_ids(
      get_unique_arr_of_obj(
        result.data?.rows.map((li) => {
          return {
            st_id: li.st_id,
            name: li.name,
            father_name: li.father_name,
            id: li?.id,
          };
        }),
        "st_id"
      )
    );
    setclasses([]);
    setst_id(result.data.rows?.[0]?.st_id);
    get_data(result.data.rows?.[0]?.id);
  };
  useEffect(() => {
    get_student_list(class_id);
  }, [class_id]);
  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };
  const [printData, setprintData] = useState([]);
  const onDialogOk = async (e) => {
    const res = await get_student_report_card({ s_reg_no: classes });
    const apiResponse = res?.data?.rows;

    // Group by st_id (or scholar_no)
    const groupedStudents = Object.values(
      apiResponse.reduce((acc, row) => {
        if (!acc[row.st_id]) {
          acc[row.st_id] = {
            st_id: row.st_id,
            exams: [],
          };
        }
        acc[row.st_id].exams.push({
          exam_id: row.exam_id,
          exam_term: row.exam_term,
          exam_name: row.exam_name,
          subject: row.subject,
          obtained_marks: row.obtained_marks,
          min_marks: row.min_marks,
          max_marks: row.max_marks,
          st_id: row.st_id,
          scholar_no: row.scholar_no,
          name: row.name,
          class_name: row.class_name,
          father_name: row.father_name,
          mother_name: row.mother_name,
          dob: row.dob,
          profile_pic: row.profile_pic,
        });
        return acc;
      }, {})
    );
    setprintData(groupedStudents);
    setprint_comp(true);
    create_pdf();
    setIsOpen(false);
  };
  const [classes, setclasses] = useState([]);
  const student_options = paging_ids?.map((item) => ({
    label: item?.name + "_" + item?.id,
    value: item?.id,
  }));
  // console.log(student_options);

  return (
    <div>
      {print_comp && (
        <ProgressReportPrint reportData={printData} ref_p={ref_print} />
      )}
      <NavHeading heading={"Report Card"} />

      <ReportCard loading={loader} reportData={Data} />

      <div
        style={{ position: "fixed", bottom: "0px" }}
        // md:pr-[300px]
        className="w-full flex justify-start  md:pr-[300px] items-center gap-4 h-[50px] bg-gray-100 border-t py-2 px-6 md:justify-between md:py-2 md:pl-2"
      >
        <div className="flex items-center gap-2 ">
          <div
            style={{ opacity: offset == 0 ? 0.5 : 1 }}
            className={"p-2 cursor-pointer bg-[#f5f5fB] rounded border"}
            onClick={() => {
              if (offset > 0) {
                setoffset(offset - 10);
              }
            }}
          >
            <IoIosArrowBack size={20} />
          </div>
          <div className="flex flex-1 gap-2 p-2">
            {p_ids.length > 0 &&
              p_ids.map((li) => {
                return (
                  <Tooltip title={li.name}>
                    <div
                      className={`px-3 py-1 text-sm rounded cursor-pointer ${li.st_id === st_id
                        ? "bg-blue-100 border border-blue-400 font-medium"
                        : "hover:underline"
                        }`}
                      onClick={() => {
                        setst_id(li.st_id);
                        get_data(li?.id);
                      }}
                    >
                      {Number(li.st_id.replace("ST-", ""))}
                    </div>
                  </Tooltip>
                );
              })}
          </div>
          <div
            style={{ opacity: !(offset < paging_ids.length - 5) ? 0.5 : 1 }}
            className={"p-2 cursor-pointer bg-[#f5f5fB] rounded border"}
            onClick={() => {
              if (offset < paging_ids.length - 10) {
                setoffset(offset + 10);
              }
            }}
          >
            <IoIosArrowForward size={20} />
          </div>
        </div>
        <div className="flex gap-2">
          <Input
            size="sm"
            className="w-[150px] "
            placeholder="search here..."
            value={st_filter}
            onChange={(e) => {
              setst_filter(e.target.value);
              setoffset(0);
            }}
            suffix={
              <HiOutlineX
                onClick={() => {
                  setoffset(0);
                }}
                className="text-lg cursor-pointer ml-1"
              />
            }
          />
          <Select
            //md:w-[200px]
            className=" w-[150px] z-[1000]"
            options={class_options}
            // placement="top"
            menuPlacement="top"
            //           menuPortalTarget={document.body}   // THIS IS KEY
            // styles={{
            //   menuPortal: base => ({ ...base, zIndex: 9999 }),
            // }}
            placeholder="Select class"
            size="sm"
            value={
              class_options.filter((li) => {
                return class_id == li.value;
              })[0]
            }
            onChange={(e) => {
              setclass_id(e.value);
              setclass_name(e.label);
              setsection_id("");
              setoffset(0);
            }}
          />
          <div
            style={{
              padding: "5px 5px 0px 5px",
              borderRadius: "8px",
              border: "1px solid #D1D5DB",
              cursor: "pointer",
            }}
            onClick={() => {
              // setprint_comp(true)
              // create_pdf()
              openDialog();
            }}
          >
            <Tooltip title={"Print"}>
              <HiOutlinePrinter size={24} />
            </Tooltip>
          </div>
        </div>
      </div>
      <Dialog
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
      >
        <h5 className="mb-4">Print Report</h5>
        <DDL
          className={"w-full"}
          selected_arr={classes}
          defaultTitle={"Students"}
          options={student_options}
          title={student_options
            .filter((li) => {
              return classes.includes(parseInt(li.value));
            })
            .map((li) => {
              return li.label;
            })
            .toString()}
          title_maxLength={40}
          checkall={(el) => {
            setclasses(el);
          }}
          select_item={(el, status) => {
            setclasses([...classes, parseInt(el.value)]);
          }}
          remove_item={(el, status) => {
            setclasses(
              classes.filter((li) => {
                return li != parseInt(el.value);
              })
            );
          }}
          prefix="Print"
        />
        <div className="text-right mt-6">
          <Button
            className="ltr:mr-2 rtl:ml-2"
            variant="plain"
            onClick={onDialogClose}
          >
            Cancel
          </Button>
          <Button variant="solid" onClick={onDialogOk}>
            Print
          </Button>
        </div>
      </Dialog>
    </div>
  );
};

export default ProgressReport;