// import React, { useEffect, useState } from 'react'
// import { Input, Button, Checkbox, FormItem, FormContainer, Select, Avatar, Upload, Radio, Table, Dialog } from 'components/ui'
// import { HiOutlinePlus, HiMinus, HiCheckCircle, HiEye } from 'react-icons/hi'
// import { Field, Form, Formik } from 'formik'
// import { formLabelStyle } from './style'
// import { onFileUpload } from 'utilities/Form_files'
// import { BASE_URL, IMG_PREFIX, STAFF_DOC_IMG_PREFIX, STU_IMG_PREFIX } from 'constants/api.constant'
// import { get_classes, get_count_installment_no_api, get_first_installment_month_api } from 'services/SchoolService'
// import { useDispatch, useSelector } from 'react-redux'
// import { setClasses } from 'store/base/classSlice'
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
// import CryptoJS from 'crypto-js';
// import Image_Form from 'views/School/School_registration/Components/Basic_Info_Form/Image_Form'
// import { CleanNumText, Clean_alphanumericFormat } from 'utilities/remove_special_chars'

// const Banking_details = (props) => {

//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
//     const db_name = parsed_user_data?.db_name;
//     const dispatch = useDispatch();
//     const { touched, errors, values } = props;
//     // console.log(touched);


//     // const onFileUpload = file => {
//     //     setAvatarImg(URL.createObjectURL(file[0]))
//     // }

//     const beforeUpload = (files,) => {
//         let valid = true

//         const allowedFileType = ['image/jpeg', 'image/png']

//         for (let file of files) {
//             if (!allowedFileType.includes(file.type)) {
//                 valid = 'Please upload a .jpeg or .png file!'
//             }
//         }

//         return valid
//     }



//     useEffect(() => {
//         values.section_id = values.id ? values.section_id : 0;
//         if (values.class_id > 0) {
//             // console.log();
//             const section_data = class_data.filter((item) => {
//                 return item.id == values.class_id;
//             }).map((item) => {
//                 return item.class_sections_tables.map((item) => {
//                     return {
//                         label: item.section,
//                         value: item.id
//                     }
//                 });
//             })[0]
//             console.log(section_data);
//             // setsection_list(section_data)
//         }
//     }, [values.class_id])

//     const class_data = useSelector((state) => state.base.class_data.classes)
//     // console.log(class_data);



//     function loadAlternativeImage() {
//         var img = document.getElementById('avatar_img');
//         console.log(img);
//         // img.src = 'alternative-image.jpg'; // Replace with the path to your alternative image
//         // img.alt = 'Alternative Image'; // Set an alt text for the alternative image
//     };

//     const teaching_department_options = [
//         {
//             label: 'Homeroom teacher',
//             value: 1
//         },
//         {
//             label: 'Sports Coach',
//             value: 2
//         },
//         {
//             label: 'Head of department',
//             value: 3
//         },
//     ]

//     const non_teaching_department_options = [
//         {
//             label: 'Driver',
//             value: 4
//         },
//         {
//             label: 'Conductor',
//             value: 5
//         },
//         {
//             label: 'Security',
//             value: 6
//         }
//     ]

//     const doc_options = [
//         {
//             label: 'Pass book',
//             value: 1
//         },
//         {
//             label: 'Document 2',
//             value: 2
//         }
//     ]

//     const department_options = values?.staff_type == 1 ? teaching_department_options : non_teaching_department_options;

//     return (
//         <>
//             <FormContainer className="grid grid-cols-2 mb-0 ">
//                 <div className="col-span-2">
//                     <FormContainer >
//                         <fieldset className='mb-4' style={{
//                             border: "1px solid #D8D8D8", position: "relative",
//                             backgroundColor: "#fff", padding: "10px 20px 5px 20px",
//                             borderRadius: "5px"
//                         }}>
//                             <legend style={{ backgroundColor: "#fff", padding: "2px 6px", borderRadius: "4px", border: "1px solid #D8D8D8" }}>
//                                 <span>Fill as per your bank account details</span>
//                             </legend>
//                             <FormContainer
//                                 className="grid grid-cols-2  gap-4  mb-0">
//                                 <FormContainer className="grid grid-cols-2  gap-4">
//                                     <FormContainer className="col-span-2 grid grid-cols-2 gap-4">
//                                         <FormItem
//                                             className="mx-1"
//                                             label="Beneficiary's Name"
//                                             style={{ ...formLabelStyle }}
//                                             errorFontSize="13px"
//                                             invalid={errors.beneficiary_name && touched.beneficiary_name}
//                                             errorMessage={errors.beneficiary_name}
//                                         >
//                                             <Field type="text" autoComplete="off" name="beneficiary_name" placeholder="Name" component={Input} />

