import React, { useState, useEffect } from "react";

import {
  Card,
  DatePicker,
  Table,
  TimeInput,
  Tooltip,
  Button,
  Checkbox,
} from "components/ui";
import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi";
import NumberFormat from "react-number-format";
import { useMediaQuery } from "@mui/material";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { get_alloted_exams_api, submit_exam_schedule_api } from "services/SchoolService";
import Not_found_comp from "utilities/Not_found";
import OpenNotification from "utilities/ToastNotification";
const { TimeInputRange_infra } = TimeInput;
const { Tr, Th, Td, THead, TBody } = Table;
const ScheduleTable = ({ prop_data }) => {
  const { update_statedata, state_data, submit_values, reset_values, tt, settt } =
    prop_data;

  const {
    schedule_arr,
    exam_id,
    filterData,
    selected_exam_obj,
    current_index,
    alloted_slots
  } = state_data;
  const { class_id } = filterData;
  // console.log("tt", tt);

  const matches = useMediaQuery(`(min-width:1024px)`);

  const upd_schedule_arr = (item, upd_data) => {
    const upd_arr = schedule_arr.map((el) => {
      if (el == item) {
        return {
          ...el,
          ...upd_data,
          class_id,
          status: el?.id ? "updated" : "new",
        };
      } else {
        return el;
      }
    });

    update_statedata({ schedule_arr: upd_arr });
  };


  const delete_item = (item) => {
    const upd_arr = schedule_arr.filter((el) => {
      return el != item;
    });
    submit_exam_schedule_api({ new_values: [], old_values: [], del_values: [item?.id] })
      .then((res) => {
        if (res.data.status == 1) {
          const normalizeSubject = (sub) => sub?.toLowerCase().replaceAll(" ", "") || "";
          const other_exams = (tt || [])?.filter(
            (exam) =>
              exam.exam_id != selected_exam_obj?.value &&
              normalizeSubject(exam?.m_subject_table?.subject) != normalizeSubject(item?.subject)
          );
          settt(other_exams)
          setTimeout(() => {
            update_statedata({ schedule_arr: upd_arr });
          }, 50);
          // settt()
        }
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occured");
      });
  };

  const add_item = (item) => {
    // console.log(item);
    const added_item = {
      subject_id: item.subject_id,
      subject: item.subject,
      date_of_exam: null,
      starting_time_of_exam: null,
      ending_time_of_exam: null,
      exam_id: item.exam_id,
      max_marks: item.max_marks,
      min_marks: item.min_marks,
      class_id: item?.class_id
    };

    const upd_arr = [...schedule_arr, added_item];

    update_statedata({ schedule_arr: [] });
    setTimeout(() => {
      update_statedata({ schedule_arr: upd_arr });
    }, 50);
  };

  const get_formated_time = (date) => {
    const sliced_4 = new Date(date).toLocaleTimeString().slice(0, 4);
    const sliced_5 = new Date(date).toLocaleTimeString().slice(0, 5);
    return sliced_5.split(":").length > 2 ? sliced_4 : sliced_5;
  };

  const get_date_From_time = (time_value) => {
    return new Date(new Date().setHours(...time_value.split(":").map(Number)));
  };

  // console.log({ schedule_arr });
  const [alloted_slots2, setalloted_slots] = useState([]);
  const get_alloted_exam = () => {
    const params = {
      // date_of_exam: schedule_arr?.filter((item) => item?.date_of_exam != null),
      class_id,
      // exam_id: exam_id, 
    };
    get_alloted_exams_api(params)
      .then((res) => {
        if (res?.data) {
          // setalloted_slots(res?.data);
          // console.log("res?.data", res?.data);

          settt(res?.data);
        } else {
          settt([]);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  useEffect(() => {
    if (class_id) {
      get_alloted_exam();
    }
  }, [class_id]);
  const setstart_time = (time) => {
    console.log(time);
  };
  const setend_time = (time) => {
    console.log(time);
  };
  function filterExamsByMonth(groupedData, monthName) {
    // Array of month names for comparison

    // Convert the month name to the month index (0-11)
    const monthIndex = monthName;
    if (monthIndex === -1) {
      console.error("Invalid month name");
      return [];
    }

    // Function to filter exams based on the month
    const filteredData = Object.keys(groupedData).reduce((acc, examId) => {
      const { title, exams } = groupedData[examId];

      // Filter exams based on the month
      const filteredExams = exams.filter((exam) => {
        const examDate = new Date(exam.date_of_exam);

        return examDate.getMonth() + 1 === monthIndex;
      });

      if (filteredExams.length > 0) {
        acc[examId] = {
          title,
          exams: filteredExams,
        };
      }

      return acc;
    }, {});

    return filteredData;
  }
  // console.log("alloted_slots", alloted_slots);

  const groupedData = tt?.reduce((acc, exam) => {
    const {
      exam_id,
      date_of_exam,
      starting_time_of_exam,
      ending_time_of_exam,
      m_subject_table,
      exam: { exam_name },
    } = exam;

    if (!acc[exam_id]) {
      acc[exam_id] = {
        title: exam_name,
        exams: [],
      };
    }

    acc[exam_id].exams.push({
      date_of_exam,
      starting_time_of_exam,
      ending_time_of_exam,
      subject: m_subject_table.subject,
    });

    return acc;
  }, {});


  const filteredExams = filterExamsByMonth(groupedData, current_index);

  console.log(tt);

  return (
    <>
      <div className="grid grid-cols-3">
        <div className="col-span-2 border-r-2 border-dashed mr-3">
          <div className="table-wrp block bg-white h-[500px] overflow-auto mx-4">
            <table className="w-full">
              <thead
                className="  border sticky-top-1 "
                style={{ backgroundColor: "#F9FAFC", zIndex: "10" }}
              >
                <tr>
                  <th
                    scope="col"
                    className="pl-3 text-[14px] font-semibold px-2 py-[7px] text-center w-16 "
                  >
                    {"#"}
                  </th>
                  <th
                    scope="col"
                    className="text-[14px] font-semibold   px-2 py-[7px] text-start w-22 "
                  >
                    {"Subject"}
                  </th>
                  <th
                    scope="col"
                    className="text-[14px] font-semibold  px-2 py-[7px] text-center w-36 "
                  >
                    {"Date"}
                  </th>
                  <th
                    scope="col"
                    className="text-[14px] font-semibold  px-2 py-[7px] text-center w-36 "
                  >
                    {"Time"}
                  </th>
                  <th
                    scope="col"
                    className="text-[14px] font-semibold px-2 py-[7px] text-center "
                  >
                    {"Min"}
                  </th>
                  <th
                    scope="col"
                    className="text-[14px] font-semibold   px-2 py-[7px] text-center "
                  >
                    {"Max"}
                  </th>
                  <th
                    scope="col"
                    className="text-[14px] font-semibold "
                  >
                    {""}
                  </th>
                  <th
                    scope="col"
                    className="text-[14px] font-semibold "
                  >
                    {""}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y border divide-gray-200">
                {/* {schedule_arr.length > 0 &&
                  schedule_arr.map((item, index) => {
                    // console.log(item);
                    const normalizeDate = (date) => {
                      if (!date) return null;
                      const d = new Date(date);
                      return `${d.getFullYear()}-${String(
                        d.getMonth() + 1
                      ).padStart(2, "0")}-${String(d.getDate()).padStart(
                        2,
                        "0"
                      )}`;
                    };

                    const hasConflict = alloted_slots.some((slot) => {
                      const normalizedSlotDate = normalizeDate(
                        slot.date_of_exam
                      );
                      const normalizedItemDate = normalizeDate(
                        item?.date_of_exam
                      );

                      // Check if the dates match and if time ranges overlap or abut, ensuring exam IDs are different
                      return (
                        normalizedSlotDate === normalizedItemDate && // Check if dates match
                        slot.exam_id !== item.exam_id && // Ensure exam IDs are different
                        // Overlapping times
                        ((item?.starting_time_of_exam >=
                          slot.starting_time_of_exam &&
                          item?.starting_time_of_exam <
                            slot.ending_time_of_exam) ||
                          (item?.ending_time_of_exam >
                            slot.starting_time_of_exam &&
                            item?.ending_time_of_exam <=
                              slot.ending_time_of_exam) ||
                          (slot.starting_time_of_exam >=
                            item?.starting_time_of_exam &&
                            slot.starting_time_of_exam <
                              item?.ending_time_of_exam) ||
                          (slot.ending_time_of_exam >
                            item?.starting_time_of_exam &&
                            slot.ending_time_of_exam <=
                              item?.ending_time_of_exam) ||
                          // Abutting times
                          item?.ending_time_of_exam ===
                            slot.starting_time_of_exam || // Item ends when slot starts
                          item?.starting_time_of_exam ===
                            slot.ending_time_of_exam) // Item starts when slot ends
                      );
                    });

                    const conflictItemId = hasConflict ? item.id : null;
                    const s_no = index + 1;

                    const starting_time = item?.starting_time_of_exam
                      ? get_date_From_time(item?.starting_time_of_exam)
                      : null;
                    const ending_time = item?.ending_time_of_exam
                      ? get_date_From_time(item?.ending_time_of_exam)
                      : null;
                    const time_range = [starting_time, ending_time];
                    return (
                      <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
                        <td className="pl-3 font-normal text-[14px]  px-2 py-[4px] text-center ">
                          {s_no}
                        </td>
                        <td className="px-2  py-[4px] text-start font-normal text-[14px]">
                          {item.subject}
                        </td>
                        <td className="font-normal text-[14px]  px-2 py-[4px] text-center ">
                          <DatePicker
                            className={!matches ? "text-center w-36" : "w-full"}
                            size="sm"
                            value={
                              item?.date_of_exam
                                ? new Date(item?.date_of_exam)
                                : ""
                            }
                            placeholder="Pick a date "
                            onChange={(e) => {
                              upd_schedule_arr(item, { date_of_exam: e });
                            }}
                          />
                        </td>
                        <td
                          className={`font-normal text-[14px]  px-2 py-[4px] text-center `}
                        >
                          <TimeInputRange_infra
                            className={
                              !matches
                                ? `text-center w-30 ${
                                    hasConflict &&
                                    "border border-red-500 rounded-md"
                                  } `
                                : `w-[99%] ${
                                    hasConflict &&
                                    "border border-red-500 rounded-md"
                                  }`
                            }
                            size="sm"
                            value={time_range}
                            setstart_time={(e) => {
                              upd_schedule_arr(item, {
                                starting_time_of_exam: e[0]
                                  ? get_formated_time(e[0])
                                  : null,
                              });
                            }}
                            setend_time={(e) => {
                              upd_schedule_arr(item, {
                                ending_time_of_exam: e[0]
                                  ? get_formated_time(e[1])
                                  : null,
                              });
                            }}
                            placeholder="Pick a date "
                            onClockIconClick={() => {
                              console.log("call");
                            }}
                          />
                        </td>
                        <td className="font-normal text-[14px]  px-0 py-[4px] text-center w-28">
                          {
                            <NumberFormat
                              className="w-20 border-2 text-center"
                              size="sm"
                              style={{
                                border:
                                  item.min_marks > item.max_marks
                                    ? "2px solid red"
                                    : "",
                              }}
                              value={item?.min_marks}
                              onChange={(e) => {
                                // console.log(item.min_marks , item.max_marks);
                                upd_schedule_arr(item, {
                                  min_marks: parseInt(e.target.value),
                                });
                              }}
                            />
                          }
                        </td>
                        <td className="font-normal text-[14px]  px-0 py-[4px] text-center w-28">
                          {
                            <NumberFormat
                              className="w-20 border-2 text-center"
                              // size="sm"
                              style={{
                                border:
                                  item.min_marks > item.max_marks
                                    ? "2px solid red"
                                    : "",
                              }}
                              value={item?.max_marks}
                              onChange={(e) => {
                                upd_schedule_arr(item, {
                                  max_marks: parseInt(e.target.value),
                                });
                              }}
                            />
                          }
                        </td>
                        <td className=" font-normal text-[14px]  py-[4px] text-center gap-0">
                          <Tooltip title={"Delete"}>
                            <span
                              className={`cursor-pointer  hover:text-red-500 border `}
                            >
                              <HiOutlineTrash
                                className="text-lg "
                                onClick={() => {
                                  Openconfirm_dialog(
                                    "Delete!",
                                    "Do you want to delete this schedule?",
                                    () => {
                                      delete_item(item);
                                    }
                                  );
                                }}
                              />
                            </span>
                          </Tooltip>
                          {selected_exam_obj?.exam_type == 1 && (
                            <Tooltip title={"Add"}>
                              <span
                                className={`cursor-pointer  hover:text-red-500 border `}
                              >
                                <HiOutlinePlus
                                  className="text-lg "
                                  onClick={() => {
                                    add_item(item);
                                    // Openconfirm_dialog('Delete!', 'Do you want to delete this schedule?', () => {
                                    //     delete_item(item);
                                    // })
                                  }}
                                />
                              </span>
                            </Tooltip>
                          )}
                        </td>
                      </tr>
                    );
                  })} */}
                {schedule_arr.length > 0 &&
                  schedule_arr.map((item, index) => {

                    const normalizeDate = (date) => {
                      if (!date) return null;
                      const d = new Date(date);
                      return `${d.getFullYear()}-${String(
                        d.getMonth() + 1
                      ).padStart(2, "0")}-${String(d.getDate()).padStart(
                        2,
                        "0"
                      )}`;
                    };

                    // Conflict check function
                    const checkConflict = (examItem, allotedSlots) => {
                      if (examItem?.allow_same_day) return false; // 🔹 Skip conflict check if allow_same_day is true

                      return allotedSlots.some((slot) => {
                        if (slot?.allow_same_day) return false; // 🔹 Skip comparing against slots that are flagged

                        const normalizedSlotDate = normalizeDate(slot.date_of_exam);
                        const normalizedItemDate = normalizeDate(examItem?.date_of_exam);

                        return (
                          normalizedSlotDate == normalizedItemDate &&
                          slot.exam_id != examItem.exam_id &&
                          (
                            (examItem?.starting_time_of_exam >= slot.starting_time_of_exam &&
                              examItem?.starting_time_of_exam < slot.ending_time_of_exam) ||
                            (examItem?.ending_time_of_exam > slot.starting_time_of_exam &&
                              examItem?.ending_time_of_exam <= slot.ending_time_of_exam) ||
                            (slot.starting_time_of_exam >= examItem?.starting_time_of_exam &&
                              slot.starting_time_of_exam < examItem?.ending_time_of_exam) ||
                            (slot.ending_time_of_exam > examItem?.starting_time_of_exam &&
                              slot.ending_time_of_exam <= examItem?.ending_time_of_exam) ||
                            examItem?.ending_time_of_exam === slot.starting_time_of_exam ||
                            examItem?.starting_time_of_exam === slot.ending_time_of_exam
                          )
                        );
                      });
                    };


                    const hasConflict = checkConflict(item, tt);
                    // const scheduleConflict = schedule_arr.reduce((conflicts, scheduleItem, index) => {
                    //   // Normalize the date and times for the current schedule item

                    //   const parseTime = (time) => {
                    //     if (!time) return null;

                    //     const [hours, minutes] = time.split(":").map(Number);
                    //     // Assume times are in 24-hour format
                    //     return hours * 60 + minutes; // Convert time into minutes
                    //   };

                    //   const normalizedScheduleDate = normalizeDate(scheduleItem.date_of_exam);
                    //   const scheduleItemStartTime = parseTime(scheduleItem.starting_time_of_exam);
                    //   const scheduleItemEndTime = parseTime(scheduleItem.ending_time_of_exam);


                    //   // Compare the current schedule item with all the other items (excluding itself)
                    //   schedule_arr.forEach((otherScheduleItem, otherIndex) => {
                    //     if (index !== otherIndex) { // Ensure we're not comparing the item with itself
                    //       const normalizedOtherScheduleDate = normalizeDate(otherScheduleItem.date_of_exam);
                    //       const otherScheduleItemStartTime = parseTime(otherScheduleItem.starting_time_of_exam);
                    //       const otherScheduleItemEndTime = parseTime(otherScheduleItem.ending_time_of_exam);


                    //       // Check for overlapping time ranges and matching dates
                    //       const isSameDate = normalizedScheduleDate === normalizedOtherScheduleDate;
                    //       const isTimeOverlap = (
                    //         (scheduleItemStartTime >= otherScheduleItemStartTime && scheduleItemStartTime < otherScheduleItemEndTime) || // Item starts in schedule range
                    //         (scheduleItemEndTime > otherScheduleItemStartTime && scheduleItemEndTime <= otherScheduleItemEndTime) || // Item ends in schedule range
                    //         (otherScheduleItemStartTime >= scheduleItemStartTime && otherScheduleItemStartTime < scheduleItemEndTime) || // Other item starts in item range
                    //         (otherScheduleItemEndTime > scheduleItemStartTime && otherScheduleItemEndTime <= scheduleItemEndTime) // Other item ends in item range
                    //       );

                    //       // If there's a conflict, log it
                    //       if (isSameDate && isTimeOverlap) {

                    //         // Add to conflicts array
                    //         conflicts.push({
                    //           scheduleItem,
                    //           conflictingWith: otherScheduleItem,
                    //         });
                    //       }
                    //     }
                    //   });

                    //   return conflicts;
                    // }, []);
                    const scheduleConflict = schedule_arr.reduce((conflicts, scheduleItem, index) => {
                      if (scheduleItem?.allow_same_day) return conflicts; // 🔹 Skip this item completely

                      const parseTime = (time) => {
                        if (!time) return null;
                        const [hours, minutes] = time.split(":").map(Number);
                        return hours * 60 + minutes;
                      };

                      const normalizedScheduleDate = normalizeDate(scheduleItem.date_of_exam);
                      const scheduleItemStartTime = parseTime(scheduleItem.starting_time_of_exam);
                      const scheduleItemEndTime = parseTime(scheduleItem.ending_time_of_exam);

                      schedule_arr.forEach((otherScheduleItem, otherIndex) => {
                        if (index !== otherIndex && !otherScheduleItem?.allow_same_day) { // 🔹 Skip flagged comparisons
                          const normalizedOtherScheduleDate = normalizeDate(otherScheduleItem.date_of_exam);
                          const otherScheduleItemStartTime = parseTime(otherScheduleItem.starting_time_of_exam);
                          const otherScheduleItemEndTime = parseTime(otherScheduleItem.ending_time_of_exam);

                          const isSameDate = normalizedScheduleDate === normalizedOtherScheduleDate;
                          const isTimeOverlap = (
                            (scheduleItemStartTime >= otherScheduleItemStartTime && scheduleItemStartTime < otherScheduleItemEndTime) ||
                            (scheduleItemEndTime > otherScheduleItemStartTime && scheduleItemEndTime <= otherScheduleItemEndTime) ||
                            (otherScheduleItemStartTime >= scheduleItemStartTime && otherScheduleItemStartTime < scheduleItemEndTime) ||
                            (otherScheduleItemEndTime > scheduleItemStartTime && otherScheduleItemEndTime <= scheduleItemEndTime)
                          );

                          if (isSameDate && isTimeOverlap) {
                            conflicts.push({
                              scheduleItem,
                              conflictingWith: otherScheduleItem,
                            });
                          }
                        }
                      });

                      return conflicts;
                    }, []);

                    // After running the reduce, check if there are any conflicts
                    if (scheduleConflict.length > 0) {
                      // console.log("Conflicts detected:", scheduleConflict);
                    } else {
                      // console.log("No conflicts found.");
                    }
                    const s_no = index + 1;

                    const starting_time = item?.starting_time_of_exam
                      ? get_date_From_time(item?.starting_time_of_exam)
                      : null;
                    const ending_time = item?.ending_time_of_exam
                      ? get_date_From_time(item?.ending_time_of_exam)
                      : null;
                    const time_range = [starting_time, ending_time];
                    const conflictItem = scheduleConflict.find((conflict) =>
                      conflict.scheduleItem.subject_id === item.subject_id ||
                      conflict.conflictingWith.subject_id === item.subject_id
                    );

                    // Check if there's a conflict
                    const hasConflict2 = !!conflictItem;


                    return (
                      <tr className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100">
                        <td className="pl-3 font-normal text-[14px] px-2 py-[4px] text-center ">
                          {s_no}
                        </td>
                        <td className="px-2 py-[4px] text-start font-normal text-[14px]">
                          {item.subject}
                        </td>
                        <td className="font-normal text-[14px] px-2 py-[4px] text-center ">
                          <DatePicker
                            className={!matches ? "text-center w-36" : "w-full"}
                            size="sm"
                            value={
                              item?.date_of_exam
                                ? new Date(item?.date_of_exam)
                                : ""
                            }
                            placeholder="Pick a date"
                            onChange={(e) => {
                              upd_schedule_arr(item, { date_of_exam: e });
                            }}
                          />
                        </td>
                        <td
                          className={`font-normal text-[14px] px-2 py-[4px] text-center`}
                        >
                          <TimeInputRange_infra
                            className={
                              !matches
                                ? `text-center w-30 ${hasConflict || hasConflict2 ? "border border-red-500 rounded-md" : ""}`
                                : `w-[99%] ${hasConflict || hasConflict2 ? "border border-red-500 rounded-md" : ""}`
                            }

                            size="sm"
                            value={time_range}
                            setstart_time={(e) => {
                              upd_schedule_arr(item, {
                                starting_time_of_exam: e[0]
                                  ? get_formated_time(e[0])
                                  : null,
                              });
                            }}
                            setend_time={(e) => {
                              upd_schedule_arr(item, {
                                ending_time_of_exam: e[0]
                                  ? get_formated_time(e[1])
                                  : null,
                              });
                            }}
                            placeholder="Pick a date"
                            onClockIconClick={() => {
                              console.log("call");
                            }}
                          />
                        </td>
                        <td className="font-normal text-[14px] px-0 py-[4px] text-center w-28">
                          <NumberFormat
                            className="w-20 border-2 text-center"
                            size="sm"
                            style={{
                              border:
                                Number(item.min_marks) > Number(item.max_marks)
                                  ? "2px solid red"
                                  : "",
                            }}
                            value={item?.min_marks}
                            onChange={(e) => {
                              upd_schedule_arr(item, {
                                min_marks: parseInt(e.target.value),
                              });
                            }}
                          />
                        </td>
                        <td className="font-normal text-[14px] px-0 py-[4px] text-center w-28">
                          <NumberFormat
                            className="w-20 border-2 text-center"
                            style={{
                              border:
                                Number(item.min_marks) > Number(item.max_marks)
                                  ? "2px solid red"
                                  : "",
                            }}
                            value={item?.max_marks}
                            onChange={(e) => {
                              upd_schedule_arr(item, {
                                max_marks: parseInt(e.target.value),
                              });
                            }}
                          />
                        </td>
                        <td className="font-normal text-[14px] py-[4px] text-center gap-0">
                          {item?.id > 0 && <Tooltip title={"Delete"}>
                            <span
                              className={`cursor-pointer hover:text-red-500 border `}
                            >
                              <HiOutlineTrash
                                className="text-lg "
                                onClick={() => {
                                  Openconfirm_dialog(
                                    "Delete!",
                                    "Do you want to delete this schedule?",
                                    () => {
                                      delete_item(item);
                                    }
                                  );
                                }}
                              />
                            </span>
                          </Tooltip>}
                          {selected_exam_obj?.exam_type == 1 && (
                            <Tooltip title={"Add"}>
                              <span
                                className={`cursor-pointer hover:text-red-500 border `}
                              >
                                <HiOutlinePlus
                                  className="text-lg "
                                  onClick={() => {
                                    add_item(item);
                                  }}
                                />
                              </span>
                            </Tooltip>
                          )}
                        </td>
                        <td className="font-normal text-[14px] px-0 ml-1 text-center w-6">
                          <Tooltip title={"Skip Conflict Validation"}>

                            <Checkbox
                              checked={item?.allow_same_day}
                              style={{ transform: "scale(0.8)", transformOrigin: "center", fontSize: "12px" }}
                              onChange={(e) => {
                                upd_schedule_arr(item, { allow_same_day: e });
                              }}
                            />
                          </Tooltip>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-span-1">
          <div>
            {Object.values(filteredExams)?.length != 0 ? (
              <>
                <div className="px-2">
                  {Object.values(filteredExams).map((examGroup) => (
                    <div key={examGroup.title} className="mb-6">

                      <h2 className="text-sm font-bold underline-offset-1 underline">
                        {examGroup.title}
                      </h2>

                      <table className="min-w-full table-auto border-collapse">
                        <thead>
                          <tr className="border-b-2">
                            <th className="px-2 py-2 text-left font-semibold">
                              Subject
                            </th>
                            <th className="px-6 py-2 text-left font-semibold">
                              Date & Time
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {examGroup.exams.map((exam, index) => (
                            <tr key={index} className="border-b">
                              <td className="px-2 py-2 text-sm text-gray-600">
                                {exam.subject}
                              </td>
                              <td className="px-6 py-2 text-sm text-gray-600">
                                {new Date(
                                  exam.date_of_exam
                                ).toLocaleDateString()}{" "}
                                | {exam.starting_time_of_exam} -{" "}
                                {exam.ending_time_of_exam}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <Not_found_comp />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ScheduleTable;
