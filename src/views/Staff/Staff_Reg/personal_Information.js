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
// import {
//   BASE_URL,
//   IMG_PREFIX,
//   STAFF_DOC_IMG_PREFIX,
//   STU_IMG_PREFIX,
// } from "constants/api.constant";
// import {
//   get_classes,
//   get_count_installment_no_api,
//   get_desg_api,
//   get_first_installment_month_api,
// } from "services/SchoolService";
// import { useDispatch, useSelector } from "react-redux";
// import { setClasses } from "store/base/classSlice";
// import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import {
//   CleanNumText,
//   CleanPANFormat,
//   Clean_alphabetFormat_withdots,
//   Clean_alphanumericFormat,
// } from "utilities/remove_special_chars";
// import OpenNotification from "utilities/ToastNotification";
// import {
//   non_teaching_department_options,
//   teaching_department_options,
// } from "../../../utilities/Staff_options";
// import { resize_and_store } from "utilities/Compress_img";
// import Img_cropper from "utilities/Img_cropper";
// import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";

// const Personal_Information = (props) => {
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data?.db_name;
//   const dispatch = useDispatch();
//   const {
//     touched,
//     errors,
//     values,
//     setmax_installments,
//     setstarting_installment,
//   } = props;
//   // console.log(touched);
//   const [avatarImg, setAvatarImg] = useState(null);
//   const [section_list, setsection_list] = useState([]);
//   const [cropped_img_height, setcropped_img_height] = useState("");
//   const [cropped_img_width, setcropped_img_width] = useState("");
//   const [crop_ratio, setcrop_ratio] = useState(0 / 0);
//   const [crop_func, setcrop_func] = useState(() => () => { });
//   const [selected_img, setselected_img] = useState("");
//   const [isOpen, setisOpen] = useState(false);
//   // const onFileUpload = file => {
//   //     setAvatarImg(URL.createObjectURL(file[0]))
//   // }

//   const religion_options = [
//     { label: "Select", value: "" },
//     { label: "Hinduism", value: "Hinduism" },
//     { label: "Islam", value: "Islam" },
//     { label: "Sikh", value: "Sikh" },
//     { label: "Christian", value: "Christian" },
//     { label: "Jain", value: "Jain" },
//     { label: "Budhism", value: "Budhism" },
//     { label: "Parsi", value: "Parsi" },
//     { label: "Jews", value: "Jews" },
//     { label: "Other", value: "Other" },
//   ];

//   const blood_g_options = [
//     { label: "Select", value: "" },
//     { label: "A+", value: "A+" },
//     { label: "A-", value: "A-" },
//     { label: "B+", value: "B+" },
//     { label: "B-", value: "B-" },
//     { label: "AB+", value: "AB+" },
//     { label: "AB-", value: "AB-" },
//     { label: "O+", value: "O+" },
//     { label: "O-", value: "O-" },
//   ];

//   const beforeUpload = (files) => {
//     let valid = true;

//     const allowedFileType = ["image/jpeg", "image/png"];

//     for (let file of files) {
//       if (!allowedFileType.includes(file.type)) {
//         valid = "Please upload a .jpeg or .png file!";
//       }
//     }

//     return valid;
//   };

//   const cat_options = [
//     { label: "Select", value: "" },
//     { label: "General", value: "General" },
//     { label: "OBC", value: "OBC" },
//     { label: "SC", value: "SC" },
//     { label: "ST", value: "ST" },
//     { label: "EWS", value: "EWS" },
//   ];

//   // const [state, setstate] = useState(initialState)

//   const get_installment_count = (class_id) => {
//     get_count_installment_no_api({ class_id })
//       .then((result) => {
//         console.log(result);
//         setmax_installments(result.data.count);
//         setstarting_installment(result.data.rows[0].deposit_month);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   // const get_class_list = () => {
//   //     get_classes().then((res) => {
//   //         dispatch(setClasses(res.data))
//   //     }).catch((err) => {
//   //         console.log(err);
//   //     })
//   // }

//   // useEffect(() => {
//   //     get_class_list();
//   // }, [])

