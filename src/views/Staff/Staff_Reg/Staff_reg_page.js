// import React, { forwardRef, useEffect, useState } from "react";
// import { Steps, Button } from "components/ui";
// import Personal_Information from "./personal_Information";

// // import personal_Information from '../../../src/./personal_Information'

// import { Field, Form, Formik } from "formik";
// import Parents_Information from "./parents_Information";
// import Contact_details from "./contact_details";
// import Fees_details from "./fees_details";
// import cloneDeep from "lodash/cloneDeep";
// import { StickyFooter } from "components/shared";
// /** Example purpose only */
// import * as Yup from "yup";
// import { AiFillPrinter, AiOutlineSave } from "react-icons/ai";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import Preview from "./Preview";
// import Document_details from "./Document_details";
// import NavHeading from "utilities/NavHeading";
// import {
//   get_pos_cutomers,
//   get_student_docs_api,
//   register_student,
//   staff_bank_details_api,
//   staff_contacts_api,
//   staff_documents_api,
//   staff_info_update_api,
//   staff_registration_api,
//   update_academic_details,
//   update_student,
// } from "services/SchoolService";
// import axios from "axios";
// import {
//   BASE_URL,
//   IMG_PREFIX,
//   REDIRECT_URL,
//   STAFF_DOC_IMG_PREFIX,
//   STU_DOC_IMG_PREFIX,
// } from "constants/api.constant";
// import OpenNotification from "utilities/ToastNotification";
// import { useLocation, useNavigate } from "react-router-dom";
// import registration_pic from "assets/ui/registration.png";
// import { getCovertedDate } from "utilities/Getdate";
// import { useSelector } from "react-redux";
// import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import Banking_details from "./Banking_details";
// import { ImExit } from "react-icons/im";
// import ClassBox from "./component/ClassBox";

// const Staff_reg_1 = forwardRef((props, ref) => {
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data?.db_name;
//   const location = useLocation();
//   const { state } = location;
//   const navigate = useNavigate();
//   // console.log(state);
//   const [step, setStep] = useState(0);
//   const [doc_arr, setdoc_arr] = useState([]);
//   function get_prefixs(data, type) {
//     if (data?.length > 0 && data) {
//       let filteredData = data?.filter((item) => item?.type == type);

//       if (filteredData && filteredData.length > 0) {
//         let updatedItem = {
//           ...filteredData[0],
//           digits: filteredData[0].digit_count,
//           start: filteredData[0].starts_with,
//         };
//         delete updatedItem.digit_count;
//         delete updatedItem.starts_with;
//         return updatedItem;
//       } else {
//         return {};
//       }
//     }
//   }
//   const prefix_data = getKeyData("px");

//   let parsed_prefix_data = {};
//   try {
//     parsed_prefix_data = typeof prefix_data === 'string' && prefix_data.trim() !== ''
//       ? JSON.parse(prefix_data)
//       : {};
//   } catch (e) {
//     console.error("Invalid JSON in prefix_data", e);
//     parsed_prefix_data = {};
//   }

//   const STAFF_PREFIX = get_prefixs(prefix_data, "STAFF_PREFIX") || get_prefixs(parsed_prefix_data, "STAFF_PREFIX");

//   const [staff_prefix, setstaff_prefix] = useState({
//     start: STAFF_PREFIX?.start || 0,
//     digits: STAFF_PREFIX?.digits || 0,
//     prefix: STAFF_PREFIX?.prefix || "",
//   });


//   // const get_staff_prefix_data = () => {
//   //     if ((!(state?.id > 0))) {
//   //         axios.get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json").then((res) => {
//   //             setstaff_prefix({
//   //                 start: res.data.staff_prefix?.start || 0,
//   //                 digits: res.data.staff_prefix?.digits || 0,
//   //                 prefix: res.data.staff_prefix?.prefix || '',
//   //             });
//   //         }).catch((err) => {
//   //             console.log({ err });
//   //         })
//   //     }
//   // };

//   // useEffect(get_staff_prefix_data, []);

//   const state_step_0_validation =
//     state?.id && step == 0
//       ? {}
//       : step == 0
//         ? {
//           profile: Yup.string().required("Required"),
//         }
//         : {};

