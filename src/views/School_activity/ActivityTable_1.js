import React, { useState, useEffect } from "react";

import { Button, Dropdown, Input, InputGroup, Tooltip } from "components/ui";
import {
  HiCheck,
  HiOutlineDotsVertical,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlinePencilAlt,
  HiOutlineSearch,
  HiOutlineTrash,
  HiX,
} from "react-icons/hi";
import { GrSend } from "react-icons/gr";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { useTranslation } from "react-i18next";
import { delete_school_activity_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { subtract_days } from "utilities/Inc_dec_days";
import { check_permission, DELETE, EDIT, getFormattedDate, getPermissionsByPath } from "constants/app.constant";
const ActivityTable_1 = ({
  get_school_activity,
  activity_arr,
  setactivity_arr,
  setupd_data,
  render_flag,
  setrender_flag,
  filterData,
  setfilterData,
}) => {
  const lngselector = useSelector((state) => state.theme.locale);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [finallang, setFinallang] = useState(null);
  const base_lang = useSelector((state) => state?.base?.common?.base_lang);

  const locale = useSelector((state) => state.theme.locale);

  // useEffect(() => {
  //     const interval = setTimeout(() => {
  //         var data = localStorage.getItem('admin');
  //         var localdata = JSON.parse(data);
  //         var conlang = JSON.parse(localdata.invice);
  //         var initialFinallang = conlang.languges.Languges;

  //         setFinallang(initialFinallang);
  //     }, [300])

  //     return (() => {
  //         clearTimeout(interval)
  //     })

  // }, [locale]); // Only runs once on component mount
  useEffect(() => {
    const interval = setTimeout(() => {
      try {
        const data = localStorage.getItem("admin");
        if (data) {
          const localdata = JSON.parse(data);
          if (localdata?.invice) {
            const conlang = JSON.parse(localdata.invice);
            const initialFinallang = conlang?.languges?.Languges || [];

            setFinallang(initialFinallang);
          }
        }
      } catch (error) {
        console.error("Error parsing JSON from localStorage", error);
        setFinallang([]); // Set to an empty array or handle the error as needed
      }
    }, 300); // Correctly pass the delay value

    return () => {
      clearTimeout(interval); // Properly clear the timeout
    };
  }, [locale]); // Dependency

  const delete_activity = (id) => {
    delete_school_activity_api({ id })
      .then((result) => {
        OpenNotification("success", "Successfully deleted activity!");
        //  get_school_activity();
        setactivity_arr((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  // Utility filter function
  const filterActivitiesByTitle = (arr, searchText) => {
    if (!searchText?.trim()) return arr; // If no search text, return all
    return arr.filter(item =>
      item.title?.toLowerCase().includes(searchText.toLowerCase())
    );
  };


  return (
    <div
      className="flex flex-col bg-white py-2 px-3 border rounded-md"
      style={{ flex: 2 }}
    >
      <div className=" mx-2  flex justify-between">
        <div> </div>
        <div>
          <InputGroup className="mb-2">
            <Input
              placeholder="search here"
              className="h-[30px]"
              onChange={(e) => {
                setfilterData({
                  ...filterData,
                  text: e.target.value.toLowerCase(),
                });
              }}
            />
            <Button
              className="h-[30px]"
              icon={<HiOutlineSearch className="text-base " />}
            />
          </InputGroup>
        </div>
      </div>

      <div className="table-wrp block h-[500px] overflow-auto mx-2">
        <table className="w-full border">
          <thead
            className="  border sticky -top-1 "
            style={{ backgroundColor: "#f9fafb", zIndex: "10" }}
          >
            <tr>
              <th
                scope="col"
                className="pl-3 text-[13px] font-semibold  px-2 py-[5px] text-left"
              >
                {"#"}
              </th>
              <th
                scope="col"
                className="pl-3 text-[13px] font-semibold  px-2 py-[5px] text-left"
              >
                {"DATE"}
              </th>
              <th
                scope="col"
                className="text-[13px] font-semibold  px-2 py-[5px] text-left"
              >
                {"ACTIVITY"}
                {/* {t("Table.Company_Name")} */}
              </th>
              <th
                scope="col"
                className="text-[13px] font-semibold  px-2 py-[5px] text-left"
              >
                {"ACTION"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 ">
            {/* {activity_arr.length > 0 &&
              activity_arr.map((li, index) => {
                const specificTime = new Date();
                if (li?.activity_time) {
                  const [hours, minutes] = li.activity_time.split(":");
                  specificTime.setHours(hours);
                  specificTime.setMinutes(minutes);
                } else {
                  specificTime.setHours(0);
                  specificTime.setMinutes(0);
                }
                return (
                  <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
                    <td className="pl-3 font-normal text-[13px] px-2 py-[6px] text-left">
                      {index + 1}
                    </td>
                    <td className="pl-3 font-normal text-[13px] px-2 py-[6px] text-left">
                      {getFormattedDate(new Date(li.start_date)) +
                        (li.end_date
                          ? " ~ " + getFormattedDate(new Date(li.end_date))
                          : "")}
                    </td>
                    <td className="px-2 py-[6px] text-[13px] text-left font-normal relative">
                      {li.school_activity == true && (
                        <Tooltip title="School activity">
                          <div
                            style={{
                              position: "absolute",
                              left: "-6px",
                              top: "15px",
                              backgroundColor: "purple",
                              height: "8px",
                              width: "8px",
                              borderRadius: "50%",
                            }}
                          ></div>
                          {li.title}
                        </Tooltip>
                      )}
                      {li.school_activity == false && li.title}
                    </td>
                    <td className=" font-normal   px-2 py-[6px] text-left">
                      {check_permission(permissions, DELETE) && <Tooltip title={"Delete"}>
                        <span
                          className={`cursor-pointer  hover:text-red-500 border `}
                        >
                          <HiOutlineTrash
                            className="text-lg "
                            onClick={() => {
                              Openconfirm_dialog(
                                "Delete",
                                "Do you want to delete this activity?",
                                () => {
                                  delete_activity(li.id);
                                }
                              );
                            }}
                          />
                        </span>
                      </Tooltip>}
                      {check_permission(permissions, EDIT) && <Tooltip title={"Edit"}>
                        <span
                          className={`cursor-pointer  hover:text-blue-500 border ml-1`}
                        >
                          <HiOutlinePencilAlt
                            className="text-lg "
                            onClick={() => {
                              setupd_data({
                                ...li,
                                activity_time: specificTime,
                                start_date: new Date(
                                  new Date(li.start_date).setHours(0, 0, 0, 0)
                                ),
                                end_date:
                                  li.end_date != null
                                    ? new Date(
                                      new Date(
                                        li.end_date
                                      ).setHours(0, 0, 0, 0)
                                    )
                                    : null,
                              });
                              setrender_flag(!render_flag);
                            }}
                          />
                        </span>
                      </Tooltip>}
                    </td>
                  </tr>
                );
              })} */}

            {filterActivitiesByTitle(activity_arr, filterData?.text).length > 0 &&
              filterActivitiesByTitle(activity_arr, filterData?.text).map((li, index) => {
                // const specificTime = new Date();
                // if (li?.activity_time) {
                //   const [hours, minutes] = li.activity_time.split(":");
                //   specificTime.setHours(hours);
                //   specificTime.setMinutes(minutes);
                // } else {
                //   specificTime.setHours(0);
                //   specificTime.setMinutes(0);
                // }

                return (
                  <tr
                    key={li.id}
                    className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100"
                  >
                    <td className="pl-3 font-normal text-[13px] px-2 py-[6px] text-left">
                      {index + 1}
                    </td>
                    <td className="pl-3 font-normal text-[13px] px-2 py-[6px] text-left">
                      {getFormattedDate(new Date(li.start_date)) +
                        (li.end_date
                          ? " ~ " + getFormattedDate(new Date(li.end_date))
                          : "")}
                    </td>
                    <td className="px-2 py-[6px] text-[13px] text-left font-normal relative">
                      {li.school_activity === true && (
                        <Tooltip title="School activity">
                          <div
                            style={{
                              position: "absolute",
                              left: "-6px",
                              top: "15px",
                              backgroundColor: "purple",
                              height: "8px",
                              width: "8px",
                              borderRadius: "50%",
                            }}
                          ></div>
                          {li.title}
                        </Tooltip>
                      )}
                      {li.school_activity === false && li.title}
                    </td>
                    <td className="font-normal px-2 py-[6px] text-left">
                      {check_permission(permissions, DELETE) && (
                        <Tooltip title={"Delete"}>
                          <span
                            className={`cursor-pointer hover:text-red-500 border`}
                          >
                            <HiOutlineTrash
                              className="text-lg"
                              onClick={() => {
                                Openconfirm_dialog(
                                  "Delete",
                                  "Do you want to delete this activity?",
                                  () => delete_activity(li.id)
                                );
                              }}
                            />
                          </span>
                        </Tooltip>
                      )}
                      {check_permission(permissions, EDIT) && (
                        <Tooltip title={"Edit"}>
                          <span
                            className={`cursor-pointer hover:text-blue-500 border ml-1`}
                          >
                            <HiOutlinePencilAlt
                              className="text-lg"
                              onClick={() => {
                                setupd_data({
                                  ...li,
                                  // activity_time: specificTime,
                                  activity_time: li.activity_time
                                    ? (() => {
                                      const [hours, minutes] = li.activity_time.split(":");
                                      const t = new Date();
                                      t.setHours(hours, minutes, 0, 0);
                                      return t;
                                    })()
                                    : "",
                                  start_date: new Date(
                                    new Date(li.start_date).setHours(0, 0, 0, 0)
                                  ),
                                  end_date:
                                    li.end_date != null
                                      ? new Date(
                                        new Date(li.end_date).setHours(0, 0, 0, 0)
                                      )
                                      : null,
                                });
                                setrender_flag(!render_flag);
                              }}
                            />
                          </span>
                        </Tooltip>
                      )}
                    </td>
                  </tr>
                );
              })}

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityTable_1;
