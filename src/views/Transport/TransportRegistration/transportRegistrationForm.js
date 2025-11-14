import React, { useEffect, useState } from "react";
import {
  Input,
  Select,
  Radio,
  Button,
  Checkbox,
  FormItem,
  FormContainer,
  Card,
} from "components/ui";
import * as Yup from "yup";
import { Field, Form, Formik } from "formik";
import {
  create_transports_api,
  get_drivers_and_conductors_api,
  get_transports_api,
  update_transports_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { values } from "lodash";
import { CleanNumText } from "utilities/remove_special_chars";
import { settransportlist } from "../store/dataSlice";
import { useDispatch, useSelector } from "react-redux";

const options = [
  { value: 1, label: "Rickshaw" },
  { value: 2, label: "Bus" },
  { value: 3, label: "Van" },
];

const TransportRegistrationForm = ({
  transport_type,
  settransport_type,
  driver_options,
  conductor_options,
  upd_data,
  setupd_data,
}) => {
  const staff_validations =
    transport_type == 2
      ? {
          conductor: Yup.string().required(" "),
        }
      : {};

  const validationSchema = Yup.object().shape({
    transport_type: Yup.string().required(" "),
    vehicle_num: Yup.string().min(3, "Too Short!").required(" "),
    capacity: Yup.number().required(" "),
    driver: Yup.string().required(" "),
    // ...staff_validations
    // gps_id: Yup.string().required(' ')
  });
  const dispatch = useDispatch();
  const get_transports = () => {
    get_transports_api()
      .then((res) => {
        dispatch(settransportlist(res?.data));
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const create_transports = (values) => {
    create_transports_api(values)
      .then((res) => {
        console.log(res);
        OpenNotification("success", "Transport created successfully!!");
        get_transports();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const update_transports = (values) => {
    update_transports_api(values)
      .then((res) => {
        console.log(res);
        OpenNotification("success", "Transport created successfully!!");
        get_transports();
        setupd_data("");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <Card>
      <Formik
        initialValues={
          upd_data?.id > 0
            ? upd_data
            : {
                transport_type: "",
                capacity: "",
                vehicle_num: "",
                driver: "",
                conductor: 0,
                gps_id: "-",
              }
        }
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm, setSubmitting }) => {
          if (upd_data?.id > 0) {
            update_transports({ ...values, gps_id: values.gps_id || "-" });
          } else {
            create_transports({ ...values, gps_id: values.gps_id || "-" });
          }
          // alert(JSON.stringify(values, null, 2))
          setSubmitting(false);
          resetForm();
        }}
      >
        {({ touched, errors, resetForm }) => (
          <Form>
            <div className="grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-1 xl:gap-0 lg:gap-0 gap-5">
              <div className="col-span-1 ">
                <FormContainer className="mt-2 flex gap-5">
                  <FormItem
                    className="w-full m-0 whitespace-nowrap"
                    style={{ margin: "0px" }}
                    asterisk
                    label="Transport Type"
                    errorEnd={true}
                    invalid={errors.transport_type && touched.transport_type}
                    errorMessage={errors.transport_type}
                  >
                    {/* <Field size="sm" autoComplete="off" name="transport_type" component={Select} /> */}

                    <Field size={"sm"} name="transport_type">
                      {({ field, form }) => (
                        <Select
                          field={field}
                          form={form}
                          size={"sm"}
                          options={options}
                          value={options.filter(
                            (option) => option.value == field.value
                          )}
                          onChange={(option) => {
                            form.setFieldValue(field.name, option.value);
                            settransport_type(option.value);
                            if (option.value == 1) {
                              values.conductor = 0;
                              OpenNotification(
                                "info",
                                "Enter driver name in vehicle number if it is not E-Rickshaw"
                              );
                            }
                          }}
                        />
                      )}
                    </Field>
                  </FormItem>
                  <FormItem
                    className=" m-0 whitespace-nowrap w-full"
                    style={{ margin: "0px" }}
                    // asterisk
                    label="GPS Id "
                    invalid={errors.gps_id && touched.gps_id}
                    errorMessage={errors.gps_id}
                    errorEnd={true}
                  >
                    <Field
                      size="sm"
                      type="text"
                      autoComplete="off"
                      name="gps_id"
                      placeholder="Enter GPS"
                      component={Input}
                    />
                  </FormItem>
                </FormContainer>
                <FormContainer className="mt-5 flex gap-5">
                  <FormItem
                    className=" m-0 whitespace-nowrap w-full"
                    style={{ margin: "0px" }}
                    asterisk
                    label="Vehicle No."
                    errorEnd={true}
                    invalid={errors.vehicle_num && touched.vehicle_num}
                    errorMessage={errors.vehicle_num}
                  >
                    <Field
                      size="sm"
                      type="text"
                      autoComplete="off"
                      name="vehicle_num"
                      placeholder="Enter vehicle no."
                      component={Input}
                    />
                  </FormItem>

                  <FormItem
                    className=" m-0 whitespace-nowrap w-full"
                    style={{ margin: "0px" }}
                    asterisk
                    label="Seat Capacity"
                    errorEnd={true}
                    invalid={errors.capacity && touched.capacity}
                    errorMessage={errors.capacity}
                  >
                    <Field name="capacity">
                      {({ field, form }) => (
                        <Input
                          size={"sm"}
                          placeholder="Enter capacity"
                          field={field}
                          form={form}
                          value={field.value}
                          onChange={(e) => {
                            form.setFieldValue(
                              field.name,
                              CleanNumText(e.target.value)
                            );
                          }}
                        />
                      )}
                    </Field>
                  </FormItem>
                </FormContainer>
              </div>
              <div className="col-span-1">
                <FormContainer className="mt-2 lg:mt-5 flex gap-5">
                  <FormItem
                    className=" m-0 whitespace-nowrap w-[100%] max-w-[195px]"
                    style={{ margin: "0px" }}
                    asterisk
                    label="Driver"
                    errorEnd={true}
                    invalid={errors.driver && touched.driver}
                    errorMessage={errors.driver}
                  >
                    <Field size={"sm"} name="driver">
                      {({ field, form }) => (
                        <Select
                          size={"sm"}
                          field={field}
                          form={form}
                          options={driver_options}
                          value={driver_options.filter(
                            (option) => option.value == field.value
                          )}
                          onChange={(option) =>
                            form.setFieldValue(field.name, option.value)
                          }
                        />
                      )}
                    </Field>
                  </FormItem>

                  <FormItem
                    className=" m-0 whitespace-nowrap w-[100%] max-w-[195px]"
                    style={{ margin: "0px" }}
                    // asterisk={transport_type == 2}
                    label="Conductor"
                    errorEnd={true}
                    invalid={errors.conductor && touched.conductor}
                    errorMessage={errors.conductor}
                  >
                    {/* <Select size="sm" name="conductor" /> */}

                    <Field size={"sm"} name="conductor">
                      {({ field, form }) => (
                        <Select
                          size={"sm"}
                          isDisabled={transport_type != 2}
                          field={field}
                          form={form}
                          options={conductor_options}
                          value={conductor_options.filter(
                            (option) => option.value == field.value
                          )}
                          onChange={(option) =>
                            form.setFieldValue(field.name, option.value)
                          }
                        />
                      )}
                    </Field>
                  </FormItem>
                </FormContainer>
                <FormContainer className="mt-5"></FormContainer>
              </div>
            </div>
            <div className="flex w-full justify-end gap-3">
              {upd_data?.id > 0 && (
                <div
                  style={{
                    backgroundColor: "red",
                    height: "35px",
                    width: "70px",
                    cursor: "pointer",
                    borderRadius: "6px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                  onClick={() => {
                    setupd_data({});
                  }}
                  type="submit"
                  variant="solid"
                  color="red-600"
                  size={"sm"}
                >
                  Reset
                </div>
              )}
              <Button type="submit" variant="solid" size={"sm"}>
                {upd_data?.id > 0 ? "Update" : "Save"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </Card>
  );
};
export default TransportRegistrationForm;
