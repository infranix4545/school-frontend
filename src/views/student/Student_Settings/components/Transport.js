// import React, { useEffect, useState } from "react";
// import {
//   FormContainer,
//   FormItem,
//   Tabs,
//   Select,
//   Card,
//   Button,
//   Input,
// } from "components/ui";
// import { Radio } from "components/ui";
// import { Form, Formik, Field } from "formik";
// // import { Input } from 'postcss'
// import {
//   create_st_transport_api,
//   get_routes_api,
//   get_st_tranport_data,
//   upd_st_transport_api,
// } from "services/SchoolService";
// import * as Yup from "yup";
// import OpenNotification from "utilities/ToastNotification";

// const Transport = ({
//   reg_no,
//   st_transport_data,
//   setst_transport_data,
//   get_pickups,
//   st_vehicle_data,
//   setst_vehicle_data,
//   get_transports,
//   student_details,
//   selected_transport,
//   st_pickup_arr,
//   setst_pickup_arr,
//   setselected_transport,
//   promotion_id,
//   set_all_transport_data,
//   all_transport_data
// }) => {

//   const [value, setValue] = useState("Banana");
//   const [exemption, setexemption] = useState(
//     selected_transport?.id ? selected_transport?.exemption : 0
//   );

//   useEffect(() => {
//     setexemption(selected_transport?.exemption);
//   }, [selected_transport]);

//   const onChange = (val) => {
//     setValue(val);
//   };
//   const options = [
//     { value: "foo", label: "Foo" },
//     { value: "bar", label: "Bar" },
//   ];

//   const way_options = [
//     { value: 1, label: "One Way" },
//     { value: 2, label: "Two Way" },
//   ];

//   // const pick_up_options = []

//   // console.log("selected_transport",selected_transport);

//   const fare =
//     selected_transport?.trip_type == 2
//       ? selected_transport?.routes_table?.two_way_fare ||
//       selected_transport?.charge ||
//       0
//       : selected_transport?.routes_table?.one_way_fare ||
//       selected_transport?.charge ||
//       0;
//   const initialData = {
//     vehicle_type: 2,
//     pickup_point: "",
//     location_name: "",
//     vehicle: "",
//     way: 2,
//     route_id: "",
//     charge: 0,
//     exemption: 0,
//     promotion_id,
//     // promotion_id:0
//   };
//   const initialData_1 = {
//     id: selected_transport?.id,
//     vehicle_type: selected_transport?.id
//       ? selected_transport?.routes_table?.transports_table.transport_type
//       : 1,
//     pickup_point: selected_transport?.id
//       ? selected_transport?.routes_table?.pickup_id ||
//       selected_transport?.pickup_id
//       : "",
//     location_name: selected_transport?.id
//       ? selected_transport?.location_name || selected_transport?.pickup_point
//       : "",
//     vehicle: selected_transport?.id
//       ? selected_transport?.vehicle_id
//       : "",
//     way: selected_transport?.id ? selected_transport?.trip_type : 1,
//     route_id: selected_transport?.id ? selected_transport?.route_id : "",
//     charge: fare,
//     exemption: selected_transport?.id ? selected_transport?.exemption : 0,
//     one_way_fare: selected_transport?.routes_table?.one_way_fare || 0,
//     two_way_fare: selected_transport?.routes_table?.two_way_fare || 0,
//     promotion_id,
//     // promotion_id:0
//   };

//   //   const validationSchema = Yup.object().shape({
//   //     pickup_point: Yup.string().required(" "),
//   //     vehicle: Yup.string().required(" "),
//   //   });
//   // console.log("selected_transport", selected_transport);

//   const create_student_transport = (values) => {
//     // console.log({
//     //   ...values,
//     //   trip_type: values.way,
//     //   // exemption: parseInt(exemption) == null ? 0 : parseInt(exemption),
//     //   exemption: isNaN(parseInt(exemption)) ? 0 : parseInt(exemption),

//     //   promotion_id,
//     // });


//     create_st_transport_api({
//       ...values,
//       trip_type: values.way,
//       // exemption: parseInt(exemption) == null ? 0 : parseInt(exemption),
//       exemption: isNaN(parseInt(exemption)) ? 0 : parseInt(exemption),