//   const step_0_validation =
//     step == 0
//       ? {
//         staff_type: Yup.number().required("Required"),
//         department: Yup.number().required("Required"),
//         name: Yup.string().required("Required"),
//         gender: Yup.string().required("Required"),
//         doj: Yup.string().required("Required"),
//         dob: Yup.string().required("Required"),
//         blood_group: Yup.string().required("Required"),
//         nationality: Yup.string().required("Required"),
//         email: Yup.string().required("Required"),
//         religion: Yup.string().required("Required"),
//         father_name: Yup.string().required("Required"),
//       }
//       : {};

//   const step_3_validation =
//     step == 3
//       ? {
//         acc_num: Yup.string().required(" "),
//         beneficiary_name: Yup.string().required(" "),
//         ifsc_code: Yup.string().required(" "),
//         pass_book_img: Yup.string().required("Required"),
//       }
//       : {};

//   const step_1_validation =
//     step == 1
//       ? {
//         local_address: Yup.string().required(" "),
//         local_city: Yup.string().required(" "),
//         local_state: Yup.string().required(" "),
//         local_phone: Yup.number().required(" "),
//         permanent_address: Yup.string().required(" "),
//         permanent_city: Yup.string().required(" "),
//         permanent_state: Yup.string().required(" "),
//         permanent_phone: Yup.number().required(" "),
//       }
//       : {};

//   const validationSchema = Yup.object().shape({
//     ...step_0_validation,
//     ...step_1_validation,
//     ...step_3_validation,
//   });

//   const { type, initialData, setupd_data, render_flag, setrender_flag } = props;
//   const onChange = (nextStep) => {
//     if (nextStep <= 0) {
//       setStep(0);
//     } else if (nextStep >= 3) {
//       setStep(3);
//     } else {
//       setStep(nextStep);
//     }
//   };

//   const onNext = () => {
//     alert("j");
//     onChange(step + 1);
//   };

//   const onPrevious = (data) => {
//     data.step = parseInt(data.step) - 1;
//     onChange(step - 1);
//   };

//   const [starting_installment, setstarting_installment] = useState("");
//   const [max_installments, setmax_installments] = useState(0);

//   const today_date = getCovertedDate(new Date(), "reverse");

//   const insertData = (data, setSubmitting) => {
//     staff_registration_api({
//       ...data,
//       step,
//       staff_prefix,
//     })
//       .then((res) => {
//         // console.log(res.data.student_response.reg_no);
//         data.profile = "";
//         // data.step = parseInt(data.step) + 1;
//         data.profile_pic = res.data.staff_response.profile_pic;
//         data.id = res.data.staff_response.id;
//         // console.log(data);
//         setStep(parseInt(step) + 1);
//         setSubmitting(false);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const matches = useMediaQuery("(min-width:1323px)");
//   const class_data = useSelector((state) => state.base.class_data.classes);

//   // const get_documents = () => {
//   //     if (state?.id) {
//   //         get_student_docs_api({
//   //             reg_no: state.reg_no
//   //         }).then((res) => {
//   //             console.log(res.data);
//   //             setdoc_arr(res.data.map((item) => {
//   //                 return {
//   //                     ...item,
//   //                     src: BASE_URL + IMG_PREFIX + STU_DOC_IMG_PREFIX + item.doc_file
//   //                 }
//   //             }));
//   //         }).catch((err) => {
//   //             console.log(err);
//   //         })
//   //     }
//   //     else {
//   //         setdoc_arr([]);
//   //     }
//   // }

//   // useEffect(get_documents, []);

