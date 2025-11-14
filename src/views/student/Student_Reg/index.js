import React, { forwardRef, useEffect, useState } from "react";
import { Steps, Button } from "components/ui";
import Personal_Information from "./personal_Information";

// import personal_Information from '../../../src/./personal_Information'

import { Field, Form, Formik } from "formik";
import Parents_Information from "./parents_Information";
import Contact_details from "./contact_details";
import Fees_details from "./fees_details";
import cloneDeep from "lodash/cloneDeep";
import { StickyFooter } from "components/shared";
/** Example purpose only */
import * as Yup from "yup";
import { AiFillPrinter, AiOutlineSave } from "react-icons/ai";
import useMediaQuery from "@mui/material/useMediaQuery";
import Preview from "./Preview";
import Document_details from "./Document_details";
import NavHeading from "utilities/NavHeading";
import {
  get_houses_api,
  get_school_prefix,
  get_st_school_form_data_api,
  get_student_docs_api,
  register_student,
  update_student,
} from "services/SchoolService";
import axios from "axios";
import {
  BASE_URL,
  IMG_PREFIX,
  REDIRECT_URL,
  STU_DOC_IMG_PREFIX,
} from "constants/api.constant";
import OpenNotification from "utilities/ToastNotification";
import { useLocation, useNavigate } from "react-router-dom";
import registration_pic from "assets/ui/registration.png";
import { getCovertedDate } from "utilities/Getdate";
import { useSelector } from "react-redux";
import { ImExit } from "react-icons/im";
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY, updateKeyData } from "constants/app.constant";
import CryptoJS from "crypto-js";