//                                         </FormItem>
//                                         <FormItem
//                                             className="mx-1"
//                                             label="Bank Name"
//                                             style={{ ...formLabelStyle }}
//                                             errorFontSize="13px"
//                                             invalid={errors.bank_name && touched.bank_name}
//                                             errorMessage={errors.bank_name}
//                                         >
//                                             <Field type="text" autoComplete="off" name="bank_name" placeholder="Name" component={Input} />

//                                         </FormItem>
//                                     </FormContainer>
//                                     <div className="col-span-2" style={{ marginTop: "-30px" }}>
//                                         <FormContainer
//                                             className="grid grid-cols-2 col-span-2  gap-2  mb-0">
//                                             <FormItem
//                                                 className="mx-1"
//                                                 label={'IFSC Code'}
//                                                 style={formLabelStyle}
//                                                 errorFontSize="13px"
//                                                 invalid={errors.ifsc_code && touched.ifsc_code}
//                                                 errorMessage={errors.ifsc_code}
//                                             >
//                                                 <Field name="ifsc_code" placeholder="IFSC Code" >
//                                                     {({ field, form }) => (
//                                                         <Input
//                                                             type="text"
//                                                             autoComplete="off"
//                                                             placeholder="IFSC Code"
//                                                             form={form}
//                                                             field={field}
//                                                             // maxLength="10"
//                                                             value={field.value}
//                                                             onChange={(e) => {
//                                                                 form.setFieldValue(field.name,
//                                                                     Clean_alphanumericFormat(e.target.value, 11)
//                                                                 )
//                                                             }}
//                                                         />
//                                                     )}
//                                                 </Field>
//                                             </FormItem>
//                                             <FormItem
//                                                 className="mx-1"
//                                                 asterisk
//                                                 label="Account No."
//                                                 invalid={errors.acc_num && touched.acc_num}
//                                                 errorMessage={errors.acc_num}
//                                                 style={formLabelStyle}
//                                             >
//                                                 <Field name="acc_num" placeholder="Account No." >
//                                                 {({ field, form }) => (
//                                                     <Input
//                                                         type="text"
//                                                         autoComplete="off"
//                                                         placeholder="Account No."
//                                                         // maxLength="10"
//                                                         value={field.value}
//                                                         onChange={(e) => {
//                                                             form.setFieldValue(field.name,
//                                                                 CleanNumText(e.target.value, 16)
//                                                             )
//                                                         }}
//                                                     />
//                                                 )}
//                                                 </Field>
//                                             </FormItem>
//                                         </FormContainer>
//                                     </div>

//                                 </FormContainer>
//                                 <div className="grid grid-cols-3 mb-0 " style={{ marginTop: "-12px" }}>
//                                     <FormContainer className="grid grid-cols-2 col-span-2 mb-0 " >
//                                         <FormItem label='Pass Book'
//                                             invalid={errors.pass_book_img && touched.pass_book_img}
//                                             errorMessage={errors.pass_book_img}
//                                         >
//                                             <Field name="pass_book_img">
//                                                 {({ field, form }) => {
//                                                     return (
//                                                         <>
//                                                             <Upload
//                                                                 className="cursor-pointer"
//                                                                 onChange={(files) => onFileUpload(form, field, files)}
//                                                                 showList={false}
//                                                                 accept="image/*"
//                                                                 uploadLimit={1}
//                                                                 // beforeUpload={beforeUpload}
//                                                             >
//                                                                 <div className="group relative">
//                                                                     <Avatar
//                                                                         className="w-[200px] h-[120px]"
//                                                                         id="avatar_img"
//                                                                         onerror={loadAlternativeImage}
//                                                                         src={field.value}
//                                                                         icon={<HiOutlinePlus />} />

//                                                                 </div>

//                                                             </Upload>

