import { Dropdown, Table, Tooltip } from "components/ui";
import TBody from "components/ui/Table/TBody";
import THead from "components/ui/Table/THead";
import Th from "components/ui/Table/Th";
import Tr from "components/ui/Table/Tr";
import {
  ACADEMIC_IMG_PREFIX,
  BASE_URL,
  IMG_PREFIX,
  NEWS_IMG_PREFIX,
} from "constants/api.constant";
import React, { useEffect, useState } from "react";
import { FaRegEye, FaRegEyeSlash, FaTrashAlt } from "react-icons/fa";
import { HiOutlineDotsVertical, HiOutlinePencilAlt, HiOutlinePlus, HiOutlineTrash } from "react-icons/hi";
import { RiEdit2Fill } from "react-icons/ri";
import { delete_academics_api, get_news_api, update_academicstatus_api } from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import ReadMoreLess from "utilities/Readmorereadless";
import OpenNotification from "utilities/ToastNotification";

const News_table = ({
  openDialog,
  db_name,
  upd_state_data,
  academics_arr,
  setacademics_arr,
  get_academics,
}) => {
  const current_timestamp = "?timestamp=" + new Date();

  const delete_academics = (id) => {
    try {
      Openconfirm_dialog(
        "Delete!",
        "Do you want to delete this academic component?",
        () => {
          delete_academics_api({ id })
            .then((res) => {
              console.log({ res });
              setacademics_arr(
                academics_arr.filter((el) => {
                  return el.id != id;
                })
              );
              OpenNotification("success", "Successfully deleted !");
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
        `Do you want to ${msg} this academic?`,
        () => {
          update_academicstatus_api({ id, status })
            .then((res) => {
              get_academics();
              OpenNotification("success", `Successfully ${msg}  academic!`);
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
            {/* <th className="text-end w-[60px] py-2">S No.</th>
            <th className="text-start">Title</th>
            <th className="w-[150px]">Classes</th>
            <th className="text-start">Desc</th>
            <th className="w-[70px]"></th> */}
            <div className="flex flex-row">
              <div className="flex flex-1">
                <h4 className="p-2 text-gray-500">ACADEMICS</h4>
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
          {academics_arr?.length > 0 &&
            academics_arr.map((el, index) => {
              return (
                <tr className="border-b border-x bg-white">
                  {/* <td className="text-end">{index + 1}</td> */}
                  <td className=" py-1 max-w-[300px] px-3">
                    <div className="flex items-center">
                      <img
                        className="p-2"
                        src={
                          BASE_URL +
                          IMG_PREFIX +
                          db_name +
                          "/" +
                          ACADEMIC_IMG_PREFIX +
                          el.academic_img?.split(".")[0] + '_80.' + el.academic_img?.split(".")[1] +
                          current_timestamp
                        }
                        style={{ height: "100px", width: "120px" }}

                      />

                      {/* <div
                        className="border-l ml-2 min-h-[50px] flex flex-wrap justify-center items-center 
                                pl-2 text-wrap"
                      >
                        <span>{el.title}</span>
                      </div> */}
                      <div
                        className=" mx-4 flex-row my-2 flex-1 "
                      >
                        <p className="prose text-[16px] font-bold">
                          {el.title?.toLocaleUpperCase() + '  (' + el.class_names + ')'}
                        </p>
                        <p
                          className="text-[14px] w-[90%] pr-4"
                        >{el.description}</p>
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
                                <HiOutlineTrash size={20} onClick={() => delete_academics(el.id)} />
                              </Tooltip>
                            </span>
                          </div>
                        </Dropdown>
                      </div>
                    </div>
                  </td>
                  {/* <td className="text-center ">{el.class_names}</td>
                  <td className="max-w-[300px]">
                    <ReadMoreLess text={el.description} maxLength={50} />
                  </td>
                  <td>
                    <div className="flex items-center justify-center gap-2">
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
                      <RiEdit2Fill
                        onClick={() => openDialog(el)}
                        className="cursor-pointer"
                      />
                      <FaTrashAlt
                        onClick={() => delete_academics(el.id)}
                        className="cursor-pointer"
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

export default News_table;
