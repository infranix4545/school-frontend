import React, { useMemo, useState } from "react";
import Attendance_table from "./Attendance_table";
import {
  get_class_students_api,
  submit_attendance_values_api,
} from "services/SchoolService";
import Filters from "./Filters";
import OpenNotification from "utilities/ToastNotification";
import NavHeading from "utilities/NavHeading";
import { add_days } from "utilities/Inc_dec_days";
import Attendance_comp from "./Attendance_comp";
import reducer from "./store";
import { injectReducer } from "store";
import { useDispatch, useSelector } from "react-redux";
import { setTableData } from "./store/dataSlice";
import cloneDeep from "lodash/cloneDeep";

injectReducer("attendance", reducer);

const Attendance = () => {
  const { pageIndex, pageSize, sort, query, total, offset } = useSelector(
    (state) => state.attendance.data.tableData
  );
  // Utility: Get today's date as YYYY-MM-DD (local)
  const getTodayDate = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // reset time to midnight local
    return today;
  };

  const [state_data, setstate_data] = useState({
    class_id: "",
    section_id: "",
    attendance_date: getTodayDate(), // always today's absolute date
    attendance_arr: [],
    stored_data: [],
    date_changed: false,
    query_text: "",
    loading: true,
  });


  const upd_state_data = (value_obj) => {
    setstate_data({
      ...state_data,
      ...value_obj,
    });
  };

  const {
    class_id,
    section_id,
    attendance_date,
    stored_data,
    attendance_arr,
    date_changed,
    query_text,
  } = state_data;
  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total, offset }),
    [pageIndex, pageSize, sort, query, total, offset]
  );
  const dispatch = useDispatch();

  const updateStudentAttendances = (existingData, updatedAttendances) => {
    return existingData.map((student) => {
      const updatedStudent = updatedAttendances.find(
        (update) => update.id === student.id
      );

      // If the student is in updatedAttendances, update m_attendances
      // If not, set m_attendances to an empty array
      return {
        ...student,
        m_attendances: updatedStudent ? updatedStudent.m_attendances : [],
      };
    });
  };


  const get_class_students = (att_date, changed) => {
    const a_date = att_date || attendance_date;
    const compare_date = new Date(a_date).getTime() + 24 * 60 * 60 * 1000;
    upd_state_data({
      loading: true
    });
    get_class_students_api({
      class_id,
      section_id,
      attendance_date: changed === "date_changed" ? add_days(a_date, 1) : a_date,
      attendence_flag: changed === "date_changed",
    })
      .then((res) => {
        const fetchedData = res?.data?.rows || [];
        let updatedAttendanceArr;
        const is_student = res?.data?.student_found
        if (fetchedData.length == 0) {
          // No data received; set `m_attendances` to empty for all students
          if (!is_student) {
            updatedAttendanceArr = []
          } else {
            updatedAttendanceArr = state_data?.attendance_arr.map((student) => ({
              ...student,
              m_attendances: [],
            }));

          }
        } else if (changed === "date_changed") {
          // Update only `m_attendances`
          updatedAttendanceArr = updateStudentAttendances(
            state_data?.attendance_arr || [],
            fetchedData
          );
        } else {
          // Update the entire student data
          updatedAttendanceArr = fetchedData.map((el) =>
            el.m_attendances && el.m_attendances.length > 0
              ? {
                ...el,
                m_attendances: el.m_attendances.filter((li) =>
                  li.present_date === date_changed
                    ? new Date(compare_date).toISOString().slice(0, 10)
                    : new Date(a_date).toISOString().slice(0, 10)
                ),
              }
              : el
          );
        }

        // Update state and table data
        const newTableData = cloneDeep(tableData);
        newTableData.total = res?.data?.count || 0;
        dispatch(setTableData(newTableData));

        upd_state_data({
          attendance_arr: updatedAttendanceArr,
          date_changed: changed === "date_changed" || !!date_changed,
          stored_data: updatedAttendanceArr,
          attendance_date: att_date ? new Date(att_date) : attendance_date,
          loading: false
        });
      })
      .catch((err) => {
        console.log(err);
      });
  };


  const submit_values = () => {
    const att_arr = [].concat(
      ...attendance_arr?.map((el) => {
        return el.m_attendances;
      })
    );

    const present_sts = att_arr
      ?.filter(el => !(el.id > 0) && el.present === true)
      .map(({ present, ...rest }) => rest);


    const absent_sts = att_arr
      ?.filter(el => el.id > 0 && el.present === false)
      .map(el => el.id);


    // console.log({ present_sts, absent_sts,att_arr });
    submit_attendance_values_api({ present_sts, absent_sts })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "Successfully updated attendance!");
          upd_state_data({
            attendance_arr: updateAttendances(res?.data?.insertedData, attendance_arr),
            stored_data: updateAttendances(res?.data?.insertedData, attendance_arr),
          });
          // get_class_students();
        } else {
          OpenNotification("danger", "Some error occured!");
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  const reset_values = () => {
    upd_state_data({ attendance_arr: stored_data });
  };

  const btn_flag = stored_data == attendance_arr;

  const prop_data = {
    state_data,
    upd_state_data,
    get_class_students,
    reset_values,
    submit_values,
    btn_flag,
  };
  function updateAttendances(insertedData, dataset) {
    // Iterate through the dataset and update m_attendances where p_id matches
    dataset.forEach((entry) => {
      entry.m_attendances.forEach((attendance) => {
        // Find the matching item from insertedData based on p_id
        const match = insertedData.find((data) => data.p_id === attendance.p_id);
        if (match) {
          // Update the id field
          attendance.id = match.id;
        }
      });
    });
    return dataset;
  }


  return (
    <>
      <NavHeading heading={"STUDENT ATTENDANCE"} />
      <Attendance_comp prop_data={prop_data} />
    </>
  );
};

export default Attendance;
