import React, { useState } from "react";
import {
  Input,
  Select,
  Button,
  FormItem,
  FormContainer,
  Card,
} from "components/ui";
import * as Yup from "yup";
import { Field, Form, Formik } from "formik";
import {
  add_designation_api,
  update_designation_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { getKeyData, updateKeyData } from "constants/app.constant";


const validationSchema = Yup.object().shape({
  designation: Yup.string().required(" "),
  desig_type: Yup.number().required(" "),
});


const DesiginationForm = ({
  get_pickups,
  upd_data,
  setupd_data,
  pickup_list,
}) => {
  const create_pickups = (values) => {
    add_designation_api(values)
      .then((res) => {
        OpenNotification("success", "Desigination created successfully!!");
        const update_desgination = {
          ...pickup_list,
          ...res?.data?.data,
        };
        const formattedArray = Object.values(update_desgination).filter(item => typeof item === "object" && "id" in item);
        const prefix_update = {
          dg: formattedArray,
        };
        updateKeyData(prefix_update);
        // const raw_data = {
        //     dg: res?.data?.designations, // Store as objects (no stringification needed)
        //     px: res?.data?.school_prefixes,
        //     fs: res?.data?.fee_settingsResult,
        //   };
        //   const encryptedData = encryptData(
        //     SCHOOL_DATA_ENCRYPTION_KEY,
        //     JSON.stringify(update_desgination)
        //   );
        //   localStorage.setItem("keys", encryptedData);
        get_pickups(1);
      })
      .catch((err) => {
        console.log(err);
      });
  };


  const update_pickups = (values) => {
    update_designation_api(values)
      .then((res) => {
        OpenNotification("success", "Desigination updated successfully!!");
        const tt = getKeyData("dg");
        const updated_data = tt.map((item) => {
          if (item?.id === values?.id) {
            return { ...item, ...values };
          }
          return item;
        });
        console.log("updated_data",updated_data);
        
        const prefix_update = {
          dg: updated_data,
        };
        updateKeyData(prefix_update);
        get_pickups(1);
        setupd_data("");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const [selected_type, setselected_type] = useState(
    upd_data?.id > 0 ? upd_data?.desig_type : 0
  );
  const options = [
    { value: 3, label: "Management" },
    { value: 1, label: "Teaching" },
    { value: 2, label: "Non-Teaching" },
  ];
  const other_options = [
    { value: 1, label: "Driver" },
    { value: 2, label: "Conductor" },
  ];
  return (
    <div>
      <Card>
        <Formik
          initialValues={
            upd_data?.id > 0
              ? upd_data
              : { designation: "", desig_type: 0, other_skill: 0 }
          }
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm, setSubmitting }) => {
            // alert(JSON.stringify(values, null, 2))
            if (upd_data?.id > 0) {
              update_pickups(values);
            } else {
              create_pickups(values);
            }
            setSubmitting(false);
            resetForm();
          }}
        >
          {({ touched, errors, resetForm }) => (
            <Form style={{ marginTop: "-5px" }}>
              <FormContainer className="mb-0">
                <FormItem
                  className="whitespace-nowrap"
                  asterisk
                  label="Designation"
                  errorEnd={true}
                  invalid={errors.designation && touched.designation}
                  errorMessage={errors.designation}
                >
                  <Field
                    size="sm"
                    type="text"
                    autoComplete="off"
                    name="designation"
                    placeholder="Designation"
                    component={Input}
                  />
                </FormItem>
              </FormContainer>
              <FormContainer className="mt-1 ">
                <FormItem
                  className=" m-0 whitespace-nowrap mb-1"
                  asterisk
                  label="Type"
                  errorEnd={true}
                  invalid={errors.desig_type && touched.desig_type}
                  errorMessage={errors.desig_type}
                >
                  <Field name="desig_type">
                    {({ field, form }) => (
                      <Select
                        size="sm"
                        className="mb-4"
                        placeholder="Please Select"
                        field={field}
                        form={form}
                        options={options}
                        value={options.filter(
                          (item) => item?.value == field?.value
                        )}
                        onChange={(e) => {
                          form.setFieldValue(field.name, e.value);
                          setselected_type(e.value);
                        }}
                      ></Select>
                    )}
                  </Field>
                </FormItem>
              </FormContainer>
              {selected_type == 2 && (
                <FormContainer className="mt-1 ">
                  <FormItem
                    className=" m-0 whitespace-nowrap mb-1"
                    asterisk
                    label="Other Skills"
                    errorEnd={true}
                    invalid={errors.other_skill && touched.other_skill}
                    errorMessage={errors.other_skill}
                  >
                    <Field name="other_skill">
                      {({ field, form }) => (
                        <Select
                          size="sm"
                          className="mb-4"
                          placeholder="Please Select"
                          field={field}
                          form={form}
                          options={other_options}
                          value={other_options.filter(
                            (item) => item?.value == field?.value
                          )}
                          onChange={(e) => {
                            form.setFieldValue(field.name, e.value);
                          }}
                        ></Select>
                      )}
                    </Field>
                  </FormItem>
                </FormContainer>
              )}
              <div className="flex w-full justify-end pt-3 gap-3">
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
    </div>
  );
};
export default DesiginationForm;