//   const update_contacts = (values, setSubmitting) => {
//     staff_contacts_api(values)
//       .then((res) => {
//         setStep(parseInt(step) + 1);
//         setSubmitting(false);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   const update_documents = (values, setSubmitting) => {
//     staff_documents_api(values)
//       .then((res) => {
//         if (res.data.status == "new") {
//           values.documents = [
//             ...new Set(
//               res.data.response.map((item) => {
//                 return {
//                   id: item.id,
//                   src:
//                     BASE_URL +
//                     IMG_PREFIX +
//                     db_name +
//                     "/" +
//                     STAFF_DOC_IMG_PREFIX +
//                     "St" +
//                     values.id +
//                     "/" +
//                     item.doc_file,
//                   type: item.type,
//                 };
//               })
//             ),
//           ];
//         }
//         // OpenNotification('su')
//         setStep(parseInt(step) + 1);
//         setSubmitting(false);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const update_staff_info = (values, setSubmitting) => {
//     staff_info_update_api(values)
//       .then((res) => {
//         setStep(parseInt(step) + 1);
//         setSubmitting(false);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const update_Staff_bank_details = (values, setSubmitting) => {
//     staff_bank_details_api(values)
//       .then((res) => {
//         setStep(parseInt(step) + 1);
//         setSubmitting(false);
//         values.pass_book_img =
//           BASE_URL +
//           IMG_PREFIX +
//           db_name +
//           "/" +
//           STAFF_DOC_IMG_PREFIX +
//           "St" +
//           values.id +
//           "/pass_book.png";
//         values.cancelled_cheque = values.cancelled_cheque
//           ? BASE_URL +
//           IMG_PREFIX +
//           db_name +
//           "/" +
//           STAFF_DOC_IMG_PREFIX +
//           "St" +
//           values.id +
//           "/cancelled_cheque.png"
//           : "";
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const submit_values = (val, setSubmitting) => {
//     if (!val.id && step == 0) {
//       insertData(val, setSubmitting);
//     } else if (step == 0) {
//       update_staff_info(val, setSubmitting);
//     } else if (step == 1) {
//       update_contacts(val, setSubmitting);
//     } else if (step == 2) {
//       update_documents(val, setSubmitting);
//     } else if (step == 3) {
//       update_Staff_bank_details(val, setSubmitting);
//     }
//     // else if (step == 4) {
//     //   setSubmitting(false);

//     //   update_academic_details()
//     //   // update_Staff_bank_details(val, setSubmitting);
//     // }
//   };

//   const change_step = (val, values) => {
//     if (state?.id) {
//       setStep(val);
//       values.step = val;
//     }
//   };

//   // console.log(initialData);

//   // console.log(window.location.origin)
//   const [update_data, setupdate_data] = useState('')

//   return (
//     <div className="w-full" style={{ paddingTop: state?.id ? "14px" : "" }}>
//       <NavHeading heading="STAFF REGISTRATION" />
//       <div
//         style={{ padding: "0px 20px" }}
//         className={state?.id && step != 4 ? "mt-[30px]" : "mt-5"}
//       >
//         <Formik
//           innerRef={ref}
//           initialValues={{
//             ...initialData,
//             step: 0,
//             // documents: doc_arr,
//             tags: initialData?.tags
//               ? initialData.tags.map((value) => ({ label: value, value }))
//               : [],
//           }}
//           validationSchema={validationSchema}
//           onSubmit={(values, { setSubmitting, resetForm }) => {
//             // alert('====>Clicked')
//             if (step <= 5) {
//               const no_pic =
//                 step == 0 && !(values?.id > 0) && values.profile == "";
//               const no_documents = step == 2 && values.documents.length == 0;

//               if (no_documents || no_pic) {
//                 if (step == 2 && values.documents.length == 0) {
//                   OpenNotification("danger", "Select atleast one document");
//                   setSubmitting(false);
//                 }
//                 if (step == 0 && !(values?.id > 0) && values.profile == "") {
//                   OpenNotification("danger", "Select a photo");
//                   setSubmitting(false);
//                 }
//               } else {
//                 setSubmitting(true);
//                 submit_values(values, setSubmitting);
//               }
//             } else {
//               // navigate("/student-reg")
//               setStep(0);
//               setSubmitting(false);
//               setupd_data([]);
//               setrender_flag(!render_flag);
//             }
//             // submit_values(values, () => {setSubmitting(false)}, resetForm);
//           }}
//         >
//           {({ values, touched, errors, isSubmitting, resetForm }) => (
//             <Form style={{ position: "relative" }}>
//               {matches ? (
//                 <Steps
//                   className="px-5 mb-4"
//                   onChange={(index) => change_step(index, values)}
//                   current={step}
//                 >
//                   <Steps.Item title="Personal Details" />
//                   <Steps.Item title="Contact Details" />
//                   <Steps.Item title="Document" />
//                   <Steps.Item title="Banking Details" />
//                   {/* <Steps.Item title={"Academic Details"} /> */}

//                   <Steps.Item title="Preview" />
//                 </Steps>
//               ) : (
//                 <Steps
//                   current={step}
//                   className="mb-4"
//                   onChange={(index) => change_step(index, values)}
//                 >
//                   <Steps.Item title={step == 0 ? "Personal Details" : ""} />
//                   <Steps.Item title={step == 1 ? "Contact Details" : ""} />
//                   <Steps.Item title={step == 2 ? "Document Details" : ""} />
//                   <Steps.Item title={step == 3 ? "Banking Details" : ""} />
//                   {/* <Steps.Item title={step == 4 ? "Academic Details" : ""} /> */}

//                   <Steps.Item title={step == 4 ? "Preview" : ""} />
//                 </Steps>
//               )}

//               {state?.id && step != 4 && (
//                 <div
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "end",
//                     // marginTop: "-20px",
//                     right: "0px",
//                     top: "-30px",
//                     padding: "3px 8px 5px 8px",
//                     fontWeight: "600",
//                     position: "absolute",
//                   }}
//                 >
//                   <div
//                     size="sm"
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       fontWeight: "600",
//                       backgroundColor: "transparent",
//                       // width: "60px"
//                     }}
//                     className="cursor-pointer hover:underline border-none"
//                     onClick={() => {
//                       submit_values(
//                         values,
//                         () => {
//                           navigate("/staff-list");
//                         },
//                         resetForm()
//                       );
//                     }}
//                   >
//                     Save & Exit &nbsp;
//                     <ImExit />
//                   </div>
//                 </div>
//               )}
//               {step == 0 && (
//                 <Personal_Information
//                   setstarting_installment={setstarting_installment}
//                   setmax_installments={setmax_installments}
//                   touched={touched}
//                   errors={errors}
//                   values={values}
//                 />
//               )}
//               {step == 1 && (
//                 <Contact_details
//                   touched={touched}
//                   errors={errors}
//                   values={values}
//                 />
//               )}
//               {step == 2 && (
//                 <Document_details
//                   doc_arr={doc_arr}
//                   setdoc_arr={setdoc_arr}
//                   touched={touched}
//                   errors={errors}
//                   values={values}
//                 />
//               )}
//               {step == 3 && (
//                 <Banking_details
//                   touched={touched}
//                   errors={errors}
//                   values={values}
//                 />
//               )}
//               {step == 4 && (
//                 <Preview
//                   touched={touched}
//                   errors={errors}
//                   values={values}
//                   setstep={setStep}
//                 />
//               )}
//               {/* {step == 4 && (
//                 <div className="mx-4">
//                   <ClassBox update_data={update_data} />
//                 </div>
//               )} */}
//               <StickyFooter
//                 className="w-full  flex items-center justify-end border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
//                 stickyClass="border-t bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
//                 style={{
//                   position: "fixed",
//                   width: "100%",
//                   bottom: "0px",
//                   right: "0px",
//                   zIndex: "1",
//                 }}
//               >
//                 <div className="flex items-center justify-center w-full relative py-2">
//                   <Button
//                     className="ltr:mr-3 rtl:ml-3"
//                     onClick={() => onPrevious(values)}
//                     type="button"
//                     disabled={step == 0}
//                     style={{ marginLeft: "150px" }}
//                   >
//                     Previous
//                   </Button>
//                   {(state?.id > 0 ? step <= 3 : step <= 4) && (
//                     <Button
//                       className="mr-3"
//                       variant="solid"
//                       loading={isSubmitting}
//                       type="submit"
//                       onClick={() => {
//                         if (step == 4) {
//                           // window.location.reload();
//                           setupd_data([]);
//                           setrender_flag(!render_flag);
//                         }
//                       }}
//                     >
//                       {step <= 4 ? "Next" : "Save & New"}
//                     </Button>
//                   )}
//                   {step == 4 && (
//                     <Button
//                       variant="solid"
//                       loading={isSubmitting}
//                       icon={<AiOutlineSave />}
//                       type="submit"
//                       onClick={() => {
//                         navigate("/staff-list");
//                       }}
//                     >
//                       {"Save & Close"}
//                     </Button>
//                   )}
//                   {step < 5 && matches && (
//                     <img
//                       style={{
//                         position: "absolute",
//                         bottom: 0,
//                         right: 0,
//                         height: "220px",
//                         width: "250px",
//                       }}
//                       src={registration_pic}
//                     />
//                   )}
//                 </div>
//               </StickyFooter>
//             </Form>
//           )}
//         </Formik>
//       </div>
//     </div>
//   );
// });

// // Staff_reg_1.defaultProps = {
// //     type: 'edit',
// //     initialData: {
// //         id: '',
// //         staff_type: 1,
// //         department: 1,
// //         name: 'gnfgb',
// //         password: '',
// //         gender: 'male',
// //         doj: '2023-09-09',
// //         dob: '2023-09-09',
// //         blood_group: 'B+',
// //         nationality: 'INDIAN',
// //         adhaar: '',
// //         pan: '',
// //         email: 'sdf@#gmail.com',
// //         religion: 'Hindu',
// //         category: '1',
// //         local_address: '',
// //         permanent_address: '',
// //         local_state: '',
// //         local_city: '',
// //         permanent_state: '',
// //         permanent_city: '',
// //         local_phone: '',
// //         permanent_phone: '',
// //         local_email: '',
// //         permanent_email: '',
// //         profile_pic: '',
// //         father_name: 'sfgfd',
// //         profile: '',
// //         documents: ''
// //     }
// // }

// export default Staff_reg_1;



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
  get_pos_cutomers,
  get_student_docs_api,
  register_student,
  staff_bank_details_api,
  staff_contacts_api,
  staff_documents_api,
  staff_info_update_api,
  staff_registration_api,
  update_academic_details,
  update_student,
} from "services/SchoolService";
import axios from "axios";
import {
  BASE_URL,
  IMG_PREFIX,
  REDIRECT_URL,
  STAFF_DOC_IMG_PREFIX,
  STU_DOC_IMG_PREFIX,
} from "constants/api.constant";
import OpenNotification from "utilities/ToastNotification";
import { useLocation, useNavigate } from "react-router-dom";
import registration_pic from "assets/ui/registration.png";
import { getCovertedDate } from "utilities/Getdate";
import { useSelector } from "react-redux";
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import Banking_details from "./Banking_details";
import { ImExit } from "react-icons/im";
import ClassBox from "./component/ClassBox";

