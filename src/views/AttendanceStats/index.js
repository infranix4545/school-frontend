// import React, { useEffect, useState } from 'react';
// import Chart from 'react-apexcharts';
// import { useNavigate } from 'react-router-dom';
// import { get_classwise_attendence_api } from 'services/SchoolService';

// const AttendanceStats = () => {
// const [date, setDate] = useState(new Date())
// const [data, setData] = useState([])
// const get_data = () => {
//     const params = {
//         date: date,
//     }
//     get_classwise_attendence_api(params).then((res) => {
//         setData(res?.data?.rows)
//     }).catch((err) => {
//         console.error(err);
//     })
// }
// useEffect(() => {
//     get_data()
// }, [date])

// console.log("data", data);


//     const rawData = [
//         { name: 'Present', data: [44, 55, 41, 67, 22, 43] },
//         { name: 'Absent', data: [13, 23, 20, 8, 13, 27] },
//     ];

//     const categories = ['Class A', 'Class B', 'Class C', 'Class D', 'Class E', 'Class F'];

//     const totalPerClass = rawData[0].data.map((present, i) => present + rawData[1].data[i]);

//     const percentageData = rawData.map((group) => ({
//         name: group.name,
//         data: group.data.map((val, i) =>
//             totalPerClass[i] > 0 ? Math.round((val / totalPerClass[i]) * 100) : 0
//         ),
//     }));

//     const chartOptions = {
//         chart: {
//             type: 'bar',
//             stacked: true,
//             stackType: '100%',
//             toolbar: { show: false },
//             zoom: { enabled: false },
//             events: {
//                 dataPointSelection: (event, chartContext, config) => {
//                     const classIndex = config.dataPointIndex;
//                     const selectedClass = categories[classIndex];
//                     navigate(`/attendance`);
//                 },
//             },
//         },
//         colors: ['#22c55e', '#ef4444'], // green and red
//         plotOptions: {
//             bar: {
//                 horizontal: true,
//                 barHeight: '70%',
//                 borderRadius: 4,
//             },
//         },
//         dataLabels: {
//             enabled: true,
//             formatter: (val) => `${val}%`,
//             style: {
//                 fontSize: '12px',
//             },
//         },
//         xaxis: {
//             categories,
//             max: 100,
//             title: {
//                 text: 'Attendance %',
//                 style: {
//                     fontSize: '14px',
//                     fontWeight: 600,
//                 },
//             },
//         },
//         tooltip: {
//             y: {
//                 formatter: (val) => `${val}%`,
//             },
//         },
//         fill: {
//             opacity: 1,
//         },
//         legend: {
//             position: 'top',
//             horizontalAlign: 'center',
//             fontSize: '14px',
//             markers: {
//                 radius: 4,
//             },
//         },
//     };

//     return (
//         <>
// <NavHeading heading={"Attendance Stats"} />
// <div className="flex items-center justify-between px-6 py-2 bg-white border-b">
//     <span style={{ fontSize: "18px", color: "#6E7176" }}>
//         Records {"(" + 20 + ")"}
//     </span>
//     {/* <AttendanceTools prop_data={prop_data} /> */}
// </div>
//             <div className="bg-white p-5">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-2">Attendance Stats</h2>
//                 <p className="text-sm text-gray-500 mb-4">
//                     Click on a class bar to view detailed attendance.
//                 </p>
//                 <Chart options={chartOptions} series={percentageData} type="bar" height={350} />
//             </div>
//         </>
//     );
// };

// export default AttendanceStats;


import { useMediaQuery } from '@mui/material';
import { DatePicker, Progress, Input, InputGroup, Pagination, Select, Tooltip, Spinner } from 'components/ui'
import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react'
import { motion } from "framer-motion";
import { HiOutlineFilter } from 'react-icons/hi';
import dayjs from "dayjs";
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { get_classwise_attendence_api } from 'services/SchoolService';
import NavHeading from 'utilities/NavHeading';
import DDL from 'utilities/DDL';
import DownloadDDL from 'utilities/DownloadDDL';