//                                                         </>
//                                                     )
//                                                 }}
//                                             </Field>
//                                         </FormItem>
//                                         <FormItem label='Cancelled_cheque' className="ml-3">
//                                             <Field name="cancelled_cheque">
//                                                 {({ field, form }) => {
//                                                     return (
//                                                         <Upload
//                                                             className="cursor-pointer"
//                                                             onChange={(files) => onFileUpload(form, field, files)}
//                                                             showList={false}
//                                                             accept="image/*"
//                                                             uploadLimit={1}
//                                                             // beforeUpload={beforeUpload}
//                                                         >
//                                                             <div className="group relative">
//                                                                 <Avatar className="w-[200px] h-[120px]"
//                                                                     id="avatar_img"
//                                                                     onerror={loadAlternativeImage}
//                                                                     src={field.value}
//                                                                     icon={<HiOutlinePlus />} />
//                                                                 {/*{
//                                                                     field.value &&
//                                                                     <div className="absolute inset-2 bg-gray-900/[.7] group-hover:flex hidden text-xl items-center justify-center">
//                                                                         <span
//                                                                             onClick={() => {
//                                                                                 setselectedImg({
//                                                                                     label: 'Cancelled cheque',
//                                                                                     src: field.value
//                                                                                 });
//                                                                                 setisOpen(true)
//                                                                             }}
//                                                                             className="text-gray-100 hover:text-gray-300 cursor-pointer p-1.5"
//                                                                         >
//                                                                             <HiEye />
//                                                                         </span>
//                                                                     </div>
//                                                                 }*/}
//                                                             </div>

//                                                             {/*src={(values.profile == '-' && values._id != 0) ? BASE_URL + IMG_PREFIX +db_name+"/"+ STU_IMG_PREFIX + values.profile_pic + "?timestamp=" + Date.now() : avatarImg} icon={<HiOutlinePlus />} />*/}
//                                                         </Upload>
//                                                     )
//                                                 }}
//                                             </Field>
//                                         </FormItem>
//                                     </FormContainer>
//                                 </div>
//                                 {/*<FormItem
//                                     className="mx-1"
//                                     asterisk
//                                     label="Bank Document"
//                                     invalid={errors.doc_type && touched.doc_type}
//                                     errorMessage={errors.doc_type}
//                                     style={formLabelStyle}
//                                     errorFontSize="13px"
//                                 >
//                                     <Field name="doc_type">
//                                         {({ field, form }) => (
//                                             <Select
//                                                 options={doc_options}
//                                                 value={field.value ? doc_options[field.value - 1] : ""}
//                                                 onChange={(e) => {
//                                                     form.setFieldValue(field.name, e.value)
//                                                 }}
//                                             />
//                                         )
//                                         }
//                                     </Field>
//                                     </FormItem>*/}
//                             </FormContainer>


//                         </fieldset>


//                     </FormContainer>
//                 </div>
//             </FormContainer>
//         </>
//     )
// }

// export default Banking_details;
















import React, { useEffect, useState } from "react";
import {
  Input,
  Button,
  Checkbox,
  FormItem,
  FormContainer,
  Select,
  Avatar,
  Upload,
  Radio,
  Table,
  Dialog,
} from "components/ui";
import { HiOutlinePlus, HiMinus, HiCheckCircle, HiEye } from "react-icons/hi";
import { Field, Form, Formik } from "formik";
import { formLabelStyle } from "./style";
import { onFileUpload } from "utilities/Form_files";
import {
  BASE_URL,
  IMG_PREFIX,
  STAFF_DOC_IMG_PREFIX,
  STU_IMG_PREFIX,
} from "constants/api.constant";
import {
  get_classes,
  get_count_installment_no_api,
  get_first_installment_month_api,
} from "services/SchoolService";
import { useDispatch, useSelector } from "react-redux";
import { setClasses } from "store/base/classSlice";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";
import {
  CleanNumText,
  Clean_alphanumericFormat,
} from "utilities/remove_special_chars";
import useMediaQuery from "@mui/material/useMediaQuery";

