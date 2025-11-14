// import React, { useEffect, useState } from "react";
// import {
//   Input,
//   Button,
//   Checkbox,
//   FormItem,
//   FormContainer,
//   Alert,
//   DatePicker,
//   TimeInput,
//   InputGroup,
//   Select,
// } from "components/ui";

// import { Field, Form, Formik } from "formik";
// import * as Yup from "yup";
// import {
//   create_school_activity_api,
//   update_school_activity_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import { add_days } from "utilities/Inc_dec_days";
// import { useSelector } from "react-redux";
// import { FaAngleDown } from "react-icons/fa";

// const validationSchema = Yup.object().shape({
//   title: Yup.string().required(" "),
//   start_date: Yup.string().required(" "),
//   // end_date: Yup.string().required(' '),
//   // activity_time: Yup.string().required('Required')
// });

// const ActivityPage_1 = (props) => {
//   const [dateRange, setDateRange] = useState("");
//   const [timeValue, setTimeValue] = useState("");
//   const [school_activity, setschool_activity] = useState(false);
//   const [date_changed, setdate_changed] = useState(false);
//   const {
//     initialData,
//     setupd_data,
//     render_flag,
//     setrender_flag,
//     get_school_activity,
//   } = props;

//   const handleRangePickerChange = (date) => {
//     console.log("Selected range date", date);
//     setDateRange(date);
//   };

//   // useEffect(() => {
//   // set
//   // }, [])

//   useEffect(() => {
//     setschool_activity(initialData.school_activity);
//     // Splitting the class_ids from initialData and storing in a variable
//     // Splitting the class_ids from initialData and storing in a variable
//     const classIds = initialData?.class_ids?.split(",") || []; // Default to an empty array if undefined

//     // Setting the checkbox list
//     setcheckboxlist(classIds);

//     // Filtering class options based on the classIds and then mapping to their labels

//     const filteredData = class_data.filter((item) =>
//       initialData?.class_ids?.split(",").includes(item.id.toString())
//     );
//     setclass_names(filteredData?.map((item) => item?.class_name)?.toString());
//     // setdate_changed(true);
//   }, [initialData]);
//   const create_school_activity = (values, setSubmitting) => {
//     const currentDate = new Date(values.activity_time);
//     const hours = currentDate.getHours();
//     const minutes = currentDate.getMinutes();
//     const activity_time = hours + ":" + minutes;
//     create_school_activity_api({
//       ...values,
//       // start_date: add_days(values.start_date, 1),
//       start_date: date_changed
//         ? add_days(values.start_date, 1)
//         : values.start_date,
//       end_date: add_days(values.end_date, 1),
//       school_activity,
//       activity_time,
//       class_ids: checkboxlist?.toString(),
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           OpenNotification("success", "Successfully created activity!");
//           setSubmitting(false);
//           get_school_activity();
//           setrender_flag(!render_flag);
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occured!");
//       });
//   };

//   const update_school_activity = (values, setSubmitting) => {
//     setSubmitting(true);
//     const currentDate = new Date(values.activity_time);
//     const hours = currentDate.getHours();
//     const minutes = currentDate.getMinutes();
//     const activity_time = hours + ":" + minutes;
//     update_school_activity_api({
//       ...values,
//       start_date: date_changed
//         ? add_days(values.start_date, 1)
//         : values.start_date,
//       end_date: add_days(values.end_date, 1),
//       school_activity,
//       activity_time,
//       class_ids: checkboxlist?.toString(),
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           OpenNotification("success", "Successfully updated activity!");
//           setSubmitting(false);
//           get_school_activity();
//           setupd_data("");
//           setrender_flag(!render_flag);
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occured!");
//       });
//   };
//   const class_data = useSelector((state) => state.base.class_data.classes);
//   const [class_names, setclass_names] = useState("");

//   const class_options = [
//     // {
//     //     label: 'All',
//     //     value: null
//     // },
//     ...class_data.map((item) => {
//       return {
//         label: item.class,
//         value: item.id,