import { useReactToPrint } from 'react-to-print';
import Papa from "papaparse";
import Class_wise_attendance_comp from 'views/PDF/Components/Print_Comps/Class_wise_attendance_comp';
const AttendanceStats = () => {
    const navigate = useNavigate();
    const matches = useMediaQuery("(min-width:1240px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [date, setDate] = useState(() => moment().format("YYYY-MM-DD"));
    const [attendanceData, setData] = useState([])
    const [message, setMessage] = useState('')
    const [type, settpye] = useState('')
    const [loader, setloader] = useState(false)

    const get_data = () => {
        setloader(true)
        const params = {
            date: date,
        }
        get_classwise_attendence_api(params).then((res) => {
            setloader(false)
            setData(res?.data?.rows)
            setMessage(res?.data?.message)
            settpye(res?.data?.type)
        }).catch((err) => {
            console.error(err);
        })
    }
    useEffect(() => {
        get_data()
    }, [date])


    const categories = attendanceData.map(item => item.class_section);
    const presentData = attendanceData.map(item => parseInt(item.present));
    const absentData = attendanceData.map(item => parseInt(item.absent));

    const totalPerClass = presentData.map((val, i) => val + absentData[i]);

    const percentageData = [
        {
            name: 'Present',
            data: presentData.map((val, i) =>
                totalPerClass[i] > 0 ? Math.round((val / totalPerClass[i]) * 100) : 0
            ),
        },
        {
            name: 'Absent',
            data: absentData.map((val, i) =>
                totalPerClass[i] > 0 ? Math.round((val / totalPerClass[i]) * 100) : 0
            ),
        },
    ];

    const chartOptions = {
        chart: {
            type: 'bar',
            stacked: true,
            stackType: '100%',
            toolbar: { show: false },
            zoom: { enabled: false },
            events: {
                dataPointSelection: (event, chartContext, config) => {
                    const classIndex = config.dataPointIndex;
                    const selected = attendanceData[classIndex];
                    navigate('/attendance');
                },
            },
        },
        colors: ['#22c55e', '#ef4444'],
        plotOptions: {
            bar: {
                horizontal: true,
                barHeight: '70%',
                borderRadius: 4,
            },
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => `${val}%`,
            style: { fontSize: '12px' },
        },
        xaxis: {
            categories,
            max: 100,
            title: {
                text: 'Attendance %',
                style: { fontSize: '14px', fontWeight: 600 },
            },
        },
        tooltip: {
            y: {
                formatter: (val) => `${val}%`,
            },
        },
        fill: { opacity: 1 },
        legend: {
            position: 'top',
            horizontalAlign: 'center',
            fontSize: '14px',
            markers: { radius: 4 },
        },
    };
    const handlePrevious = () => {
        const newDate = moment(date).subtract(1, "day").format("YYYY-MM-DD");
        setDate(newDate);
    };

    const handleNext = () => {
        const newDate = moment(date).add(1, "day");
        const today = moment();

        if (newDate.isAfter(today, "day")) {
            return; // Prevent going past today's date
        }

        setDate(newDate.format("YYYY-MM-DD"));
    };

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
    const [section_id, setsection_id] = useState(0);
    const [section_list, setsection_list] = useState([]);
    // const [selected_installments, setselected_installments] = useState([]);
    const [class_name, setclass_name] = useState("");
    const [section_name, setsection_name] = useState("");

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
    const totalPresent = attendanceData?.reduce(
        (sum, item) => sum + (parseInt(item.present) || 0),
        0
    );
    const totalStudents = attendanceData?.reduce(
        (sum, item) => sum + (parseInt(item.total) || 0),
        0
    );
    const overallPercent =
        totalStudents > 0 ? Math.round((totalPresent / totalStudents) * 100) : 0;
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
    return (
        <>
            {print_comp &&
                <Class_wise_attendance_comp ref_p={ref_p} data={attendanceData} />
            }
            <NavHeading heading={"Attendance Stats"} />
            <div className="flex flex-wrap  items-center justify-between px-5 bg-white border-b gap-y-1 py-[2px]">

                <span style={{ fontSize: "18px", color: "#4B5563" }}>
                    {`Records (${attendanceData?.length || 0}) | `}
                    <span>Present: {totalPresent}</span>
                    {" | "}
                    <span>Absent: {totalStudents - totalPresent}</span>
                    {" | Strength: "}
                    <span>{overallPercent}%</span>
                </span>

                <div className="flex flex-wrap items-center gap-3">
                    {matches && (
                        <motion.div
                            className="flex"
                            animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            style={{
                                borderRadius: "8px",
                                visibility: FilterDialogIsOpen ? "visible" : "hidden",
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative flex items-center gap-3">
                                    <button
                                        onClick={handlePrevious}
                                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                    >
                                        &lt;
                                    </button>

                                    <input
                                        type="date"
                                        value={date}
                                        max={moment().format("YYYY-MM-DD")}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-[130px] px-2 py-1 text-sm border border-gray-300 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />


                                    <button
                                        onClick={handleNext}
                                        className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                                    >
                                        &gt;
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    <DownloadDDL
                        csv_func={() => downloadXLS(attendanceData)}
                        pdf_func={() => {
                            setprint_comp(true);
                            click_pdf();
                        }}
                    />
                </div>
            </div>
            <div style={{ height: "calc(100dvh - 128px)", overflowY: "auto" }}>
                <div className="p-2 bg-white">
                    {loader ? (
                        <div className="flex flex-1 justify-center items-center min-h-[200px]">
                            <Spinner size={"3.2rem"} />
                        </div>
                    ) : attendanceData?.length > 0 ? (
                        attendanceData.map((item, index) => {
                            const present = parseInt(item.present) || 0;
                            const total = parseInt(item.total) || 0;
                            const percent = total > 0 ? Math.round((present / total) * 100) : 0;

                            return (
                                <div
                                    key={index}
                                    onClick={() =>
                                        navigate(`/attendance`, {
                                            state: { current_data: item, selected_date: date },
                                        })
                                    }
                                    style={{ backgroundColor: "#F8F8F8" }}
                                    className="mb-2 p-1 px-8 border border-gray-200 rounded-md hover:shadow transition cursor-pointer"
                                >
                                    <div className="flex justify-between mb-1">
                                        <span className="font-semibold text-sm text-gray-800">
                                            {item.class_section}
                                        </span>
                                        <span className="text-sm text-gray-600">
                                            {present}/{total} Present
                                        </span>
                                    </div>
                                    <Progress percent={percent} showInfo={false} />
                                    <div className="text-xs text-gray-500 mt-1">{percent}% Attendance</div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="flex flex-col justify-center items-center text-center mt-10">
                            {type === "S" ? (
                                <div className="text-center w-[300px] mx-auto">
                                    <span
                                        style={{ fontSize: "50px", letterSpacing: "2px" }}
                                        className="font-semibold block"
                                    >
                                        It's Sunday
                                    </span>
                                    <div className="italic">{message}</div>
                                </div>
                            ) : (
                                <div className="text-center w-[300px] mx-auto">
                                    <span
                                        style={{ fontSize: "50px", letterSpacing: "2px" }}
                                        className="font-semibold block"
                                    >
                                        It's Holiday
                                    </span>
                                    <div className="italic">{message}</div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            {/* <div className="bg-white p-2">

                {attendanceData?.map((item, index) => {
                    const present = parseInt(item.present) || 0;
                    const total = parseInt(item.total) || 0;
                    const percent = total > 0 ? Math.round((present / total) * 100) : 0;

                    return (
                        <div
                            key={index}
                            onClick={() =>
                                navigate(`/attendance`, {
                                    state: { current_data: item }
                                })
                            }
                            className="group flex items-center gap-3 mb-3 px-3 py-2 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow cursor-pointer transition"
                        >
                        
                            <div className="w-[100px] font-medium text-sm text-gray-800 truncate">
                                {item.class_section}
                            </div>

                            <div className="flex-1">
                                <Progress percent={percent} showInfo={false} />
                            </div>

                            <div className="w-[100px] text-right text-sm text-gray-600">
                                {present}/{total}
                                <span className="ml-1 text-gray-500">({percent}%)</span>
                            </div>
                        </div>

                    );
                })}
                <div className="mt-6 border-t pt-4 text-xs text-gray-600 flex items-center justify-between">
                    <div>
                        Total Records: <strong>{attendanceData?.length || 0}</strong>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="font-medium">📅</span>
                        <span>{'Date not selected'}</span>
                    </div>
                </div>
            </div> */}


        </>
    );
};

export default AttendanceStats;
