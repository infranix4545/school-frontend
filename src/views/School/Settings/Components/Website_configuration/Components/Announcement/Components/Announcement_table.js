import { Dropdown, Tooltip } from "components/ui";
import { getFormattedDate } from "constants/app.constant";
import React from "react";
import { FaRegEye, FaRegEyeSlash, FaTrashAlt } from "react-icons/fa";
import { HiOutlineDotsVertical, HiOutlinePencilAlt, HiOutlinePlus, HiOutlineTrash } from "react-icons/hi";
import { RiEdit2Fill } from "react-icons/ri";
import { delete_announcement_api, update_status_announcement_api } from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import OpenNotification from "utilities/ToastNotification";

const Announcement_table = ({
    announcements,
    setAnnouncements,
    openDialog,

    get_announcements,
}) => {
    const delete_announcement = (id) => {
        try {
            Openconfirm_dialog("Delete!", "Do you want to delete this announcement?", () => {
                delete_announcement_api({ id })
                    .then((res) => {
                        setAnnouncements(
                            announcements.filter((el) => el.id !== id)
                        );
                        OpenNotification("success", "Successfully deleted announcement!");
                    })
                    .catch((err) => {
                        console.error({ err });
                        OpenNotification("danger", "Failed to delete announcement.");
                    });
            });
        } catch (error) {
            OpenNotification("danger", "Some error occurred!");
        }
    };

    const update_status = (id, status, msg) => {
        try {
            Openconfirm_dialog(
                "Update Status",
                `Do you want to ${msg} this announcement?`,
                () => {
                    update_status_announcement_api({ id, status }).then((res) => {
                        console.log(res);

                        // get_announcements();
                        OpenNotification("success", `Successfully ${msg}d announcement!`);
                    }).catch((err) => {
                        console.error({ err });
                        OpenNotification("danger", "Failed to update status.");
                    });
                }
            );
        } catch (error) {
            OpenNotification("danger", "Some error occurred!");
        }
    };

    return (
        <div className="w-full">
            <table className="w-full">
                <thead>
                    <tr
                        className="border"
                        style={{ backgroundColor: "rgb(249 250 251/var(--tw-bg-opacity))" }}
                    >
                        <th className="text-end w-[60px] py-2">#</th>
                        <th className="w-[150px]">Date</th>
                        <th className="text-start pl-4">Description</th>
                        <th className="w-[45px]">
                            <div className="flex items-center justify-center  h-[35px] w-[35px] rounded border bg-white m-1">
                                <HiOutlinePlus
                                    onClick={openDialog}
                                    cursor={'pointer'}
                                    size={25}
                                />
                            </div>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {announcements?.length > 0 &&
                        announcements.map((el, index) => (
                            <tr key={el.id} className="border-b border-x bg-white ">
                                <td className="text-end">{index + 1}</td>
                                <td className="text-center">{getFormattedDate(new Date(el.announcement_date))}</td>
                                <td className="max-w-[96%]">
                                    <div className="flex flex-col p-4">
                                        <span>{el.description + ' '} {el.link && (
                                            <a
                                                href={el.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-500 underline"
                                            >
                                                {el.link}
                                            </a>
                                        )}</span>

                                    </div>
                                </td>
                                <td>
                                    {/* <div className="flex items-center justify-center gap-2">
                                        {el?.status ? (
                                            <FaRegEye
                                                className="cursor-pointer"
                                                size={20}
                                                onClick={() => update_status(el.id, 0)}
                                            />
                                        ) : (
                                            <FaRegEyeSlash
                                                className="cursor-pointer"
                                                size={20}
                                                onClick={() => update_status(el.id, 1, "enable")}
                                            />
                                        )}
                                        <RiEdit2Fill
                                            onClick={() => openDialog(el)}
                                            className="cursor-pointer"
                                        />
                                        <FaTrashAlt
                                            onClick={() => delete_announcement(el.id)}
                                            className="cursor-pointer"
                                        />
                                    </div> */}
                                    <div className="mr-2 flex-end">
                                        <Dropdown
                                            renderTitle={<HiOutlineDotsVertical size={20} className="cursor-pointer" />}
                                            placement="middle-end-bottom"
                                            title="Hover"
                                            trigger="hover"
                                        >
                                            <div style={{ display: "flex", alignItems: "center", padding: 2 }}>
                                                <span className="mx-2 cursor-pointer">
                                                    <Tooltip title="Edit">
                                                        <HiOutlinePencilAlt size={20} onClick={() => openDialog(el)} />
                                                    </Tooltip>
                                                </span>
                                                <span className="mx-2 cursor-pointer">
                                                    <Tooltip title={el?.status ? "Active" : "Inactive"}>

                                                        {el?.status ? (
                                                            <FaRegEye
                                                                className="cursor-pointer"
                                                                size={20}
                                                                onClick={() => {
                                                                    update_status(el.id, 0, "disbale");
                                                                }}
                                                            />
                                                        ) : (
                                                            <>
                                                                {
                                                                    <FaRegEyeSlash
                                                                        className="cursor-pointer"
                                                                        size={20}
                                                                        onClick={() => {
                                                                            update_status(el.id, 1, "enabale");
                                                                        }}
                                                                    />
                                                                }
                                                            </>
                                                        )}
                                                    </Tooltip>
                                                </span>
                                                <span className="mx-2 cursor-pointer" >
                                                    <Tooltip title="Delete">
                                                        <HiOutlineTrash size={20} onClick={() => delete_announcement(el.id)} />
                                                    </Tooltip>
                                                </span>
                                            </div>
                                        </Dropdown>
                                    </div>
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    );
};

export default Announcement_table;