//         fee_profile: item.fee_profile,
//       };
//     }),
//   ];
//   const [checkboxlist, setcheckboxlist] = useState(initialData?.class_ids?.split(',') || []);



//   // // Use map to create an array that indicates if each item is checked
//   // const checkedStatus = class_options.map((item) => ({
//   //     ...item,
//   //     isChecked: checkboxlist.includes(item.value.toString()), // Check if the value is included
//   // }));

//   // console.log('checkedStatus', checkedStatus);

//   // console.log(tt);
//   return (
//     <>
//       <div
//         className="relative  top-0 col-span-1 border   p-4 rounded-lg bg-white py-5 ml-2"
//         style={{ flex: 1, height: "230px" }}
//       >
//         <div className={""}>
//           <Formik
//             initialValues={
//               initialData?.id
//                 ? initialData
//                 : {
//                     title: "",
//                     start_date: new Date(),
//                     end_date: "",
//                     activity_time: "",
//                     date_changed: false,
//                   }
//             }
//             validationSchema={validationSchema}
//             onSubmit={(values, { setSubmitting }) => {
//               console.log(values);
//               if (initialData?.id) {
//                 update_school_activity(values, setSubmitting);
//               } else {
//                 create_school_activity(values, setSubmitting);
//               }
//             }}
//           >
//             {({ values, touched, errors, isSubmitting }) => (
//               <Form>
//                 <FormContainer>
//                   <div className="flex items-center space-x-4">
//                     {" "}
//                     {/* Flex container for side-by-side layout */}
//                     <FormItem
//                       className="w-full mt-2 mb-4 flex-grow" // Ensure it can grow
//                       label="Activity Name"
//                       style={{ margin: 0 }}
//                       invalid={errors.title && touched.title}
//                       errorMessage={errors.title}
//                     >
//                       <Field
//                         name="title"
//                         size="sm"
//                         placeholder="Name"
//                         component={Input}
//                       />
//                     </FormItem>
//                     <FormItem
//                       className=" mt-2 mb-4 flex-grow" // Ensure it can grow
//                       label="Classes"
//                       style={{ margin: 0 }}

//                       // invalid={errors.board && touched.board}
//                       // errorMessage={errors.board}
//                       // style={school_label}
//                     >
//                       {/* <Field name="board">
//                         {({ field, form }) => (
//                           <Select
//                             autoComplete="off"
//                             size="sm"
//                             // isDisabled={contacts_exist}
//                             field={field}
//                             form={form}
//                             placeholder="Select Board"
//                             // options={board_options}
//                             // value={
//                             //   board_options.length > 0 && values.board
//                             //     ? board_options.filter((item) => {
//                             //         return item.value == values.board;
//                             //       })[0]
//                             //     : ""
//                             // }
//                             // onChange={(e) => {
//                             //   if (
//                             //     e.has_classes == true &&
//                             //     e.has_subjects == true
//                             //   ) {
//                             //     form.setFieldValue(field.name, e.value);
//                             //   } else {
//                             //     OpenNotification(
//                             //       "danger",
//                             //       "This board has no classes or no subjects assigned to it!"
//                             //     );
//                             //   }
//                             // }}
//                           />
//                         )}
//                       </Field> */}
//                       <Button
//                         onMouseOver={() => {
//                           document.getElementById("class_ddl").style.display =
//                             "block";
//                         }}
//                         onMouseOut={() => {
//                           document.getElementById("class_ddl").style.display =
//                             "none";
//                         }}
//                         className="w-[200px]"
//                         size={"sm"}
//                         style={{
//                           color: "inherit",
//                           position: "relative",
//                           fontWeight: "400",
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "space-between",
//                         }}
//                       >
//                         <span>
//                           {class_names.length > 0
//                             ? class_names.length > 14
//                               ? class_names.slice(0, 14) + "...more"
//                               : class_names
//                             : "Class"}
//                         </span>
//                         <FaAngleDown />
//                         <div
//                           id="class_ddl"
//                           style={{
//                             position: "absolute",
//                             zIndex: 10000,
//                             backgroundColor: "#fff",
//                             maxHeight: "300px",
//                             overflowY: "auto",
//                             display: "none",
//                             left: "0%",
//                             top: "35px",
//                             width: "100%",
//                           }}
//                         >
//                           {
//                             <Checkbox.Group
//                               vertical
//                               value={checkboxlist}
//                               onChange={(e) => {
//                                 if (e.length > 0) {
//                                   setcheckboxlist(e);
//                                   setclass_names(
//                                     class_options
//                                       .filter((el) => {
//                                         return e.includes(el.value);
//                                       })
//                                       .map((el) => {
//                                         return el.label;
//                                       })
//                                       .toString()
//                                   );
//                                 } else {
//                                   setclass_names("");
//                                   setcheckboxlist([]);
//                                 }
//                               }}
//                               className="border"
//                               style={{ width: "100%" }}
//                             >
//                               {class_options.length > 0 &&
//                                 class_options.map((el, index) => {

