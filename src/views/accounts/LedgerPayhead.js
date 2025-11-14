// import React, { useEffect, useState } from "react";
// import { delete_assigned_users_api, get_assigned_user_role_api } from "services/SchoolService";
// import NavHeading from "utilities/NavHeading";
// import { TbLayoutGridRemove } from "react-icons/tb";
// import { FaUserEdit } from "react-icons/fa";
// import { Tooltip } from "components/ui";
// import { useNavigate } from "react-router-dom";
// import OpenNotification from "utilities/ToastNotification";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// const LedgerPayhead = () => {
//     const [data, setdata] = useState([]);
//     const navigation = useNavigate()
//     const get_data = () => {
//         get_assigned_user_role_api().then((res) => {
//             setdata(res?.data?.data)
//         }).catch((err) => {
//             console.error(err);
//         })
//     }
//     useEffect(() => {
//         get_data()
//     }, [])
//     const delete_assigned_user = (staff_id) => {

//         delete_assigned_users_api({ staff_id: staff_id }).then((res) => {
//             if (res) {
//                 OpenNotification("success", "Role Deleted Successfully!")
//                 const updated_data = data?.filter((item) => {
//                     return item?.id != staff_id
//                 })
//                 setdata(updated_data)
//             }
//         }).catch((err) => {
//             console.error(err);

//         })
//     }

//     const [headData, setHeadData] = useState([
//         { head_name: "Vehicle", head_type: "Asset", depreciation: "20%" },
//         { head_name: "Computer", head_type: "Asset", depreciation: "30%" },
//     ]);

//     const [newRow, setNewRow] = useState({
//         head_name: "",
//         head_type: "",
//         depreciation: "",
//     });

//     const handleAddRow = () => {
//         if (!newRow.head_name || !newRow.head_type || !newRow.depreciation) return;

//         setHeadData([...headData, newRow]);
//         setNewRow({ head_name: "", head_type: "", depreciation: "" }); // reset input fields
//     };
//     return (
//         <>
//             <NavHeading heading={"Ledger PayHeads"} />
//             <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//                 <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "sans-serif" }}>
//                     <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
//                         <tr>
//                             <th style={{ textAlign: "start", padding: "12px 10px", borderBottom: "1px solid #e2e8f0" }}>#</th>
//                             <th style={{ textAlign: "start", padding: "12px 10px", borderBottom: "1px solid #e2e8f0" }}>Head Name</th>
//                             <th style={{ textAlign: "start", padding: "12px 10px", borderBottom: "1px solid #e2e8f0" }}>Head Type</th>
//                             <th style={{ textAlign: "start", padding: "12px 10px", borderBottom: "1px solid #e2e8f0" }}>depreciation</th>
//                             <th style={{ padding: "12px 10px", borderBottom: "1px solid #e2e8f0", textAlign: "center" }}>Action</th>
//                         </tr>
//                     </thead>

//                     <tbody className="border-b bg-white">
//                         {headData.map((item, index) => (
//                             <tr key={index} style={{ borderBottom: "1px solid #f0f0f0", backgroundColor: index % 2 === 0 ? "#fff" : "#f9f9f9" }}>
//                                 <td style={{ padding: "10px" }}>{index + 1}</td>
//                                 <td style={{ padding: "10px" }}>{item.head_name}</td>
//                                 <td style={{ padding: "10px" }}>{item.head_type}</td>
//                                 <td style={{ padding: "10px" }}>{item.depreciation}</td>
//                                 <td></td>
//                             </tr>
//                         ))}

