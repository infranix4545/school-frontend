import React, { useState, useEffect } from "react";
import { Input, Radio, Select, Switcher, Tooltip } from "components/ui";
import {
  HiOutlinePencilAlt,
  HiOutlinePlus,
  HiOutlineTrash,
  HiOutlineEye,
  HiOutlineEyeOff,
} from "react-icons/hi";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  delete_exam_api,
  delete_MexamById_api,
  delete_teacher_subject_api,
  submit_exam_values_api,
  update_exam_status_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { CleanNumText } from "utilities/remove_special_chars";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { ACTIVE_INACTIVE, check_permission, DELETE, getPermissionsByPath } from "constants/app.constant";

const Exam_table = ({ prop_data }) => {
  const { exam_arr, setexam_arr, get_exams, exam_obj, stored_data } = prop_data;
  const delete_elem = (item) => {
    // console.log(item);

    const new_values = [];
    const old_values = []

    const del_values = [item];
    submit_exam_values_api({
      new_values,
      old_values,
      del_values,
    })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "Successfully created exam!");
          setexam_arr(exam_arr.filter((el) => {
            return el != item
          }))
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured");
      });
  };
  const update_exam_status = (item) => {

    update_exam_status_api({
      id: item?.id,
      status: item?.status == 1 ? 0 : 1
    })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "Successfully updated exam!");
          setexam_arr(exam_arr.map((el) => {
            if (el.id === item.id) {
              return { ...el, status: item?.status == 1 ? 0 : 1 }; // Update the status
            }
            return el; // Return other items unchanged
          }));
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured");
      });
  };

  const type_options = [
    {
      label: "Subject-wise",
      value: 1,
    },
    {
      label: "Full exam",
      value: 2,
    },
  ];

  const handleDragEnd = (e) => {
    const destination_serial = exam_arr.filter((li, index) => {
      return index == e.destination.index;
    })[0].exam_serial;
    const source_serial = parseFloat(e.draggableId);
    const swaped_arr = exam_arr.map((li, index) => {
      if (index == e.destination.index) {
        return {
          ...li,
          exam_serial: source_serial,
        };
      }
      if (index == e.source.index) {
        return {
          ...li,
          exam_serial: destination_serial,
        };
      } else {
        return li;
      }
    });
    swaped_arr.sort(function (a, b) {
      return a.exam_serial - b.exam_serial;
    });
    setexam_arr(swaped_arr);
  };
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  const term_options = [{ label: "Term-1", value: 1 }, { label: "Term-2", value: 2 }, { label: "Term-3", value: 3 }]

  return (
    <>
      <div className="col-span-2 m-2">
        <div className="table-wrp block h-[81vh] bg-white overflow-auto ">
          {/* <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="table">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef}> */}
          <table className="w-full">
            <thead
              className="border sticky -top-1"
              style={{ backgroundColor: "#F9FAFC", zIndex: "10" }}
            >
              <tr>
                <th
                  scope="col"
                  className="pl-3 text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {"#"}
                </th>
                <th
                  scope="col"
                  className="text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {"Exam Name"}
                </th>
                <th
                  scope="col"
                  className="text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {"Term"}
                </th>
                <th
                  scope="col"
                  className="text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {"Type"}
                </th>
                <th
                  scope="col"
                  className="text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {"Max marks"}
                </th>
                <th
                  scope="col"
                  className="text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {"Min marks"}
                </th>
                <th
                  scope="col"
                  className="text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {"Weightage"}
                </th>
                <th
                  scope="col"
                  className="text-[14px] font-semibold px-2 py-[7px] text-left"
                >
                  {""}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y border divide-gray-200">
              {exam_arr.length > 0 &&
                exam_arr.map((item, index) => {
                  const sr_no = index + 1;
                  console.log('===>', term_options?.filter((li) => li?.value == item?.exam_term));
                  console.log(term_options);

                  return (

                    <tr
                      //   ref={provided.innerRef}
                      //   {...provided.draggableProps}
                      //   {...provided.dragHandleProps}
                      key={index}
                      className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100"
                    >
                      <td className="pl-3 font-normal text-[14px] px-2 py-[6px] text-left">
                        {sr_no > 9 ? sr_no : "0" + sr_no}
                      </td>
                      <td className="px-2 py-[6px] text-left font-normal text-[14px]">
                        <Input
                          size="sm"
                          className="w-[160px]"
                          value={item.exam_name}
                          onChange={(e) => {
                            const t_arr = exam_arr.map((el) => {
                              if (el == item) {
                                return {
                                  ...el,
                                  exam_name: e.target.value,
                                };
                              } else {
                                return el;
                              }
                            });
                            setexam_arr(t_arr);
                          }}
                        />
                      </td>
                      <td className="px-2 py-[6px] text-left font-normal text-[14px]">
                        <Select
                          size="sm"
                          className="w-[160px]"
                          options={term_options}
                          value={term_options?.filter((li) => li?.value == item?.exam_term)}
                        onChange={(e) => {
                          const t_arr = exam_arr.map((el) => {
                            if (el == item) {
                              return {
                                ...el,
                                exam_term: e.value,
                              };
                            } else {
                              return el;
                            }
                          });
                          setexam_arr(t_arr);
                        }}
                        />
                      </td>
                      <td className="font-normal text-[14px] px-2 py-[6px] text-left z-[1000]">
                        <Radio
                          className="mr-4"
                          checked={item.exam_type == 1}
                          onChange={() => {
                            const t_arr = exam_arr.map((el) => {
                              if (el == item) {
                                return {
                                  ...el,
                                  exam_type: 1,
                                };
                              } else {
                                return el;
                              }
                            });
                            setexam_arr(t_arr);
                          }}
                          value={1}
                        >
                          Subject-wise
                        </Radio>
                        <Radio
                          checked={item.exam_type == 2}
                          onChange={() => {
                            console.log("2");
                            const t_arr = exam_arr.map((el) => {
                              if (el == item) {
                                return {
                                  ...el,
                                  exam_type: 2,
                                };
                              } else {
                                return el;
                              }
                            });
                            setexam_arr(t_arr);
                          }}
                          value={1}
                        >
                          Full-exam
                        </Radio>
                      </td>
                      <td className="font-normal text-[14px] px-2 py-[6px] text-left">
                        <Input
                          size="sm"
                          className="w-[80px] text-center"
                          style={{
                            border:
                              parseInt(item.min_marks) >
                                parseInt(item.max_marks)
                                ? "2px solid red"
                                : "",
                          }}
                          value={item.max_marks}
                          onChange={(e) => {
                            const t_arr = exam_arr.map((el) => {
                              if (el == item) {
                                return {
                                  ...el,
                                  max_marks: CleanNumText(
                                    e.target.value
                                  ),
                                };
                              } else {
                                return el;
                              }
                            });
                            setexam_arr(t_arr);
                          }}
                        />
                      </td>
                      <td className="font-normal text-[14px] px-2 py-[6px] text-left">
                        <Input
                          size="sm"
                          style={{
                            border:
                              parseInt(item.min_marks) >
                                parseInt(item.max_marks)
                                ? "2px solid red"
                                : "",
                          }}
                          className="w-[80px] text-center"
                          value={item.min_marks}
                          onChange={(e) => {
                            const t_arr = exam_arr.map((el) => {
                              if (el == item) {
                                return {
                                  ...el,
                                  min_marks: CleanNumText(
                                    e.target.value
                                  ),
                                };
                              } else {
                                return el;
                              }
                            });
                            setexam_arr(t_arr);
                          }}
                        />
                      </td>
                      <td className="font-normal text-[14px] px-2 py-[6px] text-left">
                        <Input
                          size="sm"
                          style={{ border: (parseInt(item?.weightage) > parseInt(item.max_marks)) ? "2px solid red" : "" }}
                          className="w-[80px] text-center"
                          value={item?.weightage}
                          onChange={(e) => {
                            const t_arr = exam_arr.map((el) => {
                              if (el == item) {
                                return {
                                  ...el,
                                  weightage: CleanNumText(
                                    e.target.value
                                  ),
                                };
                              } else {
                                return el;
                              }
                            });
                            setexam_arr(t_arr);
                          }}
                        />
                      </td>
                      <td className="font-normal text-[14px] px-2 py-[6px] text-left">
                        {index != exam_arr.length - 1 && (
                          <>
                            {check_permission(permissions, DELETE) && <Tooltip title={"Delete"}>
                              <span
                                className={`cursor-pointer hover:text-red-500 border`}
                              >
                                <HiOutlineTrash
                                  className="text-lg "
                                  onClick={() => {
                                    Openconfirm_dialog(
                                      "Delete!",
                                      "Do you want to delete this exam?",
                                      () => {
                                        delete_MexamById_api({ del_id: item?.id }).then((res) => {
                                          OpenNotification("success", "Successfully created exam!");
                                          setexam_arr(exam_arr.filter((el) => {
                                            return el != item
                                          }))
                                        }).catch((err) => {
                                          console.error(err);
                                        })
                                      }
                                    );
                                  }}
                                />
                              </span>
                            </Tooltip>}
                            {check_permission(permissions, ACTIVE_INACTIVE) && <Tooltip title={"Active"}>
                              <span
                                className={`cursor-pointer hover:text-blue-500 border`}
                              >
                                {item?.status == 1 ? <HiOutlineEye
                                  className="text-lg "
                                  onClick={() => {
                                    Openconfirm_dialog(
                                      "Alert!",
                                      "Do you want to update the status of  this exam?",
                                      () => {
                                        update_exam_status(item);
                                      }
                                    );
                                  }}
                                />
                                  :
                                  <HiOutlineEyeOff
                                    className="text-lg "
                                    onClick={() => {
                                      Openconfirm_dialog(
                                        "Alert!",
                                        "Do you want to update the status of  this exam?",
                                        () => {
                                          update_exam_status(item);
                                        }
                                      );
                                    }}
                                  />

                                }
                              </span>
                            </Tooltip>}
                          </>
                        )}
                        {index == exam_arr.length - 1 && (
                          <Tooltip title={"Add"}>
                            <span
                              className={`cursor-pointer hover:text-red-500 border`}
                            >
                              <HiOutlinePlus
                                className="text-lg "
                                onClick={() => {
                                  if (!item.exam_name || item.exam_name.trim() === "") {
                                    OpenNotification("danger", "Exam name cannot be empty!");
                                  } else if (item.weightage === 0) {
                                    OpenNotification("danger", "Weightage cannot be zero!");
                                  } else if (item.min_marks === 0) {
                                    OpenNotification("danger", "Minimum marks cannot be zero!");
                                  } else if (typeof item.min_marks === "undefined" || item.min_marks === null) {
                                    OpenNotification("danger", "Minimum marks must be defined!");
                                  } else if ((parseInt(item?.weightage) > parseInt(item.max_marks))) {
                                    OpenNotification("danger", "Weightage Total cannot be more then 100");
                                  }
                                  else {
                                    setexam_arr([
                                      ...exam_arr,
                                      exam_obj,
                                    ]);
                                  }
                                }}
                              />
                            </span>
                          </Tooltip>
                        )}
                      </td>
                    </tr>
                    //   )}
                  );
                })}
            </tbody>
          </table>
          {/* </div>
              )}
            </Droppable>
          </DragDropContext> */}
        </div>
      </div>
    </>
  );
};

export default Exam_table;