//                                   return (
//                                     <div
//                                       className="py-1 pl-2 border-b"
//                                       style={{
//                                         zIndex: 51,
//                                         width: "100%",
//                                         marginTop: index > 0 ? "-8px" : "",
//                                         backgroundColor: "#fff",
//                                         display: "flex",
//                                         alignItems: "center",
//                                         justifyContent: "start",
//                                       }}
//                                     >
//                                       <Checkbox
//                                         checked={checkboxlist.includes(
//                                           el.value
//                                         )}
//                                         className="bg-white w-full"
//                                         value={el.value}
//                                       >
//                                         {el.label}
//                                       </Checkbox>
//                                     </div>
//                                   );
//                                 })}
//                             </Checkbox.Group>
//                           }
//                         </div>
//                       </Button>
//                     </FormItem>
//                   </div>

//                   <div className="flex items-center gap-4">
//                     <InputGroup>
//                       <FormItem
//                         className="mb-3"
//                         label="Date"
//                         style={{ margin: 0 }}
//                         invalid={errors.start_date && touched.start_date}
//                         errorMessage={errors.start_date}
//                       >
//                         <Field name="start_date">
//                           {({ field, form }) => (
//                             <DatePicker
//                               className="w-full "
//                               placeholder="Start Date"
//                               size="sm"
//                               field={field}
//                               form={form}
//                               value={field.value}
//                               onChange={(option) => {
//                                 form.setFieldValue(field.name, option || "");
//                                 setdate_changed(true);
//                               }}
//                             />
//                           )}
//                         </Field>
//                       </FormItem>
//                       <FormItem
//                         className="mb-3"
//                         label="End Date"
//                         style={{ margin: 0 }}
//                         invalid={errors.end_date && touched.end_date}
//                         errorMessage={errors.end_date}
//                       >
//                         <Field name="end_date">
//                           {({ field, form }) => (
//                             <DatePicker
//                               className="w-full "
//                               placeholder="End Date"
//                               size="sm"
//                               field={field}
//                               form={form}
//                               value={field.value}
//                               onChange={(option) => {
//                                 form.setFieldValue(field.name, option || "");
//                               }}
//                             />
//                           )}
//                         </Field>
//                       </FormItem>
//                     </InputGroup>
//                     <FormItem
//                       className="w-full mb-3"
//                       label="Time"
//                       style={{ margin: 0 }}
//                       invalid={errors.activity_time && touched.activity_time}
//                       errorMessage={errors.activity_time}
//                     >
//                       <Field name="activity_time">
//                         {({ field, form }) => (
//                           <TimeInput
//                             value={field.value}
//                             onChange={(value) => {
//                               form.setFieldValue(field.name, value || "");
//                               // setTimeValue(value);
//                             }}
//                             clearable={false}
//                             size="sm"
//                           />
//                         )}
//                       </Field>
//                     </FormItem>
//                   </div>
//                 </FormContainer>
//                 <p className="flex items-center justify-end float-right gap-3">
//                   {initialData?.id && (
//                     <div
//                       variant="solid"
//                       color="red-600"
//                       onClick={() => {
//                         setupd_data([]);
//                         setrender_flag(!render_flag);
//                       }}
//                       loading={isSubmitting}
//                       style={{
//                         width: "88px",
//                         cursor: "pointer",
//                         backgroundColor: "red",
//                         borderRadius: "5px",
//                         color: "#fff",
//                         height: "35px",
//                         display: "flex",
//                         justifyContent: "center",
//                         alignItems: "center",
//                       }}
//                     >
//                       <b>Reset</b>
//                     </div>
//                   )}
//                   <Button
//                     loading={isSubmitting}
//                     className="w-24"
//                     variant="solid"
//                     type="submit"
//                     size={"sm"}
//                   >
//                     {initialData?.id ? "Update" : "Save"}
//                   </Button>
//                 </p>
//               </Form>
//             )}
//           </Formik>
//         </div>

