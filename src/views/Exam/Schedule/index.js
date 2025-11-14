import React, { useEffect, useState } from "react";
import FilterSchedule from "./FilterSchedule";
import ScheduleTable from "./ScheduleTable";
import NavHeading from "utilities/NavHeading";
import {
  get_alloted_exams_api,
  get_exam_api,
  get_exam_schedule_api,
  submit_exam_schedule_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import concat_array from "utilities/Concat_array";
import { Button } from "components/ui";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import { useSelector } from "react-redux";
const Schedule = () => {
  const [inputMinVal, setInputMinVal] = useState("");
  const [inputMaxVal, setInputMaxVal] = useState("");
  const session_start = useSelector((state) => state?.base?.session_list?.session_start);


  const [date, setDate] = useState("");

  const handleDatePickerChange = (date) => {
    console.log("Selected date", date);
    setDate(date);
  };

  const handleChangeMin = (e) => {
    console.log(e.target.value);
    setInputMinVal(e.target.value);
  };
  const handleChangeMax = (e) => {
    console.log(e.target.value);
    setInputMaxVal(e.target.value);
  };
  const get_formated_time = (date) => {
    const sliced_4 = new Date(date).toLocaleTimeString().slice(0, 4);
    const sliced_5 = new Date(date).toLocaleTimeString().slice(0, 5);
    return sliced_5.split(":").length > 2 ? sliced_4 : sliced_5;
  };

  const get_date_From_time = (time_value) => {
    return new Date(new Date().setHours(...time_value.split(":").map(Number)));
  };

  const [state_data, setstate_data] = useState({
    schedule_arr: [],
    stored_data: [],
    exam_options: [],
    subject_options: [],
    exam_id: "",
    subject_id: "",
    selected_exam_obj: {},
    subject_options: [],
    filterData: {
      class_id: "",
    },
    alloted_slots: [],
    current_index: new Date().getMonth() + 1,
    exam_term: 1
  });
  const {
    schedule_arr,
    stored_data,
    filterData,
    selected_exam_obj,
    subject_id,
    exam_id,
  } = state_data;
  const { class_id } = filterData;

  const update_statedata = (data) => {
    setstate_data({
      ...state_data,
      ...data,
    });
  };
  const [tt, settt] = useState([])
  const get_exam_schedule = (filter_data, e) => {
    const f_data = filter_data || filterData;
    get_exam_schedule_api(f_data)
      .then(async (res) => {
        const { subject_id, exam_id } = f_data;
        const subject_obj = subject_id ? { subject_id } : {};
        const exam_marks_obj = e || selected_exam_obj;
        const type_obj = exam_marks_obj?.exam_type == 2 ? { exam_type: 2 } : {};
        const exam_obj = exam_id ? { exam_id } : {};
        const resp_data = res.data.map((el) => {
          const exam_sched_arr =
            el.exam_schedules.length > 0
              ? el.exam_schedules.map((li) => {
                return {
                  id: li.id,
                  subject_id: li.subject_id,
                  subject: el.subject,
                  class_id: li.class_id,
                  date_of_exam: li.date_of_exam,
                  starting_time_of_exam: li.starting_time_of_exam,
                  ending_time_of_exam: li.ending_time_of_exam,
                  exam_id: exam_marks_obj?.value,
                  max_marks:
                    li.max_marks > 0
                      ? li.max_marks
                      : exam_marks_obj?.max_marks,
                  min_marks:
                    li.min_marks > 0
                      ? li.min_marks
                      : exam_marks_obj?.min_marks,
                  allow_same_day: li?.allow_same_day

                };
              })
              : [
                {
                  subject: el.subject,
                  subject_id: el.id,
                  exam_id: exam_marks_obj?.value,
                  max_marks: exam_marks_obj?.max_marks,
                  min_marks: exam_marks_obj?.min_marks,
                  date_of_exam: null,
                  starting_time_of_exam: null,
                  ending_time_of_exam: null,
                  allow_same_day: false,

                },
              ];
          return exam_sched_arr;
        });

        // console.log({ arr: concat_array(resp_data) });
        update_statedata({ schedule_arr: [], stored_arr: [] });
        setTimeout(() => {
          update_statedata({
            selected_exam_obj: exam_marks_obj,
            schedule_arr: concat_array(resp_data),
            //  filterData: f_data,
            stored_data: concat_array(resp_data),
            ...exam_obj,
            ...subject_obj,
            ...type_obj,
          });
        }, 50);
        await get_alloted_exam(class_id);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const get_exams = () => {
    get_exam_api({ weightage_flag: true, schedule: 1 })
      .then((res) => {
        update_statedata({
          exam_options: res.data.map((li) => {
            return {
              label: li.exam_name,
              value: li.id,
              exam_type: li.exam_type,
              max_marks: li.max_marks,
              min_marks: li.min_marks,
              mwt_data: li.mwt_data,
              exam_term: li?.exam_term
            };
          }),
        });
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    get_exams();
  }, []);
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
          // update_statedata({ alloted_slots: res?.data });

          settt(res?.data)
        } else {
          // setalloted_slots([]);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const btn_flag = stored_data.length == 0 || stored_data == schedule_arr;
  const [call, setcall] = useState(false)
  const submit_values = () => {
    const normalizeDate = (date) => {
      if (!date) return null;
      const d = new Date(date);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(d.getDate()).padStart(2, "0")}`;
    };
    // const new_values = schedule_arr
    //   .filter((el) => {
    //     return !(el.id > 0) && el.class_id > 0;
    //   })
    //   .map((item) => {
    //     return {
    //       subject_id: item.subject_id,
    //       class_id: item.class_id,
    //       date_of_exam: normalizeDate(item.date_of_exam),
    //       starting_time_of_exam: item.starting_time_of_exam,
    //       ending_time_of_exam: item.ending_time_of_exam,
    //       exam_id: item.exam_id,
    //       max_marks: item.max_marks,
    //       min_marks: item.min_marks,
    //       allow_same_day: item?.allow_same_day
    //     };
    //   });
    // const old_values = schedule_arr
    //   .filter((el) => el.id > 0)
    //   .map((el) => ({
    //     ...el,
    //     date_of_exam: normalizeDate(el.date_of_exam),
    //   }));
    // ✅ Extract only new schedules
    const new_values = schedule_arr
      .filter((el) => el.status == "new" && el.class_id > 0)
      .map((item) => ({
        subject_id: item.subject_id,
        class_id: item.class_id,
        date_of_exam: normalizeDate(item.date_of_exam),
        starting_time_of_exam: item.starting_time_of_exam,
        ending_time_of_exam: item.ending_time_of_exam,
        exam_id: item.exam_id,
        max_marks: item.max_marks,
        min_marks: item.min_marks,
        allow_same_day: item?.allow_same_day,
      }));

    // ✅ Extract only existing (old/updated) schedules
    const old_values = schedule_arr
      .filter((el) => el.status == "updated")
      .map((el) => ({
        ...el,
        date_of_exam: normalizeDate(el.date_of_exam),
      }));


    const current_arr = schedule_arr.map((li) => li.id);

    const del_values = schedule_arr
      .filter((el) => el.status_flag === "delete" && el.id > 0) // only already saved items
      .map((el) => ({
        id: el.id,
      }));




    const hasConflict = schedule_arr.some((scheduleItem) =>
      !scheduleItem?.allow_same_day && // ✅ skip if flagged
      tt.some((slot) => {
        if (slot?.allow_same_day) return false; // ✅ skip flagged slots

        const normalizedSlotDate = normalizeDate(slot.date_of_exam);
        const normalizedScheduleDate = normalizeDate(scheduleItem?.date_of_exam);

        return (
          normalizedSlotDate === normalizedScheduleDate &&
          slot.exam_id !== scheduleItem.exam_id &&
          (
            (scheduleItem.starting_time_of_exam >= slot.starting_time_of_exam &&
              scheduleItem.starting_time_of_exam < slot.ending_time_of_exam) ||
            (scheduleItem.ending_time_of_exam > slot.starting_time_of_exam &&
              scheduleItem.ending_time_of_exam <= slot.ending_time_of_exam) ||
            (slot.starting_time_of_exam >= scheduleItem.starting_time_of_exam &&
              slot.starting_time_of_exam < scheduleItem.ending_time_of_exam) ||
            (slot.ending_time_of_exam > scheduleItem.starting_time_of_exam &&
              slot.ending_time_of_exam <= scheduleItem.ending_time_of_exam) ||
            scheduleItem.ending_time_of_exam === slot.starting_time_of_exam ||
            scheduleItem.starting_time_of_exam === slot.ending_time_of_exam
          )
        );
      })
    );

    if (hasConflict) {
      OpenNotification("danger", "There is a conflict with the exam schedule.");
      return;
    }

    const scheduleConflict = schedule_arr.reduce((conflicts, scheduleItem, index) => {
      if (scheduleItem?.allow_same_day) return conflicts; // ✅ Skip flagged items

      const parseTime = (time) => {
        if (!time) return null;
        const [hours, minutes] = time.split(":").map(Number);
        return hours * 60 + minutes;
      };

      const normalizedScheduleDate = normalizeDate(scheduleItem.date_of_exam);
      const scheduleItemStartTime = parseTime(scheduleItem.starting_time_of_exam);
      const scheduleItemEndTime = parseTime(scheduleItem.ending_time_of_exam);

      schedule_arr.forEach((otherScheduleItem, otherIndex) => {
        if (index !== otherIndex && !otherScheduleItem?.allow_same_day) { // ✅ Skip flagged comparisons
          const normalizedOtherScheduleDate = normalizeDate(otherScheduleItem.date_of_exam);
          const otherScheduleItemStartTime = parseTime(otherScheduleItem.starting_time_of_exam);
          const otherScheduleItemEndTime = parseTime(otherScheduleItem.ending_time_of_exam);

          const isSameDate = normalizedScheduleDate === normalizedOtherScheduleDate;
          const isTimeOverlap =
            (scheduleItemStartTime >= otherScheduleItemStartTime && scheduleItemStartTime < otherScheduleItemEndTime) ||
            (scheduleItemEndTime > otherScheduleItemStartTime && scheduleItemEndTime <= otherScheduleItemEndTime) ||
            (otherScheduleItemStartTime >= scheduleItemStartTime && otherScheduleItemStartTime < scheduleItemEndTime) ||
            (otherScheduleItemEndTime > scheduleItemStartTime && otherScheduleItemEndTime <= scheduleItemEndTime);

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

    if (scheduleConflict.length > 0) {
      OpenNotification("danger", "There is a conflict with the exam schedule.");
      return;
    }
    else {


      submit_exam_schedule_api({ new_values, old_values, del_values })
        .then((res) => {
          if (res.data.status == 1) {
            const created = [
              ...(res.data.created || []),
              ...(res.data.updated || [])
            ];


            // make a copy of schedule_arr
            let updatedArr = [...schedule_arr];

            created.forEach((newItem) => {
              updatedArr = updatedArr.map((oldItem) => {
                if (
                  oldItem.exam_id === newItem.exam_id &&
                  oldItem.subject_id === newItem.subject_id
                ) {
                  return {
                    ...oldItem,
                    id: newItem.id,
                    ...newItem,
                    status: "",
                  };
                }
                return oldItem;
              });
            });

            // sort if you want by subject name or id
            // updatedArr.sort((a, b) => a.subject.localeCompare(b.subject));
            // const transformed = created.map((el) => {
            //   const subjectObj = schedule_arr?.find(
            //     (item) => item?.exam_id == el.exam_id && item?.subject_id == el?.subject_id
            //   );

            //   return {
            //     date_of_exam: el.date_of_exam,
            //     exam_id: el.exam_id,
            //     starting_time_of_exam: el.starting_time_of_exam,
            //     ending_time_of_exam: el.ending_time_of_exam,
            //     m_subject_table: { subject: subjectObj?.subject || "" }, // safe fallback
            //     exam: {
            //       exam_name: state_data?.exam_options.filter((li) => {
            //         return li.value == el.exam_id;
            //       })[0]?.label
            //     },
            //   };
            // });

            // // Spread `transformed` so items are merged, not nested
            // settt((prev) => [...prev, ...transformed]);



            // update state
            update_statedata({ schedule_arr: updatedArr });
            const final_schedule = [
              ...old_values,
              ...new_values,
              ...schedule_arr.filter(
                (el) =>
                  !el.id &&
                  (!el.exam_id || !el.class_id || !el.subject_id) // keep temp rows
              ),
            ];
            const updated_for_current_exam = final_schedule.map((v) => ({
              exam_id: v.exam_id,
              date_of_exam: v.date_of_exam,
              starting_time_of_exam: v.starting_time_of_exam,
              ending_time_of_exam: v.ending_time_of_exam,
              m_subject_table: {
                subject: schedule_arr.find((s) => s.subject_id === v.subject_id)?.subject,
              },
              class_id: v.class_id,
              exam: { exam_name: selected_exam_obj?.label || "Exam" },
            }));
            const other_exams = (tt || []).filter(
              (exam) => exam.exam_id !== selected_exam_obj?.value
            );
            const updated_alloted = [...other_exams, ...updated_for_current_exam];
            settt(updated_alloted);
            OpenNotification("success", "Successfully submitted exam schedule!");
            // get_exam_schedule({
            //   exam_id: exam_id || "",
            //   subject_id: subject_id || "",
            //   class_id: class_id || "",
            // });
            setcall(true);
          }
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occured");
        });

    }
  };

  const reset_values = () => {
    update_statedata({
      schedule_arr: [],
    });
    setTimeout(() => {
      update_statedata({
        schedule_arr: stored_data,
      });
    }, 50);
  };

  const prop_data = {
    update_statedata,
    state_data,
    submit_values,
    reset_values,
    get_exam_schedule,
    btn_flag,
    settt,
    tt,
  };

  return (
    <>
      <NavHeading heading="EXAM SCHEDULE" />
      <div className="grid grid-cols-1">
        <FilterSchedule
          inputMinVal={inputMinVal}
          inputMaxVal={inputMaxVal}
          handleChangeMin={handleChangeMin}
          handleChangeMax={handleChangeMax}
          handleDatePickerChange={handleDatePickerChange}
          date={date}
          prop_data={prop_data}
        />
        <ScheduleTable
          inputMinVal={inputMinVal}
          inputMaxVal={inputMaxVal}
          handleChangeMin={handleChangeMin}
          handleChangeMax={handleChangeMax}
          handleDatePickerChange={handleDatePickerChange}
          date={date}
          prop_data={prop_data}
        />
        <div className="w-full px-2">
          <div className="flex items-center w-full justify-end gap-3 bg-white border-t  mt-2 pr-2 py-3">
            <Button
              variant="solid"
              color="red-600"
              size="sm"
              disabled={btn_flag}
              onClick={reset_values}
            >
              <span className="m-3">Reset</span>
            </Button>

            <Button
              variant="solid"
              size="sm"
              disabled={btn_flag}
              onClick={submit_values}
            >
              <span className="m-3">Save</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Schedule;
