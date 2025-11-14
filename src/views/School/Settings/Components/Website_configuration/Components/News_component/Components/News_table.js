import { Dropdown, Table, Tooltip } from "components/ui";
import TBody from "components/ui/Table/TBody";
import THead from "components/ui/Table/THead";
import Th from "components/ui/Table/Th";
import Tr from "components/ui/Table/Tr";
import { BASE_URL, IMG_PREFIX, NEWS_IMG_PREFIX } from "constants/api.constant";
import { getFormattedDate } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { FaRegEye, FaRegEyeSlash, FaTrashAlt } from "react-icons/fa";
import {
  HiOutlineDotsVertical,
  HiOutlinePencilAlt,
  HiOutlinePlus,
  HiOutlineTrash,
} from "react-icons/hi";
import { RiEdit2Fill } from "react-icons/ri";
import {
  delete_news_api,
  get_news_api,
  update_newsstatus_api,
} from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import ReadMoreLess from "utilities/Readmorereadless";
import OpenNotification from "utilities/ToastNotification";

const News_table = ({
  openDialog,
  db_name,
  upd_state_data,
  news_arr,
  setnews_arr,
  get_news,
  setpage,
  setoffset,
  resetStateData
}) => {
  const delete_news = (id) => {
    try {
      Openconfirm_dialog("Delete!", "Do you want to delete this news?", () => {
        delete_news_api({ id })
          .then((res) => {
            setpage(1)
            setoffset(0)
            setnews_arr(
              news_arr.filter((el) => {
                return el.id != id;
              })
            );
            get_news()
            OpenNotification("success", "Successfully deleted news!!");
          })
          .catch((err) => {
            console.log({ err });
          });
      });
    } catch (error) {
      OpenNotification("danger", "Some error occurred!");
    }
  };
  const update_status = (id, status, msg) => {
    try {
      Openconfirm_dialog("Delete!", `Do you want to ${msg} this news?`, () => {
        update_newsstatus_api({ id, status })
          .then((res) => {
            get_news();
            OpenNotification("success", `Successfully ${msg}  news!`);
          })
          .catch((err) => {
            console.log({ err });
          });
      });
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
                <h4 className="p-2 text-gray-500">LATEST NEWS</h4>
              </div>
              <div className="flex items-center justify-center  h-[35px] w-[35px] rounded border bg-white m-1">
                <HiOutlinePlus
                  onClick={() => {
                    openDialog(null)
                  }}
                  cursor="pointer"
                  size={20}
                />
              </div>
            </div>
          </tr>
        </thead>
        <tbody>
          {news_arr?.length > 0 &&
            news_arr.map((el, index) => {
              return (
                <tr className="border-b border-x bg-white">
                  {/* <td className="py-1 max-w-[500px]  pr-2"> */}
                  <div className="flex items-center p-1">
                    <img
                      className="p-2"
                      src={
                        BASE_URL +
                        IMG_PREFIX +
                        db_name +
                        "/" +
                        NEWS_IMG_PREFIX +
                        el.news_img?.split(".")[0] +
                        "_80." +
                        el.news_img?.split(".")[1] +
                        "?timestamp=" +
                        new Date()
                      }
                      style={{ objectFit: "cover", width: "140px" }}
                    />

                    <div className=" mx-4 flex-row my-2 flex-1">
                      <p className="prose text-[16px] font-bold">{el.title}</p>
                      <p className="text-[9px] font-bold">
                        {getFormattedDate(new Date(el.news_date))}
                      </p>
                      <p
                        className="text-[14px] w-[90%] pr-4 text-gray-500"
                        dangerouslySetInnerHTML={{ __html: el.description }}
                      ></p>
                    </div>
                    <div className="mr-2 flex-end">
                      <Dropdown
                        renderTitle={
                          <HiOutlineDotsVertical
                            size={20}
                            className="cursor-pointer"
                          />
                        }
                        placement="middle-end-bottom"
                        title="Hover"
                        trigger="hover"
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            padding: 2,
                          }}
                        >
                          <span className="mx-2 cursor-pointer">
                            <Tooltip title="Edit">
                              <HiOutlinePencilAlt
                                size={20}
                                onClick={() => openDialog(el)}
                              />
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
                          <span className="mx-2 cursor-pointer">
                            <Tooltip title="Delete">
                              <HiOutlineTrash
                                size={20}
                                onClick={() => delete_news(el.id)}
                              />
                            </Tooltip>
                          </span>
                        </div>
                      </Dropdown>
                    </div>
                  </div>
                  {/* <div className="flex flex-row justify-center text-lg">
                      <Dropdown
                        renderTitle={<HiOutlineDotsVertical className="cursor-pointer" />}
                        placement="middle-end-bottom"
                        title="Hover"
                        trigger="hover"
                      >
                      </Dropdown>
                    </div> */}
                  {/* </td> */}
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default News_table;