//                         {/* Blank input row */}
//                         <tr style={{ backgroundColor: "#f1f5f9" }}>
//                             <td></td>
//                             <td style={{ padding: "10px" }}>
//                                 <input
//                                     type="text"
//                                     placeholder="Head Name"
//                                     value={newRow.head_name}
//                                     onChange={(e) => setNewRow({ ...newRow, head_name: e.target.value })}
//                                     style={{
//                                         width: "100%",
//                                         padding: "6px 10px",
//                                         border: "1px solid #cbd5e0",
//                                         borderRadius: "6px",
//                                         backgroundColor: "#fff"
//                                     }}
//                                 />
//                             </td>
//                             <td style={{ padding: "10px" }}>
//                                 <input
//                                     type="text"
//                                     placeholder="Head Type"
//                                     value={newRow.head_type}
//                                     onChange={(e) => setNewRow({ ...newRow, head_type: e.target.value })}
//                                     style={{
//                                         width: "100%",
//                                         padding: "6px 10px",
//                                         border: "1px solid #cbd5e0",
//                                         borderRadius: "6px",
//                                         backgroundColor: "#fff"
//                                     }}
//                                 />
//                             </td>
//                             <td style={{ padding: "10px" }}>
//                                 <input
//                                     type="text"
//                                     placeholder="depreciation"
//                                     value={newRow.depreciation}
//                                     onChange={(e) => setNewRow({ ...newRow, depreciation: e.target.value })}
//                                     style={{
//                                         width: "100%",
//                                         padding: "6px 10px",
//                                         border: "1px solid #cbd5e0",
//                                         borderRadius: "6px",
//                                         backgroundColor: "#fff"
//                                     }}
//                                 />
//                             </td>
//                             <td style={{ textAlign: "center", padding: "10px" }}>
//                                 <button
//                                     onClick={handleAddRow}
//                                     style={{
//                                         padding: "6px 14px",
//                                         backgroundColor: "#2563eb",
//                                         color: "#fff",
//                                         border: "none",
//                                         borderRadius: "6px",
//                                         cursor: "pointer",
//                                         fontWeight: "bold"
//                                     }}
//                                 >
//                                     Add
//                                 </button>
//                             </td>
//                         </tr>
//                     </tbody>
//                 </table>
//             </div>
//         </>
//     )
// }
// export default LedgerPayhead
import { Select, Tooltip } from "components/ui";
import React, { useEffect, useState } from "react";
import { add_pay_head_api, delete_pay_head_api, edit_pay_head_api, get_all_pay_head_api } from "services/SchoolService";
import NavHeading from "utilities/NavHeading";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { HiDownload, HiX, HiOutlineFilter } from "react-icons/hi";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

