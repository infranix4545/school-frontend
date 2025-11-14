// // import React, { useEffect, useState } from "react";
// import { delete_assigned_users_api, get_assigned_user_role_api } from "services/SchoolService";
// import NavHeading from "utilities/NavHeading";
// import { TbLayoutGridRemove } from "react-icons/tb";
// import { FaUserEdit } from "react-icons/fa";
// import { Tooltip } from "components/ui";
// import { useNavigate } from "react-router-dom";
// import OpenNotification from "utilities/ToastNotification";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import LedgerPayhead from "./LedgerPayhead";
// import LedgerEntry from "./LedgerEntry";
// // import LedgerEntryPage from "./LedgerentryPage";
// const AssignUsers = () => {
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


//     return (
//         <>
//             <NavHeading heading={"Assigned Users"} />
//             <div className="overflow-auto w-full px-2" style={{ maxHeight: "70vh" }}>
//                 <table style={{ width: "100%", borderCollapse: "collapse" }}>
//                     <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }}>

//                         <tr style={{ backgroundColor: "#F9FAFC" }}>
//                             <th
//                                 className="py-2"
//                                 style={{ textAlign: "start", paddingRight: "10px" }}
//                             >
//                                 {"#"}
//                             </th>
//                             <th style={{ textAlign: "start", paddingRight: "0px" }}>
//                                 {"User Name"}
//                             </th>
//                             <th style={{ textAlign: "start", paddingLeft: "20px" }}>
//                                 {"Email"}
//                             </th>
//                             <th style={{ textAlign: "start", paddingLeft: "16px" }}>
//                                 {"Role"}
//                             </th>
//                             <th style={{ textAlign: "start", }}>
//                                 {"Action"}
//                             </th>
//                         </tr>
//                     </thead>
//                     <tbody className="border-b bg-white">
//                         {data?.map((item, index) => {
//                             return (
//                                 <>
//                                     <tr className="border-b">
//                                         <td
//                                             className="py-2"
//                                             style={{ textAlign: "start" }}
//                                         >
//                                             {index + 1}
//                                         </td>
//                                         <td
//                                             className="py-2"
//                                             style={{ textAlign: "start" }}
//                                         >
//                                             {item?.name}
//                                         </td>
//                                         <td
//                                             className="py-2"
//                                             style={{ textAlign: "start" }}
//                                         >
//                                             {item?.email}
//                                         </td>
//                                         <td
//                                             className="py-2"
//                                             style={{ textAlign: "start" }}
//                                         >
//                                             {'Others'}
//                                         </td>
//                                         <td
//                                             className="py-2"
//                                             style={{ textAlign: "center" }}
//                                         >
//                                             <span className="flex flex-row gap-2 cursor-pointer">
//                                                 <Tooltip title="Edit">
//                                                     <FaUserEdit onClick={() => {
//                                                         navigation('/assign_roles', {
//                                                             state: {
//                                                                 staff_id: item?.id
//                                                             }
//                                                         })
//                                                     }} size={16} />
//                                                 </Tooltip>
//                                                 <Tooltip title="Revoke">
//                                                     <TbLayoutGridRemove onClick={() => {

//                                                         Openconfirm_dialog(
//                                                             "Alert",
//                                                             "Are you sure you want to revoke this user's rights?",
//                                                             () => {
//                                                                 delete_assigned_user(item?.id);
//                                                             }
//                                                         );

//                                                     }} size={16} />
//                                                 </Tooltip>
//                                             </span>
//                                         </td>
//                                     </tr>
//                                 </>
//                             )
//                         })}

//                     </tbody>
//                 </table>             
//             </div>
//             {/* <LedgerPayhead /> */}
//             {/* <LedgerEntry /> */}
//         </>
//     )
// }
// export default AssignUsers




//////////////////////


import React, { useEffect, useState } from "react";
import { delete_assigned_users_api, get_assigned_user_role_api } from "services/SchoolService";
import NavHeading from "utilities/NavHeading";
import { TbLayoutGridRemove } from "react-icons/tb";
import { FaUserEdit } from "react-icons/fa";
import { Tooltip, Input } from "components/ui";
import { useNavigate } from "react-router-dom";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { useMediaQuery } from "@mui/material";
import { HiDownload } from "react-icons/hi";

