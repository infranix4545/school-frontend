import { useMediaQuery } from '@mui/material';
import { DatePicker, Input, InputGroup, Pagination, Select, Tooltip } from 'components/ui'
import React, { useEffect, useRef, useState } from 'react'
import { motion } from "framer-motion";
import { HiOutlineFilter } from 'react-icons/hi';
import dayjs from "dayjs";
import NavHeading from 'utilities/NavHeading';
import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
import { useSelector } from 'react-redux';
import DownloadDDL from 'utilities/DownloadDDL';
import { get_classwise_attendence_api } from 'services/SchoolService';
import moment from 'moment';
import DDL from 'utilities/DDL';
import Class_wise_attendance_comp from './Print_Comps/Class_wise_attendance_comp';
import { useReactToPrint } from 'react-to-print';
import Papa from "papaparse";
import StickyTableFooter from "components/ui/StickyFooter";
const ClassWiseAttendanceReport = () => {

    const matches = useMediaQuery("(min-width:1240px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [date, setDate] = useState(new Date())
    const [data, setData] = useState([])
    const [FilterDialogIsOpen, setFilterIsOpen] = useState(true);
    const [isModalOpen, setModalOpen] = useState(false)
    const openFilterDialog = () => {

        if (FilterDialogIsOpen) {
            setFilterIsOpen(false);
        } else {
            setFilterIsOpen(true);
        }
    };
    const handleModalOpen = () => {
        setModalOpen(true)
    }

    const handleModalClose = () => {
        setModalOpen(false)
    }
    const [rangeStart, setRangeStart] = useState(dayjs("2025-07-01"));

    const isFirstHalf = rangeStart.date() === 1;

    const getEndOfMonth = (date) => {
        return date.endOf("month").date(); // 28, 30, 31
    };



    const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
    const isSmallScreen = useMediaQuery('(max-width:1024px)')

    const paginationRightOffset = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH
    const paginationStyle = isSmallScreen
        ? {
            position: 'fixed',      // Make it stick to bottom
            bottom: '0px',
            left: '0px',
            width: '100%',
            backgroundColor: '#F9FAFC',
            borderTop: '1px solid #e5e7eb', // optional border like large screens
            padding: '12px 16px',
        }
        : {
            position: 'fixed',
            bottom: '0px',
            right: '0px',
            width: `calc(100% - ${paginationRightOffset}px)`,
            transition: 'width 0.3s ease',
            backgroundColor: '#F9FAFC',
            borderTop: '1px solid #e5e7eb',
            padding: '12px 16px',
        }

    const [section_id, setsection_id] = useState(0);
    const [section_list, setsection_list] = useState([]);
    // const [selected_installments, setselected_installments] = useState([]);
    const [class_name, setclass_name] = useState("");
    const [section_name, setsection_name] = useState("");
    const totalSummary = data?.reduce(
        (acc, item) => {
            acc.present += parseInt(item.present) || 0;
            acc.absent += parseInt(item.absent) || 0;
            acc.total += parseInt(item.total) || 0;
            acc.totalStrength += parseFloat(item.strength || 0);
            acc.count += 1;
            return acc;
        },
        { present: 0, absent: 0, total: 0, totalStrength: 0, count: 0 }
    );

    const averageStrength = totalSummary.count > 0
        ? parseFloat(totalSummary.totalStrength / totalSummary.count).toFixed(2)
        : "0.00";



    const class_data = useSelector((state) => state.base.class_data.classes);
    const class_options = [
        ...class_data.map((item) => {
            return {
                label: item.class,
                value: item.id,
            };
        }),
    ];

    const [classes, setclasses] = useState([]);


    useEffect(() => {
        if (classes && Array.isArray(classes)) {
            const section_data = class_data
                .filter((item) => classes.includes(item.id)) // Check if item.id is in the classes array
                .flatMap((item) => {
                    return item.class_sections_tables.map((section) => {
                        return {
                            label: section.section,
                            value: section.id,
                        };
                    });
                });

            setsection_list(section_data);
        }
    }, [classes]);
    const get_data = () => {
        const params = {
            date: date,

        }
        get_classwise_attendence_api(params).then((res) => {

            setData(res?.data?.rows)
        }).catch((err) => {
            console.error(err);
        })
    }
    useEffect(() => {
        get_data()
    }, [date])
    const ref_p = useRef(null);
    const [print_comp, setprint_comp] = useState(false);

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
    const click_pdf = () => {
        create_pdf()
    }

    const downloadXLS = (arr) => {
        if (arr?.length == 0) {
            return;
        }
        const key_array = [
            "#",
            "Date",
            "Class",
            "Present",
            "Absent",
            "Total",
            "Strength",

        ];
        const xl_data = arr.map((li, index) => {
            return [
                index + 1,
                li.date,
                li.class_section,
                li.present,
                li.absent,
                li.total,
                li.strength
            ];
        });
        const dataArray = [key_array, ...xl_data];
        const csv = Papa.unparse(dataArray);

        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "data.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const footerColumns = [
        { value: "Total Attendance", align: "center", colSpan: 3 },
        {
            value: totalSummary.present,
            align: "center",
        },
        {
            value: totalSummary.absent,
            align: "center",
        },
        {
            value: totalSummary.total,
            align: "center",
        },
        {
            value: averageStrength + "%",
            align: "center",
            padding: "6px 12px 6px 10px",
        },
    ];
    const handlePrevious = () => {
        const newDate = moment(date).subtract(1, "day").toDate();
        setDate(newDate);
    };
    const handleNext = () => {
        const newDate = moment(date).add(1, "day");
        const today = moment();

        if (newDate.isAfter(today, 'day')) {
            return; // Prevent going past today's date
        }

        setDate(newDate.toDate());
    };


    return (
        <>
            <div>
                {print_comp &&
                    <Class_wise_attendance_comp ref_p={ref_p} data={data} />
                }
                <NavHeading heading={"Class Attendance"} />
                <div className='flex  items-center justify-between gap-2 px-2'>
                    <div style={{ fontSize: "18px", margin: "3px" }}>
                        Records {"("}{data?.length || 0}{")"}
                    </div>


                    <div className='flex relative items-center gap-2'>
                        {matches && (
                            <motion.div
                                className="flex "
                                animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                style={{
                                    borderRadius: "8px",
                                    visibility: FilterDialogIsOpen ? "visible" : "hidden",
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    {/* <div className="w-[150px]">
                                        
                                        <DatePicker size="sm"
                                            value={date}
                                            onChange={(e) => {
                                                const formattedDate = moment(e).format("YYYY-MM-DD");
                                                setDate(formattedDate);
                                            }} />
                                    </div> */}
                                    <div className="relative flex items-center gap-3">
                                        <button
                                            onClick={handlePrevious}
                                            className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                        >
                                            &lt;
                                        </button>

                                        <DatePicker
                                            size="sm"
                                            value={date}
                                            clearable={false}
                                            className={"w-[130px]"}
                                            onChange={(e) => {
                                                const formattedDate = moment(e).format("YYYY-MM-DD");
                                                setDate(formattedDate);
                                            }}
                                            maxDate={new Date()}
                                        />

                                        <button
                                            onClick={handleNext}
                                            className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                        >
                                            &gt;
                                        </button>

                                    </div>
                                    <InputGroup size="sm">
                                        <DDL
                                            className={"w-[180px]"}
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
                                                setclasses(
                                                    classes.filter((li) => {
                                                        return li != parseInt(el.value);
                                                    })
                                                );
                                            }}
                                            prefix="classes"
                                        />
                                        {section_list?.length > 1 && <Select
                                            isDisabled={classes?.length > 1}
                                            placeholder="Sec.."
                                            className="w-[100px]"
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
                                        />}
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
                            onClick={matches ? openFilterDialog : handleModalOpen}
                        >
                            <Tooltip title={"Filter"}>
                                <HiOutlineFilter size={24} />
                            </Tooltip>
                        </div>
                        <DownloadDDL
                            // disabled={defaulters_arr?.length == 0}
                            csv_func={() => {
                                // downloadXLS(print_defaulters_arr_arr);
                                downloadXLS(data)
                            }}
                            pdf_func={() => {
                                setprint_comp(true);
                                click_pdf()
                            }}
                        />
                    </div>
                </div>

                {/* Table */}
                <hr />

                <div className="w-full">
                    <table
                        //   className="min-w-full table-auto border-collapse overflow-hidden "
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            tableLayout: "fixed",
                        }}
                    >
                        <colgroup>
                            <col style={{ width: "5%" }} />
                            <col style={{ width: "12.5%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "12.5%" }} />
                            <col style={{ width: "12.5%" }} />
                            <col style={{ width: "12.5%" }} />
                            <col style={{ width: "12.5%" }} />
                        </colgroup>
                        <thead
                            style={{
                                backgroundColor: "#F9FAFC",
                                // position: "sticky",
                                // top: 0,
                                // zIndex: 1,
                            }}
                        >
                            <tr
                                className={` h-[35px]  border-b ${!uiMatches ? "text-[13px]" : ""
                                    }`}
                            >
                                <th className=" text-center">#</th>
                                <th className=" text-left">Date</th>
                                <th className=" text-left">Class</th>
                                <th className=" text-center">Present</th>
                                <th className=" text-center">Absent</th>
                                <th className=" text-center">Total</th>
                                <th className=" text-center">Strength</th>
                            </tr>
                        </thead>
                    </table>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            height: "calc(100dvh - 148px)",
                        }}
                    >
                        <div style={{ flex: 1, overflowY: "auto" }}>
                            <table
                                style={{
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    tableLayout: "fixed",
                                }}
                            >
                                <colgroup>
                                    <col style={{ width: "5%" }} />
                                    <col style={{ width: "12.5%" }} />
                                    <col style={{ width: "15%" }} />
                                    <col style={{ width: "12.5%" }} />
                                    <col style={{ width: "12.5%" }} />
                                    <col style={{ width: "12.5%" }} />
                                    <col style={{ width: "12.5%" }} />
                                </colgroup>
                                <tbody>
                                    {data?.filter(item =>
                                        (!classes?.length || classes.includes(item?.class_id)) &&
                                        (!section_id || item?.section_id == section_id)
                                    )?.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="text-center mt-10 text-lg py-2 text-gray-500">
                                                No Records found
                                            </td>
                                        </tr>
                                    ) : (
                                        data
                                            ?.filter(item =>
                                                (!classes?.length || classes.includes(item?.class_id)) &&
                                                (!section_id || item?.section_id == section_id)
                                            )
                                            ?.map((item, index) => (
                                                <tr
                                                    key={index}
                                                    className={`h-[40px] border-b ${!uiMatches ? "text-[12px]" : ""}`}
                                                >
                                                    <td className="text-center">{index + 1}</td>
                                                    <td>{item?.date}</td>
                                                    <td>{item?.class_section}</td>
                                                    <td className="text-center">{item?.present}</td>
                                                    <td className="text-center">{item?.absent}</td>
                                                    <td className="text-center">{item?.total}</td>
                                                    <td className="text-center">{item?.strength}%</td>
                                                </tr>
                                            ))
                                    )}
                                </tbody>

                            </table>
                        </div>
                        <table style={{ width: "100%", tableLayout: "fixed" }}>
                            {/* <tr
                className={`h-[35px] border-b bg-[#F9FAFC] font-bold ${
                  !uiMatches ? "text-[12px]" : ""
                }`}
              >
                <td className="text-start ml-4 pl-4" colSpan={3}>
                  Total Attendance
                </td>
                <td className="text-center">{totalSummary.present}</td>
                <td className="text-center">{totalSummary.absent}</td>
                <td className="text-center">{totalSummary.total}</td>
                <td className="text-center">{averageStrength}%</td>
              </tr> */}
                            <colgroup>
                                <col style={{ width: "5%" }} />
                                <col style={{ width: "12%" }} />
                                <col style={{ width: "15%" }} />
                                <col style={{ width: "12.5%" }} />
                                <col style={{ width: "12.5%" }} />
                                <col style={{ width: "12.5%" }} />
                                <col style={{ width: "12.5%" }} />
                            </colgroup>
                            <StickyTableFooter columns={footerColumns} />
                        </table>
                    </div>
                </div>


            </div >

            {/* <div
                className="flex items-center justify-between flex-wrap py-2 pr-3 border-t bg-white"
                style={paginationStyle}
            >
                <Pagination
                />
                <div style={{ minWidth: 120 }}>
                    <Select
                        menuPlacement="top"
                        size="sm"
                        isSearchable={false}
                    />
                </div>
            </div> */}

            {
                !matches &&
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
                                {/* <div className="">
                                    <button
                                        onClick={handlePrevious}
                                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                    >
                                        &lt;
                                    </button>
                                    <div className="font-medium">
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
                                <div className="relative flex items-center gap-3">
                                    <button
                                        onClick={handlePrevious}
                                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                    >
                                        &lt;
                                    </button>

                                    <DatePicker
                                        size="sm"
                                        value={date}
                                        className={"w-[130px]"}
                                        onChange={(e) => {
                                            const formattedDate = moment(e).format("YYYY-MM-DD");
                                            setDate(formattedDate);
                                        }}
                                    />

                                    <button
                                        onClick={handleNext}
                                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                    >
                                        &gt;
                                    </button>
                                </div>
                                <div className="flex items-center gap-2 ">
                                    <InputGroup size="sm">
                                        <DDL
                                            className={"w-[180px]"}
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
                                                setclasses(
                                                    classes.filter((li) => {
                                                        return li != parseInt(el.value);
                                                    })
                                                );
                                            }}
                                            prefix="classes"
                                        />
                                        <Select
                                            isDisabled={classes?.length > 1}
                                            placeholder="Sec.."
                                            className="w-[100px]"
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
                                        />
                                    </InputGroup>
                                </div>

                            </div>
                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default ClassWiseAttendanceReport








// import React, { useState } from "react";
// import dayjs from "dayjs";

// const ClassWiseAttendanceReport = () => {
//   const [rangeStart, setRangeStart] = useState(dayjs("2025-07-01"));

//   const isFirstHalf = rangeStart.date() === 1;

//   const getEndOfMonth = (date) => {
//     return date.endOf("month").date(); // 28, 30, 31
//   };

//   const handleNext = () => {
//     if (isFirstHalf) {
//       // Go to 15th of the same month
//       setRangeStart(prev => prev.date(15));
//     } else {
//       // Go to 1st of the next month
//       setRangeStart(prev => prev.add(1, "month").date(1));
//     }
//   };

//   const handlePrevious = () => {
//     if (isFirstHalf) {
//       // Go to 15th of the previous month
//       setRangeStart(prev => prev.subtract(1, "month").date(15));
//     } else {
//       // Go to 1st of the same month
//       setRangeStart(prev => prev.date(1));
//     }
//   };

//   const rangeEnd = isFirstHalf
//     ? rangeStart.date(15)
//     : rangeStart.date(getEndOfMonth(rangeStart));

//   return (
//     <div className="flex items-center gap-3">
//       <button
//         onClick={handlePrevious}
//         className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
//       >
//         &lt;
//       </button>
//       <div className="font-medium">
//         {`${rangeStart.format("DD-MMM")} - ${rangeEnd.format(
//           "DD-MMM"
//         )}`}
//       </div>
//       <button
//         onClick={handleNext}
//         className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
//       >
//         &gt;
//       </button>
//     </div>
//   );
// };

// export default ClassWiseAttendanceReport;