const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const Student_Reg = forwardRef((props, ref) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const location = useLocation();
  const { state } = location;
  const navigate = useNavigate();
  // console.log(state);
  const [step, setStep] = useState(0);
  const [doc_arr, setdoc_arr] = useState([]);
  const [house_options, sethouse_options] = useState([]);

  const prefix_data = getKeyData("px")


  const ST_PREFIX = get_prefixs(prefix_data, "ST_PREFIX");

  const [st_prefix, setst_prefix] = useState({
    start: ST_PREFIX?.start || 0,
    digits: ST_PREFIX?.digits || 0,
    prefix: ST_PREFIX?.prefix || "",
  });
  function get_prefixs(data, type) {
    if (data?.length > 0 && data) {
      let filteredData = data?.filter((item) => item?.type == type);

      if (filteredData && filteredData.length > 0) {
        let updatedItem = {
          ...filteredData[0],
          digits: filteredData[0].digit_count,
          start: filteredData[0].starts_with,
        };
        delete updatedItem.digit_count;
        delete updatedItem.starts_with;
        return updatedItem;
      } else {
        return {};
      }
    }
  }
  const get_st_prefix_data = () => {
    if (!(state?.reg_no > 0)) {
      // axios
      //   .get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json")
      //   .then((res) => {
      //     setst_prefix({
      //       start: res.data.st_prefix?.start || 0,
      //       digits: res.data.st_prefix?.digits || 0,
      //       prefix: res.data.st_prefix?.prefix || "",
      //     });
      //   })
      //   .catch((err) => {
      //     console.log({ err });
      //   });
      get_school_prefix()
        .then((res) => {
          const data = get_prefixs(res.data.data, "ST_PREFIX");
          setst_prefix({
            start: data?.start || 0,
            digits: data?.digits || 0,
            prefix: data?.prefix || "",
          });
          // setstored_prefix_data(res?.data?.data);
        })
        .catch((err) => {
          console.error(err);
        });
    }
  };

  // useEffect(get_st_prefix_data, []);
  // console.log("state",state?.student_type_2);

  const state_step_0_validation =
    state?.reg_no && step == 0
      ? {}
      : step == 0
        ? {
          // profile: Yup.string().required('Required')
        }
        : {};
  const step_0_validation =
    step == 0
      ? {
        name: Yup.string().required("Required"),
        select_type: Yup.string().required("Required"),
        dob: Yup.string().required("Required"),

        doa: Yup.string().required("Required"),
        gender: Yup.string().required("Required"),
        nationality: Yup.string().required("Required"),
        class_id: Yup.string().required("Required"),
        section_id: Yup.string().required("Required"),
        religion: Yup.string().required("Required"),
        select_type: Yup.string(),
        // adhaar: Yup.string().required('Required'),
        // category: Yup.string().required('Required'),
        student_type: Yup.number().required("Required"),
      }
      : {};

  const step_1_validation =
    step == 1
      ? {
        father_name: Yup.string().required(" "),
        father_phone: Yup.string().required(" "),
        mother_name: Yup.string().required(" "),
        mother_phone: Yup.string().required(" "),
      }
      : {};

  const step_2_validation =
    step == 2
      ? {
        local_address: Yup.string().required(" "),
        local_city: Yup.string().required(" "),
        local_state: Yup.string().required(" "),
        permanent_address: Yup.string().required(" "),
        permanent_city: Yup.string().required(" "),
        permanent_state: Yup.string().required(" "),
      }
      : {};

  const validationSchema = Yup.object().shape({
    ...state_step_0_validation,
    ...step_0_validation,
    ...step_1_validation,
    ...step_2_validation,
  });

  const { type, initialData, onFormSubmit, onDiscard, onDelete } = props;
  const onChange = (nextStep) => {
    if (nextStep <= 0) {
      setStep(0);
    } else if (nextStep >= 4) {
      setStep(4);
    } else {
      setStep(nextStep);
    }
  };

  const onNext = () => {
    alert("j");
    onChange(step + 1);
  };

  const onPrevious = (data) => {
    data.step = parseInt(data.step) - 1;
    onChange(step - 1);
  };

  const Savenew = () => onChange(step - 4);

  const [starting_installment, setstarting_installment] = useState("");
  const [max_installments, setmax_installments] = useState(0);

  const today_date = getCovertedDate(new Date(), "reverse");
  const [prosp_flag, setprosp_flag] = useState(false)
  const [prosp_id, setprosp_id] = useState(0)


  const insertData = (data, func) => {
    const fee_setting_data = getKeyData("fs");


    register_student({
      ...data,
      max_installments,
      starting_installment,
      st_prefix,
      fee_setting_data: fee_setting_data,
      transport_opt: false,
      paid_subject: false,
      prosp_flag,
      prosp_id
    })
      .then((res) => {
        // console.log(res.data.student_response.reg_no);
        data.profile = "";
        data.step = parseInt(data.step) + 1;
        data.profile_pic = res.data.student_response.profile_pic;
        data._id = res.data.student_response.id;
        data.reg_no = res.data.student_response.id;
        data.st_id = res.data.student_response.st_id;
        setStep(parseInt(step) + 1);
        if (func) {
          func();
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const [old_val, set_old_val] = useState(state?.student_type_2)
  const updateStudents = (data, func) => {
    update_student(data)
      .then((res) => {
        data.profile = "";
        data.step = parseInt(step) + 1;

        if (step == 0) {
          data.profile_pic = res.data?.student_response?.profile_pic;
        }

        if (
          step == 3 &&
          res.data.status == "new" &&
          data.documents.length > 0
        ) {
          data.documents = [
            ...new Set(
              res.data.response.map((item) => {
                return {
                  id: item.id,
                  src:
                    BASE_URL + IMG_PREFIX + STU_DOC_IMG_PREFIX + item.doc_file,
                  type: item.type,
                };
              })
            ),
          ];
        }

        setStep(parseInt(step) + 1);

        if (func) {
          func();
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };


  const updateData = (data) => { };

  const matches = useMediaQuery("(min-width:1523px)");
  const [initialValues, setinitialValues] = useState({});

  // const initialValues = state?.reg_no ? {
  // ...initialData,
  // ...state,
  // profile: '',
  // class_id: state.promotion_table.class_id,
  // class_name: state.promotion_table.class_name,
  // section_id: state.promotion_table.section_id,
  // section_name: state.promotion_table.section_name,
  // doa: state.doa.slice(0, 10),
  // dob: state.dob.slice(0, 10),
  // } :
  //     {
  //         ...initialData,
  //         doa: today_date
  //     };

  const get_documents = () => {
    if (state?.student_documents && state?.student_documents.length > 0) {
      setdoc_arr(
        state.student_documents.map((item) => {
          return {
            ...item,
            src: BASE_URL + IMG_PREFIX + STU_DOC_IMG_PREFIX + item.doc_file,
          };
        })
      );
    } else {
      setdoc_arr([]);
    }
  };
  const sd_data = getKeyData("sd");


  // 🔹 Extract common initial value logic so it’s not duplicated
  const setupInitialValues = () => {
    if (state?.reg_no) {
      setinitialValues({
        ...initialData,
        ...state,
        profile: "",
        class_id: state.promotion_table.class_id,
        class_name: state.promotion_table.class_name,
        section_id: state.promotion_table.section_id,
        section_name: state.promotion_table.section_name,
        select_type: state?.student_type_2,
        doa: state?.doa?.slice(0, 10),
        dob: state?.dob?.slice(0, 10),
        first_time: false,
      });
    } else {
      setinitialValues({
        ...initialData,
        doa: today_date,
        local_state: sd_data?.state,
        local_city: sd_data?.city,
        permanent_state: sd_data?.state,
        permanent_city: sd_data?.city,
        first_time: true,
      });
    }
  };
  const get_houses = () => {
    const hd_data = getKeyData("hd");

    if (hd_data && hd_data.length > 0) {
      // ✅ Use cached data
      sethouse_options([
        { label: "Select", value: "" },
        ...hd_data.map((el) => ({
          label: el.house_name,
          value: el.id,
        })),
      ]);
      setupInitialValues(); // keep your state logic
    } else {
      // ✅ Fallback to API
      get_houses_api()
        .then((res) => {
          sethouse_options([
            { label: "Select", value: "" },
            ...res.data.map((el) => ({
              label: el.house_name,
              value: el.id,
            })),
          ]);
          updateKeyData({ hd: res.data }); // cache result
          setupInitialValues();
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occured!");
        });
    }
  };



  // const get_houses = () => {

  //   sethouse_options([
  //     { label: "Select", value: "" },
  //     ...hd_data?.map((el) => {
  //       return {
  //         label: el.house_name,
  //         value: el.id,
  //       };
  //     }),
  //   ]);
  //   if (state?.reg_no) {
  //     setinitialValues({
  //       ...initialData,
  //       ...state,
  //       profile: "",
  //       class_id: state.promotion_table.class_id,
  //       class_name: state.promotion_table.class_name,
  //       section_id: state.promotion_table.section_id,
  //       section_name: state.promotion_table.section_name,
  //       select_type: state?.student_type_2,
  //       doa: state?.doa?.slice(0, 10),
  //       dob: state?.dob?.slice(0, 10),
  //       first_time: false,
  //     });
  //   } else {
  //     setinitialValues({
  //       ...initialData,
  //       doa: today_date,
  //       local_state: sd_data?.state,
  //       local_city: sd_data?.city,
  //       permanent_state: sd_data?.state,
  //       permanent_city: sd_data?.city,
  //       first_time: true,
  //     });
  //   }
  // };

  useEffect(() => {
    get_documents();
    get_houses();
    setupInitialValues()
  }, []);

  const submit_values = (val, func, resetForm) => {
    const primary_contact =
      val.primary_contact == 1
        ? val.father_email
        : val.primary_contact == 2
          ? val.mother_email
          : val.guardian_email;

    if (step == 1 ? emailRegex.test(primary_contact) : true) {
      if (!val.reg_no && step == 0) {
        insertData(val, func);
      } else if (step < 4) {
        if (state?.reg_no && old_val !== val?.select_type) {
          const fee_setting_data = getKeyData("fs");
          updateStudents({
            ...val, update_fee_due_month_wise: true,
            fee_setting_data: fee_setting_data,
          }, func);
        } else {
          updateStudents(val, func);
        }

      }
    } else {
      OpenNotification(
        "danger",
        "Primary contact should have a correct email!"
      );
      if (func) {
        func();
      }
    }
  };

  const change_step = (val, values) => {
    if (state?.reg_no) {
      setStep(val);
      values.step = val;
    }
  };
  return (
    <div className="w-full" style={{ paddingTop: state?.reg_no ? "14px" : "" }}>
      <NavHeading heading="STUDENT REGISTRATION" />
      <div style={{ padding: "0px 20px" }} className="mt-5">
        {initialValues?.doa && (
          <Formik
            innerRef={ref}
            initialValues={{
              ...initialValues,
              step: 0,
              documents: doc_arr,
              tags: initialData?.tags
                ? initialData.tags.map((value) => ({ label: value, value }))
                : [],
            }}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting, resetForm }) => {
              setSubmitting(true);
              submit_values(
                values,
                () => {
                  setSubmitting(false);
                },
                resetForm
              );
            }}
          >
            {({ values, touched, errors, isSubmitting, resetForm }) => (
              <Form style={{ position: "relative" }}>
                {matches ? (
                  <Steps
                    className="px-5 mb-4"
                    onChange={(index) => change_step(index, values)}
                    current={step}
                  >
                    <Steps.Item title="Personal Details" />
                    <Steps.Item title="Parent's Details" />
                    <Steps.Item title="Contact Details" />
                    <Steps.Item title="Document" />
                    <Steps.Item title="Preview" />
                  </Steps>
                ) : (
                  <Steps
                    current={step}
                    className="mb-4"
                    onChange={(index) => change_step(index, values)}
                  >
                    <Steps.Item title={step == 0 ? "Personal Details" : ""} />
                    <Steps.Item title={step == 1 ? "Parent's Details" : ""} />
                    <Steps.Item title={step == 2 ? "Contact Details" : ""} />
                    <Steps.Item title={step == 3 ? "Document Details" : ""} />
                    <Steps.Item title={step == 4 ? "Preview" : ""} />
                  </Steps>
                )}
                {state?.reg_no && step != 4 && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "end",
                      // marginTop: "-20px",
                      right: "0px",
                      top: "-30px",
                      padding: "4px 8px",
                      fontWeight: "600",
                      position: "absolute",
                    }}
                  >
                    <div
                      size="sm"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        fontWeight: "600",
                        backgroundColor: "transparent",
                        // width: "60px"
                      }}
                      className="cursor-pointer hover:underline border-none"
                      onClick={() => {
                        submit_values(
                          values,
                          () => {
                            navigate("/student-list");
                          },
                          resetForm()
                        );
                      }}
                    >
                      Save & Exit &nbsp;
                      <ImExit />
                    </div>
                  </div>
                )}
                {step == 0 && (
                  <Personal_Information
                    house_options={house_options}
                    setstarting_installment={setstarting_installment}
                    setmax_installments={setmax_installments}
                    touched={touched}
                    errors={errors}
                    values={values}
                    setprosp_flag={setprosp_flag}
                    prosp_flag={prosp_flag}
                    setprosp_id={setprosp_id}
                    st_id={state?.st_id}
                  />
                )}
                {step == 1 && (
                  <Parents_Information
                    touched={touched}
                    errors={errors}
                    values={values}
                  />
                )}
                {step == 2 && (
                  <Contact_details
                    touched={touched}
                    errors={errors}
                    values={values}
                  />
                )}
                {step == 3 && (
                  <Document_details
                    doc_arr={doc_arr}
                    setdoc_arr={setdoc_arr}
                    touched={touched}
                    errors={errors}
                    values={values}
                  />
                )}
                {step == 4 && (
                  <Preview
                    touched={touched}
                    errors={errors}
                    values={values}
                    setstep={setStep}
                  />
                )}
                <StickyFooter
                  className="w-full  flex items-center justify-end border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                  stickyClass="border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                  style={{
                    position: "fixed",
                    width: "100%",
                    bottom: "0px",
                    right: "0px",
                    zIndex: "1",
                  }}
                >
                  <div className="flex items-center justify-center w-full relative py-2">
                    <Button
                      className="ltr:mr-3 rtl:ml-3"
                      onClick={() => onPrevious(values)}
                      type="button"
                      disabled={step == 0}
                      style={{ marginLeft: "150px" }}
                    >
                      Previous
                    </Button>
                    {step == 4 && state?.reg_no > 0 ? (
                      ""
                    ) : step <= 4 ? (
                      <Button
                        className="mr-3"
                        variant="solid"
                        loading={isSubmitting}
                        type="submit"
                        onClick={() => {
                          if (values.step == 4) {
                            // window.history.replaceState({}, document.title, window.location.pathname);
                            window.location.reload();
                            // window.location.href =REDIRECT_URL+"#/student-registration";
                            // values = {...initialData,doa:today_date};
                            // values.step = 0;
                            // resetForm();
                            // setStep(0);
                            // values.step = 0;
                            // navigate("/student-registration", { state: null });
                          }
                        }}
                      >
                        {step <= 3 ? "Next" : "Save & New"}
                      </Button>
                    ) : (
                      ""
                    )}
                    {step == 4 && (
                      <Button
                        variant="solid"
                        loading={isSubmitting}
                        icon={<AiOutlineSave />}
                        type="submit"
                        onClick={() => {
                          navigate("/student-list");
                        }}
                      >
                        {"Save & Close"}
                      </Button>
                    )}
                    {step < 4 && matches && (
                      <img
                        style={{
                          position: "absolute",
                          bottom: 0,
                          right: 0,
                          height: "320px",
                          width: "350px",
                        }}
                        src={registration_pic}
                      />
                    )}
                  </div>
                </StickyFooter>
              </Form>
            )}
          </Formik>
        )}
        <div style={{ width: "100%", height: "50px" }}></div>
      </div>
    </div>
  );
});

Student_Reg.defaultProps = {
  type: "edit",
  initialData: {
    _id: 0,
    scholar_no: 0,
    reg_no: 0,
    name: "",
    dob: "",
    doa: "",
    gender: "",
    blood_group: "",
    nationality: "Indian",
    class_id: "",
    class_name: "", // for using in preview
    section_name: "", //   ''
    section_id: "",
    religion: "",
    adhaar: "",
    category: "",
    prev_school: "",
    prev_class: "",
    profile: "",
    profile_pic: "",
    father_name: "",
    father_proff: "",
    father_qual: "",
    father_phone: "",
    father_email: "",
    mother_name: "",
    mother_proff: "",
    mother_qual: "",
    mother_phone: "",
    mother_email: "",
    guardian_name: "",
    guardian_email: "",
    guardian_phone: "",
    guardian_relation: "",
    primary_contact: 1,
    local_address: "",
    permanent_address: "",
    local_city: "",
    local_state: "",
    permanent_city: "",
    permanent_state: "",
    student_type: 1,
    form_no: 0,
    select_type: 0,
    phone: "",
    documents: [],
    del_documents: [],

    house: "",
  },
};

export default Student_Reg;
