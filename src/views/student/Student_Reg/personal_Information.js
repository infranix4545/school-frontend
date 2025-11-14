// import React, { useEffect, useState } from "react";
// import {
//   Input,
//   Button,
//   Checkbox,
//   FormItem,
//   FormContainer,
//   Select,
//   Avatar,
//   Upload,
//   Radio,
//   Table,
// } from "components/ui";
// import { HiOutlinePlus, HiMinus } from "react-icons/hi";
// import { Field, Form, Formik } from "formik";
// import { formLabelStyle } from "./style";
// import { onFileUpload } from "utilities/Form_files";
// import { BASE_URL, IMG_PREFIX, STU_IMG_PREFIX } from "constants/api.constant";
// import {
//   get_classes,
//   get_count_installment_no_api,
//   get_first_installment_month_api,
//   get_prospectus_api,
//   get_prospectus_details_api,
// } from "services/SchoolService";
// import { useDispatch, useSelector } from "react-redux";
// import { setClasses } from "store/base/classSlice";
// import {
//   CleanNumText,
//   Clean_alphabetFormat_withdots,
// } from "utilities/remove_special_chars";
// import OpenNotification from "utilities/ToastNotification";

// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import { get_st_img_name } from "utilities/getst_img_name";
// import { resize_and_store } from "utilities/Compress_img";
// import Img_cropper from "utilities/Img_cropper";
// import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";
// import { CheckBox } from "@mui/icons-material";
// const Personal_Information = (props) => {
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data.db_name;
//   const dispatch = useDispatch();
//   const {
//     touched,
//     errors,
//     values,
//     setmax_installments,
//     setstarting_installment,
//     house_options,
//     setprosp_flag,
//     setprosp_id
//   } = props;
//   const [avatarImg, setAvatarImg] = useState(null);
//   const [section_list, setsection_list] = useState([]);
//   const [cropped_img_height, setcropped_img_height] = useState("");
//   const [cropped_img_width, setcropped_img_width] = useState("");
//   const [crop_ratio, setcrop_ratio] = useState(0 / 0);
//   const [crop_func, setcrop_func] = useState(() => () => { });
//   const [selected_img, setselected_img] = useState("");
//   const [isOpen, setisOpen] = useState(false);

//   const get_pros_students = (form_id, field, form) => {
//     get_prospectus_details_api({ form_id })
//       .then((res) => {
//         if (res.data.length > 0) {
//           const res_data = res.data[0];
//           form.setFieldValue("name", res_data?.name);
//           form.setFieldValue("gender", res_data?.gender);
//           form.setFieldValue("father_name", res_data?.father_name);
//           form.setFieldValue("father_phone", res_data?.father_phone);
//           if (res_data?.dob) {
//             form.setFieldValue("dob", res_data?.dob.slice(0, 10));
//           }
//           setprosp_id(res_data?.id)
//           setprosp_flag(true)
//           get_installment_count(
//             { label: res_data?.class_name, value: res_data?.class_id },
//             values,
//             form,
//             field
//           );
//         } else {
//           OpenNotification("danger", "Invalid form number!");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const cat_options = [
//     { label: "Select", value: "" },
//     { label: "OBC", value: "OBC" },
//     { label: "SC", value: "SC" },
//     { label: "General", value: "General" },
//     { label: "ST", value: "ST" },
//     { label: "EWS", value: "EWS" },
//   ];

//   const religion_options = [
//     { label: "Select", value: "" },
//     { label: "Hindu", value: "Hindu" },
//     { label: "Islam", value: "Islam" },
//     { label: "Christian", value: "Christian" },
//     { label: "Sikh", value: "Sikh" },
//     { label: "Jain", value: "Jain" },
//     { label: "Budhism", value: "Budhism" },
//     { label: "Other", value: "Other" },
//   ];

//   const blood_g_options = [
//     { label: "Select", value: "" },
//     { label: "O-", value: "O-" },
//     { label: "O+", value: "O+" },
//     { label: "A-", value: "A-" },
//     { label: "A+", value: "A+" },
//     { label: "B-", value: "B-" },
//     { label: "B+", value: "B+" },
//     { label: "AB-", value: "AB-" },
//     { label: "AB+", value: "AB+" },
//   ];

//   // const [state, setstate] = useState(initialState)

//   const get_installment_count = (e, values, form, field) => {

//     if (e.fee_installment ? e.fee_installment == 1 : true) {
//       get_count_installment_no_api({ class_id: e.value })
//         .then((result) => {
//           if (result.data.count > 0) {
//             setmax_installments(result.data.count);
//             setstarting_installment(result.data.rows[0].deposit_month);
//             form.setFieldValue("class_id", e.value);
//             form.setFieldValue("class_name", e.label);
//             form.setFieldValue("section_id", "");
//           } else {
//             OpenNotification("danger", "This class has no fee installments!");
//           }
//         })
//         .catch((err) => {
//           console.log(err);
//         });
//     } else {
//       OpenNotification("danger", "This class has no fee installments!");
//     }
//   };

//   useEffect(() => {
//     values.section_id = values.reg_no ? values.section_id : 0;
//     values.section_name = values.reg_no ? values.section_name : 0;
//     if (values.class_id > 0) {
//       const section_data = class_data
//         .filter((item) => {
//           return item.id == values.class_id;
//         })
//         .map((item) => {
//           return item.class_sections_tables.map((item) => {
//             return {
//               label: item.section,
//               value: item.id,
//             };
//           });
//         })[0];
//       setsection_list(section_data);
//     }
//   }, [values.class_id]);

//   const class_data = useSelector((state) => state.base.class_data.classes);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//       fee_installment: item.fee_installment,
//     };
//   });