//   useEffect(() => {
//     values.section_id = values.id ? values.section_id : 0;
//     if (values.class_id > 0) {
//       // console.log();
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
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   function loadAlternativeImage() {
//     var img = document.getElementById("avatar_img");
//     console.log(img);
//     // img.src = 'alternative-image.jpg'; // Replace with the path to your alternative image
//     // img.alt = 'Alternative Image'; // Set an alt text for the alternative image
//   }
//   // const designation_data = localStorage.getItem("extra_details")
//   const [designation, setdesgination] = useState(getKeyData("dg") || []);

//   // console.log("designation", designation);

//   const filter_desig = (arr, type) => {
//     const tt = arr.filter((item) => {
//       return item?.desig_type == type
//     })
//     const formatted_data = tt.map((item) => {
//       return {
//         label: item?.designation?.toLocaleUpperCase(),
//         value: item?.id,
//       };
//     });
//     return formatted_data
//   }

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
//               <FormItem
//                 className="mx-1"
//                 label=""
//                 style={{ ...formLabelStyle, marginTop: "-4px" }}
//                 errorFontSize="13px"
//                 invalid={errors.staff_type && touched.staff_type}
//                 errorMessage={errors.staff_type}
//               >
//                 <Field name="staff_type">
//                   {({ field, form }) => (
//                     <fieldset
//                       style={{
//                         border: "1px dashed rgb(209 213 219)",
//                         position: "relative",
//                         backgroundColor: "#fff",
//                         padding: "1px 20px 4px 20px",
//                         borderRadius: "5px",
//                       }}
//                     >
//                       <legend style={{ padding: "2px 6px" }}>
//                         <span>Type</span>
//                       </legend>
//                       <Radio.Group
//                         value={field.value}
//                         onChange={(e) => {
//                           form.setFieldValue(field.name, e);
//                           if (e == 1) {
//                             values.department = 1;
//                           } else {
//                             values.department = 4;
//                           }
//                         }}
//                       >
//                         <Radio value={1}>Teaching</Radio>
//                         <Radio value={2}>Non-teaching</Radio>
//                         <Radio value={3}>Mgmt</Radio>

//                       </Radio.Group>
//                     </fieldset>
//                   )}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-2  gap-2  mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Designation"
//                   invalid={errors.department && touched.department}
//                   errorMessage={errors.department}
//                   style={formLabelStyle}
//                 >
//                   <Field name="department">
//                     {({ field, form }) => (
//                       <Select
//                         options={filter_desig(designation, values?.staff_type)}
//                         value={filter_desig(designation, values?.staff_type).filter((item) => {
//                           return item.value == field.value;
//                         })}
//                         onChange={(e) => {
//                           form.setFieldValue(field.name, e.value);
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//                 <FormItem
//                   className="mx-1"
//                   label={"Date of joining"}
//                   style={formLabelStyle}
//                   errorFontSize="13px"
//                 >
//                   <Field
//                     type="date"
//                     autoComplete="off"
//                     name="doj"
//                     placeholder="Date Of Joining"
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
//                   {({ field, form }) => (
//                     <Input
//                       value={field.value}
//                       form={form}
//                       field={field}
//                       onChange={(e) => {
//                         form.setFieldValue(
//                           field.name,
//                           Clean_alphabetFormat_withdots(e.target.value)
//                         );
//                         if (!(values?.id > 0)) {
//                           values.beneficiary_name = e.target.value;
//                         }
//                       }}
//                     />
//                   )}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-1 mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Father Name"
//                   invalid={errors.father_name && touched.father_name}
//                   errorMessage={errors.father_name}
//                   style={formLabelStyle}
//                   errorFontSize="13px"
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="father_name"
//                     placeholder="Father name"
//                     component={Input}
//                   />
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
//             <FormContainer className="grid grid-cols-2 gap-4">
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
//             <FormContainer className="grid grid-cols-2 gap-4">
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
//                   // asterisk
//                   label="Category"
//                   style={formLabelStyle}
//                 >
//                   <Field name="category">
//                     {({ field, form }) => {
//                       return (
//                         <Select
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
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Email"
//                   invalid={errors.email && touched.email}
//                   errorMessage={errors.email}
//                   style={formLabelStyle}
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="email"
//                     placeholder="email"
//                     component={Input}
//                   />
//                 </FormItem>
//               </FormContainer>
//             </FormContainer>
//             <FormContainer className="grid grid-cols-2 gap-4">
//               <FormItem
//                 className="mx-1"
//                 // asterisk
//                 label="Aadhaar"
//                 style={formLabelStyle}
//               >
//                 <Field name="adhaar">
//                   {({ field, form }) => (
//                     <Input
//                       type="text"
//                       autoComplete="off"
//                       placeholder="Aadhaar No."
//                       maxLength="19"
//                       value={
//                         field.value > 0
//                           ? field.value
//                             ?.toString()
//                             ?.split(/(?:([\d]{4}))/g)
//                             ?.filter((s) => s.length > 0)
//                             ?.join("-")
//                           : null
//                       }
//                       onChange={(e) => {
//                         form.setFieldValue(
//                           field.name,
//                           CleanNumText(e.target.value, 12)
//                           // CleanNumText(e.target.value, 12)
//                         );
//                       }}
//                     />
//                   )}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-1 mb-0">
//                 <FormItem className="mx-1" label="PAN" style={formLabelStyle}>
//                   <Field name="pan">
//                     {({ field, form }) => (
//                       <Input
//                         type="text"
//                         autoComplete="off"
//                         placeholder="PAN No."
//                         maxLength="10"
//                         value={field.value}
//                         onChange={(e) => {
//                           form.setFieldValue(
//                             field.name,
//                             Clean_alphanumericFormat(e.target.value, 10)
//                           );
//                         }}
//                       />
//                     )}
//                   </Field>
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
//           style={{
//             ...formLabelStyle,
//             marginTop: "-5px",
//           }}
//         >
//           <Field name="profile">
//             {({ field, form }) => {
//               return (
//                 <Image_Form
//                   height="150px"
//                   width="150px"
//                   Img={
//                     field.value == "" && values.id
//                       ? BASE_URL +
//                       IMG_PREFIX +
//                       db_name +
//                       "/" +
//                       STAFF_DOC_IMG_PREFIX +
//                       "St" +
//                       values.id +
//                       "/" +
//                       values.profile_pic +
//                       "?timestamp=" +
//                       Date.now()
//                       : avatarImg
//                   }
//                   setImg={(val) => {
//                     setcrop_func(() => (val) => {
//                       setAvatarImg(val);
//                       resize_and_store(val, form, field);
//                     });
//                     setAvatarImg(val);

//                     setcrop_ratio(1 / 1);
//                     setcropped_img_height(200);
//                     setcropped_img_width(200);
//                     setisOpen(true);
//                     setselected_img(val);
//                   }}
//                   Icon={<HiOutlinePlus />}
//                   field={field}
//                   form={form}
//                   no_form_value={true}
//                   no_resize={true}
//                 />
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
// import {
//   BASE_URL,
//   IMG_PREFIX,
//   STAFF_DOC_IMG_PREFIX,
//   STU_IMG_PREFIX,
// } from "constants/api.constant";
// import {
//   get_classes,
//   get_count_installment_no_api,
//   get_desg_api,
//   get_first_installment_month_api,
// } from "services/SchoolService";
// import { useDispatch, useSelector } from "react-redux";
// import { setClasses } from "store/base/classSlice";
// import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import {
//   CleanNumText,
//   CleanPANFormat,
//   Clean_alphabetFormat_withdots,
//   Clean_alphanumericFormat,
// } from "utilities/remove_special_chars";
// import OpenNotification from "utilities/ToastNotification";
// import {
//   non_teaching_department_options,
//   teaching_department_options,
// } from "../../../utilities/Staff_options";
// import { resize_and_store } from "utilities/Compress_img";
// import Img_cropper from "utilities/Img_cropper";
// import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";

// const Personal_Information = (props) => {
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//         CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//           CryptoJS.enc.Utf8
//         )
//       )
//     : {};
//   const db_name = parsed_user_data?.db_name;
//   const dispatch = useDispatch();
//   const {
//     touched,
//     errors,
//     values,
//     setmax_installments,
//     setstarting_installment,
//   } = props;
//   // console.log(touched);
//   const [avatarImg, setAvatarImg] = useState(null);
//   const [section_list, setsection_list] = useState([]);
//   const [cropped_img_height, setcropped_img_height] = useState("");
//   const [cropped_img_width, setcropped_img_width] = useState("");
//   const [crop_ratio, setcrop_ratio] = useState(0 / 0);
//   const [crop_func, setcrop_func] = useState(() => () => {});
//   const [selected_img, setselected_img] = useState("");
//   const [isOpen, setisOpen] = useState(false);
//   // const onFileUpload = file => {
//   //     setAvatarImg(URL.createObjectURL(file[0]))
//   // }

//   const religion_options = [
//     { label: "Select", value: "" },
//     { label: "Hinduism", value: "Hinduism" },
//     { label: "Islam", value: "Islam" },
//     { label: "Sikh", value: "Sikh" },
//     { label: "Christian", value: "Christian" },
//     { label: "Jain", value: "Jain" },
//     { label: "Budhism", value: "Budhism" },
//     { label: "Parsi", value: "Parsi" },
//     { label: "Jews", value: "Jews" },
//     { label: "Other", value: "Other" },
//   ];

//   const blood_g_options = [
//     { label: "Select", value: "" },
//     { label: "A+", value: "A+" },
//     { label: "A-", value: "A-" },
//     { label: "B+", value: "B+" },
//     { label: "B-", value: "B-" },
//     { label: "AB+", value: "AB+" },
//     { label: "AB-", value: "AB-" },
//     { label: "O+", value: "O+" },
//     { label: "O-", value: "O-" },
//   ];

//   const beforeUpload = (files) => {
//     let valid = true;

//     const allowedFileType = ["image/jpeg", "image/png"];

//     for (let file of files) {
//       if (!allowedFileType.includes(file.type)) {
//         valid = "Please upload a .jpeg or .png file!";
//       }
//     }

//     return valid;
//   };

//   const cat_options = [
//     { label: "Select", value: "" },
//     { label: "General", value: "General" },
//     { label: "OBC", value: "OBC" },
//     { label: "SC", value: "SC" },
//     { label: "ST", value: "ST" },
//     { label: "EWS", value: "EWS" },
//   ];

//   // const [state, setstate] = useState(initialState)

//   const get_installment_count = (class_id) => {
//     get_count_installment_no_api({ class_id })
//       .then((result) => {
//         console.log(result);
//         setmax_installments(result.data.count);
//         setstarting_installment(result.data.rows[0].deposit_month);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   // const get_class_list = () => {
//   //     get_classes().then((res) => {
//   //         dispatch(setClasses(res.data))
//   //     }).catch((err) => {
//   //         console.log(err);
//   //     })
//   // }

//   // useEffect(() => {
//   //     get_class_list();
//   // }, [])

//   useEffect(() => {
//     values.section_id = values.id ? values.section_id : 0;
//     if (values.class_id > 0) {
//       // console.log();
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
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   function loadAlternativeImage() {
//     var img = document.getElementById("avatar_img");
//     console.log(img);
//     // img.src = 'alternative-image.jpg'; // Replace with the path to your alternative image
//     // img.alt = 'Alternative Image'; // Set an alt text for the alternative image
//   }
//   // const designation_data = localStorage.getItem("extra_details")
//   const [designation, setdesgination] = useState(getKeyData("dg") || []);

//   // console.log("designation", designation);

//   const filter_desig = (arr, type) => {
//     const tt = arr.filter((item) => {
//       return item?.desig_type == type;
//     });
//     const formatted_data = tt.map((item) => {
//       return {
//         label: item?.designation?.toLocaleUpperCase(),
//         value: item?.id,
//       };
//     });
//     return formatted_data;
//   };

//   return (
//     //xl:grid-cols-3
//     //col-span-2
//     <FormContainer className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-5 gap-3 mb-0">
//       <div className="col-span-4">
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
//               <FormItem
//                 className="mx-1"
//                 label=""
//                 style={{ ...formLabelStyle, marginTop: "-4px" }}
//                 errorFontSize="13px"
//                 invalid={errors.staff_type && touched.staff_type}
//                 errorMessage={errors.staff_type}
//               >
//                 <Field name="staff_type">
//                   {({ field, form }) => (
//                     <fieldset
//                       style={{
//                         border: "1px dashed rgb(209 213 219)",
//                         position: "relative",
//                         backgroundColor: "#fff",
//                         padding: "1px 20px 4px 20px",
//                         borderRadius: "5px",
//                       }}
//                     >
//                       <legend style={{ padding: "2px 6px" }}>
//                         <span>Type</span>
//                       </legend>
//                       <Radio.Group
//                         value={field.value}
//                         onChange={(e) => {
//                           form.setFieldValue(field.name, e);
//                           if (e == 1) {
//                             values.department = 1;
//                           } else {
//                             values.department = 4;
//                           }
//                         }}
//                       >
//                         <Radio value={1}>Teaching</Radio>
//                         <Radio value={2}>Non-teaching</Radio>
//                         <Radio value={3}>Mgmt</Radio>
//                       </Radio.Group>
//                     </fieldset>
//                   )}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-2  gap-2  mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Designation"
//                   invalid={errors.department && touched.department}
//                   errorMessage={errors.department}
//                   style={formLabelStyle}
//                 >
//                   <Field name="department">
//                     {({ field, form }) => (
//                       <Select
//                         options={filter_desig(designation, values?.staff_type)}
//                         value={filter_desig(
//                           designation,
//                           values?.staff_type
//                         ).filter((item) => {
//                           return item.value == field.value;
//                         })}
//                         onChange={(e) => {
//                           form.setFieldValue(field.name, e.value);
//                         }}
//                       />
//                     )}
//                   </Field>
//                 </FormItem>
//                 <FormItem
//                   className="mx-1"
//                   label={"Date of joining"}
//                   style={formLabelStyle}
//                   errorFontSize="13px"
//                 >
//                   <Field
//                     type="date"
//                     autoComplete="off"
//                     name="doj"
//                     placeholder="Date Of Joining"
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
//                   {({ field, form }) => (
//                     <Input
//                       value={field.value}
//                       form={form}
//                       field={field}
//                       onChange={(e) => {
//                         form.setFieldValue(
//                           field.name,
//                           Clean_alphabetFormat_withdots(e.target.value)
//                         );
//                         if (!(values?.id > 0)) {
//                           values.beneficiary_name = e.target.value;
//                         }
//                       }}
//                     />
//                   )}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-1 mb-0">
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Father Name"
//                   invalid={errors.father_name && touched.father_name}
//                   errorMessage={errors.father_name}
//                   style={formLabelStyle}
//                   errorFontSize="13px"
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="father_name"
//                     placeholder="Father name"
//                     component={Input}
//                   />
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
//             <FormContainer className="grid grid-cols-2 gap-4">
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
//             <FormContainer className="grid grid-cols-2 gap-4">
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
//                   // asterisk
//                   label="Category"
//                   style={formLabelStyle}
//                 >
//                   <Field name="category">
//                     {({ field, form }) => {
//                       return (
//                         <Select
//                           placeholder="Please Select"
//                           options={cat_options}
//                           value={
//                             field.value
//                               ? cat_options.filter((item) => {
//                                   return item.value == field.value;
//                                 })[0]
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
//                 <FormItem
//                   className="mx-1"
//                   asterisk
//                   label="Email"
//                   invalid={errors.email && touched.email}
//                   errorMessage={errors.email}
//                   style={formLabelStyle}
//                 >
//                   <Field
//                     type="text"
//                     autoComplete="off"
//                     name="email"
//                     placeholder="email"
//                     component={Input}
//                   />
//                 </FormItem>
//               </FormContainer>
//             </FormContainer>
//             <FormContainer className="grid grid-cols-2 gap-4">
//               <FormItem
//                 className="mx-1"
//                 // asterisk
//                 label="Aadhaar"
//                 style={formLabelStyle}
//               >
//                 <Field name="adhaar">
//                   {({ field, form }) => (
//                     <Input
//                       type="text"
//                       autoComplete="off"
//                       placeholder="Aadhaar No."
//                       maxLength="19"
//                       value={
//                         field.value > 0
//                           ? field.value
//                               ?.toString()
//                               ?.split(/(?:([\d]{4}))/g)
//                               ?.filter((s) => s.length > 0)
//                               ?.join("-")
//                           : null
//                       }
//                       onChange={(e) => {
//                         form.setFieldValue(
//                           field.name,
//                           CleanNumText(e.target.value, 12)
//                           // CleanNumText(e.target.value, 12)
//                         );
//                       }}
//                     />
//                   )}
//                 </Field>
//               </FormItem>
//               <FormContainer className="grid grid-cols-1 mb-0">
//                 <FormItem className="mx-1" label="PAN" style={formLabelStyle}>
//                   <Field name="pan">
//                     {({ field, form }) => (
//                       <Input
//                         type="text"
//                         autoComplete="off"
//                         placeholder="PAN No."
//                         maxLength="10"
//                         value={field.value}
//                         onChange={(e) => {
//                           form.setFieldValue(
//                             field.name,
//                             Clean_alphanumericFormat(e.target.value, 10)
//                           );
//                         }}
//                       />
//                     )}
//                   </Field>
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
//           style={{
//             ...formLabelStyle,
//             marginTop: "-5px",
//           }}
//         >
//           <Field name="profile">
//             {({ field, form }) => {
//               return (
//                 <Image_Form
//                   height="150px"
//                   width="150px"
//                   Img={
//                     field.value == "" && values.id
//                       ? BASE_URL +
//                         IMG_PREFIX +
//                         db_name +
//                         "/" +
//                         STAFF_DOC_IMG_PREFIX +
//                         "St" +
//                         values.id +
//                         "/" +
//                         values.profile_pic +
//                         "?timestamp=" +
//                         Date.now()
//                       : avatarImg
//                   }
//                   setImg={(val) => {
//                     setcrop_func(() => (val) => {
//                       setAvatarImg(val);
//                       resize_and_store(val, form, field);
//                     });
//                     setAvatarImg(val);

//                     setcrop_ratio(1 / 1);
//                     setcropped_img_height(200);
//                     setcropped_img_width(200);
//                     setisOpen(true);
//                     setselected_img(val);
//                   }}
//                   Icon={<HiOutlinePlus />}
//                   field={field}
//                   form={form}
//                   no_form_value={true}
//                   no_resize={true}
//                 />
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
import {
  BASE_URL,
  IMG_PREFIX,
  STAFF_DOC_IMG_PREFIX,
  STU_IMG_PREFIX,
} from "constants/api.constant";
import {
  get_classes,
  get_count_installment_no_api,
  get_desg_api,
  get_first_installment_month_api,
} from "services/SchoolService";
import { useDispatch, useSelector } from "react-redux";
import { setClasses } from "store/base/classSlice";
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY, updateKeyData } from "constants/app.constant";
import CryptoJS from "crypto-js";
import {
  CleanNumText,
  CleanPANFormat,
  Clean_alphabetFormat_withdots,
  Clean_alphanumericFormat,
} from "utilities/remove_special_chars";
import OpenNotification from "utilities/ToastNotification";
import {
  non_teaching_department_options,
  teaching_department_options,
} from "../../../utilities/Staff_options";
import { resize_and_store } from "utilities/Compress_img";
import Img_cropper from "utilities/Img_cropper";
import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";

const Personal_Information = (props) => {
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
  const {
    touched,
    errors,
    values,
    setmax_installments,
    setstarting_installment,
    staff_id
  } = props;
  // console.log(touched);
  const [avatarImg, setAvatarImg] = useState(null);
  const [section_list, setsection_list] = useState([]);
  const [cropped_img_height, setcropped_img_height] = useState("");
  const [cropped_img_width, setcropped_img_width] = useState("");
  const [crop_ratio, setcrop_ratio] = useState(0 / 0);
  const [crop_func, setcrop_func] = useState(() => () => { });
  const [selected_img, setselected_img] = useState("");
  const [isOpen, setisOpen] = useState(false);
  // const onFileUpload = file => {
  //     setAvatarImg(URL.createObjectURL(file[0]))
  // }

  const religion_options = [
    { label: "Select", value: "" },
    { label: "Hinduism", value: "Hinduism" },
    { label: "Islam", value: "Islam" },
    { label: "Sikh", value: "Sikh" },
    { label: "Christian", value: "Christian" },
    { label: "Jain", value: "Jain" },
    { label: "Budhism", value: "Budhism" },
    { label: "Parsi", value: "Parsi" },
    { label: "Jews", value: "Jews" },
    { label: "Other", value: "Other" },
  ];

  const blood_g_options = [
    { label: "Select", value: "" },
    { label: "A+", value: "A+" },
    { label: "A-", value: "A-" },
    { label: "B+", value: "B+" },
    { label: "B-", value: "B-" },
    { label: "AB+", value: "AB+" },
    { label: "AB-", value: "AB-" },
    { label: "O+", value: "O+" },
    { label: "O-", value: "O-" },
  ];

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

  const cat_options = [
    { label: "Select", value: "" },
    { label: "General", value: "General" },
    { label: "OBC", value: "OBC" },
    { label: "SC", value: "SC" },
    { label: "ST", value: "ST" },
    { label: "EWS", value: "EWS" },
  ];

  // const [state, setstate] = useState(initialState)

  const get_installment_count = (class_id) => {
    get_count_installment_no_api({ class_id })
      .then((result) => {
        console.log(result);
        setmax_installments(result.data.count);
        setstarting_installment(result.data.rows[0].deposit_month);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // const get_class_list = () => {
  //     get_classes().then((res) => {
  //         dispatch(setClasses(res.data))
  //     }).catch((err) => {
  //         console.log(err);
  //     })
  // }

  // useEffect(() => {
  //     get_class_list();
  // }, [])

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
      setsection_list(section_data);
    }
  }, [values.class_id]);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  function loadAlternativeImage() {
    var img = document.getElementById("avatar_img");
    console.log(img);
    // img.src = 'alternative-image.jpg'; // Replace with the path to your alternative image
    // img.alt = 'Alternative Image'; // Set an alt text for the alternative image
  }
  // const designation_data = localStorage.getItem("extra_details")
  // const [designation, setdesgination] = useState(getKeyData("dg") || []);
  const [designation, setdesgination] = useState([]);

  useEffect(() => {
    const cachedData = getKeyData("dg");

    if (cachedData && cachedData.length > 0) {
      // ✅ Use cached data
      setdesgination(cachedData);
    } else {
      // ✅ Call API if no cached data
      get_desg_api()
        .then((res) => {
          setdesgination(res.data);
          updateKeyData({ dg: res.data });
        })
        .catch((err) => console.log(err));
    }
  }, []);


  // console.log("designation", designation);

  const filter_desig = (arr, type) => {
    const tt = arr.filter((item) => {
      return item?.desig_type == type;
    });
    const formatted_data = tt.map((item) => {
      return {
        label: item?.designation?.toLocaleUpperCase(),
        value: item?.id,
      };
    });
    return formatted_data;
  };

  return (
    //xl:grid-cols-3
    //col-span-2
    <FormContainer className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-5 gap-3 mb-0">
      <div className="col-span-4">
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
            <FormContainer className="grid grid-cols-2  gap-4  mb-0">
              <FormItem
                className="mx-1 mb-4"
                label=""
                style={{ ...formLabelStyle, marginTop: "-4px" }}
                errorFontSize="13px"
                invalid={errors.staff_type && touched.staff_type}
                errorMessage={errors.staff_type}
              >
                <Field name="staff_type">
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
                      <legend style={{ padding: "2px 6px" }}>
                        <span>Type</span>
                      </legend>
                      <Radio.Group
                        value={field.value}
                        onChange={(e) => {
                          form.setFieldValue(field.name, e);
                          if (e == 1) {
                            values.department = 1;
                          } else {
                            values.department = 4;
                          }
                        }}
                      >
                        <Radio value={1}>Teaching</Radio>
                        <Radio value={2}>Non-teaching</Radio>
                        <Radio value={3}>Mgmt</Radio>
                      </Radio.Group>
                    </fieldset>
                  )}
                </Field>
              </FormItem>
              <FormContainer className="grid grid-cols-2  gap-2  mb-0">
                <FormItem
                  className="mx-1 mb-4"
                  asterisk
                  label="Designation"
                  invalid={errors.department && touched.department}
                  errorMessage={errors.department}
                  style={formLabelStyle}
                >
                  <Field name="department">
                    {({ field, form }) => (
                      <Select
                        options={filter_desig(designation, values?.staff_type)}
                        value={filter_desig(
                          designation,
                          values?.staff_type
                        ).filter((item) => {
                          return item.value == field.value;
                        })}
                        onChange={(e) => {
                          form.setFieldValue(field.name, e.value);
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
                <FormItem
                  className="mx-1 mb-4"
                  label={"Date of joining"}
                  style={formLabelStyle}
                  errorFontSize="13px"
                >
                  <Field
                    type="date"
                    autoComplete="off"
                    name="doj"
                    placeholder="Date Of Joining"
                    component={Input}
                  />
                </FormItem>
              </FormContainer>
            </FormContainer>

            <FormContainer className="grid grid-cols-2  gap-4">
              <FormItem
                className="mx-1 mb-4"
                asterisk
                label="Name"
                invalid={errors.name && touched.name}
                errorMessage={errors.name}
                style={formLabelStyle}
                errorFontSize="13px"
              >
                <Field name="name">
                  {({ field, form }) => (
                    <Input
                      value={field.value}
                      form={form}
                      field={field}
                      onChange={(e) => {
                        form.setFieldValue(
                          field.name,
                          Clean_alphabetFormat_withdots(e.target.value)
                        );
                        if (!(values?.id > 0)) {
                          values.beneficiary_name = e.target.value;
                        }
                      }}
                    />
                  )}
                </Field>
              </FormItem>
              <FormContainer className="grid grid-cols-1 mb-0">
                <FormItem
                  className="mx-1 mb-4"
                  asterisk
                  label="Father Name"
                  invalid={errors.father_name && touched.father_name}
                  errorMessage={errors.father_name}
                  style={formLabelStyle}
                  errorFontSize="13px"
                >
                  <Field
                    type="text"
                    autoComplete="off"
                    name="father_name"
                    placeholder="Father name"
                    component={Input}
                  />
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
            <FormContainer className="grid grid-cols-2 gap-4">
              <FormItem
                className="mx-1 mb-4"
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
                          padding: "3px 20px 5px 20px",
                          borderRadius: "5px",
                        }}
                      >
                        <legend style={{ padding: "2px 6px" }}>
                          <span>Gender</span>
                        </legend>
                        <Radio.Group
                          onChange={(e) => {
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
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
                <FormItem
                  className="mx-1 mb-4"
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
                  className="mx-1 mb-4"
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
            <FormContainer className="grid grid-cols-2 gap-4">
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
                <FormItem
                  className="mx-1 mb-4"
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
                  className="mx-1 mb-4"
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
              <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-0 mb-0">
                <FormItem
                  className="mx-1 mb-4"
                  // asterisk
                  label="Category"
                  style={formLabelStyle}
                >
                  <Field name="category">
                    {({ field, form }) => {
                      return (
                        <Select
                          placeholder="Please Select"
                          options={cat_options}
                          value={
                            field.value
                              ? cat_options.filter((item) => {
                                return item.value == field.value;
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
                <FormItem
                  className="mx-1 mb-4"
                  asterisk
                  label="Email"
                  invalid={errors.email && touched.email}
                  errorMessage={errors.email}
                  style={formLabelStyle}
                >
                  <Field
                    type="text"
                    autoComplete="off"
                    name="email"
                    placeholder="email"
                    component={Input}
                  />
                </FormItem>
              </FormContainer>
            </FormContainer>
            <FormContainer className="grid grid-cols-2 gap-4">
              <FormItem
                className="mx-1 mb-4"
                // asterisk
                label="Aadhaar"
                style={formLabelStyle}
              >
                <Field name="adhaar">
                  {({ field, form }) => (
                    <Input
                      type="text"
                      autoComplete="off"
                      placeholder="Aadhaar No."
                      maxLength="19"
                      value={
                        field.value > 0
                          ? field.value
                            ?.toString()
                            ?.split(/(?:([\d]{4}))/g)
                            ?.filter((s) => s.length > 0)
                            ?.join("-")
                          : null
                      }
                      onChange={(e) => {
                        form.setFieldValue(
                          field.name,
                          CleanNumText(e.target.value, 12)
                          // CleanNumText(e.target.value, 12)
                        );
                      }}
                    />
                  )}
                </Field>
              </FormItem>
              <FormContainer className="grid grid-cols-1 mb-0">
                <FormItem className="mx-1 mb-4" label="PAN" style={formLabelStyle}>
                  <Field name="pan">
                    {({ field, form }) => (
                      <Input
                        type="text"
                        autoComplete="off"
                        placeholder="PAN No."
                        maxLength="10"
                        value={field.value}
                        onChange={(e) => {
                          form.setFieldValue(
                            field.name,
                            Clean_alphanumericFormat(e.target.value, 10)
                          );
                        }}
                      />
                    )}
                  </Field>
                </FormItem>
              </FormContainer>
            </FormContainer>
          </fieldset>
        </FormContainer>
      </div>
      <FormContainer>
        <FormItem
          className="mx-1 mb-4"
          label="Upload Image"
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
                    field.value == "" && values.id
                      ? BASE_URL +
                      IMG_PREFIX +
                      db_name +
                      "/" +
                      STAFF_DOC_IMG_PREFIX +
                      "St" +
                      values.id +
                      "/" +
                      values.profile_pic +
                      "?timestamp=" +
                      Date.now()
                      : avatarImg
                  }
                  setImg={(val) => {
                    setcrop_func(() => (val) => {
                      setAvatarImg(val);
                      resize_and_store(val, form, field);
                    });
                    setAvatarImg(val);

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
                 {staff_id && (
                    <div
                      style={{ width: "150px", marginBottom: "10px" }}
                      className="mt-1 text-center text-sm font-semibold text-gray-600"
                    >
                      <span>{staff_id}</span>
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
