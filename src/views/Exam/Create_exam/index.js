import React, { useEffect, useMemo, useState } from "react";
import TeacherPage from "./TeacherPage";
import TeacherTable from "./TeacherTable";
import { useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom";
import {
  get_exam_api,
  get_staff_list_api,
  get_subjects_api,
  get_teacher_subject_api,
  submit_exam_values_api,
  submit_teacher_subject_values_api,
} from "services/SchoolService";
import { useSelector } from "react-redux";
import { Button, Select } from "components/ui";
import OpenNotification from "utilities/ToastNotification";
import Exam_table from "./Exam_table";
import NavHeading from "utilities/NavHeading";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";

const Create_exam = () => {
  const [filterData, setfilterData] = useState({
    teacher_id: "",
    subject_id: "",
    class_id: "",
    section_id: "",
  });

  const [stored_data, setstored_data] = useState([]);
  const [exam_arr, setexam_arr] = useState([]);
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const current_session = parsed_user_data.session_year;
  const exam_obj = {
    exam_name: "",
    exam_type: 1,
    max_marks: null,
    min_marks: null,
    weightage: 0,
    exam_term: 0
  };
  const get_exams = () => {
    get_exam_api()
      .then((res) => {
        const last_exam_serial =
          parseInt(res.data[res.data.length - 1]?.exam_serial || 0) + 1;
        const last_exam_obj = {
          ...exam_obj,
          exam_serial: last_exam_serial,
        };

        // Filter out any existing `last_exam_obj` from res.data to avoid duplicates
        const updatedExams = [...res.data, last_exam_obj];
        setexam_arr(updatedExams); // Only update with non-duplicated exams
        setstored_data(updatedExams); // Store the latest state
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const prop_data = {
    get_exams,
    exam_arr,
    setexam_arr,
    exam_obj,
    stored_data,
  };

  // const [state, setstate] = useState(initialState)

  const btn_flag = stored_data.length == 0 || stored_data == exam_arr;

  // const submit_values = () => {
  //   const totalWeightage = exam_arr.reduce((sum, el) => {
  //     return sum + (parseInt(el.weightage) || 0); // Add weightage or 0 if undefined
  //   }, 0);

  //   // Check if the total weightage exceeds 100
  //   if (totalWeightage > 100) {
  //     OpenNotification("danger", "Total weightage cannot exceed 100!");
  //     return; // Prevent further execution if the weightage exceeds 100
  //   }
  //   const new_values = exam_arr.filter((el) => {
  //     return !(el.id > 0) && el.exam_name != "";
  //   });
  //   const old_values = exam_arr.filter((el) => {
  //     return el.id > 0;
  //   });

  //   const current_arr = exam_arr.map((li) => {
  //     return li.id;
  //   });

  //   const del_values = stored_data.filter((li) => {
  //     return !current_arr.includes(li.id);
  //   });
  //   submit_exam_values_api({ new_values, old_values, del_values })
  //     .then((res) => {
  //       if (res.data.status == 1) {
  //         OpenNotification("success", "Successfully created exam!");
  //         get_exams();
  //       }
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //       OpenNotification("danger", "Some error occured");
  //     });
  // };
  const submit_values = () => {
    const totalWeightage = exam_arr.reduce((sum, el) => {
      return sum + (parseInt(el.weightage) || 0); // Add weightage or 0 if undefined
    }, 0);

    // Check if the total weightage exceeds 100
    if (totalWeightage > 100) {
      OpenNotification("danger", "Total weightage cannot exceed 100!");
      return; // Prevent further execution if the weightage exceeds 100
    }

    // Add the session object to each exam item
    const updated_exam_arr = exam_arr.map((el) => ({
      ...el,
      session: current_session, // Add session to each exam
    }));

    const new_values = updated_exam_arr.filter((el) => {
      return !(el.id > 0) && el.exam_name !== "";
    });

    const old_values = updated_exam_arr.filter((el) => {
      return el.id > 0;
    });

    const current_arr = updated_exam_arr.map((li) => li.id);

    const del_values = stored_data.filter((li) => {
      return !current_arr.includes(li.id);
    });

    submit_exam_values_api({ new_values, old_values })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "Successfully created exam!");
          get_exams();
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occurred");
      });
  };

  const reset_values = () => {
    setexam_arr(stored_data);
  };

  useEffect(() => {
    get_exams();
  }, []);

  return (
    <>
      <NavHeading heading="Manage Exams" />

      <Exam_table prop_data={prop_data} />

      <div className="w-full flex justify-between items-center px-2 ">
        <div className="flex items-center justify-end w-full pt-4 pb-3 px-2 bg-white">
          <Button
            size="sm"
            variant="solid"
            disabled={btn_flag}
            onClick={submit_values}
          >
            Save
          </Button>
          <Button
            size="sm"
            variant="solid"
            color="red-600"
            className="ml-2"
            disabled={btn_flag}
            onClick={reset_values}
          >
            Reset
          </Button>
        </div>
      </div>
    </>
  );
};

export default Create_exam;
