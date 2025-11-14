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
import { DatePicker, Progress, Input, InputGroup, Pagination, Select, Tooltip } from 'components/ui'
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

const AttendanceStats = () => {
    const navigate = useNavigate();
    const matches = useMediaQuery("(min-width:1240px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [date, setDate] = useState(new Date())
    const [attendanceData, setData] = useState([])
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
    // Compute totals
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

    return (
        <>
            <NavHeading heading={"Attendance Stats"} />
            <div className="flex items-center justify-between px-6 py-2 bg-white border-b">
                <span style={{ fontSize: "18px", color: "#6E7176" }}>
                    {`Records (${attendanceData?.length || 0}) |  P:${totalPresent} - A:${totalStudents - totalPresent} - ${overallPercent}%`}
                </span>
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
                                    {/* {section_list?.length > 1 && <Select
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
                                    />} */}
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
                            // downloadXLS(data)
                        }}
                        pdf_func={() => {
                            // setprint_comp(true);
                            // click_pdf()
                        }}
                    />
                </div>

            </div>
            <div className="bg-white p-2">
                {attendanceData?.filter(item =>
                    (!classes?.length || classes.includes(item?.class_id)) &&
                    (!section_id || item?.section_id == section_id)
                )
                    ?.map((item, index) => {
                        const present = parseInt(item.present) || 0;
                        const total = parseInt(item.total) || 0;
                        const percent = total > 0 ? Math.round((present / total) * 100) : 0;

                        return (
                            <div
                                key={index}
                                onClick={() =>
                                    navigate(`/attendance`, {
                                        state: { current_data: item, selected_date: date }
                                    })
                                }
                                // hover:bg-blue-50
                                className="group flex items-center gap-3 px-3 py-2 border-b border-gray-200  cursor-pointer transition"
                            >
                                <div className="w-[130px] font-semibold text-sm text-gray-800 truncate">
                                    {item.class_section}
                                </div>

                                <div className="flex-1">
                                    <Progress percent={percent} showInfo={false} />
                                </div>

                                <div className="w-[90px] text-right text-sm text-gray-600">
                                    {present}/{total}
                                    <span className="ml-1 text-gray-500">({percent}%)</span>
                                </div>
                            </div>
                        );
                    })}

                <div className="mt-6 border-t pt-4 text-sm  flex items-center justify-between gap-4">
                    {/* Total Records */}
                    <div className="flex items-center gap-2 text-gray-800">
                        <span className="text-[16px]">Total Records:</span>
                        <span className="font-semibold">{attendanceData?.length || 0}</span>
                    </div>

                    {/* Separator (optional dot or line) */}
                    <div className="hidden sm:block w-px h-5 bg-gray-300"></div>

                    {/* Attendance Summary */}
                    <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-[16px]">Present:</span>
                        <span className="font-medium text-gray-600">
                            {totalPresent}/{totalStudents}
                        </span>
                        <span className="text-gray-500 text-md ">({overallPercent}%)</span>
                    </div>
                </div>



            </div>


        </>
    );
};

export default AttendanceStats;
