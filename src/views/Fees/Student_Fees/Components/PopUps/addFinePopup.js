import React, { forwardRef, useEffect, useState } from "react";
import {
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Select,
  Input,
} from "components/ui";
import { Field, Formik, Form } from "formik";
import useMediaQuery from "@mui/material/useMediaQuery";
import add_fine_pic from "../../../../../assets/ui/increase money.png";
import { HiX } from "react-icons/hi";
import OpenNotification from "utilities/ToastNotification";
import { add_fine_api, get_other_fine_api } from "services/SchoolService";
import "./Add_fine_popup.css";

const AddFinePopup = forwardRef((props, ref) => {
  const {
    reg_no,
    widthPop,
    classPop,
    student_profile,
    initialData,
    setpaid_amt,
    student_fee_details,
    setstudent_fee_details,
    rebate,
    matches,
    matches_1024,
  } = props;
  const [dialogIsOpen, setIsOpen] = useState(false);
  // const matches = useMediaQuery("(max-width:1023px)");
  const [other_fine_arr, setother_fine_arr] = useState([]);
  const other_fee_obj = {
    label: "Other",
    value: "-3",
    amount: 0,
  };
  const [isCalled, setisCalled] = useState(false);

  const get_other_fines = () => {
    get_other_fine_api()
      .then((result) => {
        const resp = result.data.response;
        if (resp.length > 0) {
          setisCalled(true);
          setother_fine_arr([
            ...result.data.response.map((el) => {
              return {
                label: el.fine_head,
                value: el.id,
                amount: el.amount,
              };
            }),
            other_fee_obj,
          ]);
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  const openDialog = () => {
    setIsOpen(true);
    if (!isCalled) get_other_fines();
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };

  const add_fine = (values) => {    
    const added_item = {
      student_id: student_profile?.id,
      amount: values.amount,
      exemption: 0,
      fee_head: -3,
      fee_head_name:
        values.purpose_label == "Other"
          ? "Fine - " + values.description
          : "Fine - " + values.purpose_label,
      payable_amt: parseInt(values.amount),
      fee_type: 3,
      description: values.description,
    };
    const label_arr = student_fee_details.map((el) => {
      return el.fee_head_name;
    });

    const new_fee_details = label_arr.includes(added_item.fee_head_name)
      ? student_fee_details.map((el) => {
          if (el.fee_head_name == added_item.fee_head_name) {
            return {
              ...el,
              amount: values.amount,
              payable_amt: parseInt(values.amount),
            };
          } else {
            return el;
          }
        })
      : [...student_fee_details, added_item];
    setstudent_fee_details(new_fee_details);
    setpaid_amt(
      new_fee_details.reduce(
        (x, el) =>
          x +
          parseInt(
            el.exemption > 0
              ? el.amount - (el.amount * el.exemption) / 100
              : el.amount
          ),
        0
      ) - (rebate || 0)
    );
    OpenNotification("success", "Successfully added fine");
    onDialogClose();
  };

  const customStyles = {
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999, // Adjust the z-index as needed
      cursor: "pointer",
    }),
  };
  useEffect(() => {
    setisCalled(false);
  }, [student_profile]);

  const showRespImage = !matches_1024 || matches;
  return (
    <>
      <Button
        disabled={student_profile.length == 0}
        onClick={() => openDialog()}
        style={{
          // height: matches ? "70px" : matches_1024 ? "40px" : "70px",
          // width: matches ? "100%" : matches_1024 ? "84px" : "100%",
          height: matches ? "70px" : matches_1024 ? "40px" : "70px",
          // width: matches ? "100%" : matches_1024 ? "100%" : "100%",
          alignItems: "center",
          backgroundColor: "#5247E2",

          display: matches ? "" : matches_1024 ? "flex" : "",
          gap: matches ? "" : matches_1024 ? "4px" : "",
          paddingLeft: matches ? "" : matches_1024 ? "4px" : "",
          paddingRight: matches ? "" : matches_1024 ? "4px" : "",
          flex: 1,
          justifyContent: "center",
        }}
      >
        {/* {(matches || !matches_1024) && (
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={add_fine_pic} style={{ height: "24px" }} />
          </div>
        )} */}
        {/* {!matches && ( */}
        <div
          style={{
            // width: "100%",
            // width: "16px",
            width: matches ? "100%" : matches_1024 ? "16px" : "100%",
            ...(showRespImage
              ? {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }
              : {}),
          }}
        >
          {/* <img src={add_fine_pic} style={{ height: "24px" }} /> */}
          <img
            src={add_fine_pic}
            style={{
              height: matches ? "24px" : matches_1024 ? "16px" : "24px",
            }}
          />
        </div>
        {/* )} */}
        <div
          className="mt-1"
          style={{
            fontSize: "10px",
            color: "#fff",
            ...(showRespImage
              ? {
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }
              : {}),
          }}
        >
          ADD FINE
        </div>
      </Button>
      <Dialog
        contentClassName="p-0 overflow-hidden z-0"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
      >
        <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
          <h5 className="">Other Fines</h5>
          <h5 className="flex items-center justify-center cursor-pointer">
            <HiX onClick={onDialogClose} />
          </h5>
        </div>
        <div className="px-3">
          <Formik
            innerRef={ref}
            initialValues={initialData}
            onSubmit={(values, { setSubmitting }) => {
              if (values.purpose == "" || values.amount == 0) {
                OpenNotification("danger", "Enter both purpose and amount!");
              } else {
                add_fine(values);
              }
            }}
          >
            {({ values, touched, errors, isSubmitting }) => (
              <Form>
                <FormContainer className="grid grid-cols-3 lg:grid-cols-3 xl:grid-cols-3  gap-3 mb-0 ">
                  <FormItem
                    className="mx-1 col-span-2  m-0 mt-3 whitespace-nowrap "
                    // layout={matches ? "vertical" : "horizontal"}
                    // style={!matches ? { alignItems: 'normal' } : {}}
                    asterisk
                    label="Fine Category"
                  >
                    <Field name="purpose">
                      {({ field, form }) => (
                        <>
                          <Select
                            size="sm"
                            // menuPlacement="top"
                            placeholder="Search here.."
                            options={other_fine_arr}
                            onChange={(e) => {
                              form.setFieldValue(field.name, e.value);
                              form.setFieldValue("amount", e.amount);
                              form.setFieldValue("purpose_label", e.label);
                            }}
                            className="cursor-pointer"
                            // classNamePrefix="custom-select"
                            menuPortalTarget={document.body}
                            styles={customStyles}
                          />
                        </>
                      )}
                    </Field>
                  </FormItem>

                  <FormItem
                    className="mx-1 col-span-1  m-0 mt-3 whitespace-nowrap  "
                    // layout={matches ? "vertical" : "horizontal"}
                    // style={!matches ? { alignItems: 'normal' } : {}}
                    asterisk
                    label="Amount"
                  >
                    <Field name="amount">
                      {({ field, form }) => (
                        <Input
                          type="text"
                          size="sm"
                          autoComplete="off"
                          // name="amount"
                          placeholder="Amount"
                          value={field.value}
                          onChange={(e) => {
                            form.setFieldValue(
                              field.name,
                              e.target.value.replace(/\D/g, "")
                            );
                            // values.amount = e.target.value.replace(/\D/g, '')
                          }}
                        />
                      )}
                    </Field>
                  </FormItem>
                </FormContainer>

                <div
                  className={
                    "flex " +
                    (values.purpose_label == "Other"
                      ? "justify-between"
                      : "justify-end") +
                    " items-center text-right my-3 mr-1 "
                  }
                >
                  {values.id > 0 && (
                    <Button
                      className="ltr:mr-2 rtl:ml-2 bg-red-500"
                      style={{ color: "#fff" }}
                      variant="plain"
                      onClick={onDialogClose}
                    >
                      Cancel
                    </Button>
                  )}
                  {values.purpose_label == "Other" && (
                    <FormContainer>
                      <FormItem
                        className=" ml-1 m-0 whitespace-nowrap col-span-2"
                        label=" "
                      >
                        <Field
                          type="text"
                          autoComplete="off"
                          name="description"
                        >
                          {({ field, form }) => {
                            return (
                              <Input
                                size="sm"
                                className="w-[318px]"
                                placeholder="Enter label"
                                value={field.value}
                                onChange={(e) => {
                                  form.setFieldValue(
                                    field.name,
                                    e.target.value
                                  );
                                }}
                              />
                            );
                          }}
                        </Field>
                      </FormItem>
                    </FormContainer>
                  )}

                  <Button
                    size="sm"
                    variant="solid"
                    type="submit"
                    style={{ marginTop: "6px" }}
                  >
                    Add
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </Dialog>
    </>
  );
});

AddFinePopup.defaultProps = {
  initialData: {
    id: 0,
    purpose: "",
    purpose_label: "",
    amount: "",
    description: "",
  },
};

export default AddFinePopup;