//   function loadAlternativeImage() {
//     var img = document.getElementById("avatar_img");
//     console.log(img);
//   }
//   const options = [
//     { value: 0, label: "General" },
//     { value: 1, label: "Management" },
//     { value: 2, label: "RTE" },
//   ];
//   return (
//     <FormContainer className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 mb-0 ">
//       <div className="col-span-2">
//         <FormContainer>
//           <fieldset
//             className="mb-4"
//             style={{
//               border: "1px solid #D8D8D8",
//               position: "relative",
//               backgroundColor: "#fff",
//               padding: "10px 20px 5px 20px",
//               borderRadius: "5px",
//             }}
//           >
//             <legend
//               style={{
//                 backgroundColor: "#fff",
//                 padding: "2px 6px",
//                 borderRadius: "4px",
//                 border: "1px solid #D8D8D8",
//               }}
//             >
//               <span>Basic Info</span>
//             </legend>
//             <FormContainer className="grid grid-cols-2  gap-4  mb-0">
//               <FormContainer className="grid grid-cols-2  gap-2  mb-0">
//                 <div className="col-span-1">
//                   <FormItem
//                     className="mx-1"
//                     label=""
//                     style={{ ...formLabelStyle, marginTop: "-4px" }}
//                     errorFontSize="13px"
//                     invalid={errors.student_type && touched.student_type}
//                     errorMessage={errors.student_type}
//                   >
//                     <Field name="student_type">
//                       {({ field, form }) => (
//                         <fieldset
//                           style={{
//                             border: "1px dashed rgb(209 213 219)",
//                             position: "relative",
//                             backgroundColor: "#fff",
//                             padding: "1px 20px 4px 20px",
//                             borderRadius: "5px",
//                           }}
//                         >
//                           <legend style={{ padding: "2px 6px" }}>
//                             <span>Student Type</span>
//                           </legend>
//                           <div
//                             className="my-1"
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               justifyContent: "space-between",
//                             }}
//                           >
//                             <Radio.Group
//                               value={field.value}
//                               onChange={(e) => {
//                                 form.setFieldValue(field.name, e);
//                               }}
//                               style={{ marginRight: "20px" }}
//                             >
//                               <Radio value={1}>New</Radio>
//                               <Radio value={2}>Old</Radio>
//                             </Radio.Group>
//                           </div>
//                         </fieldset>
//                       )}
//                     </Field>
//                   </FormItem>
//                 </div>
//                 <div className="col-span-1">
//                   <FormItem
//                     invalid={errors.select_type && touched.select_type}
//                     errorMessage={errors.select_type}
//                   >
//                     <Field name="select_type">
//                       {({ field, form }) => (
//                         <Select
//                           className="mt-5 ml-2"
//                           field={field}
//                           form={form}
//                           options={options}
//                           value={options.filter(
//                             (option) => option.value === values.select_type
//                           )}
//                           onChange={(option) =>
//                             form.setFieldValue(field.name, option?.value)
//                           }
//                         />
//                       )}
//                     </Field>
//                   </FormItem>
//                 </div>
//               </FormContainer>
//               <FormContainer className="grid grid-cols-2  gap-2  mb-0">
//                 {values.student_type == 1 && (
//                   <FormItem
//                     className="mx-1"
//                     label={"Form No/Scholar No"}
//                     style={formLabelStyle}
//                     errorFontSize="13px"
//                   >
//                     <div
//                       style={{
//                         display: "flex",
//                         border: "1px solid rgb(209 213 219)", // Border to make them appear merged
//                         borderRadius: "5px", // Same border radius for both inputs
//                         overflow: "hidden", // Ensure that the border radius is applied correctly
//                       }}
//                     >
//                       <Field name="form_no" style={{ flex: 1 }}>
//                         {({ field, form }) => (
//                           <Input
//                             type="text"
//                             autoComplete="off"
//                             placeholder="Form Number"
//                             value={field.value}
//                             onKeyPress={(event) => {
//                               if (
//                                 event.charCode == 13 &&
//                                 values.student_type != 2
//                               ) {
//                                 get_pros_students(field.value, field, form);
//                                 return true;
//                               } else {
//                                 return false;
//                               }
//                             }}
//                             onChange={(e) => {
//                               form.setFieldValue(field.name, e.target.value);
//                             }}
//                             style={{
//                               border: "none", // Remove border from individual inputs
//                               borderRadius: "0", // Remove border-radius from individual inputs
//                               padding: "8px", // Adjust padding as needed
//                               flex: 1,
//                             }}
//                           />
//                         )}
//                       </Field>

//                       <Field name="scholar_no" style={{ flex: 1 }}>
//                         {({ field, form }) => (
//                           <Input
//                             type="text"
//                             autoComplete="off"
//                             placeholder="Scholar Number"
//                             value={field.value}
//                             onKeyPress={(event) => {
//                               if (
//                                 event.charCode == 13 &&
//                                 values.student_type != 2
//                               ) {
//                                 console.log("Enter key is pressed");
//                                 get_pros_students(field.value, field, form);
//                                 return true;
//                               } else {
//                                 return false;
//                               }
//                             }}
//                             onChange={(e) => {
//                               form.setFieldValue(field.name, e.target.value);
//                             }}
//                             style={{
//                               border: "none", // Remove border from individual inputs
//                               borderLeft: "1px solid rgb(209 213 219)", // Add left border for the second input
//                               borderRadius: "0", // Remove border-radius from individual inputs
//                               padding: "8px", // Adjust padding as needed
//                               flex: 1,
//                             }}
//                           />
//                         )}
//                       </Field>
//                     </div>
//                   </FormItem>
//                 )}
//                 {values.student_type == 2 && (
//                   <FormItem
//                     className="mx-1"
//                     label={values.student_type == 2 ? "Scholar No" : "Form No"}
//                     style={formLabelStyle}
//                     errorFontSize="13px"
//                   >
//                     <Field
//                       name={values.student_type == 2 ? "scholar_no" : "form_no"}
//                     >
//                       {({ field, form }) => (
//                         <Input
//                           type="text"
//                           autoComplete="off"
//                           placeholder={
//                             values.student_type == 2
//                               ? "Scholar Number"
//                               : "Form Number"
//                           }
//                           value={field.value}
//                           onKeyPress={(event) => {
//                             if (
//                               event.charCode == 13 &&
//                               values.student_type != 2
//                             ) {
//                               console.log("Enter key is pressed");
//                               // get_student_fee_func(reg_no);
//                               get_pros_students(field.value, field, form);
//                               return true;
//                             } else {
//                               return false;
//                             }
//                           }}
//                           onChange={(e) => {
//                             form.setFieldValue(field.name, e.target.value);
//                           }}
//                         />
//                       )}
//                     </Field>
//                   </FormItem>
//                 )}
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Date Of Admission"
//                   invalid={errors.doa && touched.doa}
//                   errorMessage={errors.doa}
//                   style={formLabelStyle}
//                 >
//                   <Field
//                     type="date"
//                     autoComplete="off"
//                     name="doa"
//                     placeholder="Date Of Admission"
//                     component={Input}
//                   />
//                 </FormItem>
//               </FormContainer>
//             </FormContainer>