const Banking_details = (props) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
        CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      )
    : {};
  const db_name = parsed_user_data?.db_name;
  const dispatch = useDispatch();
  const matches = useMediaQuery("(min-width:1120px)");
  const { touched, errors, values } = props;
  // console.log(touched);

  // const onFileUpload = file => {
  //     setAvatarImg(URL.createObjectURL(file[0]))
  // }

  const beforeUpload = (files) => {
    let valid = true;

    const allowedFileType = ["image/jpeg", "image/png"];

    for (let file of files) {
      if (!allowedFileType.includes(file.type)) {
        valid = "Please upload a .jpeg or .png file!";
      }
    }

    return valid;
  };

  useEffect(() => {
    values.section_id = values.id ? values.section_id : 0;
    if (values.class_id > 0) {
      // console.log();
      const section_data = class_data
        .filter((item) => {
          return item.id == values.class_id;
        })
        .map((item) => {
          return item.class_sections_tables.map((item) => {
            return {
              label: item.section,
              value: item.id,
            };
          });
        })[0];
      console.log(section_data);
      // setsection_list(section_data)
    }
  }, [values.class_id]);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  function loadAlternativeImage() {
    var img = document.getElementById("avatar_img");
    console.log(img);
    // img.src = 'alternative-image.jpg'; // Replace with the path to your alternative image
    // img.alt = 'Alternative Image'; // Set an alt text for the alternative image
  }

  const teaching_department_options = [
    {
      label: "Homeroom teacher",
      value: 1,
    },
    {
      label: "Sports Coach",
      value: 2,
    },
    {
      label: "Head of department",
      value: 3,
    },
  ];

  const non_teaching_department_options = [
    {
      label: "Driver",
      value: 4,
    },
    {
      label: "Conductor",
      value: 5,
    },
    {
      label: "Security",
      value: 6,
    },
  ];

  const doc_options = [
    {
      label: "Pass book",
      value: 1,
    },
    {
      label: "Document 2",
      value: 2,
    },
  ];

  const department_options =
    values?.staff_type == 1
      ? teaching_department_options
      : non_teaching_department_options;

  return (
    <>
      <FormContainer className="grid grid-cols-2 mb-0 ">
        <div className="col-span-2">
          <FormContainer>
            <fieldset
              className="mb-4"
              style={{
                border: "1px solid #D8D8D8",
                position: "relative",
                backgroundColor: "#fff",
                padding: "10px 20px 5px 20px",
                borderRadius: "5px",
              }}
            >
              <legend
                style={{
                  backgroundColor: "#fff",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  border: "1px solid #D8D8D8",
                }}
              >
                <span>Fill as per your bank account details</span>
              </legend>
              <FormContainer className="grid grid-cols-2  gap-4  mb-0">
                <FormContainer className="grid grid-cols-2  gap-4">
                  <FormContainer className="col-span-2 grid grid-cols-2 gap-4">
                    <FormItem
                      className="mx-1"
                      label="Beneficiary's Name"
                      style={{ ...formLabelStyle }}
                      errorFontSize="13px"
                      invalid={
                        errors.beneficiary_name && touched.beneficiary_name
                      }
                      errorMessage={errors.beneficiary_name}
                    >
                      <Field
                        type="text"
                        autoComplete="off"
                        name="beneficiary_name"
                        placeholder="Name"
                        component={Input}
                      />
                    </FormItem>
                    <FormItem
                      className="mx-1"
                      label="Bank Name"
                      style={{ ...formLabelStyle }}
                      errorFontSize="13px"
                      invalid={errors.bank_name && touched.bank_name}
                      errorMessage={errors.bank_name}
                    >
                      <Field
                        type="text"
                        autoComplete="off"
                        name="bank_name"
                        placeholder="Name"
                        component={Input}
                      />
                    </FormItem>
                  </FormContainer>
                  <div className="col-span-2" style={{ marginTop: "-30px" }}>
                    <FormContainer className="grid grid-cols-2 col-span-2  gap-2  mb-0">
                      <FormItem
                        className="mx-1"
                        label={"IFSC Code"}
                        style={formLabelStyle}
                        errorFontSize="13px"
                        invalid={errors.ifsc_code && touched.ifsc_code}
                        errorMessage={errors.ifsc_code}
                      >
                        <Field name="ifsc_code" placeholder="IFSC Code">
                          {({ field, form }) => (
                            <Input
                              type="text"
                              autoComplete="off"
                              placeholder="IFSC Code"
                              form={form}
                              field={field}
                              // maxLength="10"
                              value={field.value}
                              onChange={(e) => {
                                form.setFieldValue(
                                  field.name,
                                  Clean_alphanumericFormat(e.target.value, 11)
                                );
                              }}
                            />
                          )}
                        </Field>
                      </FormItem>
                      <FormItem
                        className="mx-1"
                        asterisk
                        label="Account No."
                        invalid={errors.acc_num && touched.acc_num}
                        errorMessage={errors.acc_num}
                        style={formLabelStyle}
                      >
                        <Field name="acc_num" placeholder="Account No.">
                          {({ field, form }) => (
                            <Input
                              type="text"
                              autoComplete="off"
                              placeholder="Account No."
                              // maxLength="10"
                              value={field.value}
                              onChange={(e) => {
                                form.setFieldValue(
                                  field.name,
                                  CleanNumText(e.target.value, 16)
                                );
                              }}
                            />
                          )}
                        </Field>
                      </FormItem>
                    </FormContainer>
                  </div>
                </FormContainer>
                <div
                  className="grid grid-cols-3 mb-0 "
                  style={{ marginTop: "-12px" }}
                >
                  <FormContainer
                    className={`${
                      matches
                        ? "grid-cols-3 col-span-3"
                        : "grid-cols-2 col-span-3"
                    } grid gap-3 mb-0"`}
                  >
                    <FormItem
                      label="Pass Book"
                      invalid={errors.pass_book_img && touched.pass_book_img}
                      errorMessage={errors.pass_book_img}
                    >
                      <Field name="pass_book_img">
                        {({ field, form }) => {
                          return (
                            <>
                              <Upload
                                className="cursor-pointer w-full"
                                onChange={(files) =>
                                  onFileUpload(form, field, files)
                                }
                                showList={false}
                                accept="image/*"
                                uploadLimit={1}
                                // beforeUpload={beforeUpload}
                              >
                                <div className="group relative w-full">
                                  <Avatar
                                    className="max-w-[200px] w-full h-[120px]"
                                    id="avatar_img"
                                    onerror={loadAlternativeImage}
                                    src={field.value}
                                    icon={<HiOutlinePlus />}
                                  />
                                </div>
                              </Upload>
                            </>
                          );
                        }}
                      </Field>
                    </FormItem>
                    <FormItem label="Cancelled_cheque">
                      <Field name="cancelled_cheque">
                        {({ field, form }) => {
                          return (
                            <Upload
                              className="cursor-pointer w-full"
                              onChange={(files) =>
                                onFileUpload(form, field, files)
                              }
                              showList={false}
                              accept="image/*"
                              uploadLimit={1}
                              // beforeUpload={beforeUpload}
                            >
                              <div className="group relative w-full">
                                <Avatar
                                  className="max-w-[200px] w-full h-[120px]"
                                  id="avatar_img"
                                  onerror={loadAlternativeImage}
                                  src={field.value}
                                  icon={<HiOutlinePlus />}
                                />
                                {/*{
                                                                    field.value &&
                                                                    <div className="absolute inset-2 bg-gray-900/[.7] group-hover:flex hidden text-xl items-center justify-center">
                                                                        <span
                                                                            onClick={() => {
                                                                                setselectedImg({
                                                                                    label: 'Cancelled cheque',
                                                                                    src: field.value
                                                                                });
                                                                                setisOpen(true)
                                                                            }}
                                                                            className="text-gray-100 hover:text-gray-300 cursor-pointer p-1.5"
                                                                        >
                                                                            <HiEye />
                                                                        </span>
                                                                    </div>
                                                                }*/}
                              </div>

                              {/*src={(values.profile == '-' && values._id != 0) ? BASE_URL + IMG_PREFIX +db_name+"/"+ STU_IMG_PREFIX + values.profile_pic + "?timestamp=" + Date.now() : avatarImg} icon={<HiOutlinePlus />} />*/}
                            </Upload>
                          );
                        }}
                      </Field>
                    </FormItem>
                  </FormContainer>
                </div>
                {/*<FormItem
                                    className="mx-1"
                                    asterisk
                                    label="Bank Document"
                                    invalid={errors.doc_type && touched.doc_type}
                                    errorMessage={errors.doc_type}
                                    style={formLabelStyle}
                                    errorFontSize="13px"
                                >
                                    <Field name="doc_type">
                                        {({ field, form }) => (
                                            <Select
                                                options={doc_options}
                                                value={field.value ? doc_options[field.value - 1] : ""}
                                                onChange={(e) => {
                                                    form.setFieldValue(field.name, e.value)
                                                }}
                                            />
                                        )
                                        }
                                    </Field>
                                    </FormItem>*/}
              </FormContainer>
            </fieldset>
          </FormContainer>
        </div>
      </FormContainer>
    </>
  );
};

export default Banking_details;