const LedgerPayhead = () => {
    const [headData, setHeadData] = useState([]);
    const [newRow, setNewRow] = useState({ head_name: "", head_type: "", depreciation: "" });
    const [editIndex, setEditIndex] = useState(null);
    const [editRow, setEditRow] = useState({ head_name: "", head_type: "", depreciation: "" });
    const [tableLoading, setTableLoading] = useState(false);
    const handleAddRow = () => {
        console.log("newRow", newRow);

        if (!newRow.head_name || !newRow.head_type) return;
        setHeadData([...headData, newRow]);
        const params = {
            head_name: newRow.head_name, head_type: newRow.head_type, depreciation: newRow.depreciation
        }
        add_pay_head_api(params).then((res) => {

            setNewRow({ head_name: "", head_type: "", depreciation: "" });
        }).catch((err) => {
            console.error(err);
        })
    };

    const handleDeleteRow = (index) => {
        const entry = headData[index];

        const confirmDelete = window.confirm(
            `Are you sure you want to delete the pay head '${entry?.head_name || 'this entry'}?`
        );

        if (!confirmDelete) return;

        const updated = headData.filter((_, i) => i !== index);
        const params = {
            id: entry?.id,
        };

        delete_pay_head_api(params)
            .then((res) => {
                setHeadData(updated);
            })
            .catch((err) => {
                console.error(err);
            });
    };


    const handleEditRow = (index) => {
        setEditIndex(index);
        setEditRow({ ...headData[index] });
        // onClick={() => {
        setIsOpen(!isOpen)
        // }}
    };

    const handleSaveEdit = (index) => {
        const updated = [...headData];
        updated[index] = editRow;
        const params = {
            id: editRow?.id, head_name: editRow.head_name, head_type: editRow.head_type, depreciation: editRow.depreciation
        }
        edit_pay_head_api(params).then((res) => {
            setNewRow({ head_name: "", head_type: "", depreciation: "" });
        }).catch((err) => {
            console.error(err);
        })
        setHeadData(updated);
        setEditIndex(null);
    };

    const handleCancelEdit = () => {
        setEditIndex(null);
    };
    useEffect(() => {
        setTableLoading(true);
        get_all_pay_head_api().then((res) => {
            if (res?.data?.data)
                setHeadData(res?.data?.data)
        }).catch((err) => {
            console.error(err);
        })
            .finally(() => setTableLoading(false));
    }, [])
    const options = [
        { value: 'Expense', label: 'Expense', },
        { value: 'Assets', label: 'Assets', },
        { value: 'Income', label: 'Income', },
        { value: 'Laibilty', label: 'Laibilty', },
    ]
    // console.log("newRow", newRow);
    const [isOpen, setIsOpen] = useState(false)


    const [isModalOpen, setModalOpen] = useState(false)
    const matches = useMediaQuery("(min-width:1240px)");
    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);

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

    return (
        <>
            <NavHeading heading={"Ledger PayHeads"} />
            <div className="px-2 flex w-full  justify-between border-b bg-white py-1">

                <span className="flex items-center" style={{ fontSize: "18px" }}>
                    Records {"(" + headData?.length + ")"}
                </span>

                <div className='flex items-center gap-2 '>
                    {matches && (
                        <motion.div
                            className="flex flex-wrap items-center gap-2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: FilterDialogIsOpen ? 1 : 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            style={{
                                borderRadius: "8px",
                                visibility: FilterDialogIsOpen ? "visible" : "hidden",
                            }}
                        >

                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >


                                <input
                                    type="text"
                                    placeholder="Head Name"
                                    value={newRow.head_name}
                                    onChange={(e) => setNewRow({ ...newRow, head_name: e.target.value })}
                                    style={{
                                        width: "40%",
                                        padding: "6px",
                                        border: "1px solid #cbd5e0",
                                        borderRadius: "6px",
                                    }}
                                />

                                <Select
                                    size="sm"
                                    placeholder="Please Select"
                                    className="w-[55%]"
                                    value={
                                        newRow?.head_type
                                            ? options.find(opt => opt.value == newRow.head_type)
                                            : null
                                    }
                                    options={options}
                                    onChange={(selectedOption) => {
                                        setNewRow({ ...newRow, head_type: selectedOption?.value || "" });
                                    }}
                                />



                                <input
                                    disabled={newRow.head_type != "Assets"}
                                    type="text"
                                    placeholder="depreciation"
                                    value={newRow.depreciation}
                                    onChange={(e) => setNewRow({ ...newRow, depreciation: e.target.value })}
                                    style={{
                                        width: "40%",
                                        padding: "6px",
                                        border: "1px solid #cbd5e0",
                                        borderRadius: "6px",
                                    }}
                                />

                                <button
                                    onClick={handleAddRow}
                                    style={{
                                        padding: "6px 14px",
                                        backgroundColor: "#2563eb",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "6px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    Add
                                </button>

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
                        // onClick={() => {
                        //     setIsOpen(!isOpen)
                        // }}
                        onClick={matches ? openFilterDialog : handleModalOpen}

                    >
                        <Tooltip title={"Filter"}>
                            <HiOutlineFilter size={24} />
                        </Tooltip>
                    </div>
                </div>
            </div>
            {tableLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70 z-10">
                    <div
                        style={{
                            border: "4px solid #e5e7eb",
                            borderTop: "4px solid #4F46E5",
                            borderRadius: "50%",
                            width: "36px",
                            height: "36px",
                            animation: "spin 1s linear infinite",
                        }}
                    ></div>
                </div>
            )}
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "sans-serif" }}>

                <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
                    <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`}>
                        <th style={{ borderBottom: "1px solid #e2e8f0", textAlign: "left", paddingLeft: "10px" }}>#</th>
                        <th style={{ borderBottom: "1px solid #e2e8f0", textAlign: "left" }}>Head Name</th>
                        <th style={{ borderBottom: "1px solid #e2e8f0" }}>Head Type</th>
                        <th style={{ borderBottom: "1px solid #e2e8f0" }}>depreciation</th>
                        <th style={{ borderBottom: "1px solid #e2e8f0", textAlign: "center" }}>Action</th>
                    </tr>
                </thead>

                <tbody className="bg-white">
                    {headData?.map((item, index) => (
                        <tr key={index} className={`border-b duration-300 ease-in-out hover:bg-gray-100 h-[40px] ${uiMatches ? "" : "text-[12px]"}`}>
                            <td style={{ paddingLeft: "10px" }}>{index + 1}</td>

                            {editIndex === index ? (
                                <>
                                    <td style={{ padding: "10px" }}>
                                        <input
                                            value={editRow.head_name}
                                            onChange={(e) => setEditRow({ ...editRow, head_name: e.target.value })}
                                            style={{ width: "60%", padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e0" }}
                                        />
                                    </td>
                                    <td style={{ padding: "10px" }}>
                                        {/* <input
                                            value={editRow.head_type}
                                            onChange={(e) => setEditRow({ ...editRow, head_type: e.target.value })}
                                            style={{ width: "100%", padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e0" }}
                                        /> */}
                                        <Select
                                            size="sm"
                                            placeholder="Please Select"
                                            className="w-[60%] mx-auto"
                                            value={options.find(opt => opt.value === editRow.head_type)}
                                            options={options}
                                            onChange={(selectedOption) => {
                                                setEditRow({ ...editRow, head_type: selectedOption?.value || "" });
                                            }}
                                        />



                                    </td>
                                    <td style={{ padding: "10px", display: "flex", justifyContent: "center" }}>
                                        <input

                                            value={editRow.depreciation}
                                            onChange={(e) => setEditRow({ ...editRow, depreciation: e.target.value })}
                                            style={{ width: "20%", padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e0" }}
                                        />
                                    </td>
                                    <td style={{ textAlign: "center", padding: "10px" }}>
                                        <button
                                            onClick={() => handleSaveEdit(index)}
                                            style={{
                                                padding: "6px 10px",
                                                backgroundColor: "#10b981",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: "4px",
                                                marginRight: "6px",
                                            }}
                                        >
                                            Save
                                        </button>
                                        <button
                                            onClick={handleCancelEdit}
                                            style={{
                                                padding: "6px 10px",
                                                backgroundColor: "#f97316",
                                                color: "#fff",
                                                border: "none",
                                                borderRadius: "4px",
                                            }}
                                        >
                                            Cancel
                                        </button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td style={{}}>{item.head_name}</td>
                                    <td style={{ textAlign: "center" }}>{item.head_type}</td>
                                    <td style={{ textAlign: "center" }}>{item.depreciation}</td>
                                    <td style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <MdEdit
                                            className="cursor-pointer"
                                            size={20}
                                            onClick={() => handleEditRow(index)}
                                        >
                                        </MdEdit>
                                        <MdDelete
                                            className="cursor-pointer"

                                            size={20}
                                            onClick={() => handleDeleteRow(index)}
                                        >
                                        </MdDelete>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}

                    {/* Input Row */}

                </tbody>
            </table>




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

                                <input
                                    type="text"
                                    placeholder="Head Name"
                                    value={newRow.head_name}
                                    onChange={(e) => setNewRow({ ...newRow, head_name: e.target.value })}
                                    style={{
                                        width: "100%",
                                        padding: "6px",
                                        border: "1px solid #cbd5e0",
                                        borderRadius: "6px",
                                    }}
                                />

                                <Select
                                    size="sm"
                                    placeholder="Please Select"
                                    value={
                                        newRow?.head_type
                                            ? options.find(opt => opt.value == newRow.head_type)
                                            : null
                                    }
                                    options={options}
                                    onChange={(selectedOption) => {
                                        setNewRow({ ...newRow, head_type: selectedOption?.value || "" });
                                    }}
                                />


                                <input
                                    disabled={newRow.head_type != "Assets"}
                                    type="text"
                                    placeholder="depreciation"
                                    value={newRow.depreciation}
                                    onChange={(e) => setNewRow({ ...newRow, depreciation: e.target.value })}
                                    style={{
                                        width: "100%",
                                        padding: "6px",
                                        border: "1px solid #cbd5e0",
                                        borderRadius: "6px",
                                    }}
                                />

                                <button
                                    onClick={handleAddRow}
                                    style={{
                                        padding: "6px 14px",
                                        backgroundColor: "#2563eb",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "6px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    Add
                                </button>

                            </div>
                        </div>
                    </div>
                ))
            }
        </>
    );
};

export default LedgerPayhead;
