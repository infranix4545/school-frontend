import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import dayjs from "dayjs";
import {
  get_monthly_class_wise_attendence_api,
  get_student_wise_attendence_api,
} from "services/SchoolService";
import {
  page_options,
  SCHOOL_DATA_ENCRYPTION_KEY,
} from "constants/app.constant";
import "../pdf_print.css";
import {
  DatePicker,
  Dropdown,
  Input,
  Select,
  Spinner,
  Tooltip,
  InputGroup,
} from "components/ui";
import DDL from "utilities/DDL";
import { useSelector } from "react-redux";
import { HiDownload, HiX, HiOutlineFilter } from "react-icons/hi";
import { borderColors } from "utilities/color";
import Papa from "papaparse";
import {
  EXCEL,
  PDF,
  check_permission,
  getPermissionsByPath,
} from "constants/app.constant";
import NavHeading from "utilities/NavHeading";
import { useLocation } from "react-router-dom";
import { selectClasses, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import {
  SIDE_NAV_COLLAPSED_WIDTH,
  SIDE_NAV_WIDTH,
} from "constants/theme.constant";
import Student_Wise_Attendence_Comp from "./Print_Comps/Student_Wise_Attendence_Comp";
import moment from "moment";
import CryptoJS from "crypto-js";
import Class_wise_attendance_comp from "./Print_Comps/Class_wise_attendance_comp";
import Class_month_wise_attendance_comp from "./Print_Comps/Class_month_wise_attendance_comp";

const Class_month_wise_attendance = ({ subNav }) => {
  const [loader, setloader] = useState(false);

  const [class_id, setclass_id] = useState("");

  const class_data = useSelector((state) => state.base.class_data.classes);
  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const [classes, setclasses] = useState(
    class_options?.map((item) => item?.label)
  );

  useEffect(() => {
    if (classes.length > 0) {
      setclass_id((prevClassId) =>
        prevClassId === classes[0] ? prevClassId : classes[0]
      );
    }
  }, [classes]);

  const paging_classes = class_options.filter((el) => {
    return classes?.includes(el.value);
  });
  // .concat({ value: "-1", label: "All" });

  const renderToggle = (
    <Tooltip title={"Download"}>
      <div
        className="hover"
        style={{
          padding: "5px",
          borderRadius: "8px",
          border: "1px solid " + borderColors.gray,
          marginTop: "5px",
          cursor: "pointer",
        }}
      >
        <HiDownload size={24} />
      </div>
    </Tooltip>
  );

  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);

  const [isModalOpen, setModalOpen] = useState(false);

  const matches = useMediaQuery("(min-width:1240px)");

  const uiMatches = useMediaQuery("(min-width:1152px)");

  const [FilterDialogIsOpen, setFilterIsOpen] = useState(true);

  const openFilterDialog = () => {
    if (FilterDialogIsOpen) {
      setFilterIsOpen(false);
    } else {
      setFilterIsOpen(true);
    }
  };

  const handleModalOpen = () => {
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const [data, setdata] = useState([]);
  const [pageSize, setPageSize] = useState(page_options[0].value);
  const [total_count, setcount] = useState(0);
  const [offset, setoffset] = useState(0);

  const [page, setpage] = useState(1);

  const [calendarPosition, setCalendarPosition] = useState({ top: 0, left: 0 });
  const rangeRef = useRef(null);

  const [text, settext] = useState("");

  const students = data || [];

  const maxDays = !uiMatches ? 10 : 16;

  const [rangeStart, setRangeStart] = useState(dayjs("2025-07-01"));
  const [rangeEnd, setRangeEnd] = useState(
    dayjs("2025-07-01").add(maxDays - 1, "day")
  );
  const [showCalendar, setShowCalendar] = useState(false);
  const [tempStart, setTempStart] = useState(null);
  const [tempEnd, setTempEnd] = useState(null);
  const [endManuallySelected, setEndManuallySelected] = useState(false);
  // const [calendarPosition, setCalendarPosition] = useState({ top: 0, left: 0 });
  // const rangeRef = useRef(null); // Make sure this ref is used in your range UI element
  const { session_start } = useSelector((state) => state?.base?.session_list);

  const handlePrevious = () => {
    const days = maxDays;
    const newStart = rangeStart.clone().subtract(days, "day");
    const newEnd = newStart.clone().add(days - 1, "day");
    setRangeStart(newStart);
    setRangeEnd(newEnd);
    setTempStart(newStart);
    setTempEnd(newEnd);
  };
  const handleNext = () => {
    const days = maxDays;
    const newStart = rangeStart.clone().add(days, "day");
    const newEnd = newStart.clone().add(days - 1, "day");
    const today = moment();
    if (newStart.isAfter(today)) {
      return;
    }
    setRangeStart(newStart);
    setRangeEnd(newEnd);
    setTempStart(newStart);
    setTempEnd(newEnd);
  };

  const handleRangeChange = (e, type) => {
    const selectedDate = dayjs(e.target.value);

    if (type === "start") {
      const autoEndDate = selectedDate.add(maxDays - 1, "day");
      setTempStart(selectedDate);
      setTempEnd(autoEndDate);
      setEndManuallySelected(false);
    } else {
      setTempEnd(selectedDate);
      setEndManuallySelected(true);
    }
  };

  useEffect(() => {
    if (tempStart && tempEnd) {
      const diff = tempEnd.diff(tempStart, "day");

      if (diff >= 0 && diff <= maxDays - 1) {
        setRangeStart(tempStart);
        setRangeEnd(tempEnd);

        if (endManuallySelected) {
          setShowCalendar(false);
        }
      } else if (diff > maxDays - 1) {
        alert(`Maximum allowed range is ${maxDays} days.`);
      }
    }
  }, [tempStart, tempEnd, endManuallySelected]);

  useEffect(() => {
    if (rangeRef.current && showCalendar) {
      const rect = rangeRef.current.getBoundingClientRect();
      const calendarWidth = 320;
      const centerLeft = (window.innerWidth - calendarWidth) / 2;

      setCalendarPosition({
        top: rect.bottom + window.scrollY + 4,
        left: centerLeft,
      });

      // Reset temp values on calendar open
      setTempStart(rangeStart);
      setTempEnd(rangeEnd);
    }
  }, [showCalendar]);

  // Calculate valid end-date range

  const [class_name, setclass_name] = useState(class_data[0]?.class);
  const minEndDate = tempStart ? tempStart.format("YYYY-MM-DD") : "";
  const maxEndDate = tempStart
    ? tempStart.add(maxDays - 1, "day").format("YYYY-MM-DD")
    : "";

  const [section_id, setsection_id] = useState(0);
  const [section_list, setsection_list] = useState([]);
  // useEffect(() => {
  //     if (classes && Array.isArray(classes)) {
  //         const section_data = class_data
  //             .filter((item) => item?.id == class_id) // Check if item.id is in the classes array
  //             .flatMap((item) => {
  //                 return item.class_sections_tables.map((section) => {
  //                     return {
  //                         label: section.section,
  //                         value: section.id,
  //                     };
  //                 });
  //             });
  //         setsection_id(section_data[0]?.value);
  //         setsection_list(section_data);
  //     }
  // }, [class_id]);
  function transformStudentData(apiData) {
    const studentData = {};

    apiData?.forEach((entry) => {
      const month = entry.month.split("-")[0]; // Extract "Apr" from "Apr-2025"
      const classSection = entry.class_section;
      const strength = parseFloat(entry.strength);

      // If class not yet added, initialize it
      if (!studentData[classSection]) {
        studentData[classSection] = {};
      }

      // Assign strength to the corresponding month
      studentData[classSection][month] = strength;
    });

    return studentData;
  }

  const [print_data, setprint_data] = useState([]);
  const get_data = (print, sec, clas) => {
    const params = {
      start_date: rangeStart.format("YYYY-MM-DD"),
      end_date: rangeEnd.format("YYYY-MM-DD"),
      qry: "",
      section_id: print ? 0 : sec ? sec : section_id,
      classes: print ? classes : clas ? [clas] : [classes[0]],
    };
    get_monthly_class_wise_attendence_api(params)
      .then((res) => {
        if (print == "print" || print == "excel") {
          setprint_data(res?.data?.data);
          if (print != "excel") {
            setprint_comp(true);
            create_pdf();
          } else {
            // downloadXLS(res?.data?.data);
          }
          return;
        } else {
          console.log(transformStudentData(res?.data?.rows));

          setdata(transformStudentData(res?.data?.rows));
          setcount(res?.data?.total);
          return;
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  // 👉 Update rangeEnd when rangeStart or uiMatches change
  // useEffect(() => {
  //     const updatedEnd = rangeStart.clone().add(maxDays - 1, "day");
  //     setRangeEnd(updatedEnd);
  // }, [rangeStart, uiMatches]);

  // 🔁 Fetch data whenever start or uiMatches changes
  useEffect(() => {
    get_data("", section_id, class_id);
  }, [rangeStart, uiMatches]);

  const students_print_data = print_data || [];

  const printattendanceDates =
    students.length > 0
      ? Array.from(
          new Set(
            students[0].attendance_summary
              .split(",")
              .map((entry) => entry.trim())
              .filter(Boolean)
              .map((entry) => entry.split(":")[0])
          )
        )
      : [];

  const groupedStudents = students_print_data.reduce((acc, student) => {
    if (!acc[student.class]) {
      acc[student.class] = [];
    }
    acc[student.class].push(student);
    return acc;
  }, {});

  const ref_p = useRef(null);
  const [print_comp, setprint_comp] = useState(false);

  const generatepdf = useReactToPrint({
    content: () => ref_p.current,
    documentTitle: "Report",
  });

  const create_pdf = () => {
    setTimeout(() => {
      generatepdf();
    }, 200);
  };
  const downloadClasswiseMonthlyAverages = (data) => {
    if (!data || data.length === 0) return;

    // Get month names from the first entry's monthData
    const months = Object.keys(data[0][1]);

    // Create headers: "Class" + months
    const headers = ["Class", ...months];

    // Build rows: each class with its month values
    const rows = data.map(([className, monthData]) => {
      const values = months.map((month) => monthData[month] ?? 0);
      return [className, ...values];
    });

    // Combine into final CSV array
    const csvArray = [headers, ...rows];

    // Convert to CSV
    const csv = Papa.unparse(csvArray);

    // Trigger CSV download
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "classwise_monthly_attendance.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const [showCalendar2, setShowCalendar2] = useState(false);

  const months = [
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
    "Jan",
    "Feb",
    "Mar",
  ];

  return (
    <>
      <NavHeading heading={"Monthly Class Log"} />
      {print_comp && (
        <Class_month_wise_attendance_comp ref_p={ref_p} data={data} />
      )}
      <div className="flex w-full justify-between items-center px-2 bg-white ">
        <div className="flex gap-2">
          <span style={{ fontSize: "18px" }}>
            {" "}
            {"Records"}{" "}
            {Object.entries(data) && "(" + Object.entries(data)?.length + ")"}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
          }}
          className="px-4"
        >
          {matches && (
            <motion.div
              className="flex"
              animate={{
                opacity: FilterDialogIsOpen ? 1 : 0,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                borderRadius: "8px",
                visibility: FilterDialogIsOpen ? "visible" : "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap", // makes it responsive on small screens
                  gap: "10px",
                }}
              >
                {/* Left/Right Controls */}
                {/* <div className="relative flex items-center gap-3">
                                    <button
                                        onClick={handlePrevious}
                                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                    >
                                        &lt;
                                    </button>

                                    <div
                                        ref={rangeRef}
                                        className="font-medium cursor-pointer px-3 py-1 border rounded bg-white hover:bg-gray-100"
                                        onClick={() => setShowCalendar(!showCalendar)}
                                    >
                                        {`${rangeStart.format("DD-MMM")} - ${rangeEnd.format(
                                            "DD-MMM"
                                        )}`}
                                    </div>

                                    <button
                                        onClick={handleNext}
                                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                    >
                                        &gt;
                                    </button>
                                </div> */}
                {/* <div>
                                    <Input
                                        size="sm"
                                        value={text}
                                        className="w-[120px]"
                                        placeholder="Search..."
                                        onChange={(e) => {
                                            settext(e.target.value);
                                        }}
                                    />
                                </div> */}
                <InputGroup size="sm">
                  {/* <DDL
                                        className={"w-[170px]"}
                                        selected_arr={classes}
                                        defaultTitle={"Classes"}
                                        options={class_options}
                                        title={class_options
                                            .filter((li) => {
                                                return classes.includes((li.label));
                                            })
                                            .map((li) => {
                                                return li.label;
                                            })
                                            .toString()}
                                        title_maxLength={13}
                                        checkall={(elList) => {
                                            setclasses(elList.map(el => el.label));
                                        }}
                                        select_item={(el, status) => {
                                            setclasses([...classes, el.label]);
                                        }}
                                        remove_item={(el, status) => {
                                            setclasses(classes.filter(li => li !== el.label));
                                        }}


                                        prefix="classes"
                                    /> */}
                  {/* <Select
                                            isDisabled={classes?.length > 1}
                                            placeholder="Sec.."
                                            className="w-[90px]"
                                            options={section_list}
                                            value={
                                                section_id > 0
                                                    ? section_list.filter((el) => {
                                                        return el.value == section_id;
                                                    })
                                                    : ""
                                            }
                                            onChange={(e) => {
                                                setsection_id(e.value);
                                                setsection_name(e.label);
                                            }}
                                        /> */}
                </InputGroup>
              </div>
            </motion.div>
          )}

          {/* <div
                        style={{
                            padding: "5px 5px 0px 5px",

                            borderRadius: "8px",

                            border: "1px solid #D1D5DB",

                            cursor: "pointer",
                        }}
                        // onClick={openDialog}

                        onClick={matches ? openFilterDialog : handleModalOpen}
                    >
                        <Tooltip title={"Filter"}>
                            <HiOutlineFilter size={24} />
                        </Tooltip>
                    </div> */}
          {(check_permission(permissions, EXCEL) ||
            check_permission(permissions, PDF)) && (
            <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
              {check_permission(permissions, EXCEL) && (
                <Dropdown.Item
                  onClick={async () => {
                    // get_class_wise_fees(true, true);
                    // get_data("excel", null);
                    downloadClasswiseMonthlyAverages(Object.entries(data));
                  }}
                  eventKey="a"
                >
                  <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
                </Dropdown.Item>
              )}
              {check_permission(permissions, PDF) && (
                <Dropdown.Item eventKey="b">
                  <p
                    onClick={() => {
                      // get_class_wise_fees(true, false);
                      setprint_comp(true);
                      create_pdf();
                      // get_data("print", null);
                    }}
                    style={{ textAlign: "center", width: "100%" }}
                  >
                    PDF
                  </p>
                </Dropdown.Item>
              )}
            </Dropdown>
          )}
        </div>
      </div>
      <div className="w-full">
        <div
          // className="overflow-x-auto"
          className="w-full"
        >
          <table
            // className="min-w-full"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              tableLayout: "fixed",
            }}
          >
            <thead
              style={{
                display: "table",
                width: "100%",
                tableLayout: "fixed",
              }}
            >
              <tr
                className={`font-semibold ${uiMatches ? "" : "text-[11px]"}`}
                style={{
                  //   width: "100%",
                  //   tableLayout: "fixed",
                  color: "#000",
                  borderTop: "1px dashed black",
                  borderBottom: "1px dashed black",
                }}
              >
                <th className="py-2 text-center">#</th>
                <th
                  className={`${
                    uiMatches ? "w-[10%]" : "w-[15%]"
                  } py-2 text-left`}
                >
                  Class
                </th>
                {months.map((month) => (
                  <th key={month} className="px-1 py-2 text-center">
                    {month}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody
              style={{
                display: "block",
                height: "calc(100dvh - 189px)",
                overflowY: "auto",
                width: "100%",
              }}
            >
              {Object.entries(data)?.map(([className, row], index) => (
                <tr
                  key={className}
                  style={{
                    display: "table",
                    width: "100%",
                    tableLayout: "fixed",
                  }}
                  className={`${
                    uiMatches ? "" : "text-[12px]"
                  } border-b hover:bg-gray-50 text-black`}
                >
                  <td className="text-center py-2">{index + 1}</td>

                  <td
                    className={`${
                      uiMatches ? "w-[10%]" : "w-[15%]"
                    } py-2 font-medium`}
                  >
                    {className}
                  </td>
                  {months.map((month, index) => {
                    const bgColorClass =
                      index % 2 == 0 ? "bg-gray-100" : "bg-white";
                    return (
                      <>
                        <td
                          key={month}
                          className={` text-center ${bgColorClass}`}
                        >
                          {row[month] !== null && row[month] !== undefined
                            ? Number(row[month]) === 0
                              ? "0.00"
                              : Number(row[month]) < 10
                              ? `0${Number(row[month]).toFixed(2)}`
                              : Number(row[month]).toFixed(2)
                            : "-"}
                        </td>
                      </>
                    );
                  })}
                </tr>
              ))}
            </tbody>

            <tfoot
              className={`h-[35px] font-semibold  ${
                uiMatches ? "" : "text-[11px]"
              }`}
              style={{
                display: "table",
                width: "100%",
                tableLayout: "fixed",
                color: "#000",
                borderTop: "1px solid #ccc",
              }}
            >
              <tr className="font-semibold  text-black border-t border-dashed border-black">
                <td className="px-2 py-2 text-left"></td>
                <td
                  className={`${
                    uiMatches ? "w-[10%]" : "w-[15%]"
                  } py-2 text-left`}
                >
                  Average
                </td>

                {months.map((month) => {
                  let total = 0;
                  let count = 0;

                  Object.values(data).forEach((row) => {
                    if (row[month] !== null && row[month] !== undefined) {
                      total += Number(row[month]);
                      count += 1;
                    }
                  });

                  const average = count ? (total / count).toFixed(2) : "-";

                  return (
                    <td
                      key={month}
                      className={`${
                        uiMatches ? "px-1" : "px-0.5"
                      } py-2 text-center`}
                    >
                      {average !== "-" ? average + "%" : "-"}
                    </td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {showCalendar && (
        // <div className="relative overflow-x-hidden">
        <div
          className="absolute z-50 bg-white p-4 border rounded shadow-md flex gap-4"
          style={{
            top: calendarPosition.top,
            left: calendarPosition.left,
            position: "absolute",
            maxWidth: "calc(100vw - 32px)", // prevent horizontal overflow
            overflowX: "auto", // allow scroll within calendar, not page
          }}
        >
          <div>
            <label className="block text-sm mb-1">Start Date</label>
            <input
              type="date"
              value={tempStart ? tempStart.format("YYYY-MM-DD") : ""}
              onChange={(e) => handleRangeChange(e, "start")}
              className="border px-2 py-1 rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">End Date</label>
            <input
              type="date"
              value={tempEnd ? tempEnd.format("YYYY-MM-DD") : ""}
              onChange={(e) => handleRangeChange(e, "end")}
              className="border px-2 py-1 rounded"
              disabled={!tempStart}
              min={minEndDate}
              max={maxEndDate}
              placeholder="dd/mm/yyyy"
            />
          </div>
        </div>
        // </div>
      )}
      {/* Modal Filter (Mobile) */}
      {!matches && isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-[600px] relative">
            <div className="flex justify-between items-center pb-2">
              <h4 className="">Filters</h4>
              <button
                className="text-gray-600 hover:text-gray-800"
                onClick={handleModalClose}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="grid gap-3 p-4">
              {/* Row 1: Date Picker + Search Input */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Date Range Picker */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevious}
                    className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                  >
                    &lt;
                  </button>
                  <div
                    ref={rangeRef}
                    className="px-4 py-1 border rounded bg-white font-medium cursor-pointer hover:bg-gray-100"
                    onClick={() => setShowCalendar2(!showCalendar2)}
                  >
                    {`${rangeStart.format("DD-MMM")} - ${rangeEnd.format(
                      "DD-MMM"
                    )}`}
                  </div>
                  <button
                    onClick={handleNext}
                    className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                  >
                    &gt;
                  </button>
                </div>

                {/* Search Input */}
                <Input
                  size="sm"
                  value={text}
                  className="w-full max-w-[160px]"
                  placeholder="Search..."
                  onChange={(e) => settext(e.target.value)}
                />
              </div>

              {/* Row 2: Dropdowns */}
              <div className="flex flex-wrap gap-3 items-center">
                {/* Class Dropdown */}
                <InputGroup size="sm">
                  <DDL
                    className="w-full max-w-[200px]"
                    selected_arr={classes}
                    defaultTitle="Classes"
                    options={class_options}
                    title={class_options
                      .filter((li) => classes.includes(parseInt(li.value)))
                      .map((li) => li.label)
                      .toString()}
                    title_maxLength={13}
                    checkall={(el) => setclasses(el)}
                    select_item={(el) =>
                      setclasses([...classes, parseInt(el.value)])
                    }
                    remove_item={(el) =>
                      setclasses(
                        classes.filter((li) => li !== parseInt(el.value))
                      )
                    }
                    prefix="classes"
                  />
                </InputGroup>
              </div>
            </div>

            {showCalendar2 && (
              // <div className="relative overflow-x-hidden">
              <div
                className="absolute z-50 bg-white p-4 border rounded shadow-md flex gap-4"
                style={{
                  top: calendarPosition.top,
                  left: calendarPosition.left,
                  position: "absolute",
                  maxWidth: "calc(100vw - 32px)", // prevent horizontal overflow
                  overflowX: "auto", // allow scroll within calendar, not page
                }}
              >
                <div>
                  <label className="block text-sm mb-1">Start Date</label>
                  <input
                    type="date"
                    value={tempStart ? tempStart.format("YYYY-MM-DD") : ""}
                    onChange={(e) => handleRangeChange(e, "start")}
                    className="border px-2 py-1 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">End Date</label>
                  <input
                    type="date"
                    value={tempEnd ? tempEnd.format("YYYY-MM-DD") : ""}
                    onChange={(e) => handleRangeChange(e, "end")}
                    className="border px-2 py-1 rounded"
                    disabled={!tempStart}
                    min={minEndDate}
                    max={maxEndDate}
                    placeholder="dd/mm/yyyy"
                  />
                </div>
              </div>
              // </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Class_month_wise_attendance;