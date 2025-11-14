import { useMediaQuery } from '@mui/material';
import { DatePicker, Input, Pagination, Select, Tooltip } from 'components/ui';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineFilter } from 'react-icons/hi';
import { get_bus_report_api } from 'services/SchoolService';
import NavHeading from 'utilities/NavHeading';
import { get_table_index, page_options } from 'constants/app.constant';
import { useSelector } from 'react-redux';
import { SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH } from 'constants/theme.constant'
import DownloadDDL from 'utilities/DownloadDDL';
import { useNavigate } from 'react-router-dom';
import Papa from "papaparse";
import { useReactToPrint } from 'react-to-print';
import Bus_report_comp from './Print_Comps/Bus_report_comp';

const options = page_options

const BusWiseReport = () => {
    const matches = useMediaQuery("(min-width:1240px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [pageSize, setPageSize] = useState(options[0].value);
    const [total_count, setcount] = useState(0);
    const [offset, setoffset] = useState(0);
    const onPageSelect = ({ value }) => {
        setpage(1);
        setoffset(0);
        setPageSize(value);
    };
    const [page, setpage] = useState(1);

    const onPaginationChange = (page) => {
        setpage(page);
        setoffset((page - 1) * pageSize);
    };
    const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);
    const [isModalOpen, setModalOpen] = useState(false);

    const openFilterDialog = () => {
        setFilterIsOpen(!FilterDialogIsOpen);
    };

    const handleModalOpen = () => setModalOpen(true);
    const handleModalClose = () => setModalOpen(false);
    const [data, setdata] = useState([])
    const [print_data, setpirnt_data] = useState([])
    const [search_text, setsearch_text] = useState("")

    const get_data = (print) => {
        get_bus_report_api({
            qry: search_text,
            limit: print ? total_count : pageSize,
            offset: print ? 0 : offset,
        }).then((res) => {
            if (print) {
                if (print == "excel") {
                    downloadXLS(res?.data?.rows)
                } else {
                    setprint_comp(true)
                    setpirnt_data(res?.data?.rows)
                    generatepdf2()
                }
            } else {
                setcount(res?.data?.total_count)
                setdata(res?.data?.rows)
            }

        }).catch((err) => {
            console.error(err);
        })
    }
    useEffect(() => {
        get_data()
    }, [search_text,
        offset,
        pageSize,
        ])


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
    const navigate = useNavigate()
    const downloadXLS = (arr) => {
        const key_array = [
            "#",
            "Vehicle",
            "Driver Name",
            "Mobile",
            "Routes",
            "Students",
        ];

        const xl_data = arr.map((li, index) => {
            return [
                index + 1,
                li.vehicle_num,
                li.driver_name,
                li.phone,
                li.routes,
                li.student_summary,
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
    const ref_p = useRef(null);
    const [print_comp, setprint_comp] = useState(false);
    const generatepdf2 = useReactToPrint({
        documentTitle: "",
        content: () => ref_p.current,
    });

    return (
        <>
            {print_comp && (
                <Bus_report_comp fee_arr={print_data} ref_p={ref_p} />
            )}
            <NavHeading heading={"Bus-Wise Report"} />
            <div className="flex w-full justify-between items-center px-2 bg-white border-b ">
                <span style={{ fontSize: "18px" }}>
                    {" "}
                    {"Records"}{" "}
                    {total_count &&
                        "(" +
                        total_count +
                        ")"}
                </span>
                <div className="flex relative items-center gap-2 ">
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
                            <div className="flex items-center ">
                                <Input onChange={(e) => {
                                    setsearch_text(e.target.value)
                                }} size={"sm"} placeholder="Search" />
                            </div>
                        </motion.div>
                    )}
                    <div
                        onClick={matches ? openFilterDialog : handleModalOpen}
                        style={{
                            padding: "5px 5px 0px 5px",
                            borderRadius: "8px",
                            border: "1px solid #D1D5DB",
                            cursor: "pointer",

                        }}
                    >
                        <Tooltip title={"Filter"}>
                            <HiOutlineFilter size={24} />
                        </Tooltip>
                    </div>
                    <DownloadDDL
                        // disabled={defaulters_arr?.length == 0}
                        csv_func={() => {
                            get_data("excel")
                        }}
                        pdf_func={() => {
                            // setprint_comp(true);
                            // get_fee_defaulters("print");
                            get_data("print")

                        }}
                    />
                </div>
            </div>


            {/* Table */}
            <div>
                {/* max-h-[500px]  */}
                <div
                    className="w-full"
                // className="overflow-auto px-2"
                >
                    <table
                        // className="min-w-full table-auto border-collapse"
                        style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            tableLayout: "fixed",
                        }}
                    >
                        <colgroup>
                            <col style={{ width: "5%" }} />
                            <col style={{ width: "13%" }} />
                            <col style={{ width: "18%" }} />
                            <col style={{ width: "13%" }} />
                            <col style={{ width: "30%" }} />
                            <col style={{ width: "10%" }} />
                        </colgroup>
                        <thead
                            // className="sticky top-0 z-10 bg-[#F9FAFC]"
                            style={{ backgroundColor: "#F9FAFC" }}
                        >
                            <tr
                                className={`h-[35px] border-b border-gray-200 ${uiMatches ? "" : "text-[13px]"
                                    }`}
                            >
                                <th className="text-center py-2 ">#</th>
                                <th className="text-left px-1 py-2 ">Vehicle</th>
                                <th className="text-left px-2 py-2 ">Driver Name</th>
                                <th className="text-left px-2 py-2 ">Mobile</th>
                                <th className="text-left px-2 py-2 ">Routes</th>
                                <th className="text-center px-2 py-2 ">Students</th>
                            </tr>
                        </thead>
                    </table>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            height: "calc(100dvh - 145px - 63px)",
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
                                    <col style={{ width: "13%" }} />
                                    <col style={{ width: "18%" }} />
                                    <col style={{ width: "13%" }} />
                                    <col style={{ width: "30%" }} />
                                    <col style={{ width: "10%" }} />
                                </colgroup>
                                <tbody>
                                    {data.map((item, index) => {
                                        const truncateRoutes = (text) => {
                                            const words = text?.split(" ") || [];
                                            if (words.length > 15) {
                                                return words.slice(0, 15).join(" ") + " ...";
                                            }
                                            return text;
                                        };

                                        return (
                                            <tr
                                                key={index}
                                                className={`h-[40px] border-b border-gray-200 hover:bg-gray-50 transition ${uiMatches ? "" : "text-[12px]"
                                                    }`}
                                            >
                                                <td className="text-center py-2">
                                                    {get_table_index(pageSize, page, index)}
                                                </td>
                                                <td onClick={() => {
                                                    navigate('/st-TransportOpStudentList-report', {
                                                        state: {
                                                            vehicle_num: item?.vehicle_num
                                                        }
                                                    })
                                                }} className="text-left px-1 py-2 cursor-pointer">
                                                    {item?.vehicle_num}
                                                </td>
                                                <td className="text-left px-2 py-2">
                                                    {item?.driver_name}
                                                </td>
                                                <td className="text-left px-2 py-2">{item?.phone}</td>
                                                <td
                                                    className="text-left px-2 py-2 truncate max-w-[300px]"
                                                    title={item?.routes}
                                                >
                                                    {truncateRoutes(item?.routes)}
                                                </td>
                                                <td className="text-center px-2 py-2">
                                                    {item?.student_summary}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div
                    className="flex items-center justify-between flex-wrap py-2 pr-3 border-t bg-white"
                    style={paginationStyle}
                >
                    <Pagination
                        pageSize={pageSize}
                        total={parseInt(total_count)}
                        onChange={onPaginationChange}
                    />
                    <div style={{ minWidth: 120 }}>
                        <Select
                            menuPlacement="top"
                            size="sm"
                            isSearchable={false}
                            defaultValue={page_options[0]}
                            options={page_options}
                            onChange={(selected) => onPageSelect(selected)}
                        />
                    </div>
                </div>
            </div>


            {/* Mobile Filter Modal */}
            {!matches && isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative">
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

                        <div className="grid grid-cols-2 gap-4 p-2">
                            <Input onChange={(e) => {
                                setsearch_text(e.target.value)
                            }} size placeholder="Search" />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default BusWiseReport;