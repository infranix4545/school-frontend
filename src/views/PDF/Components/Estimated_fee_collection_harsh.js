import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import "../pdf_print.css";
import {
    get_class_header_names_api,
    get_Estimated_Collection_api,
    get_fee_collection_chart_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import {
    Dropdown,
    InputGroup,
    Select,
    Spinner,
    Tooltip,
    Table
} from "components/ui";
import { useDispatch, useSelector } from "react-redux";
import "./DDL_css.css";
import DDL from "utilities/DDL";
import { month_options } from "utilities/GetMonths";
import Fee_collection_chart_comp from "./Print_Comps/Fee_collection_comp";
import { HiDownload, HiOutlineFilter } from "react-icons/hi";
import { borderColors } from "utilities/color";
import Papa from "papaparse";
import Not_found_comp from "utilities/Not_found";
import { ImSpinner9 } from "react-icons/im";
import NavHeading from "utilities/NavHeading";
import { getSchoolDetails } from "store/base/classSlice";
import CryptoJS from "crypto-js";
import { check_permission, EXCEL, getPermissionsByPath, PDF, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import Get_rounded_num, { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import TFoot from "components/ui/Table/TFoot";
import StickyTableFooter from "components/ui/StickyFooter";
const { Tr, Th, Td, THead, TBody } = Table
const Estimated_Fee_collection = ({ subNav }) => {
    const ref_p = useRef(null);
    const [fee_arr, setfee_arr] = useState({});
    // const [start_date, setstart_date] = useState(new Date())
    // const [end_date, setend_date] = useState(new Date());
    const { user } = useSelector((state) => state?.auth);
    const store = useSelector((state) => state?.base?.session_list);
    // console.log("store", store);

    const store_data = useSelector(
        (state) => state?.base?.class_data?.school_details
    );
    // console.log("session_from", store_data?.session_from);
    // console.log("session_to", store_data?.session_to);

    const parsed_user_data = user
        ? JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        )
        : {};


    const db_name = parsed_user_data.db_name;
    const dispatch = useDispatch();
    const [class_id, setclass_id] = useState(0);
    const [section_id, setsection_id] = useState(0);
    const [classes, setclasses] = useState([]);
    const [sections, setsections] = useState([]);
    const [class_name, setclass_name] = useState("");
    const [section_name, setsection_name] = useState("");
    const [section_list, setsection_list] = useState([]);
    const [content_display, setcontent_display] = useState("none");
    const [print_comp, setprint_comp] = useState(false);
    const [print_fee_arr, setprint_fee_arr] = useState([]);
    const currentMonth = new Date().getMonth() + 1;


    const [selected_month_list, setselected_month_list] = useState([currentMonth]);

    const [header_options, setheader_options] = useState([]);
    const [selected_header, setselected_header] = useState([]);
    const startMonth = useSelector(
        (state) => state.base.session_list.session_start
    );
    const [loader, setloader] = useState(false);

    const [headWiseCollection, setHeadWiseCollection] = useState([]);

    const redux_data = useSelector(state => state.base.session_list)

    const generatepdf = useReactToPrint({
        documentTitle: "",
        content: () => ref_p.current,
    });

    const create_pdf = () => {
        setTimeout(() => {
            generatepdf();
        }, 200);
    };
    useEffect(() => {
        if (classes.length > 0) {
            // console.log();
            const section_data = class_data
                .filter((item) => {
                    return classes.includes(item.id);
                })
                .map((item) => {
                    return item.class_sections_tables.map((item) => {
                        return {
                            label: item.section,
                            value: item.id,
                        };
                    });
                })[0];
            setsection_list(section_data);
        }
    }, [classes]);

    const class_data = useSelector((state) => state.base.class_data.classes);
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id,
        };
    });

    // Close the dropdown if the user clicks outside of it
    window.onclick = function (event) {
        var dropdown = document.querySelector(".dropdown");
        if (
            dropdown &&
            event.target != dropdown &&
            !dropdown.contains(event.target)
        ) {
            // document.getElementById("dropdownContent").style.display = "none";
            setcontent_display("none");
        }
    };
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
    const downloadXLS = (arr) => {
        if (arr.length != 0 && arr?.result?.length != 0) {
            const key_array =
                arr?.header &&
                arr?.header?.length > 0 &&
                arr?.header.map((el, index) => {
                    return el;
                });
            const xl_data =
                arr?.result &&
                arr?.result?.length > 0 &&
                arr?.result.map((li) =>
                    li.map((el, index) => {
                        return el;
                    })
                );

            const dataArray = [key_array, ...xl_data];
            const csv = Papa.unparse(dataArray);

            const blob = new Blob([csv], { type: "text/csv" });
            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "Headwise_Collection.csv";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };
    // Example usage: Show only "Economics" data
    const filterDataByHeader = (selected_month_list, selectedHeaders, data) => {
        if (!data || !data.header || !data.result) {
            console.error("Invalid data structure:", data);
            return;
        }

        const { header, result } = data;

        const hasTotalColumn = header.includes("Total");
        const totalColumnIndex = header.indexOf("Total");

        // 1. Filter rows: keep only selected months and always include "Total" row
        const filteredRows = selected_month_list?.length
            ? result.filter(row => {
                const month = row[0];
                return month === "Total" || selected_month_list.includes(getMonthIndex(month));
            })
            : result;

        // 2. Handle header selection
        let headersToUse = selectedHeaders?.length ? selectedHeaders : header.slice(1); // skip "Month" at index 0
        const alwaysInclude = ["Month"];
        if (hasTotalColumn && !headersToUse.includes("Total")) {
            headersToUse.push("Total");
        }

        const finalHeaderNames = [...new Set([...alwaysInclude, ...headersToUse])];
        const selectedIndexes = finalHeaderNames
            .map(h => header.indexOf(h))
            .filter(i => i !== -1);

        if (selectedIndexes.length <= 1) {
            console.error("No valid headers found:", selectedHeaders);
            return;
        }

        // 3. Separate data rows and total row
        const dataRows = filteredRows.filter(row => row[0] !== "Total");

        // 4. Recalculate Total row
        const recalculatedTotalRow = [];
        for (let i = 0; i < header.length; i++) {
            if (i === 0) {
                recalculatedTotalRow[i] = "Total";
                continue;
            }

            const sum = dataRows.reduce((acc, row) => {
                const val = parseFloat(row[i]);
                return acc + (isNaN(val) ? 0 : val);
            }, 0);

            recalculatedTotalRow[i] = Number.isFinite(sum) ? sum : "";
        }

        // 5. Extract only selected columns from rows
        const finalResult = dataRows.map(row => selectedIndexes.map(i => row[i]));

        // 6. Add recalculated total row
        const selectedTotalRow = selectedIndexes.map(i => recalculatedTotalRow[i]);
        finalResult.push(selectedTotalRow);

        // 7. Prepare selected headers
        const finalHeaders = selectedIndexes.map(i => header[i]);

        return {
            header: finalHeaders,
            result: finalResult,
        };
    };




    // Helper function to map month names to their indices (1-based)
    const getMonthIndex = (month) => {
        const monthMap = {
            "Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4,
            "May": 5, "Jun": 6, "Jul": 7, "Aug": 8,
            "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12,
            "Total": 13 // Treat "Total" separately if needed
        };
        return monthMap[month] || null;
    };
    const data = headWiseCollection
    const { pathname } = useLocation();
    const permissions = getPermissionsByPath(pathname);
    const [isModalOpen, setModalOpen] = useState(false)
    const matches = useMediaQuery("(min-width:1240px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const handleModalClose = () => {
        setModalOpen(false)
    }
    const [estimated_collection, setestimated_collection] = useState()
    const estimated_data = async () => {
        const param = {
            class_id: class_id,
            month: selected_month_list
        }
        get_Estimated_Collection_api(param).then((res) => {
            // console.log(res);
            if (res?.data?.data) {
                setestimated_collection(res?.data?.data)
            }
        }).catch((err) => {
            console.error(err);
        })
    }
    useEffect(() => {
        estimated_data()
    }, [selected_month_list, class_id])
    // console.log("classes",classes);
    const totalSum = {
        academic_fee: 0,
        subject_fee: 0,
        transport_fee: 0,
        exempt: 0,
        rebate: 0,
        total_due: 0,
        received: 0,
        outstanding: 0,
    };

    estimated_collection?.forEach(item => {
        totalSum.academic_fee += parseInt(item.academic_fee || 0);
        totalSum.subject_fee += parseInt(item.subject_fee || 0);
        totalSum.transport_fee += parseInt(item.transport_fee || 0);
        totalSum.exempt += parseInt(item.exempt || 0);
        totalSum.rebate += parseInt(item.rebate || 0);
        totalSum.total_due += parseInt(item.total_due || 0);
        totalSum.received += parseInt(item.received || 0);
        totalSum.outstanding += parseInt(item.outstanding || 0);
    });
    const getMonthOptionsFrom = (startMonth = 4) => {
        const original = [
            { value: 1, label: 'Jan' },
            { value: 2, label: 'Feb' },
            { value: 3, label: 'Mar' },
            { value: 4, label: 'Apr' },
            { value: 5, label: 'May' },
            { value: 6, label: 'Jun' },
            { value: 7, label: 'Jul' },
            { value: 8, label: 'Aug' },
            { value: 9, label: 'Sep' },
            { value: 10, label: 'Oct' },
            { value: 11, label: 'Nov' },
            { value: 12, label: 'Dec' }
        ];

        return [...original.slice(startMonth - 1), ...original.slice(0, startMonth - 1)];
    };
    // Usage
    const month_options = getMonthOptionsFrom(redux_data?.session_start);
    useEffect(() => {
        const currentMonth = new Date().getMonth() + 1; // 1-based (Jan = 1)
        const start = parseInt(redux_data?.session_start); // Ensure it's a number

        if (start >= 1 && start <= currentMonth) {
            const months = [];
            for (let m = start; m <= currentMonth; m++) {
                months.push(m);
            }
            setselected_month_list(months);
        } else {
        }
    }, [redux_data?.session_start]);
    const footerColumns = [
        { value: "Total", align: "left" },
        { value: totalSum.academic_fee.toLocaleString() },
        { value: totalSum.subject_fee.toLocaleString() },
        { value: totalSum.transport_fee.toLocaleString() },
        { value: totalSum.exempt.toLocaleString() },
        { value: totalSum.rebate.toLocaleString() },
        { value: totalSum.total_due.toLocaleString() },
        { value: totalSum.received.toLocaleString() },
        { value: totalSum.outstanding.toLocaleString() },
    ];
    return (
        <>
            {print_comp && (
                <Fee_collection_chart_comp
                    ref_p={ref_p}
                    // raw_data={header_options}
                    fee_arr={filterDataByHeader(selected_month_list, selected_header, data)}
                    classes={classes}
                    class_names={class_options.filter((li) => {
                        return classes.includes(li.value);
                    })}
                    section_names={section_list.filter((li) => {
                        return sections.includes(li.value);
                    })}
                />
            )}
            <NavHeading heading={"Estimated Collection"} />
            <div className="flex w-full justify-between items-center bg-white px-2 ">
                <div className="flex w-full justify-between items-center bg-white px-2 py-2  ">
                    <span className="text-[18px]" style={{ fontSize: "18px" }}>
                        {" "}
                        {"Records"} {"(" + estimated_collection?.length + ")"}
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 4,
                        }}
                    >
                        <InputGroup size="sm" className="gap-2">
                        </InputGroup>
                        <div
                            style={{
                                width: "200px",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: 4,
                            }}
                        >
                            <DDL
                                className={"w-[100%]"}
                                selected_arr={selected_month_list}
                                defaultTitle={"Select Months"}
                                options={month_options}
                                title={month_options
                                    .filter((li) => {
                                        return selected_month_list.includes(parseInt(li.value));
                                    })
                                    .map((li) => {
                                        return li.label;
                                    })
                                    .toString()}
                                title_maxLength={16}
                                checkall={(el) => {
                                    setselected_month_list(el);
                                }}
                                select_item={(el, status) => {
                                    const clickedValue = parseInt(el.value);
                                    const updatedList = [...selected_month_list, clickedValue];
                                    // If at least two months selected, fill the range
                                    if (updatedList.length >= 2) {
                                        const min = Math.min(...updatedList);
                                        const max = Math.max(...updatedList);
                                        const range = [];
                                        for (let i = min; i <= max; i++) {
                                            range.push(i);
                                        }
                                        setselected_month_list(range);
                                    } else {
                                        // First selection
                                        setselected_month_list(updatedList);
                                    }
                                }}
                                remove_item={(el, status) => {
                                    const removedValue = parseInt(el.value);
                                    if (selected_month_list.length <= 1) {
                                        setselected_month_list([]);
                                        return;
                                    }
                                    const min = Math.min(...selected_month_list);
                                    const max = Math.max(...selected_month_list);
                                    // If removed item is in the middle or at the start
                                    if (removedValue >= min && removedValue <= max) {
                                        const newList = selected_month_list.filter((val) => val < removedValue);
                                        setselected_month_list(newList);
                                    } else {
                                        // Else, just remove that month
                                        setselected_month_list(
                                            selected_month_list.filter((val) => val !== removedValue)
                                        );
                                    }
                                }}
                                prefix="months"
                            />
                        </div>
                    </div>
                    <div>
                        {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
                            <Dropdown
                                disabled={headWiseCollection?.header?.length === 0}
                                placement="middle-end-top"
                                renderTitle={renderToggle}
                            >
                                {check_permission(permissions, EXCEL) && (
                                    <Dropdown.Item
                                        onClick={() => {
                                            downloadXLS(headWiseCollection);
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
                                                setprint_comp(true);
                                                create_pdf();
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
            </div>
            <div className="w-full">
                {/* */}

                {loader ? (
                    <div className="flex flex-1 justify-center items-center">
                        <Spinner size={40} indicator={ImSpinner9} />
                    </div>
                ) : (
                    <>
                        <div style={{ padding: "5px 5px 0px 5px", overflow: 'hidden' }}>
                            {/* Table Header */}
                            <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                                <colgroup>
                                    {Array.from({ length: 9 }).map((_, idx) => (
                                        <col key={idx} style={{ width: '11.11%' }} />
                                    ))}
                                </colgroup>
                                <thead style={{
                                    position: 'sticky',
                                    top: 0,
                                    backgroundColor: 'rgb(249, 250, 252)',
                                    zIndex: 2
                                }}>
                                    <tr className={`${uiMatches ? "" : "text-[13px]"}`} style={{ height: "35px" }}>
                                        <th style={{ textAlign: 'left', paddingLeft: "5px" }}>Class</th>
                                        <th style={{ textAlign: 'right' }}>Academic</th>
                                        <th style={{ textAlign: 'right' }}>Subject</th>
                                        <th style={{ textAlign: 'right' }}>Transport</th>
                                        <th style={{ textAlign: 'right' }}>Exempt</th>
                                        <th style={{ textAlign: 'right' }}>Rebate</th>
                                        <th style={{ textAlign: 'right', paddingRight: '8px' }}>Due</th>
                                        <th style={{ textAlign: 'right', paddingRight: '6px' }}>Received</th>
                                        <th style={{ textAlign: 'right', paddingRight: '8px' }}>Balance</th>
                                    </tr>
                                </thead>
                            </table>
                            <div style={{
                                display: "flex",
                                flexDirection: "column",
                                height: "calc(100dvh - 157px)",
                            }}>
                                {/* Scrollable body section */}
                                <div style={{ flex: 1, overflowY: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                                        <colgroup>
                                            {Array.from({ length: 9 }).map((_, idx) => (
                                                <col key={idx} style={{ width: '11.11%' }} />
                                            ))}
                                        </colgroup>
                                        <tbody className={`${uiMatches ? "" : "text-[12px]"}`}>
                                            {estimated_collection?.map((item, index) => (
                                                <tr key={index} style={{ borderBottom: '1px solid #e2e8f0', height: "40px" }}>
                                                    <td style={{ textAlign: 'left', paddingLeft: "5px" }}>
                                                        {item.class_name} / {item.section_name}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.academic_fee).toLocaleString()}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.subject_fee).toLocaleString()}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.transport_fee).toLocaleString()}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.exempt).toLocaleString()}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.rebate).toLocaleString()}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.total_due).toLocaleString()}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.received).toLocaleString()}
                                                    </td>
                                                    <td style={{ textAlign: 'right' }}>
                                                        {parseInt(item.outstanding).toLocaleString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>


                                {/* Sticky footer */}
                                <table style={{ width: '100%', tableLayout: 'fixed' }} className={`${uiMatches ? "" : "text-[12px]"}`}>
                                    {/* <colgroup>
                                        {Array.from({ length: 9 }).map((_, idx) => (
                                            <col key={idx} style={{ width: '11.11%' }} />
                                        ))}
                                    </colgroup>
                                    <tfoot style={{
                                        position: 'sticky',
                                        bottom: 0,
                                        backgroundColor: '#f1f5f9',
                                        zIndex: 2
                                    }}>
                                        <tr style={{ fontWeight: 'bold', height: "35px" }} className={` ${uiMatches ? "" : "text-[13px]"}`}>
                                            <td style={{ textAlign: 'left', paddingLeft: "5px" }}>Total</td>
                                            <td style={{ textAlign: 'right' }}>{totalSum.academic_fee.toLocaleString()}</td>
                                            <td style={{ textAlign: 'right' }}>{totalSum.subject_fee.toLocaleString()}</td>
                                            <td style={{ textAlign: 'right', paddingRight: '6px' }}>{totalSum.transport_fee.toLocaleString()}</td>
                                            <td style={{ textAlign: 'right', paddingRight: '6px' }}>{totalSum.exempt.toLocaleString()}</td>
                                            <td style={{ textAlign: 'right', paddingRight: '6px' }}>{totalSum.rebate.toLocaleString()}</td>
                                            <td style={{ textAlign: 'right', paddingRight: '6px' }}>{totalSum.total_due.toLocaleString()}</td>
                                            <td style={{ textAlign: 'right', paddingRight: '6px' }}>{totalSum.received.toLocaleString()}</td>
                                            <td style={{ textAlign: 'right', paddingRight: '8px' }}>{totalSum.outstanding.toLocaleString()}</td>
                                        </tr>
                                    </tfoot> */}
                                    <StickyTableFooter columns={footerColumns} />
                                </table>
                            </div>
                        </div>
                    </>
                )}

            </div>

            {!matches &&
                (isModalOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                        <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
                            {/* Close Button */}
                            <div className="flex justify-between items-center pb-2">
                                <h4 className="">Filters</h4>
                                <button
                                    className="text-gray-600 hover:text-gray-800  "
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


                            {/* Modal Content */}
                            <div className="grid grid-cols-2 gap-4 p-2">
                                <InputGroup size="sm" className="gap-2 grid grid-cols-1">
                                    <DDL
                                        // className={"w-[180px]"}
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
                                        title_maxLength={16}
                                        checkall={(el) => {
                                            setclasses(el);
                                        }}
                                        select_item={(el, status) => {
                                            setclasses([...classes, parseInt(el.value)]);
                                        }}
                                        remove_item={(el, status) => {
                                            // setclasses([...classes, el.value]);
                                            setclasses(
                                                classes.filter((li) => {
                                                    return li != parseInt(el.value);
                                                })
                                            );
                                        }}
                                        prefix="classes"
                                    />
                                    <DDL
                                        disabled={classes?.length !== 1}

                                        // className={"w-[100px]"}
                                        selected_arr={sections}
                                        defaultTitle={"Sections"}
                                        options={section_list}
                                        title={section_list
                                            .filter((li) => {
                                                return sections.includes(parseInt(li.value));
                                            })
                                            .map((li) => {
                                                return li.label;
                                            })
                                            .toString()}
                                        title_maxLength={16}
                                        checkall={(el) => {
                                            setsections(el);
                                        }}
                                        select_item={(el, status) => {
                                            setsections([...sections, parseInt(el.value)]);
                                        }}
                                        remove_item={(el, status) => {
                                            // setsections([...sections, el.value]);
                                            setsections(
                                                sections.filter((li) => {
                                                    return li != parseInt(el.value);
                                                })
                                            );
                                        }}
                                        prefix="sections"
                                    />
                                </InputGroup>
                                <div
                                    className="grid grid-cols-1 gap-2"
                                >
                                    <DDL
                                        // className={"w-[100%]"}
                                        selected_arr={selected_month_list}
                                        defaultTitle={"Select Months"}
                                        options={month_options}
                                        title={month_options
                                            .filter((li) => {
                                                return selected_month_list.includes(parseInt(li.value));
                                            })
                                            .map((li) => {
                                                return li.label;
                                            })
                                            .toString()}
                                        title_maxLength={16}
                                        checkall={(el) => {
                                            setselected_month_list(el);
                                        }}
                                        select_item={(el, status) => {
                                            setselected_month_list([
                                                ...selected_month_list,
                                                parseInt(el.value),
                                            ]);
                                        }}
                                        remove_item={(el, status) => {
                                            // setclasses([...classes, el.value]);
                                            setselected_month_list(
                                                selected_month_list.filter((li) => {
                                                    return li != parseInt(el.value);
                                                })
                                            );
                                        }}
                                        prefix="months"
                                    />
                                    <DDL
                                        // className={"w-[100%]"}
                                        selected_arr={selected_header}
                                        defaultTitle={"Select Headers"}
                                        options={header_options}
                                        title={
                                            selected_header?.length === 0 || selected_header?.length == 1 && selected_header[0] == "Total"
                                                ? "Select Headers"
                                                : header_options
                                                    .filter((li) => selected_header.includes(li.value?.toString()))
                                                    .map((li) => li.label)
                                                    .toString()
                                        }
                                        title_maxLength={16}
                                        checkall={(el) => {
                                            setselected_header(el.map((x) => x?.toString()));
                                        }}
                                        select_item={(el, status) => {
                                            setselected_header([...selected_header, el.value?.toString()]);
                                        }}
                                        remove_item={(el, status) => {
                                            setselected_header(
                                                selected_header.filter((li) => li !== el.value?.toString())
                                            );
                                        }}
                                        prefix={"header_list"}
                                    />

                                </div>
                            </div>
                        </div>
                    </div>
                ))
            }
        </>
    );
};

export default Estimated_Fee_collection;