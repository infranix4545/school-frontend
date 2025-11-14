import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import dayjs from "dayjs";
import { get_student_wise_attendence_api } from "services/SchoolService";
import { page_options, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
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

import Student_Wise_Attendence_Comp from "./Print_Comps/Student_Wise_Attendence_Comp";
import moment from "moment";

const StudentWiseAttendanceReport = ({ subNav }) => {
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
        class_options?.map((item) => item?.value)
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

    const attendanceDates =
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

    const parseAttendance = (summary) => {
        const statusMap = {};
        summary
            .split(",")
            .map((entry) => entry.trim())
            .filter(Boolean)
            .forEach((entry) => {
                const [date, type, value] = entry.split(":");

                if (date) {
                    if (type === "H") {
                        statusMap[date] = "H"; // Preserve H (holiday)
                    } else if (value === "true") {
                        statusMap[date] = "P"; // Present
                    } else if (value === "false") {
                        statusMap[date] = "A"; // Absent
                    }
                }
            });
        return statusMap;
    };

    const maxDays = !uiMatches ? 10 : 15;
    const [rangeEnd, setRangeEnd] = useState(dayjs()); // today
    const [rangeStart, setRangeStart] = useState(dayjs().subtract(maxDays - 1, "day"));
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
    useEffect(() => {
        if (classes && Array.isArray(classes)) {
            const section_data = class_data
                .filter((item) => item?.id == class_id)
                .flatMap((item) => {
                    return item.class_sections_tables.map((section) => ({
                        label: section.section,
                        value: section.id,
                    }));
                })
                .sort((a, b) => a.label.localeCompare(b.label)); // Sort by label ascending

            setsection_id(section_data[0]?.value);
            setsection_list(section_data);
        }
    }, [class_id]);

    const [print_data, setprint_data] = useState([]);
    const get_data = (print, sec, clas) => {
        const params = {
            start_date: rangeStart.format("YYYY-MM-DD"),
            end_date: rangeEnd.format("YYYY-MM-DD"),
            qry: '',
            section_id: print ? 0 : sec ? sec : section_id,
            classes: print ? classes : clas ? [clas] : [classes[0]]
        }
        get_student_wise_attendence_api(params)
            .then((res) => {
                if (print == "print" || print == "excel") {
                    setprint_data(res?.data?.data);
                    if (print != "excel") {
                        setprint_comp(true);
                        create_pdf();
                    } else {
                        downloadXLS(res?.data?.data);
                    }
                    return;
                } else {
                    setdata(res?.data?.data);
                    setcount(res?.data?.total);
                    return;
                }
            })
            .catch((err) => {
                console.error(err);
            });
    };
    // 👉 Update rangeEnd when rangeStart or uiMatches change
    useEffect(() => {
        const updatedEnd = rangeStart.clone().add(maxDays - 1, "day");
        setRangeEnd(updatedEnd);
    }, [rangeStart, uiMatches]);

    // 🔁 Fetch data whenever start or uiMatches changes
    useEffect(() => {
        get_data('', section_id, class_id);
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

    const orderedClassNames = Object.keys(groupedStudents).sort(); // Sort alphabetically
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
    const downloadXLS = (arr) => {
        const key_array = [
            "#",
            "Reg#",
            "Student Name",
            "Class",
            ...printattendanceDates.map((date) =>
                new Date(date).getDate().toString().padStart(2, "0")
            ),
            "Attendance",
        ];

        const xl_data = arr?.map((student, index) => {
            const attendance = parseAttendance(student.attendance_summary);
            const values = printattendanceDates.map(
                (date) => attendance[date] || "A"
            );
            const totalPresent = values.filter((val) => val === "P").length;
            const totalDays = printattendanceDates.length;
            const percent = parseFloat((totalPresent / totalDays) * 100).toFixed(2);

            return [
                index + 1,
                student.regno,
                student.name,
                student.class,
                ...values,
                `${totalPresent.toString().padStart(2, "0")}/${totalDays
                    .toString()
                    .padStart(2, "0")} - ${percent}%`,
            ];
        });

        const dataArray = [key_array, ...xl_data];
        const csv = Papa.unparse(dataArray);

        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "student_attendance.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    const [showCalendar2, setShowCalendar2] = useState(false)
    // Compute totals before rendering
    const filteredStudents = students.filter((student) => {
        const search = text.toLowerCase();
        return (
            student.name.toLowerCase().includes(search) ||
            student.regno.toLowerCase().includes(search)
        );
    });

    const totalPresentPerDay = Array(attendanceDates.length).fill(0);
    let grandTotalPresent = 0;
    let grandTotalDays = 0;
    let studentTotalPercent = 0;

    const today = new Date();

    const processedStudents = filteredStudents.map((student) => {
        const attendance = parseAttendance(student.attendance_summary);
        const values = attendanceDates.map((date) => attendance[date] || "A");

        let studentTotalPresent = 0;
        let studentValidDays = 0;

        values.forEach((val, idx) => {
            const date = new Date(attendanceDates[idx]);
            const isSunday = date.getDay() === 0;
            const isHoliday = val === "H";
            const isFuture = date > today;

            if (!isSunday && !isHoliday && !isFuture) {
                if (val === "P") {
                    totalPresentPerDay[idx]++;
                    studentTotalPresent++;
                }
                studentValidDays++;
            }
        });

        grandTotalPresent += studentTotalPresent;
        grandTotalDays += studentValidDays;

        const percent = studentValidDays > 0
            ? ((studentTotalPresent / studentValidDays) * 100).toFixed(2)
            : "0.00";

        studentTotalPercent += parseFloat(percent);

        return {
            ...student,
            values,
            totalPresent: studentTotalPresent,
            totalDays: studentValidDays,
            percent,
        };
    });
    const calendarRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                rangeRef.current &&
                calendarRef.current &&
                !rangeRef.current.contains(event.target) &&
                !calendarRef.current.contains(event.target)
            ) {
                setShowCalendar(false);
            }
        };
        if (showCalendar) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showCalendar]);


    return (
        <>
            <NavHeading heading={"Student-wise Attendance"} />
            {print_comp && (
                <Student_Wise_Attendence_Comp
                    ref_p={ref_p}
                    orderedClassNames={orderedClassNames}
                    attendanceDates={printattendanceDates}
                    groupedStudents={groupedStudents}
                />
            )}
            <div className="flex w-full justify-between items-center px-2 bg-white border-b">
                <div className="flex gap-2">
                    <span style={{ fontSize: "18px" }}>
                        {" "}
                        {"Records"} {total_count && "(" + total_count + ") "}{" | "}
                    </span>
                    <div
                        className=" flex justify-between items-center "
                    // style={{ color: "#000" }}
                    >
                        <div className="flex items-center">
                            <span className="text-[16px]">
                                <span className="text-[12px]"></span> CLASS : {class_name}
                            </span>
                            {section_list?.length > 1 ? (
                                <select
                                    value={section_id}
                                    onChange={(e) => {
                                        setsection_id(e.target.value);
                                        get_data("", e.target.value, class_id);
                                    }}
                                    className="border ml-2 border-gray-300 rounded px-2 py-1 text-[12px] bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    style={{ minWidth: "70px" }}
                                >
                                    {section_list
                                        ?.slice()
                                        .sort((a, b) => a.label.localeCompare(b.label))
                                        .map((section) => (
                                            <option key={section.value} value={section.value}>
                                                {section.label}
                                            </option>
                                        ))}
                                </select>
                            ) : (
                                <span className="py-1 text-[16px] ">
                                    {"/"}{section_list?.[0]?.label || "-"}
                                </span>
                            )}

                        </div>
                    </div>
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
                                <div className="relative flex items-center gap-3">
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
                                </div>
                                <div>
                                    <Input
                                        size="sm"
                                        value={text}
                                        className="w-[120px]"
                                        placeholder="Search..."
                                        onChange={(e) => {
                                            settext(e.target.value);
                                        }}
                                    />
                                </div>
                                <InputGroup size="sm">
                                    <DDL
                                        className={"w-[170px]"}
                                        selected_arr={classes}
                                        defaultTitle={"Classes"}
                                        options={class_options}
                                        title={class_options
                                            .filter((li) => {
                                                return classes.includes(parseInt(li.value));
                                            })
                                            .map((li) => {
                                                return li.label;
                                            })
                                            .toString()}
                                        title_maxLength={13}
                                        checkall={(el) => {
                                            setclasses(el);
                                        }}
                                        select_item={(el, status) => {
                                            setclasses([...classes, parseInt(el.value)]);
                                            const section_data = class_data
                                                .filter((item) => item?.id == el.value)
                                                .flatMap((item) => {
                                                    return item.class_sections_tables.map((section) => ({
                                                        label: section.section,
                                                        value: section.id,
                                                    }));
                                                })
                                                .sort((a, b) => a.label.localeCompare(b.label)); // Sort by label ascending
                                            get_data('', section_data[0]?.value, el.value);                                            

                                        }}
                                        remove_item={(el, status) => {
                                            setclasses(
                                                classes.filter((li) => {
                                                    return li != parseInt(el.value);
                                                })
                                            );
                                        }}
                                        prefix="classes"
                                    />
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

                    <div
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
                    </div>
                    {(check_permission(permissions, EXCEL) ||
                        check_permission(permissions, PDF)) && (
                            <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
                                {check_permission(permissions, EXCEL) && (
                                    <Dropdown.Item
                                        onClick={async () => {
                                            // get_class_wise_fees(true, true);
                                            get_data("excel", null);
                                            // downloadXLS(print_fee_arr, fee_arr);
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
                                                // setprint_comp(true);
                                                get_data("print", null);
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
            <div
                className="w-full"
                style={
                    {
                        // height: "calc(100vh - 112px - 60px)", // 112px is space above (e.g., header), 48px is height of bottom bar
                        // overflowY: "auto",
                        // display: "flex",
                        // flexDirection: "column",
                    }
                }
            >
                <div
                    id="content_div"
                    className="w-full" // px-2
                >
                    {loader ? (
                        <Spinner />
                    ) : (
                        <>
                            <div
                            >


                                <table
                                    style={{
                                        width: "100%",
                                        // height: "100%",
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
                                            style={{
                                                color: "#000",
                                                borderTop: "1px dashed  #000",
                                                borderBottom: "1px dashed #000",
                                            }}
                                            className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`}
                                        >
                                            <th className=" text-center w-[5%]">#</th>
                                            <th style={{ textAlign: "start", width: "10%" }}>
                                                {"Reg#"}
                                            </th>
                                            <th className="pl-2 text-left w-[20%]">Name</th>
                                            {attendanceDates.map((date, i) => (
                                                <th
                                                    key={i}
                                                    className={`pr-2 text-center ${uiMatches ? "w-[35px]" : "w-[30px]"
                                                        }`}
                                                >
                                                    {new Date(date).getDate().toString().padStart(2, "0")}
                                                </th>
                                            ))}
                                            <th className="pr-2 text-center w-[15%]">Attendance</th>
                                        </tr>
                                    </thead>
                                    <tbody
                                        style={{
                                            display: "block",
                                            height: "calc(100dvh - 186px - 54px)",

                                            overflowY: "auto",
                                            width: "100%",
                                        }}
                                    >
                                        {students
                                            .filter((student) => {
                                                const search = text.toLowerCase();
                                                return (
                                                    student.name.toLowerCase().includes(search) ||
                                                    student.regno.toLowerCase().includes(search)
                                                );
                                            })
                                            .map((student, index) => {
                                                const attendance = parseAttendance(
                                                    student.attendance_summary
                                                );
                                                // const values = attendanceDates.map((date) => attendance[date] || "A");
                                                const values = attendanceDates.map(
                                                    (date) => attendance[date] || "A"
                                                );

                                                const totalPresent = values.filter(
                                                    (val) => val === "P"
                                                ).length;
                                                // const totalDays = attendanceDates.length;
                                                const totalDays = attendanceDates.filter((date, idx) => {
                                                    const val = values[idx];
                                                    const day = new Date(date).getDay();
                                                    const isSunday = day === 0;
                                                    const isHoliday = val === "H";
                                                    const isFutureDate = new Date(date) > new Date();

                                                    return !isSunday && !isHoliday && !isFutureDate;
                                                }).length;

                                                const percent = parseFloat(
                                                    (totalPresent / totalDays) * 100
                                                ).toFixed(2);

                                                return (
                                                    <tr
                                                        key={student.stu_id}
                                                        style={{
                                                            display: "table",
                                                            width: "100%",
                                                            tableLayout: "fixed",
                                                            color: "#000",
                                                        }}
                                                        className={`h-[40px] border-b border-gray-200 cursor-pointer hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"
                                                            }`}
                                                    >
                                                        <td className="text-center w-[5%]">{index + 1}</td>
                                                        <td className="text-start w-[10%]">
                                                            {student.regno}
                                                        </td>

                                                        <td className="pl-2 text-left w-[20%]">
                                                            {student.name}
                                                        </td>
                                                        {/* <td className="text-start pl-2 w-[8%]">
                                                            {student.class}
                                                        </td> */}
                                                        {values.map((val, idx) => {
                                                            const date = attendanceDates[idx];
                                                            const day = new Date(date).getDay(); // 0 = Sunday
                                                            const isSunday = day === 0;
                                                            const isHoliday = val === "H";
                                                            const isFutureDate = new Date(date) > new Date();

                                                            const bgColorClass = isHoliday
                                                                ? "bg-blue-100"
                                                                : isSunday
                                                                    ? "bg-red-100"
                                                                    : idx % 2 === 0
                                                                        ? "bg-gray-100"
                                                                        : "bg-white";

                                                            const displayValue =
                                                                isFutureDate && !isSunday && !isHoliday
                                                                    ? "-"
                                                                    : isSunday
                                                                        ? "S"
                                                                        : val;

                                                            return (
                                                                <td
                                                                    key={idx}
                                                                    className={`text-center ${uiMatches ? "w-[35px]" : "w-[28px]"} ${val === "A" && "font-bold"} ${bgColorClass}`}
                                                                >
                                                                    {displayValue}
                                                                </td>
                                                            );
                                                        })}


                                                        <td className="text-center px-2 w-[15%]">{`${totalPresent
                                                            ?.toString()
                                                            .padStart(2, "0")}/${totalDays
                                                                ?.toString()
                                                                .padStart(2, "0")} - ${percent}%`}</td>
                                                    </tr>
                                                );
                                            })}
                                    </tbody>


                                    <tr
                                        className={`h-[35px] font-semibold  ${uiMatches ? "" : "text-[11px]"
                                            }`}
                                        style={{
                                            display: "table",
                                            width: "100%",
                                            tableLayout: "fixed",
                                            color: "#000",
                                            borderTop: "2px solid #ccc",
                                        }}
                                    >
                                        <td className="text-center w-[5%]">{total_count}</td>
                                        <td className="text-start w-[30%]">Total</td>
                                        {/* <td className="pl-2 text-left w-[19%]"></td> */}
                                        {/* 
                                        {totalPresentPerDay.map((count, idx) => {
                                            const firstStudentAttendance = parseAttendance(filteredStudents[0]?.attendance_summary || "{}");

                                            const date = new Date(attendanceDates[idx]);
                                            const isSunday = date.getDay() === 0;
                                            const val = filteredStudents[0]?.attendance_summary?.[attendanceDates[idx]];
                                            // console.log("attendanceDates", attendanceDates[idx]);
                                            console.log('===>', filteredStudents[0]?.attendance_summary);

                                            const isHoliday = val === "H";

                                            return (
                                                <td
                                                    key={idx}
                                                    className={`text-center border-l border-r border-gray-300 ${uiMatches ? "w-[35px]" : "w-[28px]"}`}
                                                >
                                                    {(isHoliday || isSunday) ? "-" : Math.round(count)}
                                                </td>
                                            );
                                        })} */}

                                        {totalPresentPerDay.map((count, idx) => {
                                            const firstStudentAttendance = parseAttendance(filteredStudents[0]?.attendance_summary || "{}");

                                            const dateStr = attendanceDates[idx];
                                            const status = firstStudentAttendance[dateStr]; // e.g., "P", "A", "H", "S"

                                            const isHoliday = status === "H";
                                            const isSunday = status === "S";

                                            return (
                                                <td
                                                    key={idx}
                                                    className={`text-center border-l border-r border-gray-300 ${uiMatches ? "w-[36px]" : "w-[29px]"}`}
                                                >
                                                    {(isHoliday || isSunday) ? "-" : Math.round(count)}
                                                </td>
                                            );
                                        })}



                                        <td className="text-center px-2 w-[15%]">
                                            <td className="text-center px-2 w-[15%]">
                                                {isNaN(studentTotalPercent / total_count)
                                                    ? "0.00%"
                                                    : `${(studentTotalPercent / total_count).toFixed(2)}%`}
                                            </td>


                                        </td>
                                    </tr>
                                </table>
                            </div>
                        </>
                    )}
                </div>
            </div>
            <div
                style={{ position: "fixed", bottom: "0px" }}
                className="w-full flex items-center gap-2 bg-white border-t p-2 overflow-x-auto"
            >
                {paging_classes.length > 0 &&
                    paging_classes.map((li) => {
                        const isSelected = li.value === class_id;

                        const baseStyle = {
                            padding: "8px",
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                            borderRadius: "6px",
                            transition: "all 0.15s ease-in-out",
                            fontSize: uiMatches ? "14px" : "12px",
                            ...(isSelected
                                ? {
                                    backgroundColor: "#F3F5FF",
                                    color: "#5046E3",
                                    fontWeight: "600",
                                }
                                : {
                                    color: "#000000",
                                }),
                        };

                        return (
                            <div
                                key={li.value}
                                style={baseStyle}
                                onClick={() => {
                                    setclass_name(li?.label)
                                    setclass_id(li.value)
                                    const section_data = class_data
                                        .filter((item) => item?.id == li.value) // Check if item.id is in the classes array
                                        .flatMap((item) => {
                                            return item.class_sections_tables.map((section) => {
                                                return {
                                                    label: section.section,
                                                    value: section.id,
                                                };
                                            });
                                        }).sort((a, b) => a.label.localeCompare(b.label))
                                    get_data('', section_data[0]?.value, li.value)
                                }}
                            >
                                {li.label}
                            </div>
                        );
                    })}
            </div>

            {showCalendar && (
                // <div className="relative overflow-x-hidden">
                <div
                    ref={calendarRef}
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
                                        {`${rangeStart.format("DD-MMM")} - ${rangeEnd.format("DD-MMM")}`}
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
                                        select_item={(el) => setclasses([...classes, parseInt(el.value)])}
                                        remove_item={(el) =>
                                            setclasses(classes.filter((li) => li !== parseInt(el.value)))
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

export default StudentWiseAttendanceReport;