//             <FormContainer className="grid grid-cols-2  gap-4">
//               <FormItem
//                 className="mx-1"
//                 asterisk
//                 label="Name"
//                 invalid={errors.name && touched.name}
//                 errorMessage={errors.name}
//                 style={formLabelStyle}
//                 errorFontSize="13px"
//               >
//                 <Field name="name">
//                   {({ field, form }) => {
//                     return (
//                       <Input
//                         autoComplete="off"
//                         field={field}
//                         form={form}
//                         placeholder="Enter Name"
//                         value={field.value}
//                         onChange={(e) => {
//                           form.setFieldValue(
//                             field.name,
//                             Clean_alphabetFormat_withdots(e.target.value)
//                           );
//                         }}
//                       />
//                     );
//                   }}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Class"
//                   invalid={errors.class_id && touched.class_id}
//                   errorMessage={errors.class_id}
//                   style={formLabelStyle}
//                   errorFontSize="13px"
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="class_id"
//                     placeholder="Class"
//                   >
//                     {({ field, form }) => (
//                       <Select
//                         options={class_options}
//                         value={class_options.filter((item) => {
//                           return item.value == field.value;
//                         })}
//                         onChange={(e) => {
//                           // form.setFieldValue(field.name, e.value)
//                           // values.class_name = e.label;
//                           // values.section_id = '';
//                           get_installment_count(e, values, form, field);
//                           // get_first_installment_month(e.value,values)
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Section"
//                   invalid={errors.section_id && touched.section_id}
//                   errorMessage={errors.section_id}
//                   style={formLabelStyle}
//                   errorFontSize="13px"
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="section_id"
//                     placeholder="Section"
//                   >
//                     {({ field, form }) => (
//                       <Select
//                         options={section_list}
//                         isDisabled={!section_list || section_list.length == 0}
//                         value={section_list.filter((item) => {
//                           return item.value == field.value;
//                         })}
//                         onChange={(e) => {
//                           form.setFieldValue(field.name, e.value);
//                           form.setFieldValue("section_name", e.label);
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//               </FormContainer>
//             </FormContainer>
//           </fieldset>

