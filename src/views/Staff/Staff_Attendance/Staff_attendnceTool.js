import React, { useEffect, useMemo, useState } from "react";
import { Button, DatePicker, Input, Select, Tooltip } from "components/ui";
import { HiOutlineFilter } from "react-icons/hi";
import { motion } from "framer-motion";
import { useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom";
import cloneDeep from "lodash/cloneDeep";

const StaffAttendanceTools = ({ prop_data }) => {
    const { state_data, upd_state_data } = prop_data;
    const { attendance_date, department } = state_data;

    const matches = useMediaQuery("(min-width:1240px)");
    const [FilterDialogIsOpen, setFilterIsOpen] = useState(true);
    const [isModalOpen, setModalOpen] = useState(false);

    const departments = [
        { label: "Teaching", value: "Teaching" },
        { label: "Non Teaching", value: "Non Teaching" },
        { label: "Management", value: "Management" },
    ];

    const route_data = useLocation();

    // 🔹 If department/date are passed from Staff Stats
    useEffect(() => {
        if (route_data?.state?.department) {
            upd_state_data({
                department: route_data.state.department,
                attendance_date: route_data.state.selected_date
                    ? new Date(route_data.state.selected_date)
                    : new Date(),
            });
        }
    }, [route_data?.state?.department]);

    const openFilterDialog = () => {
        setFilterIsOpen(!FilterDialogIsOpen);
    };
    const handleModalOpen = () => setModalOpen(true);
    const handleModalClose = () => setModalOpen(false);


    return (
        <div className="flex justify-between items-center">
            {/* Desktop Filter */}
            {matches && FilterDialogIsOpen && (
                <motion.div
                    className="flex mr-2"
                    animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{
                        borderRadius: "8px",
                        visibility: FilterDialogIsOpen ? "visible" : "hidden",
                    }}
                >
                    <div className="flex justify-center items-center gap-4">
                        {/* Search Input */}
                        <Input
                            size="sm"
                            placeholder="Search by name"
                            onChange={(e) => upd_state_data({ query_text: e.target.value })}
                            className="w-[190px]"
                        />

                        {/* Date Picker */}
                        <DatePicker
                            className={"text-center w-36"}
                            size="sm"
                            value={attendance_date}
                            placeholder="Pick a date"
                            clearable={false}
                            onChange={(e) => upd_state_data({ attendance_date: new Date(e) })}
                        />

                        {/* Department Dropdown */}
                        <Select
                            size="sm"
                            className="w-[160px]"
                            options={departments}
                            value={
                                department
                                    ? departments.find((d) => d.value === department)
                                    : ""
                            }
                            onChange={(e) => upd_state_data({ department: e.value })}
                        />
                    </div>
                </motion.div>
            )}

            {/* Filter Button */}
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

            {/* Mobile Modal */}
            {!matches && isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
                        <div className="flex justify-between items-center pb-2">
                            <h4>Filters</h4>
                            <button
                                className="text-gray-600 hover:text-gray-800"
                                onClick={handleModalClose}
                            >
                                ✕
                            </button>
                        </div>
                        <div className="grid grid-cols-1 gap-4 p-2">
                            <Input
                                size="sm"
                                placeholder="Search by name"
                                onChange={(e) => upd_state_data({ query_text: e.target.value })}
                            />
                            <DatePicker
                                size="sm"
                                value={attendance_date}
                                placeholder="Pick a date"
                                clearable={false}
                                onChange={(e) =>
                                    upd_state_data({ attendance_date: new Date(e) })
                                }
                            />
                            <Select
                                size="sm"
                                options={departments}
                                value={
                                    department
                                        ? departments.find((d) => d.value === department)
                                        : ""
                                }
                                onChange={(e) => upd_state_data({ department: e.value })}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StaffAttendanceTools;
