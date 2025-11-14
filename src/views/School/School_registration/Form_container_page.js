import React, { forwardRef, useState, useRef, useEffect } from "react";
import { FormContainer, Button, hooks, Steps } from "components/ui";
import { StickyFooter, ConfirmDialog } from "components/shared";
import { Form, Formik } from "formik";
import Basic_Info_Form from "./Components/Basic_Info_Form";

import cloneDeep from "lodash/cloneDeep";
import { HiOutlineTrash } from "react-icons/hi";
import { AiFillPrinter, AiOutlineSave } from "react-icons/ai";
import * as Yup from "yup";
import ContactForm from "./Components/Contact_Form";
import { useLocation, useNavigate } from "react-router-dom";
import School_profile from "./Components/School_profile";
import Settings from "./Components/Settings";
import NavHeading from "utilities/NavHeading";
import OpenNotification from "utilities/ToastNotification";
import {
  get_m_boards_api,
  get_school_data,
  register_school,
  update_school,
} from "services/SchoolService";
import { REDIRECT_URL } from "constants/api.constant";
import { ImExit } from "react-icons/im";
import CryptoJS from "crypto-js";
import { useSelector } from "react-redux";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";

const Form_container_page = (props) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;

  const {
    state,
    // ref,
    step,
    setstep,
    initialData,
    school_data,
    school_reg,
    validationSchema,
    setloader,
    loader
  } = props;
  const navigate = useNavigate();

  const change_step = (val, values) => {
    if (state) {
      setstep(val);
      values.step = val;
    }
  };

  // const submit_values = (val, func) => {
  //   if (step < 3) {
  //     if (step == 1) {
  //       if (val.contact_info.length > 0) {
  //         let contact_info = val.contact_info.filter((item, index) => {
  //           return (
  //             (item.name == "" ||
  //               item.short_name == "" ||
  //               item.pic_file == "" ||
  //               item.type == 0 ||
  //               item.email == "" ||
  //               item.phone == "" ||
  //               item.qualification == "") &&
  //             item.deleted == false
  //           );
  //         });
  //         console.log(val);
  //         if (contact_info.length > 0) {
  //           if (func) {
  //             func();
  //           }
  //           OpenNotification("danger", "Enter all the details!");
  //         } else {
  //           let primary_contact = val.contact_info.filter((item, index) => {
  //             return item.primary == true;
  //           });
  //           if (primary_contact.length > 0) {
  //             school_reg(val, func);
  //           } else {
  //             if (func) {
  //               func();
  //             }
  //             OpenNotification("danger", "Select atleaset 1 primary contact!");
  //           }
  //         }
  //       } else {
  //         if (func) {
  //           func();
  //         }
  //         OpenNotification("danger", "Enter atleast 1 contact!");
  //       }
  //     } else if (step == 2) {
  //       if (val.shift_settings.length > 0) {
  //         let shift_settings = val.shift_settings.filter((item, index) => {
  //           return (
  //             (item.shift_from == "" ||
  //               item.shift_to == "" ||
  //               item.period == "" ||
  //               item.interval == "" ||
  //               item.break_after == "") &&
  //             item.deleted == false
  //           );
  //         });
  //         if (shift_settings.length > 0) {
  //           if (func) {
  //             func();
  //           }
  //           OpenNotification("danger", "Enter all the details!");
  //         } else {
  //           console.log(val);
  //           school_reg(val, func);
  //         }
  //       } else {
  //         if (func) {
  //           func();
  //         }
  //         OpenNotification("danger", "Enter atleast 1 timing!");
  //       }
  //     } else if (step == 0) {
  //       if ((val.logo == "" || val.cover == "") && val.id == "") {
  //         if (func) {
  //           func();
  //         }
  //         OpenNotification(
  //           "danger",
  //           "Please enter both logo and cover images!"
  //         );
  //       } else if (val.short_name == "" && val.id == "") {
  //         if (func) {
  //           func();
  //         }
  //         OpenNotification("danger", "Please enter short name for the school!");
  //       } else {
  //         school_reg(val, func);
  //       }
  //     } else {
  //       school_reg(val, func);
  //     }
  //   } else {
  //     // setstep(0)
  //     if (func) {
  //       func();
  //     }
  //   }
  //   // if (func) {
  //   //     func();
  //   // }
  // };
  const submit_values = (val, func) => {
    // Early exit if step is completed and no further submission is needed
    if (step >= 3) {
      if (func) {
        func(); // Callback to finalize any actions after submission
      }
      return;
    }

    // Step 0: Basic Info Validation
    if (step === 0) {
      if (val.logo === "" || val.cover === "") {
        OpenNotification("danger", "Please enter both logo and cover images!");
        if (func) func();
        return;
      } else if (val.short_name === "") {
        OpenNotification("danger", "Please enter short name for the school!");
        if (func) func();
        return;
      }
    }

    // Step 1: Contact Info Validation
    if (step === 1) {
      if (val.contact_info.length === 0) {
        OpenNotification("danger", "Enter at least 1 contact!");
        if (func) func();
        return;
      }

      // Filter out incomplete contact info
      const incompleteContacts = val.contact_info.filter((item) => {
        return (
          item.name === "" ||
          item.short_name === "" ||
          item.pic_file === "" ||
          item.type === 0 ||
          item.email === "" ||
          item.phone === "" ||
          (item.qualification === "" && item.deleted === false)
        );
      });

      if (incompleteContacts.length > 0) {
        OpenNotification("danger", "Enter all the details!");
        if (func) func();
        return;
      }

      // Check for primary contact
      const primaryContact = val.contact_info.filter(
        (item) => item.primary === true
      );
      if (primaryContact.length === 0) {
        OpenNotification("danger", "Select at least 1 primary contact!");
        if (func) func();
        return;
      }
    }

    // Step 2: Shift Settings Validation
    if (step === 2) {
      if (val.shift_settings.length === 0) {
        OpenNotification("danger", "Enter at least 1 timing!");
        if (func) func();
        return;
      }

      // Filter incomplete shift settings
      const incompleteShifts = val.shift_settings.filter((item) => {
        return (
          item.shift_from === "" ||
          item.shift_to === "" ||
          item.period === "" ||
          item.interval === "" ||
          (item.break_after === "" && item.deleted === false)
        );
      });

      if (incompleteShifts.length > 0) {
        OpenNotification("danger", "Enter all the details!");
        if (func) func();
        return;
      }
    }

    // If no issues with validations, proceed to registration
    school_reg(val, func); // Proceed with the final submission

    if (func) {
      func(); // Final callback after successful submission
    }
  };
  // console.log("state",state);

  const [board_options, setboard_options] = useState([state?.board_options]);
  const [isFetched, setisFetched] = useState(false);
  const get_boards = () => {
    if (isFetched) return;
    setisFetched(true);
    get_m_boards_api()
      .then((res) => {
        setisFetched(true);
        setboard_options(
          res.data.map((el) => {
            return {
              label: el.board_name,
              value: el.id,
              has_classes: el.has_classes,
              has_subjects: el.has_subjects,
            };
          })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    if (state == null && !isFetched) {
      get_boards();
    }
  }, [board_options]);
  //   console.log("state", state == null);
  const ref = useRef(null);
  const exitAfterSubmitRef = useRef(false);
  return (
    <>
      {/* <Formik
        innerRef={ref}
        initialValues={initialData}
        validationSchema={validationSchema}
        onSubmit={(values, { setSubmitting }) => {
          setSubmitting(true);
          submit_values(values, () => {
            setSubmitting(false);
          });
        }}
      >
        {({ values, touched, errors, isSubmitting }) => (
          <Form style={{ position: "relative" }}>
            {Object.keys(school_data).length > 0 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "end",
                  // marginTop: "-20px",
                  right: "10px",
                  top: "-35px",
                  padding: "4px 8px",
                  fontWeight: "600",
                  position: "absolute",
                }}
                type="submit"
              >
                <Button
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
                    submit_values(values, () => {
                      if (db_name == "admin") {
                        window.location.href = REDIRECT_URL + "#/school-list";
                        // navigate("school-list")
                      } else {
                        // window.location.href =
                        //   REDIRECT_URL + "#/school-profile";
                        navigate("school-profile");
                      }
                    });
                  }}
                >
                  Save & Exit &nbsp;
                  <ImExit />
                </Button>
              </div>
            )}
            <Steps
              current={step}
              onChange={(index) => change_step(index, values)}
              className="px-4"
            >
              <Steps.Item title="Personal" />
              <Steps.Item title="Contact" />
              <Steps.Item title="Settings" />
              <Steps.Item title="Preview" />
            </Steps>
            <FormContainer>
              <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
                {step == 0 && (
                  <div className="lg:col-span-2">
                    <Basic_Info_Form
                      board_options={board_options}
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}
                {step == 1 && (
                  <div className="lg:col-span-2">
                    <ContactForm
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}

                {step == 2 && (
                  <div className="lg:col-span-2">
                    <Settings
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}
                {step == 3 && (
                  <div className="lg:col-span-2">
                    <School_profile
                      board_options={board_options}
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}
              </div>
              <StickyFooter
                className="px-8 flex items-center justify-between py-2 border-t bg-white-500"
                stickyClass="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                style={{
                  position: "fixed",
                  bottom: "0px",
                  right: "0px",
                  width: "100%",
                  zIndex: "1",
                  backgroundColor: "#fff",
                }}
              >
                <div className="w-full md:flex items-center justify-end">
                  <Button
                    size="sm"
                    className="ltr:mr-3 rtl:ml-3"
                    onClick={() => {
                      if (step > 0) {
                        values.step = parseInt(values.step) - 1;
                        setstep(step - 1);
                      }
                    }}
                    disabled={step == 0}
                    type="button"
                  >
                    Previous
                  </Button>
                  {((state && step != 3) || !state) && (
                    <Button
                      size="sm"
                      variant="solid"
                      loading={isSubmitting}
                      icon={<AiOutlineSave />}
                      // onClick={()=>alert(values.step)}
                      onClick={() => {
                        if (step == 3) {
                          window.location.reload();
                        }
                      }}
                      // onClick={}
                      type="submit"
                    >
                      Save
                    </Button>
                  )}
                  {step == 3 && (
                    <Button
                      size="sm"
                      variant="solid"
                      className="ltr:ml-3 rtl:mr-3"
                      loading={isSubmitting}
                      icon={<AiOutlineSave />}
                      onClick={() => {
                        if (db_name == "admin") {
                          navigate("/school-list");
                          // navigate("school-list")
                        } else {
                          // window.location.href =
                          //   REDIRECT_URL + "#/school-profile";
                          navigate("school-profile");
                        }
                      }}
                      // onClick={}
                      // type="submit"
                    >
                      Save & Close
                    </Button>
                  )}
                </div>
              </StickyFooter>
            </FormContainer>
          </Form>
        )}
      </Formik> */}
      <Formik
        innerRef={ref}
        initialValues={initialData}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await submit_values(values); // Ensure this returns a promise
            if (exitAfterSubmitRef.current) {
              if (db_name === "admin") {
                window.location.href = REDIRECT_URL + "#/school-list";
              } else {
                navigate("school-profile");
              }
            }
          } catch (err) {
            console.error("Submission Error:", err);
          } finally {
            setSubmitting(false);
            exitAfterSubmitRef.current = false;
          }
        }}
      >
        {({ values, touched, errors, isSubmitting }) => (
          <Form style={{ position: "relative" }}>
            {Object.keys(school_data).length > 0 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "end",
                  right: "10px",
                  top: "-35px",
                  padding: "4px 8px",
                  fontWeight: "600",
                  position: "absolute",
                }}
              >
                <Button
                  size="sm"
                  type="button"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "600",
                    backgroundColor: "transparent",
                  }}
                  className="cursor-pointer hover:underline border-none"
                  onClick={() => {
                    exitAfterSubmitRef.current = true;
                    ref?.current?.handleSubmit();
                  }}
                >
                  Save & Exit &nbsp;
                  <ImExit />
                </Button>
              </div>
            )}

            <Steps
              current={step}
              onChange={(index) => change_step(index, values)}
              className="px-4"
            >
              <Steps.Item title="Personal" />
              <Steps.Item title="Contact" />
              <Steps.Item title="Settings" />
              <Steps.Item title="Preview" />
            </Steps>

            <FormContainer>
              <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
                {step === 0 && (
                  <div className="lg:col-span-2">
                    <Basic_Info_Form
                      board_options={board_options}
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}
                {step === 1 && (
                  <div className="lg:col-span-2">
                    <ContactForm
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}
                {step === 2 && (
                  <div className="lg:col-span-2">
                    <Settings
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}
                {step === 3 && (
                  <div className="lg:col-span-2">
                    <School_profile
                      board_options={board_options}
                      touched={touched}
                      errors={errors}
                      values={values}
                    />
                  </div>
                )}
              </div>

              <StickyFooter
                className="px-8 flex items-center justify-between py-2 border-t bg-white-500"
                stickyClass="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                style={{
                  position: "fixed",
                  bottom: "0px",
                  right: "0px",
                  width: "100%",
                  zIndex: "1",
                  backgroundColor: "#fff",
                }}
              >
                <div className="w-full md:flex items-center justify-end">
                  <Button
                    size="sm"
                    className="ltr:mr-3 rtl:ml-3"
                    onClick={() => {
                      if (step > 0) {
                        values.step = parseInt(values.step) - 1;
                        setstep(step - 1);
                      }
                    }}
                    disabled={step === 0}
                    type="button"
                  >
                    Previous
                  </Button>

                  {((state && step !== 3) || !state) && (
                    <Button
                      size="sm"
                      variant="solid"
                      loading={loader}
                      icon={<AiOutlineSave />}
                      type="submit"
                    >
                      Save
                    </Button>
                  )}

                  {step === 3 && (
                    <Button
                      size="sm"
                      variant="solid"
                      className="ltr:ml-3 rtl:mr-3"
                      loading={isSubmitting}
                      icon={<AiOutlineSave />}
                      type="button"
                      onClick={() => {
                        navigate("/school-list")
                      }}
                    >
                      Save & Close
                    </Button>
                  )}
                </div>
              </StickyFooter>
            </FormContainer>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default Form_container_page;