//           <fieldset
//             className="mb-4"
//             style={{
//               border: "1px solid #D8D8D8",
//               position: "relative",
//               backgroundColor: "#fff",
//               padding: "10px 20px 0px 20px",
//               borderRadius: "5px",
//             }}
//           >
//             <legend
//               style={{
//                 backgroundColor: "#fff",
//                 padding: "2px 6px",
//                 borderRadius: "4px",
//                 border: "1px solid #D8D8D8",
//               }}
//             >
//               <span>Personal Info</span>
//             </legend>
//             <FormContainer className="grid grid-cols-2">
//               <FormItem
//                 className="mx-1"
//                 label=" "
//                 invalid={errors.gender && touched.gender}
//                 errorMessage={errors.gender}
//                 style={{
//                   ...formLabelStyle,
//                   display: "flex",
//                   marginTop: "-13px",
//                 }}
//               >
//                 <Field name="gender">
//                   {({ field, form }) => {
//                     return (
//                       <fieldset
//                         style={{
//                           border: "1px dashed rgb(209 213 219)",
//                           position: "relative",
//                           backgroundColor: "#fff",
//                           padding: "3px 20px 5px 20px",
//                           borderRadius: "5px",
//                         }}
//                       >
//                         <legend style={{ padding: "2px 6px" }}>
//                           <span>Gender</span>
//                         </legend>
//                         <Radio.Group
//                           onChange={(e) => {
//                             console.log(e);
//                             form.setFieldValue(field.name, e);
//                           }}
//                           value={field.value}
//                           style={{
//                             flexDirection: "colomn-reverse",
//                             width: "100%",
//                           }}
//                         >
//                           <Radio value={1}>Male</Radio>
//                           <Radio value={2}>Female</Radio>
//                           <Radio value={3}>Other</Radio>
//                         </Radio.Group>
//                       </fieldset>
//                     );
//                   }}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Date of Birth"
//                   invalid={errors.dob && touched.dob}
//                   errorMessage={errors.dob}
//                   style={formLabelStyle}
//                 >
//                   <Field name="dob">
//                     {({ field, form }) => (
//                       <Input
//                         type="date"
//                         autoComplete="off"
//                         placeholder={"Date Of Birth"}
//                         value={field.value}
//                         onChange={(e) => {
//                           const today = new Date().setHours(0, 0, 0, 0);
//                           const selected_date = new Date(
//                             e.target.value
//                           ).setHours(0, 0, 0, 0);
//                           if (selected_date < today) {
//                             form.setFieldValue(field.name, e.target.value);
//                           } else {
//                             OpenNotification(
//                               "danger",
//                               "Please select correct date of birth!"
//                             );
//                           }
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//                 <FormItem
//                   className="mx-1"
//                   label="Blood Group"
//                   style={formLabelStyle}
//                   invalid={errors.blood_group && touched.blood_group}
//                   errorMessage={errors.blood_group}
//                 >
//                   <Field name="blood_group">
//                     {({ field, form }) => (
//                       <Select
//                         options={blood_g_options}
//                         menuPlacement="top"
//                         value={blood_g_options.filter((item) => {
//                           return item.value == field.value;
//                         })}
//                         onChange={(e) => {
//                           form.setFieldValue(field.name, e.value);
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//               </FormContainer>
//             </FormContainer>
//             <FormContainer className="grid grid-cols-2">
//               <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   invalid={errors.nationality && touched.nationality}
//                   errorMessage={errors.nationality}
//                   label="Nationality"
//                   style={formLabelStyle}
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="nationality"
//                     placeholder="nationality"
//                     component={Input}
//                   />
//                 </FormItem>
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Religion"
//                   invalid={errors.religion && touched.religion}
//                   errorMessage={errors.religion}
//                   style={formLabelStyle}
//                 >
//                   <Field name="religion">
//                     {({ field, form }) => (
//                       <Select
//                         options={religion_options}
//                         menuPlacement="top"
//                         value={religion_options.filter((item) => {
//                           return item.value == field.value;
//                         })}
//                         onChange={(e) => {
//                           form.setFieldValue(field.name, e.value);
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//               </FormContainer>
//               <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Category"
//                   style={formLabelStyle}
//                 >
//                   <Field name="category">
//                     {({ field, form }) => {
//                       return (
//                         <Select
//                           menuPlacement="top"
//                           placeholder="Please Select"
//                           options={cat_options}
//                           value={
//                             field.value
//                               ? cat_options.filter((item) => {
//                                 return item.value == field.value;
//                               })[0]
//                               : ""
//                           }
//                           onChange={(e) => {
//                             form.setFieldValue(field.name, e.value);
//                           }}
//                         ></Select>
//                       );
//                     }}
//                   </Field>
//                 </FormItem>
//                 <FormItem className="mx-1" label="House" style={formLabelStyle}>
//                   <Field name="house">
//                     {({ form, field }) => {
//                       return (
//                         <Select
//                           menuPlacement="top"
//                           placeholder="Please Select"
//                           options={house_options}
//                           value={
//                             field.value && house_options
//                               ? house_options.filter((item) => {
//                                 return item.value == field.value;
//                               })[0]
//                               : ""
//                           }
//                           onChange={(e) => {
//                             form.setFieldValue(field.name, e.value);
//                           }}
//                         />
//                       );
//                     }}
//                   </Field>
//                 </FormItem>
//               </FormContainer>
//             </FormContainer>
//             <FormContainer className="grid grid-cols-2">
//               <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">

//                 <FormItem className="mx-1" label="PEN" style={formLabelStyle}>
//                   <Field name="pen">
//                     {({ field, form }) => (
//                       <Input
//                         type="text"
//                         autoComplete="off"
//                         placeholder="Personal Education Number"
//                         maxLength="11"
//                         value={field.value || ""}
//                         onChange={(e) => {
//                           const value = e.target.value.replace(/\D/g, "").slice(0, 11); // Only digits, max 11
//                           form.setFieldValue(field.name, value);
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//                 <FormItem className="mx-1" label="Aadhaar" style={formLabelStyle}>
//                   <Field name="adhaar">
//                     {({ field, form }) => (
//                       <Input
//                         type="text"
//                         autoComplete="off"
//                         placeholder="Aadhaar No."
//                         maxLength="19"
//                         value={
//                           field.value && typeof field.value === "string"
//                             ? field.value
//                               .split(/(?:([\d]{4}))/g)
//                               .filter((s) => s.length > 0)
//                               .join("-")
//                             : ""
//                         }
//                         onChange={(e) => {
//                           form.setFieldValue(
//                             field.name,
//                             CleanNumText(e.target.value, 12)
//                           );
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//               </FormContainer>
//               <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
//                 <FormItem
//                   className="mx-1"
//                   label="Prev School (if any)"
//                   style={formLabelStyle}
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="prev_school"
//                     placeholder="Prev School"
//                     component={Input}
//                   />
//                 </FormItem>
//                 <FormItem
//                   className="mx-1"
//                   label="Previous Class"
//                   style={formLabelStyle}
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="prev_class"
//                     placeholder="Previous Class"
//                     component={Input}
//                   />
//                 </FormItem>
//               </FormContainer>
//             </FormContainer>
//           </fieldset>
//         </FormContainer>
//       </div>
//       <FormContainer>
//         <FormItem
//           className="mx-1"
//           label="Upload Image"
//           invalid={errors.profile && touched.profile}
//           errorMessage={errors.profile}
//           style={{
//             ...formLabelStyle,
//             marginTop: "-5px",
//           }}
//         >
//           <Field name="profile">
//             {({ field, form }) => {
//               return (
//                 <>
//                   <Image_Form
//                     height="150px"
//                     width="150px"
//                     Img={
//                       field.value == "" && values.reg_no
//                         ? get_st_img_name(values?.profile_pic, db_name)
//                         : avatarImg
//                     }
//                     setImg={(val) => {
//                       setcrop_func(() => (val) => {
//                         setAvatarImg(val);
//                         resize_and_store(val, form, field);
//                         // form.setFieldValue('logo', val);
//                         // console.log({ k: 'logo', val });
//                       });
//                       setcrop_ratio(1 / 1);
//                       setcropped_img_height(200);
//                       setcropped_img_width(200);
//                       setisOpen(true);
//                       setselected_img(val);
//                     }}
//                     Icon={<HiOutlinePlus />}
//                     field={field}
//                     form={form}
//                     no_form_value={true}
//                     no_resize={true}
//                   />
//                 </>
//               );
//             }}
//           </Field>
//         </FormItem>
//       </FormContainer>
//       {selected_img && (
//         <Img_cropper
//           cropped_img_height={cropped_img_height}
//           cropped_img_width={cropped_img_width}
//           isOpen={isOpen}
//           setIsOpen={setisOpen}
//           src={selected_img}
//           setCropped_img={(val) => {
//             crop_func(val);
//           }}
//           aspect={crop_ratio}
//         />
//       )}
//     </FormContainer>
//   );
// };