//         <div className="absolute right-5 top-[-15px] bg-[#fff] pt-1 px-2 border">
//           <Checkbox
//             checked={school_activity}
//             onChange={() => {
//               setschool_activity(!school_activity);
//             }}
//           >
//             School Activity
//           </Checkbox>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ActivityPage_1;






import React, { useEffect, useState } from "react";
import {
  Input,
  Button,
  Checkbox,
  FormItem,
  FormContainer,
  Alert,
  DatePicker,
  TimeInput,
  InputGroup,
  Select,
} from "components/ui";

import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import {
  create_school_activity_api,
  update_school_activity_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { add_days } from "utilities/Inc_dec_days";
import { useSelector } from "react-redux";
import { FaAngleDown } from "react-icons/fa";

const validationSchema = Yup.object().shape({
  title: Yup.string().required(" "),
  start_date: Yup.string().required(" "),
  // end_date: Yup.string().required(' '),
  // activity_time: Yup.string().required('Required')
});

const ActivityPage_1 = (props) => {
  const [dateRange, setDateRange] = useState("");
  const [timeValue, setTimeValue] = useState("");
  const [school_activity, setschool_activity] = useState(false);
  const [date_changed, setdate_changed] = useState(false);
  const {
    initialData,
    setupd_data,
    render_flag,
    setrender_flag,
    get_school_activity,
    setactivity_arr
  } = props;

  const handleRangePickerChange = (date) => {
    console.log("Selected range date", date);
    setDateRange(date);
  };

  // useEffect(() => {
  // set
  // }, [])

  // useEffect(() => {
  //   setschool_activity(initialData.school_activity);
  //   // Splitting the class_ids from initialData and storing in a variable
  //   // Splitting the class_ids from initialData and storing in a variable
  //   const classIds = initialData?.class_ids?.split(",") || []; // Default to an empty array if undefined

  //   // Setting the checkbox list
  //   setcheckboxlist(classIds);

  //   // Filtering class options based on the classIds and then mapping to their labels

  //   const filteredData = class_data.filter((item) =>
  //     initialData?.class_ids?.split(",").includes(item.id.toString())
  //   );
  //   setclass_names(filteredData?.map((item) => item?.class_name)?.toString());
  //   // setdate_changed(true);
  // }, [initialData]);
  useEffect(() => {
    setschool_activity(initialData.school_activity);
    // Splitting the class_ids from initialData and storing in a variable
    // Splitting the class_ids from initialData and storing in a variable
    const classIds = initialData?.class_ids?.split(",").map(String) || []; // Default to an empty array if undefined

    // Setting the checkbox list
    // setcheckboxlist(classIds);
    setcheckboxlist(classIds);

    // Filtering class options based on the classIds and then mapping to their labels

    const filteredData = class_data.filter((item) =>
      classIds.includes(item.id.toString())
    );
    setclass_names(filteredData?.map((item) => item?.class_name)?.toString());
    // setdate_changed(true);
  }, [initialData]);
  const create_school_activity = (values, setSubmitting) => {
    // const currentDate = new Date(values.activity_time);
    // const hours = currentDate.getHours();
    // const minutes = currentDate.getMinutes();
    // const activity_time = hours + ":" + minutes;
    let activity_time = null;

    if (values.activity_time) {
      const currentDate = new Date(values.activity_time);
      const hours = currentDate.getHours().toString().padStart(2, "0");
      const minutes = currentDate.getMinutes().toString().padStart(2, "0");
      activity_time = `${hours}:${minutes}`;
    }
    create_school_activity_api({
      ...values,
      // start_date: add_days(values.start_date, 1),
      start_date: date_changed
        ? add_days(values.start_date, 1)
        : values.start_date,
      end_date: add_days(values.end_date, 1),
      school_activity,
      activity_time,
      class_ids: checkboxlist?.toString(),
    })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "Successfully created activity!");
          setSubmitting(false);
          // get_school_activity();
          setactivity_arr((prev) => [res.data.response, ...prev])
          setrender_flag(!render_flag);
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  const update_school_activity = (values, setSubmitting) => {
    setSubmitting(true);

    // const currentDate = new Date(values.activity_time);
    // const hours = currentDate.getHours();
    // const minutes = currentDate.getMinutes();
    // const activity_time = `${hours}:${minutes}`;
    let activity_time = null;

    if (values.activity_time) {
      const currentDate = new Date(values.activity_time);
      const hours = currentDate.getHours().toString().padStart(2, "0");
      const minutes = currentDate.getMinutes().toString().padStart(2, "0");
      activity_time = `${hours}:${minutes}`;
    }
    update_school_activity_api({
      ...values,
      start_date: add_days(values.start_date, 1),
      end_date: values.end_date ? add_days(values.end_date, 1) : null, // ✅ use null if not provided
      school_activity,
      activity_time,
      class_ids: checkboxlist?.toString(),
    })
      .then((res) => {
        // console.log(res.data);

        if (res.data?.status == 1) {
          OpenNotification("success", "Successfully updated activity!");
          setSubmitting(false);
          // get_school_activity();
          setupd_data("");
          setactivity_arr((prev) => [
            res.data.data[0],
            ...prev.filter((item) => item.id !== res.data.data[0].id),
          ]);


          setrender_flag(!render_flag);
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occurred!");
      });
  };

  const class_data = useSelector((state) => state.base.class_data.classes);
  const [class_names, setclass_names] = useState("");

  const class_options = [
    // {
    //   label: 'All',
    //   value: null
    // },
    ...class_data.map((item) => {
      return {
        label: item.class,
        value: item.id,

        fee_profile: item.fee_profile,
      };
    }),
  ];
  const [checkboxlist, setcheckboxlist] = useState(initialData?.class_ids?.split(',') || []);
  return (
    <>
      <div
        className="relative  top-0 col-span-1 border   p-4 rounded-lg bg-white py-5 ml-2"
        style={{ flex: 1, height: "230px" }}
      >
        <div className={""}>
          <Formik
            initialValues={
              initialData?.id
                ? initialData
                : {
                  title: "",
                  start_date: new Date(),
                  end_date: "",
                  activity_time: "",
                  date_changed: false,
                }
            }
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting }) => {
              if (checkboxlist.length == 0) {
                OpenNotification("danger", "Please select at least one class!");
                setSubmitting(false);
                return;
              }
              if (initialData?.id) {
                update_school_activity(values, setSubmitting);
              } else {
                create_school_activity(values, setSubmitting);
              }
            }}
          >
            {({ values, touched, errors, isSubmitting }) => (
              <Form>
                <FormContainer>
                  <div className="flex items-center space-x-4">
                    {" "}
                    {/* Flex container for side-by-side layout */}
                    <FormItem
                      className="w-full mt-2 mb-4 flex-grow" // Ensure it can grow
                      label="Activity Name"
                      style={{ margin: 0 }}
                      invalid={errors.title && touched.title}
                      errorMessage={errors.title}
                    >
                      <Field
                        name="title"
                        size="sm"
                        placeholder="Name"
                        component={Input}
                      />
                    </FormItem>
                    <FormItem
                      className=" mt-2 mb-4 flex-grow" // Ensure it can grow
                      label="Classes"
                      style={{ margin: 0 }}
                    >

                      <span
                        onMouseOver={() => {
                          document.getElementById("class_ddl").style.display =
                            "block";
                        }}
                        onMouseOut={() => {
                          document.getElementById("class_ddl").style.display =
                            "none";
                        }}
                        className="w-[200px] border border-1 rounded-md px-2"
                        size={"sm"}
                        style={{
                          color: "inherit",
                          position: "relative",
                          fontWeight: "400",
                          display: "flex",
                          alignItems: "center",
                          // justifyContent: "space-between",
                          // backgroundColor: "red",
                          height: "40px",
                        }}
                      >
                        <span>
                          {class_names.length > 0
                            ? class_names.length > 14
                              ? class_names.slice(0, 14) + "...more"
                              : class_names
                            : "Class"}
                        </span>
                        <FaAngleDown />
                        <div
                          id="class_ddl"
                          style={{
                            position: "absolute",
                            zIndex: 10000,
                            backgroundColor: "#fff",
                            maxHeight: "300px",
                            overflowY: "auto",
                            display: "none",
                            left: "0%",
                            top: "35px",
                            width: "100%",
                          }}
                        >
                          {
                            <Checkbox.Group
                              vertical
                              value={checkboxlist}
                              // onChange={(e) => {
                              //   if (e.includes("ALL")) {
                              //     // Handle "All" selection
                              //     const allValues = class_options.map((el) => el.value);
                              //     if (checkboxlist.length === class_options.length) {
                              //       // Already all selected, deselect all
                              //       setcheckboxlist([]);
                              //       setclass_names("");
                              //     } else {
                              //       // Select all
                              //       setcheckboxlist(allValues);
                              //       setclass_names(class_options.map((el) => el.label).toString());
                              //     }
                              //   } else {
                              //     // Handle individual selections
                              //     setcheckboxlist(e);
                              //     const selectedLabels = class_options
                              //       .filter((el) => e.includes(el.value))
                              //       .map((el) => el.label)
                              //       .toString();
                              //     setclass_names(selectedLabels);
                              //   }
                              // }}
                              onChange={(e) => {
                                if (e.includes("ALL")) {
                                  // Handle "All" selection
                                  const allValues = class_options.map((el) => el.value.toString());
                                  if (checkboxlist.length === class_options.length) {
                                    // Already all selected, deselect all
                                    setcheckboxlist([]);
                                    setclass_names("");
                                  } else {
                                    // Select all
                                    setcheckboxlist(allValues);
                                    setclass_names(class_options.map((el) => el.label).toString());
                                  }
                                } else {
                                  // Handle individual selections
                                  // setcheckboxlist(e);
                                  setcheckboxlist(e.map(String));

                                  const selectedLabels = class_options
                                    .filter((el) => e.includes(el.value.toString()))
                                    .map((el) => el.label)
                                    .toString();
                                  setclass_names(selectedLabels);
                                }
                              }}
                              className="border"
                              style={{ width: "100%" }}
                            >
                              {/* All Option */}
                              <div
                                className="py-1 pl-2 border-b"
                                style={{
                                  backgroundColor: "#fff",
                                  display: "flex",
                                  alignItems: "center",
                                }}
                              >
                                <Checkbox
                                  value="ALL"
                                  checked={checkboxlist.length === class_options.length}
                                  className="bg-white w-full"
                                >
                                  All
                                </Checkbox>
                              </div>

                              {/* Individual Options */}
                              {class_options.map((el, index) => (
                                <div
                                  key={el.value}
                                  className="py-1 pl-2 border-b"
                                  style={{
                                    backgroundColor: "#fff",
                                    display: "flex",
                                    alignItems: "center",
                                  }}
                                >
                                  <Checkbox
                                    // value={el.value}
                                    // checked={checkboxlist.includes(el.value)}
                                    value={el?.value?.toString()}
                                    checked={checkboxlist?.includes(el?.value?.toString())}
                                    className="bg-white w-full"
                                  >
                                    {el.label}
                                  </Checkbox>
                                </div>
                              ))}
                            </Checkbox.Group>

                          }
                        </div>
                      </span>
                    </FormItem>
                  </div>

                  <div className="flex items-center gap-1">
                    <InputGroup>
                      <FormItem
                        className="mb-3"
                        label="Start Date"
                        style={{ margin: 0 }}
                        invalid={errors.start_date && touched.start_date}
                        errorMessage={errors.start_date}
                      >
                        <Field name="start_date">
                          {({ field, form }) => (
                            <DatePicker
                              className="w-full"
                              placeholder="Start Date"
                              size="sm"
                              field={field}
                              form={form}
                              value={field.value}
                              onChange={(option) => {
                                form.setFieldValue(field.name, option || "");
                                setdate_changed(true);
                              }}
                            />
                          )}
                        </Field>
                      </FormItem>
                      <FormItem
                        className="mb-3"
                        label="End Date"
                        style={{ margin: 0 }}
                        invalid={errors.end_date && touched.end_date}
                        errorMessage={errors.end_date}
                      >
                        <Field name="end_date">
                          {({ field, form }) => (
                            <DatePicker
                              className="w-full "
                              placeholder="End Date"
                              size="sm"
                              field={field}
                              form={form}
                              value={field.value}
                              onChange={(option) => {
                                form.setFieldValue(field.name, option || "");
                              }}
                            />
                          )}
                        </Field>
                      </FormItem>
                    </InputGroup>
                    <FormItem
                      className="w-full mb-3"
                      label="Time"
                      style={{ margin: 0 }}
                      invalid={errors.activity_time && touched.activity_time}
                      errorMessage={errors.activity_time}
                    >
                      <Field name="activity_time">
                        {({ field, form }) => (
                          <TimeInput
                            value={field.value}
                            onChange={(value) => {
                              form.setFieldValue(field.name, value || "");
                              // setTimeValue(value);
                            }}
                            clearable={false}
                            size="sm"
                          />
                        )}
                      </Field>
                    </FormItem>
                  </div>
                </FormContainer>
                <p className="flex items-center justify-end float-right gap-3">
                  {initialData?.id && (
                    <div
                      variant="solid"
                      color="red-600"
                      onClick={() => {
                        setupd_data([]);
                        setrender_flag(!render_flag);
                      }}
                      loading={isSubmitting}
                      style={{
                        width: "88px",
                        cursor: "pointer",
                        backgroundColor: "red",
                        borderRadius: "5px",
                        color: "#fff",
                        height: "35px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <b>Reset</b>
                    </div>
                  )}
                  <Button
                    // loading={isSubmitting}
                    className="w-24"
                    variant="solid"
                    type="submit"
                    size={"sm"}
                  >
                    {initialData?.id ? "Update" : "Save"}
                  </Button>
                </p>
              </Form>
            )}
          </Formik>
        </div>

        <div className="absolute right-5 top-[-15px] bg-[#fff] pt-1 px-2 border">
          <Checkbox
            checked={school_activity}
            onChange={() => {
              setschool_activity(!school_activity);
            }}
          >
            School Activity
          </Checkbox>
        </div>
      </div>
    </>
  );
};

export default ActivityPage_1;
