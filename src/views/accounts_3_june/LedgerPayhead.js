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
//         { head_name: "Vehicle", head_type: "Asset", deprecation: "20%" },
//         { head_name: "Computer", head_type: "Asset", deprecation: "30%" },
//     ]);

//     const [newRow, setNewRow] = useState({
//         head_name: "",
//         head_type: "",
//         deprecation: "",
//     });

//     const handleAddRow = () => {
//         if (!newRow.head_name || !newRow.head_type || !newRow.deprecation) return;

//         setHeadData([...headData, newRow]);
//         setNewRow({ head_name: "", head_type: "", deprecation: "" }); // reset input fields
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
//                             <th style={{ textAlign: "start", padding: "12px 10px", borderBottom: "1px solid #e2e8f0" }}>Deprecation</th>
//                             <th style={{ padding: "12px 10px", borderBottom: "1px solid #e2e8f0", textAlign: "center" }}>Action</th>
//                         </tr>
//                     </thead>

//                     <tbody className="border-b bg-white">
//                         {headData.map((item, index) => (
//                             <tr key={index} style={{ borderBottom: "1px solid #f0f0f0", backgroundColor: index % 2 === 0 ? "#fff" : "#f9f9f9" }}>
//                                 <td style={{ padding: "10px" }}>{index + 1}</td>
//                                 <td style={{ padding: "10px" }}>{item.head_name}</td>
//                                 <td style={{ padding: "10px" }}>{item.head_type}</td>
//                                 <td style={{ padding: "10px" }}>{item.deprecation}</td>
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
//                                     placeholder="Deprecation"
//                                     value={newRow.deprecation}
//                                     onChange={(e) => setNewRow({ ...newRow, deprecation: e.target.value })}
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

const LedgerPayhead = () => {
    const [headData, setHeadData] = useState([]);
    const [newRow, setNewRow] = useState({ head_name: "", head_type: "", deprecation: "" });
    const [editIndex, setEditIndex] = useState(null);
    const [editRow, setEditRow] = useState({ head_name: "", head_type: "", deprecation: "" });

    const handleAddRow = () => {
        console.log("newRow", newRow);

        if (!newRow.head_name || !newRow.head_type) return;
        setHeadData([...headData, newRow]);
        const params = {
            head_name: newRow.head_name, head_type: newRow.head_type, deprecation: newRow.deprecation
        }
        add_pay_head_api(params).then((res) => {

            setNewRow({ head_name: "", head_type: "", deprecation: "" });
        }).catch((err) => {
            console.error(err);
        })
    };

    const handleDeleteRow = (index) => {
        const entry = headData[index];

        const confirmDelete = window.confirm(
            `Are you sure you want to delete the pay head "${entry?.head_name || 'this entry'}"?`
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
            id: editRow?.id, head_name: editRow.head_name, head_type: editRow.head_type, deprecation: editRow.deprecation
        }
        edit_pay_head_api(params).then((res) => {
            setNewRow({ head_name: "", head_type: "", deprecation: "" });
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
        get_all_pay_head_api().then((res) => {
            if (res?.data?.data)
                setHeadData(res?.data?.data)
        }).catch((err) => {
            console.error(err);
        })
    }, [])
    const options = [
        { value: 'Expense', label: 'Expense', },
        { value: 'Assets', label: 'Assets', },
        { value: 'Income', label: 'Income', },
        { value: 'Laibilty', label: 'Laibilty', },
    ]
    // console.log("newRow", newRow);
    const [isOpen, setIsOpen] = useState(false)
    return (
        <>
            <NavHeading heading={"Ledger PayHeads"} />
            <div className="pl-2 flex w-full  justify-end border-b bg-white py-2">
                {/* <span className="text-[20px]">
                    Records {"(" + headData?.length + ")"}
                </span> */}
                <span className="flex flex-1 text-[20px] items-center">
                    Records {"(" + headData?.length + ")"}
                </span>
                {isOpen && <div>
                    <tr>
                        <td></td>
                        <td style={{ paddingLeft: "10px" }}>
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
                        </td>
                        <td style={{ paddingLeft: "10px" }}>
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


                        </td>
                        <td style={{ paddingLeft: "10px" }}>
                            <input
                                disabled={newRow.head_type != "Assets"}
                                type="text"
                                placeholder="Deprecation"
                                value={newRow.deprecation}
                                onChange={(e) => setNewRow({ ...newRow, deprecation: e.target.value })}
                                style={{
                                    width: "100%",
                                    padding: "6px",
                                    border: "1px solid #cbd5e0",
                                    borderRadius: "6px",
                                }}
                            />
                        </td>
                        <td style={{ textAlign: "center", paddingLeft: "10px" }}>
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
                        </td>
                    </tr>
                </div>
                }
                <span onClick={() => {
                    setIsOpen(!isOpen)
                }} className="cursor-pointer mx-2 mt-2">
                    <Tooltip title={"Add"}>
                        <HiOutlineFilter size={24} />
                    </Tooltip>
                </span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "sans-serif" }}>

                <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>
                    <tr>
                        <th style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>#</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #e2e8f0", textAlign: "left" }}>Head Name</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>Head Type</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>Deprecation</th>
                        <th style={{ padding: "12px", borderBottom: "1px solid #e2e8f0", textAlign: "center" }}>Action</th>
                    </tr>
                </thead>

                <tbody className="bg-white">
                    {headData?.map((item, index) => (
                        <tr key={index} className="border-b duration-300 ease-in-out hover:bg-gray-100">
                            <td style={{ padding: "10px" }}>{index + 1}</td>

                            {editIndex === index ? (
                                <>
                                    <td style={{ padding: "10px" }}>
                                        <input
                                            value={editRow.head_name}
                                            onChange={(e) => setEditRow({ ...editRow, head_name: e.target.value })}
                                            style={{ width: "100%", padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e0" }}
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
                                            value={options.find(opt => opt.value === editRow.head_type)}
                                            options={options}
                                            onChange={(selectedOption) => {
                                                setEditRow({ ...editRow, head_type: selectedOption?.value || "" });
                                            }}
                                        />



                                    </td>
                                    <td style={{ padding: "10px" }}>
                                        <input

                                            value={editRow.deprecation}
                                            onChange={(e) => setEditRow({ ...editRow, deprecation: e.target.value })}
                                            style={{ width: "100%", padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e0" }}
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
                                    <td style={{ padding: "10px", }}>{item.head_name}</td>
                                    <td style={{ padding: "10px", textAlign: "center" }}>{item.head_type}</td>
                                    <td style={{ padding: "10px", textAlign: "center" }}>{item.deprecation}</td>
                                    <td style={{ padding: "10px", display: "flex", justifyContent: "center", alignItems: "center" }}>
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
        </>
    );
};

export default LedgerPayhead;