// export default Personal_Information;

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
} from "components/ui";
import { HiOutlinePlus, HiMinus } from "react-icons/hi";
import { Field, Form, Formik } from "formik";
import { formLabelStyle } from "./style";
import { onFileUpload } from "utilities/Form_files";
import { BASE_URL, IMG_PREFIX, STU_IMG_PREFIX } from "constants/api.constant";
import {
  get_classes,
  get_count_installment_no_api,
  get_first_installment_month_api,
  get_prospectus_api,
  get_prospectus_details_api,
} from "services/SchoolService";
import { useDispatch, useSelector } from "react-redux";
import { setClasses } from "store/base/classSlice";
import {
  CleanNumText,
  Clean_alphabetFormat_withdots,
} from "utilities/remove_special_chars";
import OpenNotification from "utilities/ToastNotification";

import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import { get_st_img_name } from "utilities/getst_img_name";
import { resize_and_store } from "utilities/Compress_img";
import Img_cropper from "utilities/Img_cropper";
import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";
import { CheckBox } from "@mui/icons-material";
const Personal_Information = (props) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const dispatch = useDispatch();
  const {
    touched,
    errors,
    values,
    setmax_installments,
    setstarting_installment,
    house_options,
    setprosp_flag,
    setprosp_id,
    st_id
  } = props;
  const [avatarImg, setAvatarImg] = useState(null);
  const [section_list, setsection_list] = useState([]);
  const [cropped_img_height, setcropped_img_height] = useState("");
  const [cropped_img_width, setcropped_img_width] = useState("");
  const [crop_ratio, setcrop_ratio] = useState(0 / 0);
  const [crop_func, setcrop_func] = useState(() => () => { });
  const [selected_img, setselected_img] = useState("");
  const [isOpen, setisOpen] = useState(false);

  const get_pros_students = (form_id, field, form) => {
    get_prospectus_details_api({ form_id })
      .then((res) => {
        if (res.data.length > 0) {
          const res_data = res.data[0];
          form.setFieldValue("name", res_data?.name);
          form.setFieldValue("gender", res_data?.gender);
          form.setFieldValue("father_name", res_data?.father_name);
          form.setFieldValue("father_phone", res_data?.father_phone);
          if (res_data?.dob) {
            form.setFieldValue("dob", res_data?.dob.slice(0, 10));
          }
          setprosp_id(res_data?.id)
          setprosp_flag(true)
          get_installment_count(
            { label: res_data?.class_name, value: res_data?.class_id },
            values,
            form,
            field
          );
        } else {
          OpenNotification("danger", "Invalid form number!");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const cat_options = [
    { label: "Select", value: "" },
    { label: "OBC", value: "OBC" },
    { label: "SC", value: "SC" },
    { label: "General", value: "General" },
    { label: "ST", value: "ST" },
    { label: "EWS", value: "EWS" },
  ];

  const religion_options = [
    { label: "Select", value: "" },
    { label: "Hindu", value: "Hindu" },
    { label: "Islam", value: "Islam" },
    { label: "Christian", value: "Christian" },
    { label: "Sikh", value: "Sikh" },
    { label: "Jain", value: "Jain" },
    { label: "Budhism", value: "Budhism" },
    { label: "Other", value: "Other" },
  ];

  const blood_g_options = [
    { label: "Select", value: "" },
    { label: "O-", value: "O-" },
    { label: "O+", value: "O+" },
    { label: "A-", value: "A-" },
    { label: "A+", value: "A+" },
    { label: "B-", value: "B-" },
    { label: "B+", value: "B+" },
    { label: "AB-", value: "AB-" },
    { label: "AB+", value: "AB+" },
  ];

  // const [state, setstate] = useState(initialState)

  const get_installment_count = (e, values, form, field) => {

    if (e.fee_installment ? e.fee_installment == 1 : true) {
      get_count_installment_no_api({ class_id: e.value })
        .then((result) => {
          if (result.data.count > 0) {
            setmax_installments(result.data.count);
            setstarting_installment(result.data.rows[0].deposit_month);
            form.setFieldValue("class_id", e.value);
            form.setFieldValue("class_name", e.label);
            form.setFieldValue("section_id", "");
          } else {
            OpenNotification("danger", "This class has no fee installments!");
          }
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      OpenNotification("danger", "This class has no fee installments!");
    }
  };

  useEffect(() => {
    values.section_id = values.reg_no ? values.section_id : 0;
    values.section_name = values.reg_no ? values.section_name : 0;
    if (values.class_id > 0) {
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
      setsection_list(section_data);
    }
  }, [values.class_id]);

  const class_data = useSelector((state) => state.base.class_data.classes);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
      fee_installment: item.fee_installment,
    };
  });

  function loadAlternativeImage() {
    var img = document.getElementById("avatar_img");
    console.log(img);
  }
  const options = [
    { value: 0, label: "General" },
    { value: 1, label: "Management" },
    { value: 2, label: "RTE" },
  ];
  return (
    <FormContainer className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 mb-0 ">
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
              <span>Basic Info</span>
            </legend>
            <FormContainer className="grid grid-cols-2  gap-4  mb-0" >
              <FormContainer className="grid grid-cols-2  gap-3  mb-0" size="sm">
                <div className="col-span-1 mt-1">
                  <FormItem
                    className="mx-1 mb-6 "
                    label=""
                    style={{ ...formLabelStyle, marginTop: "-4px" }}
                    errorFontSize="13px"
                    invalid={errors.student_type && touched.student_type}
                    errorMessage={errors.student_type}
                  >
                    <Field name="student_type">
                      {({ field, form }) => (
                        <fieldset
                          style={{
                            border: "1px dashed rgb(209 213 219)",
                            position: "relative",
                            backgroundColor: "#fff",
                            padding: "1px 20px 4px 20px",
                            borderRadius: "5px",
                          }}
                        >
                          <legend style={{ padding: "0px 6px" }}>
                            <span>Student Type</span>
                          </legend>
                          <div
                            className="my-0.25"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <Radio.Group
                              value={field.value}
                              onChange={(e) => {
                                form.setFieldValue(field.name, e);
                              }}
                              // style={{ marginRight: "20px" }}
                              size="small"
                            >
                              <Radio value={1}>New</Radio>
                              <Radio value={2}>Old</Radio>
                            </Radio.Group>
                          </div>
                        </fieldset>
                      )}
                    </Field>
                  </FormItem>
                </div>
                <div className="col-span-1">
                  <FormItem
                    invalid={errors.select_type && touched.select_type}
                    errorMessage={errors.select_type}
                    className="mb-1"
                  >
                    <Field name="select_type">
                      {({ field, form }) => (
                        <Select
                          className="mt-5 ml-2"
                          field={field}
                          form={form}
                          options={options}
                          value={options.filter(
                            (option) => option.value === values.select_type
                          )}
                          onChange={(option) =>
                            form.setFieldValue(field.name, option?.value)
                          }
                        />
                      )}
                    </Field>
                  </FormItem>
                </div>
              </FormContainer>
              <FormContainer className="grid grid-cols-2  gap-3  mb-0" size="sm">
                {values.student_type == 1 && (
                  <FormItem
                    className="mx-1 mb-6"
                    label={"Form No/Scholar No"}
                    style={formLabelStyle}
                    errorFontSize="13px"
                  >
                    <div
                      style={{
                        display: "flex",
                        border: "1px solid rgb(209 213 219)", // Border to make them appear merged
                        borderRadius: "5px", // Same border radius for both inputs
                        overflow: "hidden", // Ensure that the border radius is applied correctly
                      }}
                    >
                      <Field name="form_no" style={{ flex: 1 }}>
                        {({ field, form }) => (
                          <Input
                            type="text"
                            autoComplete="off"
                            placeholder="Form Number"
                            value={field.value}
                            onKeyPress={(event) => {
                              if (
                                event.charCode == 13 &&
                                values.student_type != 2
                              ) {
                                get_pros_students(field.value, field, form);
                                return true;
                              } else {
                                return false;
                              }
                            }}
                            onChange={(e) => {
                              form.setFieldValue(field.name, e.target.value);
                            }}
                            style={{
                              border: "none", // Remove border from individual inputs
                              borderRadius: "0", // Remove border-radius from individual inputs
                              padding: "8px", // Adjust padding as needed
                              flex: 1,
                            }}
                          />
                        )}
                      </Field>

                      <Field name="scholar_no" style={{ flex: 1 }}>
                        {({ field, form }) => (
                          <Input
                            type="text"
                            autoComplete="off"
                            placeholder="Scholar Number"
                            value={field.value}
                            onKeyPress={(event) => {
                              if (
                                event.charCode == 13 &&
                                values.student_type != 2
                              ) {
                                console.log("Enter key is pressed");
                                get_pros_students(field.value, field, form);
                                return true;
                              } else {
                                return false;
                              }
                            }}
                            onChange={(e) => {
                              form.setFieldValue(field.name, e.target.value);
                            }}
                            style={{
                              border: "none", // Remove border from individual inputs
                              borderLeft: "1px solid rgb(209 213 219)", // Add left border for the second input
                              borderRadius: "0", // Remove border-radius from individual inputs
                              padding: "8px", // Adjust padding as needed
                              flex: 1,
                            }}
                          />
                        )}
                      </Field>
                    </div>
                  </FormItem>
                )}
                {values.student_type == 2 && (
                  <FormItem
                    className="mx-1 mb-6  "
                    label={values.student_type == 2 ? "Scholar No" : "Form No"}
                    style={formLabelStyle}
                    errorFontSize="13px"
                  >
                    <Field
                      name={values.student_type == 2 ? "scholar_no" : "form_no"}
                    >
                      {({ field, form }) => (
                        <Input
                          type="text"
                          autoComplete="off"
                          placeholder={
                            values.student_type == 2
                              ? "Scholar Number"
                              : "Form Number"
                          }
                          value={field.value}
                          onKeyPress={(event) => {
                            if (
                              event.charCode == 13 &&
                              values.student_type != 2
                            ) {
                              console.log("Enter key is pressed");
                              // get_student_fee_func(reg_no);
                              get_pros_students(field.value, field, form);
                              return true;
                            } else {
                              return false;
                            }
                          }}
                          onChange={(e) => {
                            form.setFieldValue(field.name, e.target.value);
                          }}
                        />
                      )}
                    </Field>
                  </FormItem>
                )}
                <FormItem
                  className="mx-1 mb-6"
                  asterisk
                  label="Date Of Admission"
                  invalid={errors.doa && touched.doa}
                  errorMessage={errors.doa}
                  style={formLabelStyle}
                >
                  <Field
                    type="date"
                    autoComplete="off"
                    name="doa"
                    placeholder="Date Of Admission"
                    component={Input}
                  />
                </FormItem>
              </FormContainer>
            </FormContainer>

            <FormContainer className="grid grid-cols-2 gap-4 " size="sm">
              <FormItem
                className="mx-1 mb-6"
                asterisk
                label="Name"
                invalid={errors.name && touched.name}
                errorMessage={errors.name}
                style={formLabelStyle}
                errorFontSize="13px"
              >
                <Field name="name">
                  {({ field, form }) => {
                    return (
                      <Input
                        autoComplete="off"
                        field={field}
                        form={form}
                        placeholder="Enter Name"
                        value={field.value}
                        onChange={(e) => {
                          form.setFieldValue(
                            field.name,
                            Clean_alphabetFormat_withdots(e.target.value)
                          );
                        }}
                      />
                    );
                  }}
                </Field>
              </FormItem>
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-3  mb-0 " size="sm">
                <FormItem
                  className="mx-1 mb-6"
                  asterisk
                  label="Class"
                  invalid={errors.class_id && touched.class_id}
                  errorMessage={errors.class_id}
                  style={formLabelStyle}
                  errorFontSize="13px"
                >
                  <Field
                    type="text"
                    autoComplete="off"
                    name="class_id"
                    placeholder="Class"
                  >
                    {({ field, form }) => (
                      <Select
                        options={class_options}
                        value={class_options.filter((item) => {
                          return item.value == field.value;
                        })}
                        onChange={(e) => {
                          // form.setFieldValue(field.name, e.value)
                          // values.class_name = e.label;
                          // values.section_id = '';
                          get_installment_count(e, values, form, field);
                          // get_first_installment_month(e.value,values)
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
                <FormItem
                  className="mx-1 mb-6"
                  asterisk
                  label="Section"
                  invalid={errors.section_id && touched.section_id}
                  errorMessage={errors.section_id}
                  style={formLabelStyle}
                  errorFontSize="13px"
                >
                  <Field
                    type="text"
                    autoComplete="off"
                    name="section_id"
                    placeholder="Section"
                  >
                    {({ field, form }) => (
                      <Select
                        options={section_list}
                        isDisabled={!section_list || section_list.length == 0}
                        value={section_list.filter((item) => {
                          return item.value == field.value;
                        })}
                        onChange={(e) => {
                          form.setFieldValue(field.name, e.value);
                          form.setFieldValue("section_name", e.label);
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
              </FormContainer>
            </FormContainer>
          </fieldset>

          <fieldset
            // className="mb-4"
            style={{
              border: "1px solid #D8D8D8",
              position: "relative",
              backgroundColor: "#fff",
              padding: "10px 20px 0px 20px",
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
              <span>Personal Info</span>
            </legend>
            <FormContainer className="grid grid-cols-2 gap-4 " size="sm">
              <FormItem
                className="mx-1 mb-6"
                label=" "
                invalid={errors.gender && touched.gender}
                errorMessage={errors.gender}
                style={{
                  ...formLabelStyle,
                  display: "flex",
                  marginTop: "-13px",
                }}
              >
                <Field name="gender">
                  {({ field, form }) => {
                    return (
                      <fieldset
                        style={{
                          border: "1px dashed rgb(209 213 219)",
                          position: "relative",
                          backgroundColor: "#fff",
                          // padding: "3px 20px 5px 20px",
                          padding: "0px 20px 0px 20px",
                          borderRadius: "5px",
                        }}
                      >
                        <legend style={{ padding: "0px 6px" }}>
                          <span>Gender</span>
                        </legend>
                        <Radio.Group
                          onChange={(e) => {
                            console.log(e);
                            form.setFieldValue(field.name, e);
                          }}
                          value={field.value}
                          style={{
                            flexDirection: "colomn-reverse",
                            width: "100%",
                          }}
                        >
                          <Radio value={1}>Male</Radio>
                          <Radio value={2}>Female</Radio>
                          <Radio value={3}>Other</Radio>
                        </Radio.Group>
                      </fieldset>
                    );
                  }}
                </Field>
              </FormItem>
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-3 mb-0" size="sm">
                <FormItem
                  className="mx-1 mb-6"
                  asterisk
                  label="Date of Birth"
                  invalid={errors.dob && touched.dob}
                  errorMessage={errors.dob}
                  style={formLabelStyle}
                >
                  <Field name="dob">
                    {({ field, form }) => (
                      <Input
                        type="date"
                        autoComplete="off"
                        placeholder={"Date Of Birth"}
                        value={field.value}
                        onChange={(e) => {
                          const today = new Date().setHours(0, 0, 0, 0);
                          const selected_date = new Date(
                            e.target.value
                          ).setHours(0, 0, 0, 0);
                          if (selected_date < today) {
                            form.setFieldValue(field.name, e.target.value);
                          } else {
                            OpenNotification(
                              "danger",
                              "Please select correct date of birth!"
                            );
                          }
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
                <FormItem
                  className="mx-1 mb-6"
                  label="Blood Group"
                  style={formLabelStyle}
                  invalid={errors.blood_group && touched.blood_group}
                  errorMessage={errors.blood_group}
                >
                  <Field name="blood_group">
                    {({ field, form }) => (
                      <Select
                        options={blood_g_options}
                        menuPlacement="top"
                        value={blood_g_options.filter((item) => {
                          return item.value == field.value;
                        })}
                        onChange={(e) => {
                          form.setFieldValue(field.name, e.value);
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
              </FormContainer>
            </FormContainer>
            <FormContainer className="grid grid-cols-2 gap-4" >
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2  gap-3 mb-0" size="sm">
                <FormItem
                  className="mx-1 mb-6"
                  asterisk
                  invalid={errors.nationality && touched.nationality}
                  errorMessage={errors.nationality}
                  label="Nationality"
                  style={formLabelStyle}
                >
                  <Field
                    type="text"
                    autoComplete="off"
                    name="nationality"
                    placeholder="nationality"
                    component={Input}
                  />
                </FormItem>
                <FormItem
                  className="mx-1 mb-6"
                  asterisk
                  label="Religion"
                  invalid={errors.religion && touched.religion}
                  errorMessage={errors.religion}
                  style={formLabelStyle}
                >
                  <Field name="religion">
                    {({ field, form }) => (
                      <Select
                        options={religion_options}
                        menuPlacement="top"
                        value={religion_options.filter((item) => {
                          return item.value?.toLocaleLowerCase() == field.value?.toLocaleLowerCase();
                        })}
                        onChange={(e) => {
                          form.setFieldValue(field.name, e.value);
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
              </FormContainer>
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-3 mb-0" size="sm">
                <FormItem
                  className="mx-1 mb-6"
                  asterisk
                  label="Category"
                  style={formLabelStyle}
                >
                  <Field name="category">
                    {({ field, form }) => {
                      return (
                        <Select
                          menuPlacement="top"
                          placeholder="Please Select"
                          options={cat_options}
                          value={
                            field.value
                              ? cat_options.filter((item) => {
                                return item.value?.toLocaleLowerCase() == field.value?.toLocaleLowerCase();
                              })[0]
                              : ""
                          }
                          onChange={(e) => {
                            form.setFieldValue(field.name, e.value);
                          }}
                        ></Select>
                      );
                    }}
                  </Field>
                </FormItem>
                <FormItem className="mx-1 mb-6" label="House" style={formLabelStyle}>
                  <Field name="house">
                    {({ form, field }) => {
                      return (
                        <Select
                          menuPlacement="top"
                          placeholder="Please Select"
                          options={house_options}
                          value={
                            field.value && house_options
                              ? house_options.filter((item) => {
                                return item.value == field.value;
                              })[0]
                              : ""
                          }
                          onChange={(e) => {
                            form.setFieldValue(field.name, e.value);
                          }}
                        />
                      );
                    }}
                  </Field>
                </FormItem>
              </FormContainer>
            </FormContainer>
            <FormContainer className="grid grid-cols-2 gap-4">
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-3 mb-0" size="sm">

                <FormItem className="mx-1 mb-6" label="PEN" style={formLabelStyle}>
                  <Field name="pen">
                    {({ field, form }) => (
                      <Input
                        type="text"
                        autoComplete="off"
                        placeholder="Personal Education Number"
                        maxLength="11"
                        value={field.value || ""}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, "").slice(0, 11); // Only digits, max 11
                          form.setFieldValue(field.name, value);
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
                <FormItem className="mx-1 mb-6" label="Aadhaar" style={formLabelStyle}>
                  <Field name="adhaar">
                    {({ field, form }) => (
                      <Input
                        type="text"
                        autoComplete="off"
                        placeholder="Aadhaar No."
                        maxLength="19"
                        value={
                          field.value && typeof field.value === "string"
                            ? field.value
                              .split(/(?:([\d]{4}))/g)
                              .filter((s) => s.length > 0)
                              .join("-")
                            : ""
                        }
                        onChange={(e) => {
                          form.setFieldValue(
                            field.name,
                            CleanNumText(e.target.value, 12)
                          );
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
              </FormContainer>
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-3 mb-0" size="sm">
                <FormItem
                  className="mx-1 mb-6"
                  label="Prev School (if any)"
                  style={formLabelStyle}
                >
                  <Field
                    type="text"
                    autoComplete="off"
                    name="prev_school"
                    placeholder="Prev School"
                    component={Input}
                  />
                </FormItem>
                <FormItem
                  className="mx-1 mb-6"
                  label="Previous Class"
                  style={formLabelStyle}
                >
                  <Field
                    type="text"
                    autoComplete="off"
                    name="prev_class"
                    placeholder="Previous Class"
                    component={Input}
                  />
                </FormItem>
              </FormContainer>
            </FormContainer>
          </fieldset>
        </FormContainer>
      </div>
      <FormContainer>
        <FormItem
          className="mx-1 mb-6"
          label="Upload Image"
          invalid={errors.profile && touched.profile}
          errorMessage={errors.profile}
          style={{
            ...formLabelStyle,
            marginTop: "-5px",
          }}
        >
          <Field name="profile">
            {({ field, form }) => {
              return (
                <>
                  <Image_Form
                    height="150px"
                    width="150px"
                    Img={
                      field.value == "" && values.reg_no
                        ? get_st_img_name(values?.profile_pic, db_name)
                        : avatarImg
                    }
                    setImg={(val) => {
                      setcrop_func(() => (val) => {
                        setAvatarImg(val);
                        resize_and_store(val, form, field);
                        // form.setFieldValue('logo', val);
                        // console.log({ k: 'logo', val });
                      });
                      setcrop_ratio(1 / 1);
                      setcropped_img_height(200);
                      setcropped_img_width(200);
                      setisOpen(true);
                      setselected_img(val);
                    }}
                    Icon={<HiOutlinePlus />}
                    field={field}
                    form={form}
                    no_form_value={true}
                    no_resize={true}
                  />
                  {st_id && (
                    <div
                      style={{ width: "150px", marginBottom: "10px" }}
                      className="text-center text-sm font-semibold text-gray-600"
                    >
                      <span>{st_id}</span>
                    </div>
                  )}
                </>
              );
            }}
          </Field>
        </FormItem>
      </FormContainer>
      {selected_img && (
        <Img_cropper
          cropped_img_height={cropped_img_height}
          cropped_img_width={cropped_img_width}
          isOpen={isOpen}
          setIsOpen={setisOpen}
          src={selected_img}
          setCropped_img={(val) => {
            crop_func(val);
          }}
          aspect={crop_ratio}
        />
      )}
    </FormContainer>
  );
};

export default Personal_Information;