const Staff_reg_1 = forwardRef((props, ref) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data?.db_name;
  const location = useLocation();
  const { state } = location;
  const navigate = useNavigate();
  // console.log(state);
  const [step, setStep] = useState(0);
  const [doc_arr, setdoc_arr] = useState([]);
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
  const prefix_data = getKeyData("px");

  let parsed_prefix_data = {};
  try {
    parsed_prefix_data = typeof prefix_data === 'string' && prefix_data.trim() !== ''
      ? JSON.parse(prefix_data)
      : {};
  } catch (e) {
    console.error("Invalid JSON in prefix_data", e);
    parsed_prefix_data = {};
  }

  const STAFF_PREFIX = get_prefixs(prefix_data, "STAFF_PREFIX") || get_prefixs(parsed_prefix_data, "STAFF_PREFIX");

  const [staff_prefix, setstaff_prefix] = useState({
    start: STAFF_PREFIX?.start || 0,
    digits: STAFF_PREFIX?.digits || 0,
    prefix: STAFF_PREFIX?.prefix || "",
  });


  // const get_staff_prefix_data = () => {
  //     if ((!(state?.id > 0))) {
  //         axios.get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json").then((res) => {
  //             setstaff_prefix({
  //                 start: res.data.staff_prefix?.start || 0,
  //                 digits: res.data.staff_prefix?.digits || 0,
  //                 prefix: res.data.staff_prefix?.prefix || '',
  //             });
  //         }).catch((err) => {
  //             console.log({ err });
  //         })
  //     }
  // };

  // useEffect(get_staff_prefix_data, []);

  const state_step_0_validation =
    state?.id && step == 0
      ? {}
      : step == 0
        ? {
          profile: Yup.string().required("Required"),
        }
        : {};

  const step_0_validation =
    step == 0
      ? {
        staff_type: Yup.number().required("Required"),
        department: Yup.number().required("Required"),
        name: Yup.string().required("Required"),
        gender: Yup.string().required("Required"),
        doj: Yup.string().required("Required"),
        dob: Yup.string().required("Required"),
        blood_group: Yup.string().required("Required"),
        nationality: Yup.string().required("Required"),
        email: Yup.string().required("Required"),
        religion: Yup.string().required("Required"),
        father_name: Yup.string().required("Required"),
      }
      : {};

  const step_3_validation =
    step == 3
      ? {
        acc_num: Yup.string().required(" "),
        beneficiary_name: Yup.string().required(" "),
        ifsc_code: Yup.string().required(" "),
        pass_book_img: Yup.string().required("Required"),
      }
      : {};

  const step_1_validation =
    step == 1
      ? {
        local_address: Yup.string().required(" "),
        local_city: Yup.string().required(" "),
        local_state: Yup.string().required(" "),
        local_phone: Yup.number().required(" "),
        permanent_address: Yup.string().required(" "),
        permanent_city: Yup.string().required(" "),
        permanent_state: Yup.string().required(" "),
        permanent_phone: Yup.number().required(" "),
      }
      : {};

  const validationSchema = Yup.object().shape({
    ...step_0_validation,
    ...step_1_validation,
    ...step_3_validation,
  });

  const { type, initialData, setupd_data, render_flag, setrender_flag } = props;
  const onChange = (nextStep) => {
    if (nextStep <= 0) {
      setStep(0);
    } else if (nextStep >= 3) {
      setStep(3);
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

  const [starting_installment, setstarting_installment] = useState("");
  const [max_installments, setmax_installments] = useState(0);

  const today_date = getCovertedDate(new Date(), "reverse");

  const insertData = (data, setSubmitting) => {
    staff_registration_api({
      ...data,
      step,
      staff_prefix,
    })
      .then((res) => {
        // console.log(res.data.student_response.reg_no);
        data.profile = "";
        // data.step = parseInt(data.step) + 1;
        data.profile_pic = res.data.staff_response.profile_pic;
        data.id = res.data.staff_response.id;
        // console.log(data);
        setStep(parseInt(step) + 1);
        setSubmitting(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const matches = useMediaQuery("(min-width:1323px)");
  const class_data = useSelector((state) => state.base.class_data.classes);

  // const get_documents = () => {
  //     if (state?.id) {
  //         get_student_docs_api({
  //             reg_no: state.reg_no
  //         }).then((res) => {
  //             console.log(res.data);
  //             setdoc_arr(res.data.map((item) => {
  //                 return {
  //                     ...item,
  //                     src: BASE_URL + IMG_PREFIX + STU_DOC_IMG_PREFIX + item.doc_file
  //                 }
  //             }));
  //         }).catch((err) => {
  //             console.log(err);
  //         })
  //     }
  //     else {
  //         setdoc_arr([]);
  //     }
  // }

  // useEffect(get_documents, []);

  const update_contacts = (values, setSubmitting) => {
    staff_contacts_api(values)
      .then((res) => {
        setStep(parseInt(step) + 1);
        setSubmitting(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const update_documents = (values, setSubmitting) => {
    staff_documents_api(values)
      .then((res) => {
        if (res.data.status == "new") {
          values.documents = [
            ...new Set(
              res.data.response.map((item) => {
                return {
                  id: item.id,
                  src:
                    BASE_URL +
                    IMG_PREFIX +
                    db_name +
                    "/" +
                    STAFF_DOC_IMG_PREFIX +
                    "St" +
                    values.id +
                    "/" +
                    item.doc_file,
                  type: item.type,
                };
              })
            ),
          ];
        }
        // OpenNotification('su')
        setStep(parseInt(step) + 1);
        setSubmitting(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const update_staff_info = (values, setSubmitting) => {
    staff_info_update_api(values)
      .then((res) => {
        setStep(parseInt(step) + 1);
        setSubmitting(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const update_Staff_bank_details = (values, setSubmitting) => {
    staff_bank_details_api(values)
      .then((res) => {
        setStep(parseInt(step) + 1);
        setSubmitting(false);
        values.pass_book_img =
          BASE_URL +
          IMG_PREFIX +
          db_name +
          "/" +
          STAFF_DOC_IMG_PREFIX +
          "St" +
          values.id +
          "/pass_book.png";
        values.cancelled_cheque = values.cancelled_cheque
          ? BASE_URL +
          IMG_PREFIX +
          db_name +
          "/" +
          STAFF_DOC_IMG_PREFIX +
          "St" +
          values.id +
          "/cancelled_cheque.png"
          : "";
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const submit_values = (val, setSubmitting) => {
    if (!val.id && step == 0) {
      insertData(val, setSubmitting);
    } else if (step == 0) {
      update_staff_info(val, setSubmitting);
    } else if (step == 1) {
      update_contacts(val, setSubmitting);
    } else if (step == 2) {
      update_documents(val, setSubmitting);
    } else if (step == 3) {
      update_Staff_bank_details(val, setSubmitting);
    }
    else if (step == 4) {
      const params = {
        academic_qualifications: checkboxList?.toString(),
        selected_subjects: selectedSubjects,
        selected_classes: selectedQualifications,
        id: state?.id || val?.id
      }
      update_academic_details(params).then((res) => {
        setStep(parseInt(step) + 1);
        setSubmitting(false);
      }).catch((err) => {
        console.log(err);
      })
    }
  };

  const change_step = (val, values) => {
    if (state?.id) {
      setStep(val);
      values.step = val;
    }
  };

  // console.log(initialData);

  // console.log(window.location.origin)
  const [update_data, setupdate_data] = useState('')
  const [selectedQualifications, setSelectedQualifications] = useState(state?.staff_m_classes?.map((item) => {
    return item?.class_id
  })?.length > 0 ? state?.staff_m_classes?.map((item) => {
    return item?.class_id
  }) : []);
  const [checkboxList, setcheckboxList] = useState(state?.academic_qualifications?.split(',')?.length > 0 ? state?.academic_qualifications?.split(',') : []);
  const [selectedSubjects, setSelectedSubjects] = useState(state?.staff_m_subjects?.map((item) => {
    return item?.subject_id
  })?.length > 0 ? state?.staff_m_subjects?.map((item) => {
    return item?.subject_id
  }) : []);





  return (
    <div className="w-full" style={{ paddingTop: state?.id ? "14px" : "" }}>
      <NavHeading heading="STAFF REGISTRATION" />
      <div
        style={{ padding: "0px 20px" }}
        className={state?.id && step != 4 ? "mt-[30px]" : "mt-5"}
      >
        <Formik
          innerRef={ref}
          initialValues={{
            ...initialData,
            step: 0,
            // documents: doc_arr,
            tags: initialData?.tags
              ? initialData.tags.map((value) => ({ label: value, value }))
              : [],
          }}
          validationSchema={validationSchema}
          onSubmit={(values, { setSubmitting, resetForm }) => {
            // alert('====>Clicked')
            if (step <= 5) {
              const no_pic =
                step == 0 && !(values?.id > 0) && values.profile == "";
              const no_documents = step == 2 && values.documents.length == 0;

              if (no_documents || no_pic) {
                if (step == 2 && values.documents.length == 0) {
                  OpenNotification("danger", "Select atleast one document");
                  setSubmitting(false);
                }
                if (step == 0 && !(values?.id > 0) && values.profile == "") {
                  OpenNotification("danger", "Select a photo");
                  setSubmitting(false);
                }
              } else {
                setSubmitting(true);
                submit_values(values, setSubmitting);
              }
            } else {
              // navigate("/student-reg")
              setStep(0);
              setSubmitting(false);
              setupd_data([]);
              setrender_flag(!render_flag);
            }
            // submit_values(values, () => {setSubmitting(false)}, resetForm);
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
                  <Steps.Item title="Contact Details" />
                  <Steps.Item title="Document" />
                  <Steps.Item title="Banking Details" />
                  <Steps.Item title={"Academic Details"} />

                  <Steps.Item title="Preview" />
                </Steps>
              ) : (
                <Steps
                  current={step}
                  className="mb-4"
                  onChange={(index) => change_step(index, values)}
                >
                  <Steps.Item title={step == 0 ? "Personal Details" : ""} />
                  <Steps.Item title={step == 1 ? "Contact Details" : ""} />
                  <Steps.Item title={step == 2 ? "Document Details" : ""} />
                  <Steps.Item title={step == 3 ? "Banking Details" : ""} />
                  <Steps.Item title={step == 4 ? "Academic Details" : ""} />

                  <Steps.Item title={step == 5 ? "Preview" : ""} />
                </Steps>
              )}

              {state?.id && step != 5 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "end",
                    // marginTop: "-20px",
                    right: "0px",
                    top: "-30px",
                    padding: "3px 8px 5px 8px",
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
                          navigate("/staff-list");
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
                  setstarting_installment={setstarting_installment}
                  setmax_installments={setmax_installments}
                  touched={touched}
                  errors={errors}
                  values={values}
                  staff_id={state?.staff_id}
                />
              )}
              {step == 1 && (
                <Contact_details
                  touched={touched}
                  errors={errors}
                  values={values}
                />
              )}
              {step == 2 && (
                <Document_details
                  doc_arr={doc_arr}
                  setdoc_arr={setdoc_arr}
                  touched={touched}
                  errors={errors}
                  values={values}
                />
              )}
              {step == 3 && (
                <Banking_details
                  touched={touched}
                  errors={errors}
                  values={values}
                />
              )}
              {step == 5 && (
                <Preview
                  touched={touched}
                  errors={errors}
                  values={values}
                  setstep={setStep}
                />
              )}
              {step == 4 && (
                <div className="mx-4">
                  <ClassBox  values={values} setSelectedSubjects={setSelectedSubjects} selectedSubjects={selectedSubjects} checkboxList={checkboxList} setcheckboxList={setcheckboxList} setSelectedQualifications={setSelectedQualifications} selectedQualifications={selectedQualifications} update_data={update_data} />
                </div>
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
                  {(state?.id > 0 ? step <= 4 : step <= 5) && (
                    <Button
                      className="mr-3"
                      variant="solid"
                      loading={isSubmitting}
                      type="submit"
                      onClick={() => {
                        if (step == 5) {
                          // window.location.reload();
                          setupd_data([]);
                          setrender_flag(!render_flag);
                        }
                      }}
                    >
                      {step <= 4 ? "Next" : "Save & New"}
                    </Button>
                  )}
                  {step == 5 && (
                    <Button
                      variant="solid"
                      loading={isSubmitting}
                      icon={<AiOutlineSave />}
                      type="submit"
                      onClick={() => {
                        navigate("/staff-list");
                      }}
                    >
                      {"Save & Close"}
                    </Button>
                  )}
                  {step < 5 && matches && (
                    <img
                      style={{
                        position: "absolute",
                        bottom: 0,
                        right: 0,
                        height: "220px",
                        width: "250px",
                      }}
                      src={registration_pic}
                    />
                  )}
                </div>
              </StickyFooter>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
});

// Staff_reg_1.defaultProps = {
//     type: 'edit',
//     initialData: {
//         id: '',
//         staff_type: 1,
//         department: 1,
//         name: 'gnfgb',
//         password: '',
//         gender: 'male',
//         doj: '2023-09-09',
//         dob: '2023-09-09',
//         blood_group: 'B+',
//         nationality: 'INDIAN',
//         adhaar: '',
//         pan: '',
//         email: 'sdf@#gmail.com',
//         religion: 'Hindu',
//         category: '1',
//         local_address: '',
//         permanent_address: '',
//         local_state: '',
//         local_city: '',
//         permanent_state: '',
//         permanent_city: '',
//         local_phone: '',
//         permanent_phone: '',
//         local_email: '',
//         permanent_email: '',
//         profile_pic: '',
//         father_name: 'sfgfd',
//         profile: '',
//         documents: ''
//     }
// }

export default Staff_reg_1;