import { borderColors } from "utilities/color";
// import LedgerEntryPage from "./LedgerentryPage";
const AssignUsers = () => {
    const [data, setdata] = useState([]);
    const navigation = useNavigate()
    const get_data = () => {
        get_assigned_user_role_api().then((res) => {
            setdata(res?.data?.data)
        }).catch((err) => {
            console.error(err);
        })
    }
    useEffect(() => {
        get_data()
    }, [])
    const delete_assigned_user = (staff_id, name, email) => {
        delete_assigned_users_api({ staff_id: staff_id, name, email }).then((res) => {
            if (res) {
                OpenNotification("success", "Role Deleted Successfully!")
                const updated_data = data?.filter((item) => {
                    return item?.id != staff_id
                })
                setdata(updated_data)
            }
        }).catch((err) => {
            console.error(err);

        })
    }
    const uiMatches = useMediaQuery("(min-width:1152px)");

    return (
        <>
            <NavHeading heading={"Assigned Users"} />
            <div className="flex justify-between items-center  px-2 py-1 bg-white border-b">
                <span style={{ fontSize: "18px" }}>
                    Records (0)
                </span>
                <div className="flex gap-2">
                    <Input placeholder="search" size="sm" />
                    {/* <div
                        className="hover"
                        style={{
                            padding: "5px",
                            borderRadius: "8px",
                            border: "1px solid " + borderColors.gray,
                            cursor: "pointer",
                        }}
                    >
                        <HiDownload size={24} />
                    </div> */}
                </div>
            </div>
            <div className=" mx-2 my-2" style={{ maxHeight: "70vh" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead style={{ position: "sticky", top: 0, backgroundColor: "#F9FAFC", zIndex: 10 }} className=" border-b">

                        <tr style={{ backgroundColor: "#F9FAFC" }} className={`${uiMatches ? "" : "text-[13px]"}`}>
                            <th
                                className="py-2"
                                style={{ textAlign: "start" }}
                            >
                                {"#"}
                            </th>
                            <th style={{ textAlign: "start" }}>
                                {"Name"}
                            </th>
                            <th style={{ textAlign: "start" }}>
                                {"Designation"}
                            </th>
                            <th style={{ textAlign: "start" }}>
                                {"Email"}
                            </th>
                            <th style={{ textAlign: "start" }}>
                                {"Phone"}
                            </th>
                            <th style={{ textAlign: "start" }}>
                                {"Role"}
                            </th>
                            <th style={{ textAlign: "start", }}>
                                {"Action"}
                            </th>
                        </tr>
                    </thead>
                    <tbody className="border-b bg-white">
                        {data?.map((item, index) => {
                            return (
                                <>
                                    <tr className={`border-b ${uiMatches ? "" : "text-[12px]"}`}>
                                        <td
                                            className="py-2"
                                            style={{ textAlign: "start" }}
                                        >
                                            {index + 1}
                                        </td>
                                        <td
                                            className="py-2"
                                            style={{ textAlign: "start" }}
                                        >
                                            {item?.name}
                                        </td>
                                        <td
                                            className="py-2"
                                            style={{ textAlign: "start" }}
                                        >
                                            {item?.m_designation?.designation}
                                        </td>
                                        <td
                                            className="py-2"
                                            style={{ textAlign: "start" }}
                                        >
                                            {item?.email}
                                        </td>
                                        <td
                                            className="py-2"
                                            style={{ textAlign: "start" }}
                                        >
                                            {item?.phone}
                                        </td>
                                        <td
                                            className="py-2"
                                            style={{ textAlign: "start" }}
                                        >
                                            {item?.role_type || "Other"}
                                        </td>
                                        <td
                                            className="py-2"
                                            style={{ textAlign: "center" }}
                                        >
                                            <span className="flex flex-row gap-2 cursor-pointer">
                                                <Tooltip title="Edit">
                                                    <FaUserEdit onClick={() => {
                                                        navigation('/assign_roles', {
                                                            state: {
                                                                staff_id: item?.id,
                                                                role_type: item?.role_type
                                                            }
                                                        })
                                                    }} size={16} />
                                                </Tooltip>
                                                <Tooltip title="Revoke">
                                                    <TbLayoutGridRemove onClick={() => {

                                                        Openconfirm_dialog(
                                                            "Alert",
                                                            "Are you sure you want to revoke this user's rights?",
                                                            () => {
                                                                delete_assigned_user(item?.id, item?.name, item?.email);
                                                            }
                                                        );

                                                    }} size={16} />
                                                </Tooltip>
                                            </span>
                                        </td>
                                    </tr>
                                </>
                            )
                        })}

                    </tbody>
                </table>
            </div>
            {/* <LedgerPayhead /> */}
            {/* <LedgerEntry /> */}
        </>
    )
}
export default AssignUsers