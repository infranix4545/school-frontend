import React, { useEffect, useRef, useState } from "react";
import {
  Input,
  Button,
  FormItem,
  FormContainer,
  Card,
  Avatar,
} from "components/ui";
import { Formik, Field, Form } from "formik";
import { HiOutlineUser, HiSearch } from "react-icons/hi";
import { get_student_details_api, get_student_table_list, get_studentselected_data } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import { useDispatch, useSelector } from "react-redux";
import { get_st_img_name } from "utilities/getst_img_name";
import Student_table_poppup from "views/Fees/Student_Fees/Components/PopUps/student_table_popup";
import { setSelectedRow } from "../store/stateSlice";

const StudentInfo = ({
  subject_arr,
  class_id,
  setclass_id,
  get_subjects,
  get_pickups,
  get_headers,
  reg_no,
  setreg_no,
  student_details,
  setstudent_details,
  get_paid_subjects,
  get_paid_exemptions,
  setpaid_subjects,
  setpaid_exemptions,
  currentTab,
  setsettings_data,
  sethead_arr
}) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const dispatch = useDispatch()
  const get_student_details = (flag) => {
    if (reg_no == "") {
      return;
    }
    if (reg_no > 0) {
      get_student_table_list({
        query: reg_no,
        reg_flag: flag,
        setting_data: 1
        // pageSize: 20,
        // class_text: class_id ? JSON.stringify(class_id) : "",
        // section_text: section_id ? JSON.stringify(section_id) : "",
      })
        .then((res) => {
          console.log("Res", res);

          if (res.data?.rows.length > 0) {
            setsettings_data(res.data)
            dispatch(setSelectedRow(res.data))
            setstudent_details_data(res.data?.rows?.[0]);
            setstudent_details(res.data?.rows?.[0])

            const c_id = res.data?.rows[0].promotion_table?.class_id;
            const p_id = res.data?.rows[0].promotion_table?.id;
            // console.log("p_id",p_id);
            sethead_arr([])
            if (currentTab == "tab1") {
              setclass_id(c_id);
              get_subjects(c_id);
              get_paid_subjects(c_id, p_id);
            }
            if (currentTab == "tab3") {
              if (res.data?.rows[0].promotion_table?.class_id == 0) return
              get_headers(res.data?.rows[0].promotion_table?.class_id);
              get_paid_exemptions(c_id, p_id);
            }
            if (currentTab == "tab2") {
              get_pickups()
            }
          } else {
            OpenNotification(
              "danger",
              "Please enter a correct registration number"
            );
            setstudent_details_data([]);
            setclass_id("");
            get_subjects("");
            setpaid_subjects("");
            get_headers("");
            setpaid_exemptions("");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      setstudent_details([]);
      setclass_id("");
      get_subjects([]);
      setpaid_subjects([]);
      get_headers([]);
      setpaid_exemptions([]);
    }
  };
  const [enterPressed, setEnterPressed] = useState(false);


  const enterKeyPressed = (event) => {
    if (event.charCode === 13) {
      get_student_details(true);

      // setEnterPressed(true); // Set flag when Enter is pressed
      return true;
    }
    return false;
  };

  // const s_name = student_details.length > 0 && student_details[0].name;
  // const s_father_name =
  //   student_details.length > 0 && student_details[0].father_name;
  // const s_class =
  //   student_details.length > 0 &&
  //   student_details[0].promotion_table?.class_name;
  const [student_details_data, setstudent_details_data] = useState()

  const s_name = student_details_data && student_details_data?.name;


  const s_father_name =
    student_details_data && student_details_data?.father_name;
  const s_class =
    student_details_data &&
    student_details_data?.promotion_table?.class_name;

  useEffect(() => {
    document.getElementById("st_reg_input").focus();
  }, []);

  useEffect(() => {
    if (enterPressed) {
      // Enter key logic
      // get_student_details();
      setEnterPressed(false); // Reset enterPressed
    } else {
      // Debounce logic for reg_no

    }
  }, [enterPressed]);


  // console.log(student_details_data);

  const enterPressedRef = useRef(false); // track enterPressed reliably
  const [triggerStudentSelect, setTriggerStudentSelect] = useState(false); // control flag

  useEffect(() => {
    if (
      triggerStudentSelect &&
      student_details_data?.promotion_table?.class_id &&
      student_details_data?.promotion_table?.id &&
      !enterPressedRef.current
    ) {
      // console.log("student_details_data.promotion_table.class_id",student_details_data.promotion_table.class_id);

      const c_id = student_details_data.promotion_table.class_id;
      const p_id = student_details_data?.id;
      // console.log(student_details_data);


      get_studentselected_data({ student_id: p_id }).then((res) => {
        // console.log("res?.data", res?.data);
        setsettings_data(res.data)

        dispatch(setSelectedRow({ ...res.data, class_id: c_id, section_id: student_details_data.promotion_table.section_id }))

        setstudent_details(student_details_data)
        sethead_arr([])
        if (currentTab === "tab1") {
          setclass_id(c_id);
          get_subjects(c_id);
          get_paid_subjects(c_id, p_id);
        }
        if (currentTab == "tab3") {
          if (c_id == 0) return
          get_headers(c_id);
          get_paid_exemptions(c_id, p_id);
        }
        if (currentTab == "tab2") {
          get_pickups()
        }
      }).catch((err) => {
        console.error(err);
      });

      // reset trigger so it doesn't fire again on unrelated state changes
      setTriggerStudentSelect(false);
    }
  }, [triggerStudentSelect, student_details_data, currentTab]);


  return (
    <div
      style={{
        background: "#f5f5fb",
        borderTop: "1px solid #E2E2E2",
        borderBottom: "1px solid #E2E2E2",
      }}
      className="flex items-center justify-between flex-wrap  pl-5 py-2 "
    >
      <div className="flex  ">
        <div className="">
          <Input
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
            }}
            type="text"
            id="st_reg_input"
            onChange={(e) => setreg_no(e.target.value)}
            onKeyPress={enterKeyPressed}
            value={reg_no}
            size="sm"
            placeholder="Registration Number"
            suffix={
              <HiSearch
                className="text-lg cursor-pointer"
                onClick={get_student_details}
              />
            }
          />
        </div>
        <Student_table_poppup
          text={""}
          class_id={""}
          section_id={""}
          get_student_details={get_student_details}
          setreg_no={setreg_no}
          setstudent_details_data={setstudent_details_data}
          student_details_data={student_details_data}
          setstudent_details={setstudent_details}
          reg_no={reg_no}
          flag_1={false}
          set_student_selected={(e) => {
            if (e) {
              enterPressedRef.current = enterPressed;
              setstudent_details(e);
              setTriggerStudentSelect(true); // this explicitly triggers the useEffect logic
            }
          }}

        />
      </div>
      <div className=" xl:my-0" style={{ minHeight: "50px" }}>
        {student_details_data && (
          <Card
            bodyClass="p-1 pr-3 m-0 flex  justify-between"
            className="sm:min-w-[300px] w-full  border-0 "
            style={{
              backgroundColor: "#f5f5fb",
            }}
          >
            <div className="flex justify-center items-center">
              <Avatar
                size={40}
                src={get_st_img_name(student_details_data?.profile_pic, db_name)}
                className="ml-1"
                icon={<HiOutlineUser />}
              />
              <div className="ml-2" style={{ fontSize: "13px" }}>
                <p className="flex ">
                  <span className="font-bold">Name   :</span>
                  <span className="mx-5 font-medium">{s_name}</span>
                </p>
                <p className="flex font-medium">
                  <span className="font-bold">Father :</span>
                  <span className="mx-4">{s_father_name}</span>
                </p>
                {/*<p className="flex "><span className='font-bold'>Class</span>
                <span className='mx-6'>{s_class?s_class:'-'}</span></p>*/}
              </div>
            </div>
            <p className="flex ">
              <span className="font-bold">Class :</span>
              <span className="mx-4 font-medium">
                {s_class ? s_class : "-"}
              </span>
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default StudentInfo;
