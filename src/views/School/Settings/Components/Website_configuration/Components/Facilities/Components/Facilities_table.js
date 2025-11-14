import {
  BASE_URL,
  FACILITIES_IMG_PREFIX,
  IMG_PREFIX,
} from "constants/api.constant";
import React, { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { RiEdit2Fill } from "react-icons/ri";
import {
  delete_facilities_api,
  get_facilities_api,
  update_facilitiesstatus_api,
} from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import ReadMoreLess from "utilities/Readmorereadless";
import OpenNotification from "utilities/ToastNotification";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { HiOutlineDotsVertical, HiOutlinePencilAlt, HiOutlinePlus, HiOutlineTrash, HiOutlineUpload } from "react-icons/hi";
import { Dropdown, Tooltip } from "components/ui";
const Facilities_table = ({
  openDialog,
  db_name,
  facility_arr,
  setfacility_arr,
  get_facilities,
  setupd_data,
  setmedia_dialog,
  setIsOpen,

}) => {
  const current_timestamp = "?timestamp=" + new Date();

  const delete_facility = (id) => {
    try {
      Openconfirm_dialog(
        "Delete!",
        "Do you want to delete this facility?",
        () => {
          delete_facilities_api({ id })
            .then((res) => {
              setfacility_arr(
                facility_arr.filter((el) => {
                  return el.id != id;
                })
              );
              OpenNotification("success", "Successfully deleted facility!");
            })
            .catch((err) => {
              console.log({ err });
            });
        }
      );
    } catch (error) {
      OpenNotification("danger", "Some error occurred!");
    }
  };
  const update_status = (id, status, msg) => {
    try {
      Openconfirm_dialog(
        "Delete!",
        `Do you want to ${msg} this facility?`,
        () => {
          update_facilitiesstatus_api({ id, status })
            .then((res) => {
              get_facilities();
              OpenNotification("success", `Successfully ${msg}  facility!`);
            })
            .catch((err) => {
              console.log({ err });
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
            <div className="flex flex-row">
              <div className="flex flex-1">
                <h4 className="p-2 text-gray-500">FACILITIES / INFRASTRUCTURE</h4>
              </div>
              <div className="flex items-center justify-center  h-[35px] w-[35px] rounded border bg-white m-1">
                <HiOutlinePlus
                  onClick={openDialog}
                  cursor="pointer"
                  size={20}
                />
              </div>
            </div>
          </tr>
        </thead>
        <tbody>
          {facility_arr?.length > 0 &&
            facility_arr.map((el, index) => {
              console.log(BASE_URL +
                IMG_PREFIX +
                db_name +
                "/" +
                FACILITIES_IMG_PREFIX +
                // el.facility_img +
                el.facility_icon);

              return (
                <tr className="border-b border-x bg-white">
                  {/* <td className="text-end">{index + 1}</td> */}
                  <td className=" py-1 px-3">
                    <div className="flex items-center">
                      <img
                        className="p-2"
                        src={
                          BASE_URL +
                          IMG_PREFIX +
                          db_name +
                          "/" +
                          FACILITIES_IMG_PREFIX +
                          // el.facility_img +
                          el.facility_img?.split(".")[0] + '_80.' + el.facility_img?.split(".")[1] +

                          current_timestamp
                        }
                        style={{ height: "100px", width: "120px" }}

                      />


                      <div
                        className=" mx-4 flex-row my-2 flex-1 "
                      >
                        <div className="prose text-[16px] font-bold flex flex-row items-center">
                          {/* <img
                            src={BASE_URL + IMG_PREFIX + db_name + "/" + FACILITIES_IMG_PREFIX + el.facility_icon}
                            style={{ height: "10px",position:"absolute"}}
                            alt={el.title}
                          /> */}
                          <span >{el.title}</span> {/* Add some margin between image and text */}
                        </div>


                        <p
                          className="text-[14px] w-[90%] pr-4"
                          dangerouslySetInnerHTML={{ __html: el.description }}
                        ></p>
                      </div>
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
                                <HiOutlineTrash size={20} onClick={() => delete_facility(el.id)} />
                              </Tooltip>
                            </span>
                            <span className="mx-2 cursor-pointer" >
                              <Tooltip title="Upload">
                                <HiOutlineUpload
                                  size={20}
                                  className="cursor-pointer mr-3"
                                  onClick={() => {
                                    setupd_data([]);
                                    setTimeout(() => {
                                      setupd_data([el]);
                                      setIsOpen(true);
                                      setmedia_dialog(true);
                                    }, 5);
                                  }}
                                />
                              </Tooltip>
                            </span>
                          </div>
                        </Dropdown>
                      </div>
                    </div>
                  </td>
                  {/* <td>
                    <div className="flex items-center justify-center gap-2">
                      {el?.status ? (
                        <FaRegEye
                          className="cursor-pointer"
                          onClick={() => {
                            update_status(el.id, 0, "disbale");
                          }}
                        />
                      ) : (
                        <FaRegEyeSlash
                          className="cursor-pointer"
                          onClick={() => {
                            update_status(el.id, 1, "enabale");
                          }}
                        />
                      )}
                      <RiEdit2Fill
                        onClick={() => openDialog(el)}
                        className="cursor-pointer"
                      />
                      <FaTrashAlt
                        onClick={() => delete_facility(el.id)}
                        className="cursor-pointer"
                      />

                      <HiOutlineUpload
                        className="cursor-pointer mr-3"
                        onClick={() => {
                          setupd_data([]);
                          setTimeout(() => {
                            setupd_data([el]);
                            setIsOpen(true);
                            setmedia_dialog(true);
                          }, 5);
                        }}
                      />
                    </div>
                  </td> */}
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default Facilities_table;
