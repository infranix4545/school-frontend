import { Table } from "components/ui";
import TBody from "components/ui/Table/TBody";
import THead from "components/ui/Table/THead";
import Th from "components/ui/Table/Th";
import Tr from "components/ui/Table/Tr";
import { BASE_URL, IMG_PREFIX, NEWS_IMG_PREFIX } from "constants/api.constant";
import React, { useEffect, useState } from "react";
import { FaRegEye, FaRegEyeSlash, FaTrashAlt } from "react-icons/fa";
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
}) => {
  const delete_news = (id) => {
    try {
      Openconfirm_dialog("Delete!", "Do you want to delete this news?", () => {
        delete_news_api({ id })
          .then((res) => {
            console.log({ res });
            setnews_arr(
              news_arr.filter((el) => {
                return el.id != id;
              })
            );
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
      Openconfirm_dialog(
        "Delete!",
        `Do you want to ${msg} this news?`,
        () => {
          update_newsstatus_api({ id, status })
            .then((res) => {
              get_news();
              OpenNotification("success", `Successfully ${msg}  news!`);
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
            <h4 className="p-2 text-gray-500">LATEST NEWS</h4>
            {/* <th className="w-[150px]">Date</th>
            <th className="text-start">News</th>
            <th className="text-start">Desc</th> */}
            {/* <th className="w-[70px]"></th> */}
          </tr>
        </thead>
        <tbody>
          {news_arr?.length > 0 &&
            news_arr.map((el, index) => {
              console.log("el.description", el.description);

              return (
                <tr className="border-b border-x bg-white">
                  {/* <td className="text-end">{index + 1}</td> */}
                  {/* <td className="text-center ">{el.news_date}</td> */}
                  <td className="py-1 max-w-[500px]  pr-2">
                    <div className="flex items-center">
                      <img
                        className="object-cover p-2"
                        src={
                          BASE_URL +
                          IMG_PREFIX +
                          db_name +
                          "/" +
                          NEWS_IMG_PREFIX +
                          el.news_img?.split(".")[0] + "_80." + el.news_img?.split(".")[1] +
                          "?timestamp=" +
                          new Date()
                        }
                        style={{ height: "100px", width: "120px" }}
                      />

                      <div
                        className=" ml-2 flex-row pl-2 "
                      >
                        <h3 className="prose dark:prose-invert text-[16px]">{el.title}</h3>
                        <p className="text-[10px] font-bold">{'On Date -' + el.news_date}</p >
                        <p
                          className="text-[14px] w-[90%]"
                          dangerouslySetInnerHTML={{ __html: el.description }}
                        ></p>

                      </div>
                      {/* <div
                        className=" ml-2  flex flex-wrap justify-center items-center 
                                pl-2 text-wrap"
                      >
                      </div> */}
                    </div>
                  </td>
                  {/* <td className="max-w-[300px]">
                    <ReadMoreLess
                      text={el.description}
                      maxLength={50}
                      html={true}
                    />
                  </td> */}
                  {/* <td>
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
                        onClick={() => delete_news(el.id)}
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