//       promotion_id,
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           setselected_transport({
//             charge: res.data.resp?.charge,
//             location_name: res.data.resp?.pickup_point,
//             exemption,
//             id: res.data.resp?.id,
//             pickup_id: values?.pickup_point,
//           });
//           OpenNotification(
//             "success",
//             "Student transport created successfully!"
//           );
//         }
//       })
//       .catch((err) => {
//         OpenNotification("danger", "Some error occured!");
//       });

//   };

//   const update_student_transport = (values) => {
//     console.log("values", values);

//     upd_st_transport_api({
//       ...values,
//       trip_type: values.way,
//       exemption: isNaN(parseInt(exemption)) ? 0 : parseInt(exemption),
//     })
//       .then((res) => {
//         if (res.data.status == 1) {
//           setselected_transport({
//             charge: values.charge,
//             location_name: values.location_name,
//             exemption,
//             id: res.data.resp?.id,
//             vehicle_type: values?.vehicle_type,
//           });
//           OpenNotification("success", "Student transport update successfully!");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occured!");
//       });
//   };
//   const [routes_arr, setroutes_arr] = useState([]);

//   const get_routes = () => {
//     if (promotion_id > 0)
//       get_routes_api()
//         .then((res) => {
//           setroutes_arr(
//             res.data.map((item) => {
//               return {
//                 label:
//                   item?.seats_taken +
//                   "/" +
//                   item?.transports_table?.capacity +
//                   " ~ (" +
//                   item?.transports_table?.vehicle_num +
//                   ")" +
//                   " ~ " +
//                   item?.transports_table?.staff?.name,
//                 value:
//                   item?.pickup_id +
//                   "," +
//                   item?.vehicle_id +
//                   "," +
//                   item?.one_way_fare +
//                   "," +
//                   item?.two_way_fare +
//                   "," +
//                   item?.transports_table?.transport_type,
//               };
//             })
//           );
//         })
//         .catch((err) => {
//           console.log(err);
//         });
//   };

//   // useEffect(get_routes, []);
//   // console.log("st_pickup_arr", st_pickup_arr);
//   // console.log(all_transport_data);
//   // console.log("routes_arr", routes_arr);
//   useEffect(() => {
//     if (!selected_transport?.id || !all_transport_data?.length) return;

//     const routes_table_data = all_transport_data.find(
//       (item) => item?.id == selected_transport?.routes_table?.pickup_id
//     );

//     if (routes_table_data?.transports?.length > 0) {
//       const transportOptions = routes_table_data.transports.map((item) => {
//         return {
//           label: `${item?.seats_taken || 0}/${item?.capacity || 0} ~ (${item?.vehicle_num || "N/A"}) ~ ${item?.driver_name || "Driver"}`,
//           value: [
//             item?.pickup_id,
//             item?.vehicle_id,
//             item?.one_way_fare,
//             item?.two_way_fare,
//             routes_table_data?.routes_tables?.[0]?.transports_table?.transport_type || 1
//           ].join(","),
//         };
//       });

//       setroutes_arr(transportOptions);
//     } else {
//       setroutes_arr([]);
//     }
//   }, [selected_transport?.id, all_transport_data]);


//   // console.log(routes_arr.length > 0 &&
//   //   routes_arr.filter((el) => {
//   //     return el.value?.split(",")[1] == values.pickup_point;
//   //   }));
//   // console.log("routes_arr",routes_arr);

//   // console.log("values",values);
// // console.log("all_transport_data",all_transport_data);

//   return (
//     <div>
//       <Formik
//         initialValues={selected_transport?.id ? initialData_1 : initialData}
//         onSubmit={(values, { setSubmitting }) => {
//           if (selected_transport?.id > 0) {
//             update_student_transport(values);
//           } else if (student_details) {
//             create_student_transport(values);
//           } else {
//             OpenNotification("danger", "Enter registration no of the student");
//           }
//         }}
//       // validationSchema={validationSchema}
//       >
//         {({ values, touched, errors, resetForm }) => {


//           return (
//             <>
//               <Form>
//                 <FormContainer>
//                   <FormItem
//                     label=""
//                     style={{ margin: "0px", padding: "0px" }}
//                     className="m-0 p-0 my-2"
//                   >
//                     <Field name="vehicle_type">
//                       {({ field, form }) => (
//                         <Radio.Group
//                           value={field.value}
//                           onChange={(val) => {
//                             form.setFieldValue(field.name, val);
//                             form.setFieldValue("charge", 0);
//                             form.setFieldValue("vechiles", "");
//                             form.setFieldValue("pickup_point", "");

//                             values.pickup_point = "";
//                             values.charge = "";
//                             values.vehicle = "";
//                           }}
//                         >
//                           <Radio value={2}>Bus</Radio>
//                           <Radio value={1}>Rickshaw</Radio>
//                           <Radio value={3}>Van</Radio>
//                         </Radio.Group>
//                       )}
//                     </Field>
//                   </FormItem>
//                   {/* <div className="grid grid-cols-2 grid-flow-col gap-2">
//                     <div>

//                       <FormItem
//                         label=""
//                         style={{ margin: "0px", padding: "0px", width: "30%" }}
//                         invalid={errors.pickup_point && touched.pickup_point}
//                         errorMessage={errors.pickup_point}
//                         className="m-0 p-0 my-2"
//                       >
//                         <Field size="sm" name="pickup_point">
//                           {({ field, form }) => (
//                             <Select
//                               field={field}
//                               form={form}
//                               size="sm"
//                               placeholder="Select pickup point.."
//                               options={st_pickup_arr}
//                               value={
//                                 st_pickup_arr.length > 0 &&
//                                 st_pickup_arr.filter((el) => {
//                                   return el.value == field.value;
//                                 })
//                               }
//                               onChange={(e) => {
//                                 form.setFieldValue(field.name, e.value);
//                                 form.setFieldValue("route_id", e.value);
//                                 form.setFieldValue("vehicle", e.value);

//                                 form.setFieldValue(
//                                   "location_name",
//                                   e.label?.split(" ")?.[0]
//                                 );

//                                 values.charge = "";
//                                 values.vehicle = "";
//                                 values.location_name = e.label;
//                                 get_transports(values.vehicle_type, e.value);
//                               }}
//                             />
//                           )}
//                         </Field>
//                       </FormItem>
//                     </div>
//                     <div>
//                       <FormItem
//                         label=""
//                         style={{ margin: "0px", padding: "0px", width: "70%" }}
//                         invalid={errors.pickup_point && touched.pickup_point}
//                         errorMessage={errors.pickup_point}
//                         className="m-0 p-0 my-2"
//                       >
//                         <Field size="sm" name="vechiles">
//                           {({ field, form }) => (
//                             <Select
//                               field={field}
//                               isDisabled={!values?.pickup_point}
//                               form={form}
//                               size="sm"
//                               placeholder="Select Vechile"
//                               options={
//                                 routes_arr.length > 0 &&
//                                 routes_arr.filter((el) => {
//                                   return (
//                                     el.value?.split(",")[0] ==
//                                     values.pickup_point  && el.value?.split(",")[4] ==  values?.vehicle_type
//                                   );
//                                 })
//                               }
//                               value={
//                                 routes_arr.length > 0 &&
//                                 routes_arr.filter((el) => {
//                                   return el.value?.split(",")[1] == field.value;
//                                 })
//                               }
//                               onChange={(e) => {
//                                 form.setFieldValue(
//                                   field.name,
//                                   e?.value?.split(",")[1]
//                                 );
//                                 const newCharge = e?.value?.split(",")[3];
//                                 console.log(field.name);
//                                 form.setFieldValue("charge", newCharge);
//                               }}
//                             />
//                           )}
//                         </Field>
//                       </FormItem>
//                     </div>
//                   </div> */}
//                   <div className="flex flex-row">
//                     <div className="col-span-1" style={{ width: "60%" }}>
//                       <FormItem
//                         label=""
//                         style={{ margin: "0px", padding: "0px" }}
//                         invalid={errors.pickup_point && touched.pickup_point}
//                         errorMessage={errors.pickup_point}
//                         className="m-0 p-0 my-2"
//                       >
//                         <Field size="sm" name="pickup_point">
//                           {({ field, form }) => (
//                             <Select
//                               field={field}
//                               form={form}
//                               size="sm"
//                               placeholder="Select pickup point.."
//                               options={st_pickup_arr?.filter((item) => item?.flag == values?.vehicle_type)?.sort()}
//                               value={
//                                 st_pickup_arr.length > 0 &&
//                                 st_pickup_arr.filter((el) => {
//                                   return el.value == field.value;
//                                 })
//                               }
//                               onChange={(e) => {
//                                 form.setFieldValue(field.name, e.value);

//                                 // form.setFieldValue("route_id", e.value);
//                                 // form.setFieldValue("vehicle", e.value);

//                                 form.setFieldValue(
//                                   "location_name",
//                                   e.label?.split(" ")?.[0]
//                                 );
//                                 const routes_table_data = all_transport_data?.find(
//                                   (item) => item?.id == e.value
//                                 );

//                                 if (routes_table_data?.transports) {
//                                   const transportOptions = routes_table_data?.transports?.map((item) => {
//                                     return {
//                                       label: `${item?.seats_taken || 0}/${item?.capacity || 0} ~ (${item?.vehicle_num || "N/A"}) ~ ${item?.driver_name || "Driver"}`,
//                                       value: [
//                                         item?.pickup_id,
//                                         item?.vehicle_id,
//                                         item?.one_way_fare,
//                                         item?.two_way_fare,
//                                         routes_table_data?.routes_tables?.[0]?.transports_table?.transport_type || 1,
//                                         item?.route_id,
//                                       ].join(","),
//                                     };
//                                   });

//                                   // Set the options in state
//                                   setroutes_arr(transportOptions);
// // console.log("transportOptions",transportOptions);

//                                   // ✅ Set the first transport's vehicle_id in the form (2nd value in CSV)
//                                   if (transportOptions?.length > 0) {
//                                     const firstVehicleId = transportOptions[0].value.split(",")[1];
//                                     form.setFieldValue("vehicle", firstVehicleId);
//                                     const fix_charge = transportOptions?.filter((item) => {
//                                       return item?.value?.split(",")[1] == firstVehicleId
//                                     })

//                                     if (values.way == 1) {
//                                       form.setFieldValue("charge", fix_charge[0]?.value?.split(',')[2]);
//                                     } else {
//                                       // values.charge = fix_charge[0]?.value?.split(',')[3];
//                                       form.setFieldValue("charge", fix_charge[0]?.value?.split(',')[3]);

//                                     }
//                                   }

//                                 } else {
//                                   setroutes_arr([]); // fallback in case no transports
//                                 }

//                                 values.charge = "";
//                                 values.vehicle = "";
//                                 values.location_name = e.label;
//                               }}
//                             />
//                           )}
//                         </Field>
//                       </FormItem>
//                     </div>
//                     <div className="col-span-1 ml-2" style={{ width: "100%" }}>
//                       <FormItem
//                         label=""
//                         style={{ margin: "0px", padding: "0px" }}
//                         invalid={errors.pickup_point && touched.pickup_point}
//                         errorMessage={errors.pickup_point}
//                         className="m-0 p-0 my-2"
//                       >
//                         <Field size="sm" name="vehicle">
//                           {({ field, form }) => (
//                             <Select
//                               field={field}
//                               isDisabled={!values?.pickup_point}
//                               form={form}
//                               size="sm"
//                               placeholder="Select Vechile"
//                               options={
//                                 routes_arr?.length > 0 &&
//                                 routes_arr?.filter((el) => {
//                                   return (
//                                     el.value?.split(",")[0] ==
//                                     values.pickup_point &&
//                                     el.value?.split(",")[4] ==
//                                     values?.vehicle_type
//                                   );
//                                 })
//                               }
//                               value={
//                                 routes_arr.length > 0 &&
//                                 routes_arr.filter((el) => {
//                                   return el.value?.split(",")[1] == values.vehicle;
//                                 })
//                               }
//                               onChange={(e) => {
//                                 form.setFieldValue(
//                                   field.name,
//                                   e?.value?.split(",")[1]
//                                 );
//                                 const newCharge = e?.value?.split(",")[3];
//                                 form.setFieldValue("charge", newCharge);
//                                 const new_route_id = e?.value?.split(",")[5];
//                                 form.setFieldValue("route_id", new_route_id);
//                               }}
//                             />
//                           )}
//                         </Field>
//                       </FormItem>
//                     </div>
//                   </div>
//                 </FormContainer>

//                 <FormContainer className="flex gap-5">
//                   {/* <FormItem
//                                 label=""
//                                 className="flex-1"
//                                 invalid={errors.vehicle && touched.vehicle}
//                                 errorMessage={errors.vehicle}
//                             >
//                                 <Field name="vehicle">
//                                     {({ field, form }) => (
//                                         <Select
//                                             placeholder="Select vehicle.."
//                                             field={field}
//                                             form={form}
//                                             options={st_vehicle_data}
//                                             value={st_vehicle_data.length > 0 && st_vehicle_data.filter((el) => { return el.value == field.value })}
//                                             onChange={(e) => {
//                                                 form.setFieldValue(
//                                                     field.name,
//                                                     e.value
//                                                 );
//                                                 // console.log(values.pickup_point);
//                                                 values.route_id = e.route_id
//                                                 values.charge = e.one_way_fare;
//                                                 values.one_way_fare = e.one_way_fare;
//                                                 values.two_way_fare = e.two_way_fare;

//                                             }}
//                                             size="sm"
//                                         />
//                                     )}
//                                 </Field>
//                             </FormItem> */}

//                   <FormItem label="" className="flex-1">
//                     <Field name="way">
//                       {({ field, form }) => (
//                         <Select
//                           field={field}
//                           form={form}
//                           options={way_options}
//                           isDisabled={!values.vehicle}
//                           size="sm"
//                           placeholder="Way"
//                           value={way_options.filter((el) => {
//                             return el.value == field.value;
//                           })}
//                           onChange={(e) => {
//                             form.setFieldValue(field.name, e.value);
//                             // const newCharge =
//                             //   e.value == 1
//                             //     ? st_vehicle_data[0].one_way_fare
//                             //     : st_vehicle_data[0].two_way_fare;
//                             // form.setFieldValue("charge", newCharge);

//                             const fix_charge = routes_arr?.filter((item) => {
//                               return item?.value?.split(",")[1] == values?.vehicle
//                             })

//                             if (e.value == 1) {
//                               form.setFieldValue("charge", fix_charge[0]?.value?.split(',')[2]);
//                             } else {
//                               // values.charge = fix_charge[0]?.value?.split(',')[3];
//                               form.setFieldValue("charge", fix_charge[0]?.value?.split(',')[3]);

//                             }
//                           }}
//                         />
//                       )}
//                     </Field>
//                   </FormItem>
//                 </FormContainer>
//                 <div>
//                   <Card
//                     bodyClass="p-0 m-0 flex flex-col justify-between w-full h-full relative"
//                     className=" w-full rounded-none border-0 "
//                   >
//                     <div>
//                       <p className="flex items-center">
//                         <span className="w-[130px] m-1 font-semibold inline-block flex justify-between items-center">
//                           <span>Pickup point</span>
//                           <span>:</span>
//                         </span>
//                         <span className="ml-2">
//                           {
//                             st_pickup_arr.filter((el) => {
//                               return el.value == values.pickup_point;
//                             })[0]?.label
//                           }
//                         </span>
//                       </p>
//                       <div className="flex items-center relative">
//                         <span className="w-[130px] m-1 font-semibold inline-block flex justify-between items-center">
//                           <span>Charge</span>
//                           <span>:</span>
//                         </span>
//                         <span className="ml-2">{"₹" + values.charge}</span>
//                       </div>
//                       <div className="flex items-center relative">
//                         <span className="w-[130px] m-1 font-semibold inline-block flex justify-between items-center">
//                           <span>Exemption (in %)</span>
//                           <span>:</span>
//                         </span>
//                         <Input
//                           className="w-28 ml-2"
//                           size="sm"
//                           autoComplete="off"
//                           name="exemption"
//                           value={exemption}
//                           onChange={(e) => {
//                             const value = e.target.value;
//                             if (/^\d*$/.test(value)) {
//                               // Regular expression to allow only numeric characters
//                               setexemption(value);
//                             }
//                           }}
//                           placeholder="Exemption %"
//                         />
//                       </div>
//                     </div>
//                   </Card>
//                   <div className=" mx-2 mb-2 flex flex-row-reverse ">
//                     <Button
//                       className="cursor-pointer"
//                       size="sm"
//                       type="submit"
//                       variant="solid"
//                     >
//                       {selected_transport?.id ? "Update" : "Save"}
//                     </Button>
//                   </div>
//                 </div>
//               </Form>
//             </>
//           );
//         }}
//       </Formik>
//     </div>
//   );
// };

// export default Transport;



import React, { useEffect, useState } from "react";
import {
  FormContainer,
  FormItem,
  Tabs,
  Select,
  Card,
  Button,
  Input,
} from "components/ui";
import { Radio } from "components/ui";
import { Form, Formik, Field } from "formik";

// import { Input } from 'postcss'
import {
  create_st_transport_api,
  get_routes_api,
  get_st_tranport_data,
  upd_st_transport_api,
} from "services/SchoolService";
import * as Yup from "yup";
import OpenNotification from "utilities/ToastNotification";
import { getKeyData } from "constants/app.constant";
import { useSelector } from "react-redux";

const Transport = ({
  reg_no,
  st_transport_data,
  setst_transport_data,
  get_pickups,
  st_vehicle_data,
  setst_vehicle_data,
  get_transports,
  student_details,
  selected_transport,
  st_pickup_arr,
  setst_pickup_arr,
  setselected_transport,
  promotion_id,
  set_all_transport_data,
  all_transport_data,
  matches,
}) => {
  const [value, setValue] = useState("Banana");
  const [exemption, setexemption] = useState(
    selected_transport?.id ? selected_transport?.exemption : 0
  );
  const [start_month, setstart_month] = useState(
    selected_transport?.id ? selected_transport?.start_month : 4
  );

  useEffect(() => {
    setexemption(selected_transport?.exemption);
  }, [selected_transport]);

  const onChange = (val) => {
    setValue(val);
  };
  const options = [
    { value: "foo", label: "Foo" },
    { value: "bar", label: "Bar" },
  ];

  const way_options = [
    { value: 1, label: "One Way" },
    { value: 2, label: "Two Way" },
  ];

  // const pick_up_options = []

  // console.log("selected_transport",selected_transport);

  const fare =
    selected_transport?.trip_type == 2
      ? selected_transport?.routes_table?.two_way_fare ||
      selected_transport?.charge ||
      0
      : selected_transport?.routes_table?.one_way_fare ||
      selected_transport?.charge ||
      0;
  const initialData = {
    vehicle_type: 2,
    pickup_point: "",
    location_name: "",
    vehicle: "",
    way: 2,
    route_id: "",
    charge: 0,
    exemption: 0,
    promotion_id,

    // promotion_id:0
  };
  const initialData_1 = {
    id: selected_transport?.id,
    vehicle_type: selected_transport?.id
      ? selected_transport?.routes_table?.transports_table.transport_type || selected_transport?.vehicle_type
      : 1,
    pickup_point: selected_transport?.id
      ? selected_transport?.routes_table?.pickup_id ||
      selected_transport?.pickup_id
      : "",
    location_name: selected_transport?.id
      ? selected_transport?.location_name
      : "",
    vehicle: selected_transport?.id ? selected_transport?.vehicle_id || selected_transport?.vehicle : "",
    way: selected_transport?.id ? selected_transport?.trip_type || selected_transport?.way : 1,
    route_id: selected_transport?.id ? selected_transport?.route_id || selected_transport?.route_id : "",
    charge: fare,
    exemption: selected_transport?.id ? selected_transport?.exemption : 0,
    one_way_fare: selected_transport?.routes_table?.one_way_fare || 0,
    two_way_fare: selected_transport?.routes_table?.two_way_fare || 0,
    promotion_id,
    // promotion_id:0
  };

  //   const validationSchema = Yup.object().shape({
  //     pickup_point: Yup.string().required(" "),
  //     vehicle: Yup.string().required(" "),
  //   });
  // console.log("selected_transport", selected_transport);

  const fee_setting_data = getKeyData("fs") || {};

  const create_student_transport = (values) => {

    create_st_transport_api({
      ...values,
      trip_type: values.way,
      // exemption: parseInt(exemption) == null ? 0 : parseInt(exemption),
      exemption: isNaN(parseFloat(exemption)) ? 0 : parseFloat(exemption),

      promotion_id,
      start_month: start_month,
      months: fee_setting_data?.filter((item) => item?.fee_type == "Transport")[0]?.particulars?.split(',') || ''
    })
      .then((res) => {
        if (res.data.status == 1) {
          setselected_transport({
            charge: res.data.resp?.charge,
            location_name: res.data.resp?.pickup_point,
            exemption,
            id: res.data.resp?.id,
            pickup_id: values?.pickup_point,
            vehicle_type: values?.vehicle_type,
            vehicle: values?.vehicle,
            charge: values?.charge,
            route_id: values?.route_id,
            start_month: start_month,
            way: values?.way
          });

          OpenNotification(
            "success",
            "Student transport created successfully!"
          );
        }
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occured!");
      });
  };

  const update_student_transport = (values) => {


    upd_st_transport_api({
      ...values,
      trip_type: values.way,
      // exemption: parseInt(exemption),
      promotion_id,
      exemption: isNaN(parseFloat(exemption)) ? 0 : parseFloat(exemption),
      months: fee_setting_data?.filter((item) => item?.fee_type == "Transport")[0]?.particulars?.split(','),
      start_month: start_month,


    })
      .then((res) => {
        if (res.data.status == 1) {
          // setselected_transport({
          //   charge: values.charge,
          //   location_name: values.location_name,
          //   exemption,
          //   vehicle_type: values?.vehicle_type,
          //   charge: values?.charge,
          //   route_id: values?.route_id,

          // });
          setselected_transport({
            charge: res.data.resp?.charge,
            location_name: res.data.resp?.pickup_point,
            exemption,
            id: res.data.resp?.id,
            pickup_id: values?.pickup_point,
            vehicle_type: values?.vehicle_type,
            vehicle: values?.vehicle,
            charge: values?.charge,
            route_id: values?.route_id,
            start_month: start_month,
            way: values?.way
          });

          OpenNotification("success", "Student transport update successfully!");
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };
  const [routes_arr, setroutes_arr] = useState([]);

  const get_routes = () => {
    if (promotion_id > 0)
      get_routes_api()
        .then((res) => {
          setroutes_arr(
            res.data.map((item) => {
              return {
                label:
                  item?.seats_taken +
                  "/" +
                  item?.transports_table?.capacity +
                  " ~ (" +
                  item?.transports_table?.vehicle_num +
                  ")" +
                  " ~ " +
                  item?.transports_table?.staff?.name,
                value:
                  item?.pickup_id +
                  "," +
                  item?.vehicle_id +
                  "," +
                  item?.one_way_fare +
                  "," +
                  item?.two_way_fare +
                  "," +
                  item?.transports_table?.transport_type,
              };
            })
          );
        })
        .catch((err) => {
          console.log(err);
        });
  };

  useEffect(() => {
    if (!selected_transport?.id || !all_transport_data?.length) return;

    const routes_table_data = all_transport_data.find((item) => {


      return (
        item?.id == selected_transport?.routes_table?.pickup_id ||
        item?.id == selected_transport?.pickup_id
      );
    });

    if (routes_table_data?.transports?.length > 0) {
      const transportOptions = routes_table_data.transports.map((item) => {
        return {
          label: `${item?.seats_taken || 0}/${item?.capacity || 0} ~ (${item?.vehicle_num || "N/A"
            }) ~ ${item?.driver_name || "Driver"}`,
          value: [
            item?.pickup_id,
            item?.vehicle_id,
            item?.one_way_fare,
            item?.two_way_fare,
            routes_table_data?.routes_tables?.[0]?.transports_table
              ?.transport_type || 1,
          ].join(","),
        };
      });

      setroutes_arr(transportOptions);
    } else {
      setroutes_arr([]);
    }
  }, [selected_transport?.id, all_transport_data]);
  const { session_list } = useSelector(state => state?.base)



  const month_options = [
    { value: '1', label: "Jan" },
    { value: '2', label: "Feb" },
    { value: '3', label: "Mar" },
    { value: '4', label: "Apr" },
    { value: '5', label: "May" },
    { value: '6', label: "Jun" },
    { value: '7', label: "Jul" },
    { value: '8', label: "Aug" },
    { value: '9', label: "Sept" },
    { value: '10', label: "Oct" },
    { value: '11', label: "Nov" },
    { value: '12', label: "Dec" }
  ];

  const months = month_options.map((item) => {
    return item.value
  })

  function getSortedMonths(startMonth) {
    const startIndex = month_options.findIndex(m => m.value === String(startMonth));
    return [
      ...month_options.slice(startIndex),
      ...month_options.slice(0, startIndex)
    ];
  }

  // Example usage
  const sorted = getSortedMonths(session_list?.session_start); // From April to March
  // console.log("st_pickup_arr", st_pickup_arr);
  // console.log("selected_transport?.id", selected_transport?.id);
  // console.log("initialData_1", initialData_1);

  return (
    <div>
      <Formik
        enableReinitialize={true}
        initialValues={selected_transport?.id ? initialData_1 : initialData}
        onSubmit={(values, { setSubmitting }) => {
          if (selected_transport?.id > 0) {
            update_student_transport(values);
          } else if (student_details) {
            create_student_transport(values);
          } else {
            OpenNotification("danger", "Enter registration no of the student");
          }
        }}
      >
        {({ values, touched, errors, resetForm }) => {
          // console.log(values);

          return (
            <>
              <Form>
                <FormContainer>
                  <FormItem
                    label=""
                    style={{ margin: "0px", padding: "0px" }}
                    className="m-0 p-0 my-2"
                  >
                    <Field name="vehicle_type">
                      {({ field, form }) => (
                        <Radio.Group
                          value={field.value}
                          onChange={(val) => {
                            form.setFieldValue(field.name, val);
                            form.setFieldValue("charge", 0);
                            form.setFieldValue("vechiles", "");
                            form.setFieldValue("pickup_point", "");

                            values.pickup_point = "";
                            values.charge = "";
                            values.vehicle = "";
                          }}
                        >
                          <Radio value={2}>Bus</Radio>
                          <Radio value={1}>Rickshaw</Radio>
                          <Radio value={3}>Van</Radio>
                        </Radio.Group>
                      )}
                    </Field>
                  </FormItem>

                  <div className="flex flex-row">
                    <div className="col-span-1" style={{ width: "60%" }}>
                      <FormItem
                        label=""
                        style={{ margin: "0px", padding: "0px" }}
                        invalid={errors.pickup_point && touched.pickup_point}
                        errorMessage={errors.pickup_point}
                        className="m-0 p-0 my-2"
                      >
                        <Field size="sm" name="pickup_point">
                          {({ field, form }) => (
                            <Select
                              field={field}
                              form={form}
                              size="sm"
                              placeholder={
                                matches ? "Select pickup point.." : "Select"
                              }
                              options={st_pickup_arr
                                ?.filter(
                                  (item) => item?.flag == values?.vehicle_type
                                )
                                ?.sort()}
                              value={
                                st_pickup_arr.length > 0 &&
                                st_pickup_arr.filter((el) => {
                                  return el.value == field.value;
                                })
                              }
                              onChange={(e) => {
                                form.setFieldValue(field.name, e.value);
                                // form.setFieldValue("route_id", e.value);
                                form.setFieldValue("vehicle", e.value);

                                form.setFieldValue(
                                  "location_name",
                                  e.label?.split(" ")?.[0]
                                );
                                const routes_table_data =
                                  all_transport_data?.find(
                                    (item) => item?.id == e.value
                                  );

                                if (routes_table_data?.transports) {
                                  const transportOptions = Array.from(
                                    new Map(
                                      (routes_table_data?.transports || []).map((item) => {
                                        const value = [
                                          item?.pickup_id,
                                          item?.vehicle_id,
                                          item?.one_way_fare,
                                          item?.two_way_fare,
                                          routes_table_data?.routes_tables?.[0]?.transports_table?.transport_type || 1,
                                          item?.route_id,
                                        ].join(",");

                                        const label = `${item?.seats_taken || 0}/${item?.capacity || 0
                                          } ~ (${item?.vehicle_num || "N/A"}) ~ ${item?.driver_name || "Driver"}`;

                                        return [value, { label, value }];
                                      })
                                    ).values()
                                  );

                                  setroutes_arr(transportOptions);


                                  // ✅ Set the first transport's vehicle_id in the form (2nd value in CSV)
                                  if (transportOptions?.length > 0) {
                                    const firstVehicleId =
                                      transportOptions[0].value.split(",")[1];
                                    const firstVehicleRouteId =
                                      transportOptions[0].value.split(",")[5];

                                    form.setFieldValue(
                                      "vehicle",
                                      firstVehicleId
                                    );
                                    form.setFieldValue(
                                      "route_id",
                                      firstVehicleRouteId
                                    );
                                    const fix_charge = transportOptions?.filter(
                                      (item) => {
                                        return (
                                          item?.value?.split(",")[1] ==
                                          firstVehicleId
                                        );
                                      }
                                    );

                                    if (values.way == 1) {
                                      form.setFieldValue(
                                        "charge",
                                        fix_charge[0]?.value?.split(",")[2]
                                      );
                                    } else {
                                      // values.charge = fix_charge[0]?.value?.split(',')[3];
                                      form.setFieldValue(
                                        "charge",
                                        fix_charge[0]?.value?.split(",")[3]
                                      );
                                    }
                                  }
                                } else {
                                  setroutes_arr([]); // fallback in case no transports
                                }

                                values.charge = "";
                                values.vehicle = "";
                                values.location_name = e.label;
                              }}
                            />
                          )}
                        </Field>
                      </FormItem>
                    </div>
                    <div className="col-span-1 ml-2" style={{ width: "100%" }}>
                      <FormItem
                        label=""
                        style={{ margin: "0px", padding: "0px" }}
                        invalid={errors.pickup_point && touched.pickup_point}
                        errorMessage={errors.pickup_point}
                        className="m-0 p-0 my-2"
                      >
                        <Field size="sm" name="vehicle">
                          {({ field, form }) => (
                            <Select
                              field={field}
                              isDisabled={!values?.pickup_point}
                              form={form}
                              size="sm"
                              placeholder="Select Vehicle"
                              options={
                                routes_arr?.length > 0 &&
                                routes_arr?.filter((el) => {
                                  return (
                                    el.value?.split(",")[0] ==
                                    values.pickup_point &&
                                    el.value?.split(",")[4] ==
                                    values?.vehicle_type
                                  );
                                })
                              }
                              value={
                                routes_arr.length > 0 &&
                                routes_arr.filter((el) => {
                                  return (
                                    el.value?.split(",")[1] ==
                                    values.vehicle
                                  );
                                })
                              }
                              onChange={(e) => {
                                form.setFieldValue(
                                  field.name,
                                  e?.value?.split(",")[1]
                                );
                                const newCharge = e?.value?.split(",")[3];
                                form.setFieldValue("charge", newCharge);
                                form.setFieldValue("route_id", e?.value?.split(",")[5]);
                                // console.log('=========>', e?.value?.split(",")[1]);
                                // console.log(e);

                              }}
                            />
                          )}
                        </Field>
                      </FormItem>
                    </div>
                  </div>
                </FormContainer>

                <FormContainer className="flex gap-5">

                  <FormItem label="" className="flex-1">
                    <Field name="way">
                      {({ field, form }) => (
                        <Select
                          field={field}
                          form={form}
                          options={way_options}
                          isDisabled={!values.vehicle}
                          size="sm"
                          placeholder="Way"
                          value={way_options.filter((el) => {
                            return el.value == field.value;
                          })}
                          onChange={(e) => {
                            form.setFieldValue(field.name, e.value);
                            // const newCharge =
                            //   e.value == 1
                            //     ? st_vehicle_data[0].one_way_fare
                            //     : st_vehicle_data[0].two_way_fare;
                            // form.setFieldValue("charge", newCharge);

                            const fix_charge = routes_arr?.filter((item) => {
                              return (
                                item?.value?.split(",")[1] == values?.vehicle
                              );
                            });

                            if (e.value == 1) {
                              form.setFieldValue(
                                "charge",
                                fix_charge[0]?.value?.split(",")[2]
                              );
                            } else {
                              // values.charge = fix_charge[0]?.value?.split(',')[3];
                              form.setFieldValue(
                                "charge",
                                fix_charge[0]?.value?.split(",")[3]
                              );
                            }
                          }}
                        />
                      )}
                    </Field>
                  </FormItem>
                </FormContainer>
                <div>
                  <Card
                    bodyClass="p-0 m-0 flex flex-col justify-between w-full h-full relative"
                    className=" w-full rounded-none border-0 "
                  >
                    <div>
                      <p className="flex items-center">
                        <span className="w-[130px] m-1 font-semibold inline-block flex justify-between items-center">
                          <span>Pickup point</span>
                          <span>:</span>
                        </span>
                        <span className="ml-2">
                          {
                            st_pickup_arr.filter((el) => {
                              return el.value == values.pickup_point;
                            })[0]?.label
                          }
                        </span>
                      </p>
                      <div className="flex items-center relative">
                        <span className="w-[130px] m-1 font-semibold inline-block flex justify-between items-center">
                          <span>Charge</span>
                          <span>:</span>
                        </span>
                        <span className="ml-2">{"₹" + values.charge}</span>
                      </div>
                      <div className="flex items-center relative">
                        <span className="w-[130px] m-1 font-semibold inline-block flex justify-between items-center">
                          <span>Exemption (in %)</span>
                          <span>:</span>
                        </span>
                        <Input
                          className="w-28 ml-2"
                          size="sm"
                          autoComplete="off"
                          name="exemption"
                          value={exemption}
                          onChange={(e) => {
                            const value = e.target.value;
                            setexemption(value);
                            // if (/^\d*$/.test(value)) {
                            //   // Regular expression to allow only numeric characters
                            // }
                          }}
                          placeholder="Exemption %"
                        />
                      </div>
                      <div className="flex items-center">
                        <span className="w-[130px] m-1 font-semibold inline-block flex justify-between items-center">
                          <span>Transport Starts</span>
                          <span>:</span>
                        </span>
                        <Select
                          size="sm"
                          className="mt-2 ml-1 w-[125px]"
                          placeholder="Select Month"
                          options={sorted}
                          value={sorted?.filter((item) => item?.value == start_month)}
                          onChange={(e) => {
                            setstart_month(e.value)
                          }}
                        ></Select>
                      </div>
                    </div>
                  </Card>
                  <div className=" mx-2 mb-2 flex flex-row-reverse ">
                    <Button
                      className="cursor-pointer"
                      size="sm"
                      type="submit"
                      variant="solid"
                    >
                      {selected_transport?.id ? "Update" : "Save"}
                    </Button>
                  </div>
                </div>
              </Form>
            </>
          );
        }}
      </Formik>
    </div>
  );
};

export default Transport;
