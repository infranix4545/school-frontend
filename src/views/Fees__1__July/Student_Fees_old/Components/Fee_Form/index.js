import { FormContainer, FormItem, Input, Select } from "components/ui";
import { Field, Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import check_pic from "assets/ui/check.png";
import orange_tick from "assets/ui/orange_tick.png";
import OpenNotification from "utilities/ToastNotification";
import not_paid_pic from "../../../../../assets/ui/not_paid.png";
import Form_label from "./Form_label";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";

const Fee_Form = ({
  cur_date,
  setinstallments,
  bal_val_obj,
  installments,
  rebate,
  setrebate,
  paid_amt,
  setpaid_amt,
  student_profile,
  student_fee_details,
  setfee_months,
  setfee_remark,
  fee_remark,
  fee_months,
  get_student_fee_details,
}) => {

  // console.log(student_profile);

  function getMonthName(monthNumber) {
    const date = new Date(cur_date);
    date.setMonth(monthNumber - 1);
    const options = { month: "short" };
    return date.toLocaleString("en-US", options).toUpperCase();
  }


  const f_months = fee_months
    .toString()
    .split(",")
    ?.filter((el) => {
      return el !== null && el !== undefined && el !== "";
    })
    .sort();

  const total_amt = student_fee_details.reduce(
    (x, el) =>
      x +
      parseInt(
        el.exemption > 0
          ? el.amount - (el.amount * el.exemption) / 100
          : el.amount
      ),
    0
  );

  const net_fees = total_amt - rebate;
  const balance = net_fees - paid_amt;

  // console.log(student_profile);

  const installments_Selected = student_profile.filter((el) => {
    return fee_months.includes(el.installment_months);
  });

  useEffect(() => {
    setpaid_amt(net_fees);
  }, [net_fees]);
  function sortNumbers(arr) {
    // Use the sort() method with a comparison function
    return arr.sort((a, b) => a - b);
  }
  // console.log("fee_months",fee_months);

  return (
    <div>
      <Formik>
        <Form>
          <FormContainer>
            <FormContainer className="col-span-5 lg:col-span-4 xl:col-span-4 ">
              <FormContainer>
                <FormItem
                  className="whitespace-nowrap m-0 p-0"
                  label="SELECT INSTALLMENTS"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <div className="w-full flex items-center justify-start flex-wrap gap-4">
                    {student_profile.map((item, index) => {
                      const paid =
                        item.installment_no <= item.paid_installments;
                      const to_be_paid =
                        parseInt(item.installment_no) - 1 ==
                        item.paid_installments;
                      // console.log({ i_no: item.installment_no, paid: item.paid_installments });
                      return (
                        <div
                          key={index}
                          onClick={() => {
                            if (
                              item.max_installments == item.paid_installments ||
                              paid
                            ) {
                              // No action
                              return;
                            } else if (
                              !fee_months.includes(
                                student_profile[index - 1]?.installment_months
                              ) &&
                              index != 0 &&
                              !(
                                student_profile[index - 1]?.installment_no <=
                                item.paid_installments
                              )
                            ) {
                              OpenNotification(
                                "danger",
                                "Select months is sequence!"
                              );
                            } else if (
                              !fee_months.includes(item.installment_months)
                            ) {
                              setfee_months([
                                ...fee_months,
                                item.installment_months,
                              ]);
                              setinstallments([
                                ...installments,
                                item.installment_no,
                              ]);
                              get_student_fee_details(
                                [...fee_months, item.installment_months]
                                  .toString()
                                  .split(","),
                                bal_val_obj
                              );
                            } else if (
                              fee_months.includes(item.installment_months)
                            ) {
                              const ind = fee_months.indexOf(
                                item.installment_months
                              );
                              // if (fee_months.length > 1) {
                              get_student_fee_details(
                                fee_months.slice(0, ind).toString().split(","),
                                bal_val_obj
                              );
                              // }
                              setfee_months(fee_months.slice(0, ind));
                              setinstallments(installments.slice(0, ind));
                            }
                          }}
                          // key={index}
                          className="flex justify-center items-center cursor-pointer"
                          style={{
                            borderRadius: "4px",
                            backgroundColor: paid
                              ? "#D8E5C7"
                              : fee_months.includes(item.installment_months)
                                ? "#fab34b"
                                : "#C3C3C3",
                            border: paid
                              ? "1px solid #2e8b57"
                              : fee_months.includes(item.installment_months)
                                ? "1px solid #ffa500"
                                : "",
                            padding: "4px 6px 4px 5px",
                            color: paid ? "#738B54" : "#FFF",
                            width: "13%",
                            fontSize: "13px",
                          }}
                        >
                          {paid ? (
                            <img src={check_pic} style={{ height: "18px" }} />
                          ) : fee_months.includes(item.installment_months) ? (
                            <img src={orange_tick} style={{ height: "18px" }} />
                          ) : (
                            <img
                              src={not_paid_pic}
                              style={{ height: "18px" }}
                            />
                          )}
                          &nbsp;
                          <b>{getMonthName(item.deposit_month)}</b>
                        </div>
                      );
                    })}
                  </div>
                  {/*<Select
                                        placeholder="Please Select"
                                        size="sm"
                                    >
                                    </Select>*/}
                </FormItem>
                {student_profile.length > 0 && (
                  <div
                    style={{
                      backgroundColor: "#E8E6F3",
                      padding: "5px 0px",
                      border: "1px solid rgb(205, 199, 237)",
                      borderRight: "0px",
                      borderLeft: "0px",
                    }}
                    className="flex w-100% justify-center items-center mt-1"
                  >
                    <span
                      className="mx-2"
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                      }}
                    >
                      {installments_Selected.length > 0
                        ? "Fee to paid"
                        : "No monthly fee selected"}
                    </span>
                    <span style={{ fontSize: "12px" }}>
                      {sortNumbers(f_months).map((el, index) => {
                        if (index == f_months.length - 1) {
                          return getMonthName(el);
                        } else {
                          return getMonthName(el) + ", ";
                        }
                      })}
                    </span>
                  </div>
                )}
              </FormContainer>

              <FormContainer className="mb-3">
                <FormItem
                  className="whitespace-nowrap m-0"
                  layout="horizontal"
                  remove_coloun={true}
                  label="TOTAL FEE DUE"
                  style={{ fontSize: "13px" }}
                >
                  <span
                    className="ml-1"
                    style={{ fontSize: "14px", fontWeight: "bold" }}
                  >
                    {"₹" + Get_rounded_num_inr(total_amt)}
                  </span>
                  {/*<Field type="text" autoComplete="off" size="sm" name="registrationNo" placeholder="Registration No" component={Input} />*/}
                </FormItem>
                <FormItem
                  className=" whitespace-nowrap m-0 mt-0"
                  layout="horizontal"
                  remove_coloun={true}
                  label="REBATE (if any)"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <Input
                    type="text"
                    className="ml-1"
                    style={{
                      border: rebate > total_amt ? "2px solid red" : "",
                      width: "99.5%",
                    }}
                    autoComplete="off"
                    size="sm"
                    name="registrationNo"
                    placeholder="Enter Rebate"
                    value={rebate}
                    onChange={(e) => {
                      setrebate(e.target.value);
                      setpaid_amt(total_amt - e.target.value);
                    }}
                  />
                </FormItem>
              </FormContainer>
              <hr
                style={{
                  height: "0px",
                  borderTop: "1px solid rgb(229, 231, 235)",
                }}
              />
              <FormContainer className="mb-3">
                <FormItem
                  className=" whitespace-nowrap m-0"
                  layout="horizontal"
                  remove_coloun={true}
                  label="NET FEES"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <span
                    className="ml-1"
                    style={{
                      fontSize: "15px",
                      fontWeight: "bold",
                      color: "green",
                    }}
                  >
                    {"₹" + Get_rounded_num_inr(net_fees)}
                  </span>
                </FormItem>
                {/* <FormItem
                  className=" whitespace-nowrap m-0 mt-1"
                  layout="horizontal"
                  remove_coloun={true}
                  label="PAID AMOUNT"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <Input
                    id="paid_amt"
                    className="ml-1"
                    type="text"
                    autoComplete="off"
                    size="sm"
                    name="registrationNo"
                    placeholder="Enter Amount"
                    style={{ width: "99.5%" }}
                    value={paid_amt}
                    onChange={(e) => {
                      setpaid_amt(e.target.value);
                    }}
                  />
                </FormItem> */}
                <FormItem
                  className="whitespace-nowrap m-0 mt-1"
                  layout="horizontal"
                  remove_coloun={true}
                  label="PAID AMOUNT"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <Input
                    id="paid_amt"
                    className={`ml-1 `}
                    type="text"
                    autoComplete="off"
                    size="sm"
                    name="registrationNo"
                    placeholder="Enter Amount"
                    style={{ width: "99.5%" }}
                    value={paid_amt}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Allow only numbers and prevent spaces or symbols
                      if (!/^\d*\.?\d*$/.test(value)) return;
                      // Prevent entering a number greater than net_fees

                      setpaid_amt(value);
                    }}
                  />

                </FormItem>

              </FormContainer>
              <hr
                style={{
                  height: "0px",
                  borderTop: "1px solid rgb(229, 231, 235)",
                }}
              />
              <FormContainer>
                <FormItem
                  className=" whitespace-nowrap m-0"
                  layout="horizontal"
                  remove_coloun={true}
                  label="BALANCE FEE"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <span
                    className={`ml-100 font-bold ${balance < 0 ? "text-red-500" : "text-gray-500"}`}
                    style={{ fontSize: "14px" }}
                  >
                    {"₹" + Get_rounded_num_inr(balance)}
                  </span>

                </FormItem>
              </FormContainer>
              <FormContainer className="mb-3">
                <FormItem
                  className=" whitespace-nowrap m-0"
                  layout="horizontal"
                  remove_coloun={true}
                  label="FEE REMARK"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <Input
                    id="fee_remark"
                    className="ml-1"
                    type="text"
                    autoComplete="off"
                    size="sm"
                    name="registrationNo"
                    value={fee_remark}
                    placeholder="Remark..."
                    onChange={(e) => {
                      setfee_remark(e.target.value);
                    }}
                  />
                </FormItem>
              </FormContainer>
            </FormContainer>
          </FormContainer>
        </Form>
      </Formik>
    </div>
  );
};

export default Fee_Form;
