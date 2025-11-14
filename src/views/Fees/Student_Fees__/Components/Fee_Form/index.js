import { FormContainer, FormItem, Input, Select } from "components/ui";
import { Field, Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import check_pic from "assets/ui/check.png";
import orange_tick from "assets/ui/orange_tick.png";
import OpenNotification from "utilities/ToastNotification";
import not_paid_pic from "../../../../../assets/ui/not_paid.png";

import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useSelector } from "react-redux";

const Fee_Form = ({
  matches,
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
  const arr = [
    {
      color: "#90ee90",
      border: "#2e8b57",
      pic: check_pic,
    },
    {
      color: "#ffb347",
      border: "#ffa500",
      pic: orange_tick,
    },
    {
      color: "grey",
      border: "black",
    },
    {
      color: "grey",
      border: "black",
    },
    {
      color: "grey",
      border: "black",
    },
    {
      color: "grey",
      border: "black",
    },
  ];
  // console.log(student_profile);

  // function getMonthName(monthNumber) {
  //   console.log("monthNumber",monthNumber);

  //   const date = new Date();
  //   date.setMonth(monthNumber - 1);
  //   const options = { month: "short" };
  //   return date.toLocaleString("en-US", options).toUpperCase();
  // }
  function getMonthName(monthNumber) {
    const date = new Date(2000, monthNumber - 1, 1); // Year 2000, month (0-indexed), day 1
    const options = { month: "short" };
    return date.toLocaleString("en-US", options).toUpperCase();
  }

  function removeBlackElementsFromArray(arr) {
    return arr.filter(
      (item) => item !== null && item !== undefined && item !== ""
    );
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

  const installments_Selected = student_profile?.installments?.filter((el) => {
    return fee_months.includes(el.installment_months);
  });

  useEffect(() => {
    setpaid_amt(net_fees);
  }, [net_fees]);
  const session_start = useSelector(
    (state) => state?.base?.session_list?.session_start
  );
  function sortFromSessionStart(arr, sessionStart = 4) {
    // Convert to numbers
    const numericArr = arr.map(Number);

    // Sort numerically
    const sorted = numericArr.slice().sort((a, b) => a - b);

    // Find index of sessionStart
    const startIndex = sorted.indexOf(sessionStart);
    if (startIndex === -1) return sorted; // fallback

    // Rotate array starting from sessionStart
    const rotated = [
      ...sorted.slice(startIndex),
      ...sorted.slice(0, startIndex),
    ];

    return rotated;
  }

  function sortByInstallmentNo(data) {
    return data?.sort((a, b) => a?.installment_no - b?.installment_no);
  }

  return (
    <div>
      <Formik>
        <Form>
          <FormContainer>
            <FormContainer className="col-span-5 lg:col-span-4 xl:col-span-4 ">
              <FormContainer>
                <FormItem
                  className="whitespace-nowrap m-0 p-0"
                  label={matches ? "SELECT INSTALLMENTS" : ""}
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <div
                    className={`w-full flex items-center justify-start flex-wrap ${
                      matches ? "gap-3" : "gap-2"
                    }`}
                  >
                    {/* {student_profile.map((item, index) => {
                      const paid =
                        item.installment_no <= item.paid_installments;
                      const to_be_paid =
                        parseInt(item.installment_no) - 1 ==
                        item.paid_installments;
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
                    })} */}
                    {sortByInstallmentNo(student_profile?.installments)?.map(
                      (item, index) => {
                        const paid =
                          item.installment_no <=
                          student_profile.paid_installments;
                        const to_be_paid =
                          item.installment_no - 1 ===
                          student_profile.paid_installments;
                        // console.log("item", item?.deposit_month);

                        return (
                          <div
                            key={index}
                            // onClick={() => {
                            //   if (student_profile.max_installments === student_profile.paid_installments || paid) {
                            //     return; // No action if all installments are paid or this one is already paid
                            //   } else if (
                            //     !fee_months.includes(student_profile.installments[index - 1]?.installment_months) &&
                            //     index !== 0 &&
                            //     !(student_profile.installments[index - 1]?.installment_no <= student_profile.paid_installments)
                            //   ) {
                            //     OpenNotification("danger", "Select months in sequence!");
                            //   } else if (!fee_months.includes(item.installment_months)) {
                            //     setfee_months([...fee_months, item.installment_months]);
                            //     setinstallments([...installments, item.installment_no]);
                            //     get_student_fee_details([...fee_months, item.installment_months].toString().split(","), bal_val_obj);
                            //   } else {
                            //     const ind = fee_months.indexOf(item.installment_months);
                            //     get_student_fee_details(fee_months.slice(0, ind).toString().split(","), bal_val_obj);
                            //     setfee_months(fee_months.slice(0, ind));
                            //     setinstallments(installments.slice(0, ind));
                            //   }
                            // }}
                            onClick={() => {
                              if (
                                student_profile.max_installments ===
                                  student_profile.paid_installments ||
                                paid
                              ) {
                                return; // No action if all installments are paid or this one is already paid
                              }

                              const previousInstallment =
                                student_profile.installments[index - 1];
                              const selectedInstallment = item;

                              const alreadySelected = fee_months.includes(
                                selectedInstallment.installment_months
                              );
                              const alreadyPaid =
                                selectedInstallment.installment_no <=
                                student_profile.paid_installments;

                              if (!alreadySelected && !alreadyPaid) {
                                // Ensure all previous unpaid installments are selected
                                const newFeeMonths = [...fee_months];
                                const newInstallments = [...installments];

                                for (let i = 0; i <= index; i++) {
                                  const inst = student_profile.installments[i];
                                  if (
                                    !newFeeMonths.includes(
                                      inst.installment_months
                                    ) &&
                                    inst.installment_no >
                                      student_profile.paid_installments
                                  ) {
                                    newFeeMonths.push(inst.installment_months);
                                    newInstallments.push(inst.installment_no);
                                  }
                                }

                                setfee_months(newFeeMonths);
                                setinstallments(newInstallments);
                                get_student_fee_details(
                                  newFeeMonths.toString().split(","),
                                  bal_val_obj
                                );
                              } else {
                                // Deselect from clicked index onward
                                const ind = fee_months.indexOf(
                                  selectedInstallment.installment_months
                                );
                                const newFeeMonths = fee_months.slice(0, ind);
                                const newInstallments = installments.slice(
                                  0,
                                  ind
                                );
                                setfee_months(newFeeMonths);
                                setinstallments(newInstallments);
                                get_student_fee_details(
                                  newFeeMonths.toString().split(","),
                                  bal_val_obj
                                );
                              }
                            }}
                            className="flex justify-center items-center cursor-pointer"
                            style={{
                              borderRadius: "4px",
                              width: "56px",
                              height: "28px",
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
                              // padding: "4px 6px",
                              // padding: "4px 4px",
                              padding: "4px",
                              color: paid ? "#738B54" : "#FFF",
                              // width: "13%",
                              fontSize: "12px",
                              // width: "28px",
                            }}
                          >
                            {paid ? (
                              <img src={check_pic} style={{ height: "18px" }} />
                            ) : fee_months.includes(item.installment_months) ? (
                              <img
                                src={orange_tick}
                                style={{ height: "18px" }}
                              />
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
                      }
                    )}
                  </div>
                  {/*<Select
                                        placeholder="Please Select"
                                        size="sm"
                                    >
                                    </Select>*/}
                </FormItem>
                {student_profile && (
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
                      {installments_Selected?.length > 0
                        ? "Fee to be paid"
                        : "No monthly fee selected"}
                    </span>
                    <span style={{ fontSize: "12px" }}>
                      {sortFromSessionStart(f_months)?.map((el, index) => {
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
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <span
                    className="ml-2"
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
                    className="ml-2"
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
                  className="whitespace-nowrap m-0"
                  layout="horizontal"
                  remove_coloun={true}
                  label="BALANCE FEE"
                  style={{ fontSize: "13px", justifyContent: "start" }}
                >
                  <span
                    className={`ml-2 font-bold ${
                      balance < 0 ? "text-red-500" : "text-gray-500"
                    }`}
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
