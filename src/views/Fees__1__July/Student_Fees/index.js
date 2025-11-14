import React, { useEffect, useRef, useState } from "react";
import { Card, Dialog } from "components/ui";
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
import { Formik, Form, Field } from "formik";
import { HiOutlineTable, HiPhone, HiX } from "react-icons/hi";
import { HiOutlinePlus, HiMinus } from "react-icons/hi";
import { borderRadius, width } from "@mui/system";
import { ImTable } from "react-icons/im";
import { IoChevronBack, IoChevronBackCircleSharp } from "react-icons/io5";
import useMediaQuery from "@mui/material/useMediaQuery";
import AddFinePopup from "./Components/PopUps/addFinePopup";
import ExtraFee from "./Components/PopUps/extraFeepopup";
import FeeExemptionPopup from "./Components/PopUps/feeExemptionPopup";
import FeeStrcturePopup from "./Components/PopUps/feesStructurePopup";
import Student_table_poppup from "./Components/PopUps/student_table_popup";
import Student_Profile from "./Components/Student_Profile";
import Fee_Form from "./Components/Fee_Form";
import Fee_Table from "./Components/Fee_Table";
import {
  create_transaction_api,
  get_recipt_details_api,
  get_school_prefix,
  get_student_fee_details_api,
  get_student_fee_profile_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import NavHeading from "utilities/NavHeading";
import reducer from "./store";
import { injectReducer } from "store";
import { useLocation } from "react-router-dom";
import CryptoJS from "crypto-js";
import { useSelector } from "react-redux";
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import concat_array from "utilities/Concat_array";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import axios from "axios";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
import { useReactToPrint } from "react-to-print";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
injectReducer("studentList_fee_profile", reducer);

const Feestransction = () => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const current_session = parsed_user_data.session_year;
  const db_name = parsed_user_data.db_name;
  const location = useLocation();
  const { state } = location;
  const matches_1024 = useMediaQuery("(min-width:1024px)");
  const matches = useMediaQuery("(min-width:1220px)");
  const matches_1280 = useMediaQuery("(min-width:1280px)");


  const [student_profile, setstudent_profile] = useState([]);
  const [student_fee_details, setstudent_fee_details] = useState([]);
  const [reg_no, setreg_no] = useState("");
  const [p_id, setp_id] = useState("");
  const [fee_months, setfee_months] = useState([]);
  const [bal_val_obj, setbal_val_obj] = useState("");
  const [extra_fee_data, setextra_fee_data] = useState([]);
  const [class_id, setclass_id] = useState("");
  const [local_fee_details, setlocal_fee_details] = useState([]);
  const [late_fine_data, setlate_fine_data] = useState("");
  const [local_fine_data, setlocal_fine_data] = useState("");
  const [balance_removed, setbalance_removed] = useState(false);
  const prefix_data = localStorage.getItem("extra_details");
  const parse_prefix_data = getKeyData("px");
  const RCT_PREFIX = get_prefixs(parse_prefix_data, "RCT_PREFIX");
  const [rct_prefix, setrct_prefix] = useState({
    start: RCT_PREFIX?.start || 0,
    digits: RCT_PREFIX?.digits || 0,
    prefix: RCT_PREFIX?.prefix || "",
  });

  const [cur_date, setcur_date] = useState("");
  const [fee_remark, setfee_remark] = useState("");

  const [txn_date, settxn_date] = useState(new Date());
  function get_prefixs(data, type) {
    if (data?.length > 0 && data) {
      let filteredData = data?.filter((item) => item?.type == type);

      if (filteredData && filteredData.length > 0) {
        let updatedItem = {
          ...filteredData[0],
          digits: filteredData[0].digit_count,
          start: filteredData[0].starts_with,
        };
        delete updatedItem.digit_count;
        delete updatedItem.starts_with;
        return updatedItem;
      } else {
        return {};
      }
    }
  }
  const get_rct_prefix_data = () => {
    // if ((!(state?.id > 0))) {
    // axios
    //   .get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json")
    //   .then((res) => {

    //   })
    //   .catch((err) => {
    //     console.log({ err });
    //   });
    get_school_prefix()
      .then((res) => {
        const tt = get_prefixs(res?.data?.data, "RCT_PREFIX");
        setrct_prefix({
          start: tt?.start || 0,
          digits: tt?.digits || 0,
          prefix: tt?.prefix || "",
        });
      })
      .catch((err) => {
        console.error(err);
      });
    // }
  };

  // useEffect(get_rct_prefix_data, []);
  // function getUnpaidFeeData(feeData) {
  //   const today = new Date();
  //   const currentMonth = today.getMonth() + 1; // Months are 0-indexed in JS
  //   const currentYear = today.getFullYear();

  //   // Get first deposit month to determine the starting point of the year cycle
  //   const firstInstallmentMonth = feeData[0].deposit_month;
  //   let year = currentMonth < firstInstallmentMonth ? currentYear - 1 : currentYear;

  //   let unpaidInstallments = [];
  //   let unpaidFeeData = [];

  //   // Loop through feeData to check unpaid installments
  //   feeData.forEach((fee) => {
  //     const months = fee.installment_months.split(',').map(Number);
  //     let isUnpaid = false;
  //     months.forEach((month) => {
  //       // Adjust year based on the cycle
  //       if (month < firstInstallmentMonth) {
  //         year++;
  //       }

  //       // Check if installment is unpaid and due before or in the current month/year
  //       if (year < currentYear || (year === currentYear && month <= currentMonth)) {
  //         unpaidInstallments.push({
  //           installment_no: fee.installment_no,
  //           month: month,
  //           year: year
  //         });
  //         isUnpaid = true;
  //       }
  //     });
  //     if (isUnpaid) {
  //       unpaidFeeData.push(fee);
  //     }
  //   });

  //   return unpaidFeeData;
  // }

  // function getUnpaidFeeData(feeData) {
  //   const today = new Date();
  //   const currentMonth = today.getMonth() + 1; // JS months are 0-based
  //   const currentYear = today.getFullYear();

  //   const firstInstallmentMonth = feeData?.installments[0]?.deposit_month; // should be 4 (April)
  //   if (!firstInstallmentMonth) return [];

  //   const unpaidInstallments = [];
  //   const unpaidFeeData = [];

  //   feeData?.installments?.forEach((fee) => {
  //     const months = fee.installment_months.split(",").map(Number);
  //     let isUnpaid = false;

  //     for (let month of months) {
  //       // Get the academic year for this month
  //       let installmentYear;
  //       if (month >= firstInstallmentMonth) {
  //         installmentYear = currentYear; // April–Dec: same year
  //       } else {
  //         installmentYear = currentYear + 1; // Jan–March: next calendar year
  //       }

  //       const isPastOrCurrent =
  //         installmentYear < currentYear ||
  //         (installmentYear === currentYear && month <= currentMonth);

  //       const isNotPaid = parseInt(fee.installment_no) > feeData.paid_installments;

  //       if (isPastOrCurrent && isNotPaid) {
  //         unpaidInstallments.push({
  //           installment_no: fee.installment_no,
  //           month,
  //           year: installmentYear,
  //         });
  //         isUnpaid = true;
  //         break; // Once we know it has unpaid months, include the fee item once
  //       }
  //     }

  //     if (isUnpaid) {
  //       unpaidFeeData.push(fee);
  //     }
  //   });

  //   return unpaidFeeData;
  // }
  // console.log("current_session", current_session);

  function getUnpaidFeeData(feeData, sessionYear = null) {
    const today = new Date();
    const currentMonth = today.getMonth() + 1; // JS months are 0-based
    const currentYear = today.getFullYear();

    const firstInstallmentMonth = feeData?.installments[0]?.deposit_month || 4; // Default: April

    // ✅ Extract session years
    let sessionStartYear, sessionEndYear;
    if (sessionYear) {
      const [startY, endY] = sessionYear.split("-").map(s => parseInt(s.trim()));
      sessionStartYear = startY;
      sessionEndYear = endY < 100 ? startY + 1 : endY; // handle "2025-26" or "2025-2026"
    } else {
      sessionStartYear = currentMonth < firstInstallmentMonth ? currentYear - 1 : currentYear;
      sessionEndYear = sessionStartYear + 1;
    }

    const unpaidInstallments = [];
    const unpaidFeeData = [];

    feeData?.installments?.forEach((fee) => {
      const months = fee.installment_months.split(",").map(Number);
      let isUnpaid = false;

      for (let month of months) {
        // 🎯 Determine the year this month belongs to
        const monthYear = month >= firstInstallmentMonth ? sessionStartYear : sessionEndYear;

        const isWithinSession =
          (monthYear === sessionStartYear && month >= firstInstallmentMonth) ||
          (monthYear === sessionEndYear && month < firstInstallmentMonth);

        const isPastOrCurrent =
          monthYear < currentYear ||
          (monthYear === currentYear && month <= currentMonth);

        const isNotPaid = parseInt(fee.installment_no) > feeData.paid_installments;

        if (isWithinSession && isPastOrCurrent && isNotPaid) {
          unpaidInstallments.push({
            installment_no: fee.installment_no,
            month,
            year: monthYear,
          });
          isUnpaid = true;
          break;
        }
      }

      if (isUnpaid) {
        unpaidFeeData.push(fee);
      }
    });

    return unpaidFeeData;
  }



  // const get_student_fee_func = (r_no) => {
  //   setbalance_removed(false);
  //   setpaid_amt(0);
  //   setextra_fee_data([]);
  //   setlocal_fee_details([]);
  //   setlate_fine_data("");
  //   let late_fine_object;
  //   setstudent_fee_details([]);
  //   setp_id("");
  //   // console.log("current_session", current_session);

  //   const s_reg_no = r_no ? r_no : reg_no;
  //   get_student_fee_profile_api({
  //     reg_no: s_reg_no,
  //   })
  //     .then((res) => {
  //       // setextra_fee_data([])
  //       // console.log("Res", res);

  //       const currentSessionStart = 2024; // Current session start year
  //       const currentSessionEnd = 2025;  // Current session end year
  //       const c_date = new Date(res.data?.cur_date); // Current date

  //       const F_Ms = res.data.filter((el) => {
  //         const depositMonth = el.deposit_month;

  //         // Determine the year for deposit based on the month
  //         let depositYear = depositMonth >= 1 && depositMonth <= 4
  //           ? currentSessionEnd // Months 1-4 belong to next year
  //           : currentSessionStart; // Rest belong to the current year

  //         // Construct the deposit date
  //         const depositDate = new Date(depositYear, depositMonth - 1, 15); // Assume 15th day

  //         // Today's date
  //         const today = new Date(c_date);
  //         today.setHours(0, 0, 0, 0);

  //         // Condition to check pending installments
  //         return (
  //           parseInt(el.installment_no) > el.paid_installments &&
  //           depositDate <= today // Check if the deposit date has passed
  //         );
  //       });

  //       // console.log("res.data", res.data); // Filtered installments

  //       if (res.data.length > 0) {
  //         setcur_date(new Date(res.data[0]?.cur_date));
  //         const c_date = new Date(res.data[0]?.cur_date);

  //         //student profile
  //         setp_id(res.data[0].p_id);
  //         setstudent_profile(res.data);

  //         //fine data
  //         setflag(false)

  //         const fine_data = res.data[0].fine_data
  //           ? res.data[0].fine_data.split("~")
  //           : [0, 0, 0, "f"];
  //         setlocal_fine_data(fine_data);
  //         const starting_installment_month = res.data[0].deposit_month;
  //         if (fine_data && fine_data.length > 0 && fine_data[3] == "t") {
  //           const next_installment_month = res.data[0].next_due_month;
  //           const current_year_deposit_date = new Date(
  //             c_date.getFullYear(),
  //             next_installment_month - 1,
  //             fine_data[1]
  //           ).setHours(0, 0, 0, 0);
  //           const next_year_deposit_date = new Date(
  //             c_date.getFullYear(),
  //             next_installment_month - 1,
  //             fine_data[1]
  //           ).setFullYear(c_date.getFullYear() + 1);
  //           const max_deposit_date =
  //             next_installment_month < starting_installment_month
  //               ? next_year_deposit_date
  //               : current_year_deposit_date;
  //           const today = c_date.setHours(0, 0, 0, 0);
  //           const difference = today - max_deposit_date;
  //           const day_milliseconds = 86400000;
  //           const day_difference = difference / day_milliseconds;
  //           const total_late_fine = Math.abs(day_difference * fine_data[0]);
  //           const fine_amount =
  //             fine_data[3] == "t" && parseInt(fine_data[2]) >= total_late_fine
  //               ? total_late_fine
  //               : parseInt(fine_data[2]);
  //           // console.log(fine_amount);
  //           late_fine_object = {
  //             amount: fine_amount,
  //             exemption: 0,
  //             // fee_head: -2,
  //             fee_head: -4,

  //             fee_head_name: "Fine - Late Fee",
  //             fee_type: 2,
  //           };
  //           setlate_fine_data(late_fine_object);
  //         }

  //         const F_Ms = getUnpaidFeeData(res?.data)

  //         const single_f_month = res.data.filter((el) => {
  //           return parseInt(el.installment_no) - 1 == el.paid_installments;
  //         });

  //         const i_months =
  //           F_Ms.length > 0
  //             ? F_Ms.map((el) => {
  //               return el.installment_months;
  //             })
  //             : single_f_month.length > 0
  //               ? single_f_month.map((el) => {
  //                 return el.installment_months;
  //               })
  //               : "";

  //         const i_nums =
  //           F_Ms.length > 0
  //             ? F_Ms.map((el) => {
  //               return el.installment_no;
  //             })
  //             : single_f_month.length > 0
  //               ? single_f_month.map((el) => {
  //                 return el.installment_no;
  //               })
  //               : "";

  //         setfee_months(i_months ? i_months : []);
  //         setinstallments(i_nums ? i_nums : []);

  //         //balance

  //         const balance_obj = {
  //           amount: res.data[0].fee_balance,
  //           exemption: 0,
  //           fee_head: -1,
  //           fee_head_name: "Fee Balance - " + res.data[0].last_receipt_no,
  //           fee_type: 1,
  //         };
  //         setbal_val_obj(balance_obj);
  //         setclass_id(res.data[0].class_id);
  //         // console.log({ i_months });
  //         if (i_months) {
  //           get_student_fee_details(
  //             i_months.toString().split(","),
  //             balance_obj,
  //             res.data[0].class_id,
  //             res.data[0],
  //             s_reg_no,
  //             late_fine_object,
  //             fine_data,
  //             c_date
  //           );
  //         } else if (
  //           res.data[0].max_installments == res.data[0].paid_installments &&
  //           res.data[0].fee_balance > 0
  //         ) {
  //           setstudent_fee_details([
  //             {
  //               amount: res.data[0].fee_balance,
  //               exemption: 0,
  //               fee_head: -1,
  //               fee_head_name: "Fee Balance - " + res.data[0].last_receipt_no,
  //               payable_amt: res.data[0].fee_balance,
  //               fee_type: 1,
  //             },
  //           ]);
  //           setpaid_amt(res.data[0].fee_balance);
  //         }
  //         document.querySelector("#paid_amt").focus();
  //       } else {
  //         OpenNotification("danger", "No student found!");
  //         setpaid_amt(0);
  //         setbal_val_obj("");
  //         setstudent_fee_details([]);
  //         setextra_fee_data([]);
  //         setrebate(0);
  //         setstudent_profile([]);
  //         setclass_id("");
  //       }
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };

  // const student_heads = student_fee_details?.map((item) => { return item.fee_head });

  const get_student_fee_func = (r_no) => {
    setbalance_removed(false);
    setpaid_amt(0);
    setextra_fee_data([]);
    setlocal_fee_details([]);
    setlate_fine_data("");
    let late_fine_object;
    setstudent_fee_details([]);
    setp_id("");
    // console.log("current_session", current_session);

    const s_reg_no = r_no ? r_no : reg_no;
    get_student_fee_profile_api({
      reg_no: s_reg_no,
    })
      .then((res) => {
        // setextra_fee_data([])
        // console.log("Res", res);
        if (res?.data?.status == 0) {
          OpenNotification("danger", res?.data?.msg);
          return
        }

        const currentSessionStart = 2024; // Current session start year
        const currentSessionEnd = 2025; // Current session end year
        const c_date = new Date(res.data?.cur_date); // Current date

        const F_Ms = res.data?.installments?.filter((el) => {
          const depositMonth = el.deposit_month;

          // Determine the year for deposit based on the month
          let depositYear =
            depositMonth >= 1 && depositMonth <= 4
              ? currentSessionEnd // Months 1-4 belong to next year
              : currentSessionStart; // Rest belong to the current year

          // Construct the deposit date
          const depositDate = new Date(depositYear, depositMonth - 1, 15); // Assume 15th day

          // Today's date
          const today = new Date(c_date);
          today.setHours(0, 0, 0, 0);

          // Condition to check pending installments
          return (
            parseInt(el.installment_no) > el.paid_installments &&
            depositDate <= today // Check if the deposit date has passed
          );
        });

        if (res?.data) {
          setcur_date(new Date(res.data?.cur_date));
          const c_date = new Date(res.data?.cur_date);

          //student profile
          setp_id(res.data?.p_id);
          setstudent_profile(res.data);

          //fine data
          setflag(false);

          const fine_data = res.data?.fine_data
            ? res.data.fine_data.split("~")
            : [0, 0, 0, "f"];
          setlocal_fine_data(fine_data);
          const starting_installment_month =
            res.data.installments[0].deposit_month;
          if (fine_data && fine_data.length > 0 && fine_data[3] == "t") {
            const next_installment_month =
              res.data.installments[0].next_due_month;
            const current_year_deposit_date = new Date(
              c_date.getFullYear(),
              next_installment_month - 1,
              fine_data[1]
            ).setHours(0, 0, 0, 0);
            const next_year_deposit_date = new Date(
              c_date.getFullYear(),
              next_installment_month - 1,
              fine_data[1]
            ).setFullYear(c_date.getFullYear() + 1);
            const max_deposit_date =
              next_installment_month < starting_installment_month
                ? next_year_deposit_date
                : current_year_deposit_date;
            const today = c_date.setHours(0, 0, 0, 0);
            const difference = today - max_deposit_date;
            const day_milliseconds = 86400000;
            const day_difference = difference / day_milliseconds;
            const total_late_fine = Math.abs(day_difference * fine_data[0]);
            const fine_amount =
              fine_data[3] == "t" && parseInt(fine_data[2]) >= total_late_fine
                ? total_late_fine
                : parseInt(fine_data[2]);
            // console.log(fine_amount);
            late_fine_object = {
              amount: fine_amount,
              exemption: 0,
              // fee_head: -2,
              fee_head: -4,

              fee_head_name: "Fine - Late Fee",
              fee_type: 2,
            };
            setlate_fine_data(late_fine_object);
          }

          // console.log("res?.data", res?.data);

          const F_Ms = getUnpaidFeeData(res?.data, current_session);
          // console.log("F_Ms==========>", F_Ms);

          // console.log("F_Ms", F_Ms);

          const single_f_month = res.data?.installments?.filter((el) => {
            return (
              parseInt(el.installment_no) - 1 == res?.data?.paid_installments
            );
          });

          const i_months =
            F_Ms.length > 0
              ? F_Ms.map((el) => {
                return el.installment_months;
              })
              : single_f_month.length > 0
                ? single_f_month.map((el) => {
                  return el.installment_months;
                })
                : "";
          // console.log("i_months", i_months);

          const i_nums =
            F_Ms.length > 0
              ? F_Ms.map((el) => {
                return el.installment_no;
              })
              : single_f_month.length > 0
                ? single_f_month.map((el) => {
                  return el.installment_no;
                })
                : "";

          setfee_months(i_months ? i_months : []);
          setinstallments(i_nums ? i_nums : []);

          //balance

          const balance_obj = {
            amount: res.data?.fee_balance,
            exemption: 0,
            fee_head: -1,
            fee_head_name: "Fee Balance - " + res.data?.last_receipt_no,
            fee_type: 1,
          };
          setbal_val_obj(balance_obj);
          setclass_id(res?.data?.class_id);

          if (i_months) {
            get_student_fee_details(
              i_months.toString().split(","),
              balance_obj,
              res.data?.class_id,
              res.data,
              s_reg_no,
              late_fine_object,
              fine_data,
              c_date,
              res?.data?.is_new
            );
          } else if (
            res.data?.max_installments == res.data?.paid_installments &&
            res.data?.fee_balance > 0
          ) {
            setstudent_fee_details([
              {
                amount: res.data?.fee_balance,
                exemption: 0,
                fee_head: -1,
                fee_head_name: "Fee Balance - " + res.data?.last_receipt_no,
                payable_amt: res.data?.fee_balance,
                fee_type: 1,
              },
            ]);
            setpaid_amt(res.data?.fee_balance);
          }
          document.querySelector("#paid_amt").focus();
        } else {
          OpenNotification("danger", "No student found!");
          setpaid_amt(0);
          setbal_val_obj("");
          setstudent_fee_details([]);
          setextra_fee_data([]);
          setrebate(0);
          setstudent_profile([]);
          setclass_id("");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const [flag2, setflag2] = useState(false);
  const get_student_fee_details = (
    fee_month,
    balance_obj,
    c_id,
    st_data,
    r_no,
    late_fine_object,
    fine_data,
    c_date,
    is_new
  ) => {
    const cu_date = c_date || cur_date;

    const s_reg_no = r_no ? r_no : reg_no;
    const starting_installment_month = st_data
      ? st_data.deposit_month
      : student_profile?.installments[0].deposit_month;
    const installment_deposit_date = fine_data
      ? fine_data[1]
      : local_fine_data[1];
    const promotion_id = st_data ? st_data.p_id : student_profile?.p_id;

    const other_fine_arr = student_fee_details.filter((el) => {
      return el.fee_type == 3;
    });
    // console.log("st_data", st_data?.is_new);


    const get_fee_details = (late_fine) => {
      const fee_setting_data = getKeyData("fs");

      get_student_fee_details_api({
        reg_no: s_reg_no,
        months: fee_month,
        student_type_2: st_data
          ? st_data.student_type_2
          : student_profile?.student_type_2,
        class_id: c_id ? c_id : class_id,
        transport_opt: st_data
          ? st_data.transport_opt
          : student_profile?.transport_opt,
        paid_subject: st_data
          ? st_data.paid_subject
          : student_profile?.paid_subject,
        s_type: st_data ? st_data.student_type : student_profile?.student_type,
        promotion_id,
        fee_setting_data: fee_setting_data,
        is_new: st_data?.is_new ? st_data?.is_new : is_new
      })
        .then((res) => {
          setflag2(false);
          const res_data = res.data.map((el) => {
            return {
              ...el,
              fee_type: 0,
            };
          });
          if (
            extra_fee_data.length > 0 &&
            !(balance_obj && balance_obj.amount > 0)
          ) {
            setstudent_fee_details(
              [
                ...res_data,
                ...extra_fee_data,
                ...late_fine,
                ...other_fine_arr,
              ].map((el) => {
                return {
                  amount: el.amount,
                  exemption: el.exemption,
                  fee_head: el.fee_head,
                  fee_head_name: el.fee_head_name,
                  fee_type: el.fee_type,
                  payable_amt: parseInt(
                    el.exemption > 0
                      ? el.amount - (el.amount * el.exemption) / 100
                      : el.amount
                  ),
                };
              })
            );
            setpaid_amt(
              [
                ...res_data,
                ...extra_fee_data,
                ...late_fine,
                ...other_fine_arr,
              ].reduce(
                (x, el) =>
                  x +
                  parseInt(
                    el.exemption > 0
                      ? el.amount - (el.amount * el.exemption) / 100
                      : el.amount
                  ),
                0
              )
            );
          } else if (
            balance_obj &&
            balance_obj.amount > 0 &&
            extra_fee_data.length == 0
          ) {
            setstudent_fee_details(
              [...res_data, balance_obj, ...late_fine, ...other_fine_arr].map(
                (el) => {
                  return {
                    amount: el.amount,
                    exemption: el.exemption,
                    fee_head: el.fee_head,
                    fee_head_name: el.fee_head_name,
                    fee_type: el.fee_type,
                    payable_amt: parseInt(
                      el.exemption > 0
                        ? el.amount - (el.amount * el.exemption) / 100
                        : el.amount
                    ),
                  };
                }
              )
            );
            setpaid_amt(
              [
                ...res_data,
                balance_obj,
                ...late_fine,
                ...other_fine_arr,
              ].reduce(
                (x, el) =>
                  x +
                  parseInt(
                    el.exemption > 0
                      ? el.amount - (el.amount * el.exemption) / 100
                      : el.amount
                  ),
                0
              )
            );
          } else if (
            extra_fee_data.length > 0 &&
            balance_obj &&
            balance_obj.amount > 0
          ) {
            setstudent_fee_details(
              [
                ...res_data,
                balance_obj,
                ...extra_fee_data,
                ...late_fine,
                ...other_fine_arr,
              ].map((el) => {
                return {
                  amount: el.amount,
                  exemption: el.exemption,
                  fee_head: el.fee_head,
                  fee_head_name: el.fee_head_name,
                  fee_type: el.fee_type,
                  payable_amt: parseInt(
                    el.exemption > 0
                      ? el.amount - (el.amount * el.exemption) / 100
                      : el.amount
                  ),
                };
              })
            );
            setpaid_amt(
              [
                ...res_data,
                balance_obj,
                ...extra_fee_data,
                ...late_fine,
                ...other_fine_arr,
              ].reduce(
                (x, el) =>
                  x +
                  parseInt(
                    el.exemption > 0
                      ? el.amount - (el.amount * el.exemption) / 100
                      : el.amount
                  ),
                0
              )
            );
          } else {
            setstudent_fee_details(
              [...res_data, ...late_fine, ...other_fine_arr].map((el) => {
                return {
                  amount: el.amount,
                  exemption: el.exemption,
                  fee_head: el.fee_head,
                  fee_head_name: el.fee_head_name,
                  fee_type: el.fee_type,
                  payable_amt: parseInt(
                    el.exemption > 0
                      ? el.amount - (el.amount * el.exemption) / 100
                      : el.amount
                  ),
                };
              })
            );
            setpaid_amt(
              [...res_data, ...late_fine, ...other_fine_arr].reduce(
                (x, el) =>
                  x +
                  parseInt(
                    el.exemption > 0
                      ? el.amount - (el.amount * el.exemption) / 100
                      : el.amount
                  ),
                0
              )
            );
          }
        })
        .catch((err) => {
          console.log(err);
        });
    };

    if (fee_month[0] != "") {
      const today = cu_date?.setHours(0, 0, 0, 0);
      const current_year_deposit_date = new Date(
        cu_date?.getFullYear(),
        fee_month[0] - 1,
        installment_deposit_date
      ).setHours(0, 0, 0, 0);
      const next_year_deposit_date = new Date(
        cu_date?.getFullYear(),
        fee_month[0] - 1,
        installment_deposit_date
      ).setFullYear(cu_date?.getFullYear() + 1);
      const fine_cond =
        fee_month[0] < starting_installment_month
          ? today > next_year_deposit_date
          : today > current_year_deposit_date;
      const late_fine =
        late_fine_object && late_fine_object.amount > 0 && fine_cond
          ? [late_fine_object]
          : late_fine_data && late_fine_data.amount > 0 && fine_cond
            ? [late_fine_data]
            : [];

      get_fee_details(late_fine);
    } else {
      get_fee_details([]);
    }
  };

  const [rebate, setrebate] = useState(0);
  const [paid_amt, setpaid_amt] = useState("");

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
  const total_amt_due = student_fee_details.reduce(
    (x, el) =>
      x +
      parseInt(el.amount
      ),
    0
  );


  const total_exemption = student_fee_details.reduce(
    (x, el) =>
      x + parseInt(el.exemption > 0 ? (el.amount * el.exemption) / 100 : 0),
    0
  );


  const [installments, setinstallments] = useState([]);
  const net_fees = total_amt - rebate;
  const balance = net_fees - paid_amt;
  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };
  const [fee_data, setfee_data] = useState([]);
  const [row_data, setrow_data] = useState({});
  const [flag, setflag] = useState(false);

  const payFees = () => {
    const tt = student_profile?.installments.filter((item) => Number(item.installment_no) > student_profile?.paid_installments)?.filter(
      (item, index) => {
        return (
          !fee_months.includes(item.installment_months)
        );
      }
    )
    const promotion_id = student_profile?.p_id;
    var transaction_date = new Date(txn_date);
    var formattedDate =
      transaction_date.getFullYear() +
      "-" +
      String(transaction_date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(transaction_date.getDate()).padStart(2, "0");
    const param_data = {
      rct_prefix,
      p_id,
      promotion_id,
      paid_amt,
      amt_due: total_amt_due,
      rebate: rebate || 0,
      transaction_date: formattedDate, // Now this will contain only the date part in local time
      exemption_amt: total_exemption,
      installments: installments.toString(),
      installment_months: concat_array(
        student_profile?.installments
          ?.filter((li) => {
            return installments.includes(li.installment_no);
          })
          .map((el) => {
            return el.installment_months;
          })
      ).toString(),
      session: current_session,
      collection_exec_id: parsed_user_data?.id,
      payment_gateway: "Fee Counter",
      pay_mode: value,
      balance: balance_removed
        ? parseInt(student_profile?.fee_balance) + parseInt(balance)
        : balance,
      student_fee_details,
      txn_no: txn_id ? txn_id : "-",
      full_paid: false,

      paid_install_inc: fee_months.length,
      next_due_month_arr: tt,
      //.filter((item) => item?.installment_no != student_profile?.paid_installments),
      fee_remark: fee_remark,
    };
    // console.log("param_data", param_data);
    // {
    //   rct_prefix,
    //   p_id,
    //   promotion_id,
    //   paid_amt,
    //   amt_due: total_amt,
    //   rebate: rebate || 0,
    //   transaction_date: formattedDate, // Now this will contain only the date part in local time
    //   exemption_amt: total_exemption,
    //   installments: installments.toString(),
    //   installment_months: concat_array(
    //     student_profile
    //       .filter((li) => {
    //         return installments.includes(li.installment_no);
    //       })
    //       .map((el) => {
    //         return el.installment_months;
    //       })
    //   ).toString(),
    //   session: current_session,
    //   collection_exec_id: parsed_user_data?.id,
    //   payment_gateway: "Fee Counter",
    //   pay_mode: value,
    //   balance: balance_removed
    //     ? parseInt(student_profile[0]?.fee_balance) + parseInt(balance)
    //     : balance,
    //   student_fee_details,
    //   txn_no: txn_id ? txn_id : "-",
    //   full_paid:
    //     student_profile.length > 0
    //       ? student_profile[0].max_installments ==
    //       student_profile[0].paid_installments
    //       : false,
    //   paid_install_inc: fee_months.length,
    //   next_due_month_arr: student_profile.filter((item, index) => {
    //     return (
    //       !fee_months.includes(item.installment_months) &&
    //       !(item.installment_no <= item.paid_installments)
    //     );
    //   }),
    //   fee_remark: fee_remark,
    // }
    // console.log(param_data);
    // console.log(param_data);


    create_transaction_api(param_data)
      .then((res) => {
        // console.log();
        if (res.data.status == 1) {
          OpenNotification("success", "Payment Successfull");
          // setstudent_profile([])
          // setstudent_fee_details([]);
          // setreg_no('');
          // setp_id('');
          // setfee_months([])
          // setbal_val_obj('');
          setrebate(0);
          // setpaid_amt('');
          // setinstallments([]);
          setextra_fee_data([]);
          setflag(false);
          setvalue(1);
          settxn_id();
          setfee_remark("");
          get_student_fee_func(reg_no);
          const param_data = {
            t_id: res.data.transaction_response.id,
          };

          get_recipt_details_api(param_data)
            .then((res) => {
              openDialog();
              setrow_data({
                ...row_data,
                installment_months: res.data.result[0]?.installment_months,
                installments: res.data.result[0]?.installments,
                txn_date: res.data.result[0]?.txn_date,
                session: res.data.result[0]?.session,
                rct_id: res.data.result[0]?.rct_id,
                balance: res.data.result[0]?.balance,
                class_name: res.data.result[0]?.class_name,
                section_name: res.data.result[0]?.section_name,
                name: res.data.result[0]?.name,
                father_name: res.data.result[0]?.father_name,
                st_id: res.data.result[0]?.st_id,
                scholar_no: res.data.result[0]?.scholar_no,
              });
              setfee_data(res.data.result);
              openDialog();
            })
            .catch((err) => {
              console.log(err);
            });

          document.querySelector("#reg_no").focus();
        } else {
          OpenNotification("danger", "Some error occured!");
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured");
      });
  };
  const pay_fees_func = () => {
    if (paid_amt > 0 && paid_amt <= net_fees) {
      Openconfirm_dialog(
        "Pay",
        "Do you want to proceed to pay ₹" + paid_amt + "?",
        () => {
          payFees();
        }
      );
    } else {
      OpenNotification("danger", "Enter correct amount to be paid!");
    }
  };


  // console.log(student_profile?.max_installments);
  // const data = [
  //   {
  //     deposit_month: 4,
  //     installment_no: 1,
  //     installment_months: "4,5,6,7"
  //   },
  //   {
  //     deposit_month: 8,
  //     installment_no: 2,
  //     installment_months: "8,9,10,11"
  //   },
  //   {
  //     deposit_month: 12,
  //     installment_no: 3,
  //     installment_months: "2,1,3,12"
  //   }
  // ];

  // const inputInstallmentNo = 2;

  // const filtered = data.filter(item => Number(item.installment_no) > inputInstallmentNo);
  // console.log(filtered);

  // console.log(installments); 

  useEffect(() => {
    if (state?.reg_no) {
      get_student_fee_func(state.reg_no);
      setreg_no(state.reg_no);
    }
  }, [state?.reg_no]);
  const ref_p = useRef(null);
  const generatepdf = useReactToPrint({
    documentTitle: "",
    content: () => ref_p.current,
  });
  const [value, setvalue] = useState(1);

  const [txn_id, settxn_id] = useState();
  const [student_details_data, setstudent_details_data] = useState()
  const [student_data, setstudent_details] = useState()
  // console.log("student_profile",student_profile);
  // console.log("student_profile",student_profile?.is_new);


  return (
    // <div>
    //   <NavHeading heading="Fee Collection" />

    //   <Student_table_poppup
    //     flag_1={true}
    //     matches={matches}
    //     get_student_fee_func={get_student_fee_func}
    //     student_profile={student_profile}
    //     setreg_no={setreg_no}
    //     reg_no={reg_no}
    //     flag={flag}
    //     setflag={setflag}
    //     setstudent_details_data={setstudent_details_data}
    //     student_details_data={student_details_data}
    //     setstudent_details={setstudent_details}
    //     set_student_selected={() => {

    //     }}
    //   />
    //   <Student_Profile
    //     matches={matches}
    //     get_student_fee_func={get_student_fee_func}
    //     student_profile={student_profile}
    //     setreg_no={setreg_no}
    //     reg_no={reg_no}
    //     rct_prefix={rct_prefix}
    //     cur_date={cur_date}
    //     txn_date={txn_date}
    //     settxn_date={settxn_date}
    //   />

    //   <hr className="ml-3 mt-1" style={{ border: "1px dashed #c9c9c9" }} />
    //   <div className="grid grid-cols-5 lg:grid-cols-10 xl:gap-14 lg:gap-3 mb-0 mt-4">
    //     <div
    //       className="col-span-5 lg:col-span-4"
    //       style={{ paddingLeft: "20px" }}
    //     >
    //       <Fee_Form
    //         student_profile={student_profile}
    //         student_fee_details={student_fee_details}
    //         setfee_months={setfee_months}
    //         fee_months={fee_months}
    //         get_student_fee_details={get_student_fee_details}
    //         rebate={rebate}
    //         setrebate={setrebate}
    //         paid_amt={paid_amt}
    //         setpaid_amt={setpaid_amt}
    //         setfee_remark={setfee_remark}
    //         fee_remark={fee_remark}
    //         setinstallments={setinstallments}
    //         installments={installments}
    //         bal_val_obj={bal_val_obj}
    //         cur_date={cur_date}
    //       />
    //     </div>
    //     <div className="col-span-5 lg:col-span-6  relative">
    //       <Fee_Table
    //         reg_no={reg_no}
    //         matches={matches}
    //         student_profile={student_profile}
    //         student_fee_details={student_fee_details}
    //         setstudent_fee_details={setstudent_fee_details}
    //         rebate={rebate}
    //         setrebate={setrebate}
    //         paid_amt={paid_amt}
    //         setpaid_amt={setpaid_amt}
    //         extra_fee_data={extra_fee_data}
    //         setextra_fee_data={setextra_fee_data}
    //         local_fee_details={local_fee_details}
    //         setlocal_fee_details={setlocal_fee_details}
    //         setbalance_removed={setbalance_removed}
    //         settxn_id={settxn_id}
    //         txn_id={txn_id}
    //         setvalue={setvalue}
    //         value={value}
    //         flag={flag2}
    //         setflag={setflag2}
    //       />
    //     </div>
    //   </div>
    //   <div
    //     className="ml-2 items-center"
    //     style={{
    //       padding: "8px 0px 8px 12px",
    //       marginTop: matches ? "" : "15px",
    //       fontSize: "14px",
    //       fontWeight: "bold",
    //       backgroundColor: "#E8E6F3",
    //       color: "#fff",
    //     }}
    //   >
    //     <span style={{ fontSize: "16px", color: "#000" }}>
    //       Net Payabale Amount :
    //       {/* color: paid_amt > net_fees ? 'red' : "#000"  */}
    //       <span style={{ fontSize: "20px" }}>
    //         {"₹" + (Get_rounded_num_inr(paid_amt) || 0)}
    //       </span>
    //     </span>
    //     <Button
    //       className="mt-1"
    //       disabled={paid_amt <= 0}
    //       onClick={pay_fees_func}
    //       size="sm"
    //       variant="solid"
    //       style={{
    //         fontSize: "14px",
    //         marginLeft: "100px",
    //         backgroundColor: "#303030",
    //       }}
    //     >
    //       PAY NOW
    //     </Button>
    //   </div>
    //   {/* <Dialog
    //             contentClassName="p-0 overflow-hidden"

    //     isOpen={dialogIsOpen}
    //     onClose={onDialogClose}
    //     onRequestClose={onDialogClose}
    //     width={650}
    //   >
    //     <div ref={ref_p}>
    //       <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
    //         <div>&nbsp;</div>
    //         <h5 className="">Fee Reciept</h5>
    //         <h5 className="flex items-center justify-center cursor-pointer">
    //           <HiX onClick={onDialogClose} />
    //         </h5>
    //       </div>
    //       <Fee_rct_comp
    //         student_profile={student_profile}
    //         fee_data={fee_data}
    //         row_data={row_data}
    //         generatepdf={generatepdf}
    //         dialog={true}
    //         // show_footer={true}
    //       />
    //     </div>
    //   </Dialog> */}
    //   <Dialog
    //     contentClassName="p-0 overflow-hidden"
    //     closable={false}
    //     isOpen={dialogIsOpen}
    //     onClose={onDialogClose}
    //     onRequestClose={onDialogClose}
    //     width={600}
    //   >
    //     <div className="w-full pb-2">
    //       <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
    //         <div>&nbsp;</div>
    //         <h5 className="">Fee Reciept</h5>
    //         <h5 className="flex items-center justify-center cursor-pointer">
    //           <HiX onClick={onDialogClose} />
    //         </h5>
    //       </div>
    //       <Fee_rct_comp
    //         student_profile={student_profile}
    //         fee_data={fee_data}
    //         row_data={row_data}
    //         generatepdf={generatepdf}
    //         dialog={true}
    //         show_footer={false}
    //       />
    //     </div>
    //   </Dialog>
    //   <div className="w-full hidden">
    //     <div ref={ref_p} style={{ width: "100%" }}>
    //       <Fee_rct_comp
    //         student_profile={student_profile}
    //         fee_data={fee_data}
    //         row_data={row_data}
    //         show_footer={true}
    //       />
    //     </div>
    //   </div>
    // </div>
    <div>
      <NavHeading heading="Fee Collection" />

      <Student_table_poppup
        flag_1={true}
        matches={matches}
        get_student_fee_func={get_student_fee_func}
        student_profile={student_profile}
        setreg_no={setreg_no}
        reg_no={reg_no}
        flag={flag}
        setflag={setflag}
        setstudent_details_data={setstudent_details_data}
        student_details_data={student_details_data}
        setstudent_details={setstudent_details}
        set_student_selected={() => { }}
      />
      <Student_Profile
        matches={matches}
        get_student_fee_func={get_student_fee_func}
        student_profile={student_profile}
        setreg_no={setreg_no}
        reg_no={reg_no}
        rct_prefix={rct_prefix}
        cur_date={cur_date}
        txn_date={txn_date}
        settxn_date={settxn_date}
      />

      <hr className="ml-3 mt-1" style={{ border: "1px dashed #c9c9c9" }} />
      <div className="grid grid-cols-5 lg:grid-cols-10 xl:gap-14 lg:gap-3 mb-0 mt-4">
        <div
          className={`col-span-5 lg:col-span-4 ${matches_1024 ? "ml-[20px]" : "mx-5"
            }`}
        // style={{ paddingLeft: "20px" }}
        >
          <Fee_Form
            student_profile={student_profile}
            student_fee_details={student_fee_details}
            setfee_months={setfee_months}
            fee_months={fee_months}
            get_student_fee_details={get_student_fee_details}
            rebate={rebate}
            setrebate={setrebate}
            paid_amt={paid_amt}
            setpaid_amt={setpaid_amt}
            setfee_remark={setfee_remark}
            fee_remark={fee_remark}
            setinstallments={setinstallments}
            installments={installments}
            bal_val_obj={bal_val_obj}
            cur_date={cur_date}
          />
        </div>
        <div
          className={`col-span-5 lg:col-span-6 relative ${matches_1024 ? "mr-[20px]" : "mx-5"
            }`}
        >
          <Fee_Table
            reg_no={reg_no}
            matches_1024={matches_1024}
            matches={matches}
            matches_1280={matches_1280}
            student_profile={student_profile}
            student_fee_details={student_fee_details}
            setstudent_fee_details={setstudent_fee_details}
            rebate={rebate}
            setrebate={setrebate}
            paid_amt={paid_amt}
            setpaid_amt={setpaid_amt}
            extra_fee_data={extra_fee_data}
            setextra_fee_data={setextra_fee_data}
            local_fee_details={local_fee_details}
            setlocal_fee_details={setlocal_fee_details}
            setbalance_removed={setbalance_removed}
            settxn_id={settxn_id}
            txn_id={txn_id}
            setvalue={setvalue}
            value={value}
            flag={flag2}
            setflag={setflag2}
          />
        </div>
      </div>
      <div
        className="ml-0 lg:ml-2 items-center"
        style={{
          padding: "8px 0px 8px 12px",
          marginTop: matches ? "" : "15px",
          fontSize: "14px",
          fontWeight: "bold",
          backgroundColor: "#E8E6F3",
          color: "#fff",
        }}
      >
        <span style={{ fontSize: "16px", color: "#000" }}>
          Net Payable Amount :
          {/* color: paid_amt > net_fees ? 'red' : "#000"  */}
          <span style={{ fontSize: "20px" }}>
            {"₹" + (Get_rounded_num_inr(paid_amt) || 0)}
          </span>
        </span>
        <Button
          className="mt-1"
          disabled={paid_amt <= 0}
          onClick={pay_fees_func}
          size="sm"
          variant="solid"
          style={{
            fontSize: "14px",
            marginLeft: "100px",
            backgroundColor: "#303030",
          }}
        >
          PAY NOW
        </Button>
      </div>
      {/* <Dialog
                contentClassName="p-0 overflow-hidden"

        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={650}
      >
        <div ref={ref_p}>
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <div>&nbsp;</div>
            <h5 className="">Fee Reciept</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            generatepdf={generatepdf}
            dialog={true}
            // show_footer={true}
          />
        </div>
      </Dialog> */}
      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={600}
      >
        <div className="w-full pb-2">
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <div>&nbsp;</div>
            <h5 className="">Fee Reciept</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            generatepdf={generatepdf}
            dialog={true}
            show_footer={false}
          />
        </div>
      </Dialog>
      <div className="w-full hidden">
        <div ref={ref_p} style={{ width: "100%" }}>
          <Fee_rct_comp
            student_profile={student_profile}
            fee_data={fee_data}
            row_data={row_data}
            show_footer={true}
          />
        </div>
      </div>
    </div>
  );
};
export default Feestransction;

















// import React, { useEffect, useRef, useState } from "react";
// import { Card, Dialog } from "components/ui";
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
// import { Formik, Form, Field } from "formik";
// import { HiOutlineTable, HiPhone, HiX } from "react-icons/hi";
// import { HiOutlinePlus, HiMinus } from "react-icons/hi";
// import { borderRadius, width } from "@mui/system";
// import { ImTable } from "react-icons/im";
// import { IoChevronBack, IoChevronBackCircleSharp } from "react-icons/io5";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import AddFinePopup from "./Components/PopUps/addFinePopup";
// import ExtraFee from "./Components/PopUps/extraFeepopup";
// import FeeExemptionPopup from "./Components/PopUps/feeExemptionPopup";
// import FeeStrcturePopup from "./Components/PopUps/feesStructurePopup";
// import Student_table_poppup from "./Components/PopUps/student_table_popup";
// import Student_Profile from "./Components/Student_Profile";
// import Fee_Form from "./Components/Fee_Form";
// import Fee_Table from "./Components/Fee_Table";
// import {
//   create_transaction_api,
//   get_recipt_details_api,
//   get_school_prefix,
//   get_student_fee_details_api,
//   get_student_fee_profile_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import NavHeading from "utilities/NavHeading";
// import reducer from "./store";
// import { injectReducer } from "store";
// import { useLocation } from "react-router-dom";
// import CryptoJS from "crypto-js";
// import { useSelector } from "react-redux";
// import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import concat_array from "utilities/Concat_array";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import axios from "axios";
// import { BASE_URL, IMG_PREFIX } from "constants/api.constant";
// import Fee_rct_comp from "views/PDF/Components/Fee_rct_comp";
// import { useReactToPrint } from "react-to-print";
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// injectReducer("studentList_fee_profile", reducer);

// const Feestransction = () => {
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//         CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//           CryptoJS.enc.Utf8
//         )
//       )
//     : {};
//   const current_session = parsed_user_data.session_year;
//   const db_name = parsed_user_data.db_name;
//   const location = useLocation();
//   const { state } = location;
//   const matches_1024 = useMediaQuery("(min-width:1024px)");
//   const matches = useMediaQuery("(min-width:1220px)");
//   const matches_1280 = useMediaQuery("(min-width:1280px)");

//   const [student_profile, setstudent_profile] = useState([]);
//   const [student_fee_details, setstudent_fee_details] = useState([]);
//   const [reg_no, setreg_no] = useState("");
//   const [p_id, setp_id] = useState("");
//   const [fee_months, setfee_months] = useState([]);
//   const [bal_val_obj, setbal_val_obj] = useState("");
//   const [extra_fee_data, setextra_fee_data] = useState([]);
//   const [class_id, setclass_id] = useState("");
//   const [local_fee_details, setlocal_fee_details] = useState([]);
//   const [late_fine_data, setlate_fine_data] = useState("");
//   const [local_fine_data, setlocal_fine_data] = useState("");
//   const [balance_removed, setbalance_removed] = useState(false);
//   const prefix_data = localStorage.getItem("extra_details");
//   const parse_prefix_data = getKeyData("px");
//   const RCT_PREFIX = get_prefixs(parse_prefix_data, "RCT_PREFIX");
//   const [rct_prefix, setrct_prefix] = useState({
//     start: RCT_PREFIX?.start || 0,
//     digits: RCT_PREFIX?.digits || 0,
//     prefix: RCT_PREFIX?.prefix || "",
//   });

//   const [cur_date, setcur_date] = useState("");
//   const [fee_remark, setfee_remark] = useState("");

//   const [txn_date, settxn_date] = useState(new Date());
//   function get_prefixs(data, type) {
//     if (data?.length > 0 && data) {
//       let filteredData = data?.filter((item) => item?.type == type);

//       if (filteredData && filteredData.length > 0) {
//         let updatedItem = {
//           ...filteredData[0],
//           digits: filteredData[0].digit_count,
//           start: filteredData[0].starts_with,
//         };
//         delete updatedItem.digit_count;
//         delete updatedItem.starts_with;
//         return updatedItem;
//       } else {
//         return {};
//       }
//     }
//   }
//   const get_rct_prefix_data = () => {
//     // if ((!(state?.id > 0))) {
//     // axios
//     //   .get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json")
//     //   .then((res) => {

//     //   })
//     //   .catch((err) => {
//     //     console.log({ err });
//     //   });
//     get_school_prefix()
//       .then((res) => {
//         const tt = get_prefixs(res?.data?.data, "RCT_PREFIX");
//         setrct_prefix({
//           start: tt?.start || 0,
//           digits: tt?.digits || 0,
//           prefix: tt?.prefix || "",
//         });
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//     // }
//   };

//   // useEffect(get_rct_prefix_data, []);
//   // function getUnpaidFeeData(feeData) {
//   //   const today = new Date();
//   //   const currentMonth = today.getMonth() + 1; // Months are 0-indexed in JS
//   //   const currentYear = today.getFullYear();

//   //   // Get first deposit month to determine the starting point of the year cycle
//   //   const firstInstallmentMonth = feeData[0].deposit_month;
//   //   let year = currentMonth < firstInstallmentMonth ? currentYear - 1 : currentYear;

//   //   let unpaidInstallments = [];
//   //   let unpaidFeeData = [];

//   //   // Loop through feeData to check unpaid installments
//   //   feeData.forEach((fee) => {
//   //     const months = fee.installment_months.split(',').map(Number);
//   //     let isUnpaid = false;
//   //     months.forEach((month) => {
//   //       // Adjust year based on the cycle
//   //       if (month < firstInstallmentMonth) {
//   //         year++;
//   //       }

//   //       // Check if installment is unpaid and due before or in the current month/year
//   //       if (year < currentYear || (year === currentYear && month <= currentMonth)) {
//   //         unpaidInstallments.push({
//   //           installment_no: fee.installment_no,
//   //           month: month,
//   //           year: year
//   //         });
//   //         isUnpaid = true;
//   //       }
//   //     });
//   //     if (isUnpaid) {
//   //       unpaidFeeData.push(fee);
//   //     }
//   //   });

//   //   return unpaidFeeData;
//   // }

//   function getUnpaidFeeData(feeData) {
//     const today = new Date();
//     const currentMonth = today.getMonth() + 1; // Months are 0-indexed in JS

//     const currentYear = today.getFullYear();

//     // Get first deposit month to determine the starting point of the year cycle
//     const firstInstallmentMonth = feeData?.installments[0]?.deposit_month;
//     // console.log("feeData?.installments",feeData?.installments);

//     let year =
//       currentMonth < firstInstallmentMonth ? currentYear - 1 : currentYear;

//     let unpaidInstallments = [];
//     let unpaidFeeData = [];

//     // Loop through feeData to check unpaid installments
//     // feeData?.installments?.forEach((fee) => {
//     //   console.log("fee",fee);

//     //   const months = fee.installment_months.split(",").map(Number);
//     //   console.log("months",months);

//     //   let isUnpaid = false;

//     //   months.forEach((month) => {
//     //     // Adjust year based on the cycle
//     //     if (month < firstInstallmentMonth) {
//     //       year++;
//     //     }

//     //     // Check if installment is unpaid and due before or in the current month/year
//     //     if (
//     //       year < currentYear ||
//     //       (year === currentYear && month <= currentMonth)
//     //     ) {
//     //       // Check if the installment is not paid yet
//     //       if (parseInt(fee.installment_no) > feeData.paid_installments) {
//     //         unpaidInstallments.push({
//     //           installment_no: fee.installment_no,
//     //           month: month,
//     //           year: year,
//     //         });
//     //         isUnpaid = true;
//     //       }
//     //     }
//     //   });

//     //   if (isUnpaid) {
//     //     unpaidFeeData.push(fee);
//     //   }
//     // });
//     feeData?.installments?.forEach((fee) => {
//       const months = fee.installment_months.split(",").map(Number);

//       let isUnpaid = false;

//       // Create a local copy of the year for each fee item
//       let currentYearForFee = current_session;

//       months.forEach((month) => {
//         // Adjust year based on the cycle
//         if (month < firstInstallmentMonth) {
//           currentYearForFee++;
//         }

//         if (
//           currentYearForFee < currentYear ||
//           (currentYearForFee === currentYear && month <= currentMonth)
//         ) {
//           if (parseInt(fee.installment_no) > feeData.paid_installments) {
//             unpaidInstallments.push({
//               installment_no: fee.installment_no,
//               month: month,
//               year: currentYearForFee,
//             });
//             isUnpaid = true;
//           }
//         }
//       });

//       if (isUnpaid) {
//         unpaidFeeData.push(fee);
//       }
//     });

//     return unpaidFeeData;
//   }
//   // const get_student_fee_func = (r_no) => {
//   //   setbalance_removed(false);
//   //   setpaid_amt(0);
//   //   setextra_fee_data([]);
//   //   setlocal_fee_details([]);
//   //   setlate_fine_data("");
//   //   let late_fine_object;
//   //   setstudent_fee_details([]);
//   //   setp_id("");
//   //   // console.log("current_session", current_session);

//   //   const s_reg_no = r_no ? r_no : reg_no;
//   //   get_student_fee_profile_api({
//   //     reg_no: s_reg_no,
//   //   })
//   //     .then((res) => {
//   //       // setextra_fee_data([])
//   //       // console.log("Res", res);

//   //       const currentSessionStart = 2024; // Current session start year
//   //       const currentSessionEnd = 2025;  // Current session end year
//   //       const c_date = new Date(res.data?.cur_date); // Current date

//   //       const F_Ms = res.data.filter((el) => {
//   //         const depositMonth = el.deposit_month;

//   //         // Determine the year for deposit based on the month
//   //         let depositYear = depositMonth >= 1 && depositMonth <= 4
//   //           ? currentSessionEnd // Months 1-4 belong to next year
//   //           : currentSessionStart; // Rest belong to the current year

//   //         // Construct the deposit date
//   //         const depositDate = new Date(depositYear, depositMonth - 1, 15); // Assume 15th day

//   //         // Today's date
//   //         const today = new Date(c_date);
//   //         today.setHours(0, 0, 0, 0);

//   //         // Condition to check pending installments
//   //         return (
//   //           parseInt(el.installment_no) > el.paid_installments &&
//   //           depositDate <= today // Check if the deposit date has passed
//   //         );
//   //       });

//   //       // console.log("res.data", res.data); // Filtered installments

//   //       if (res.data.length > 0) {
//   //         setcur_date(new Date(res.data[0]?.cur_date));
//   //         const c_date = new Date(res.data[0]?.cur_date);

//   //         //student profile
//   //         setp_id(res.data[0].p_id);
//   //         setstudent_profile(res.data);

//   //         //fine data
//   //         setflag(false)

//   //         const fine_data = res.data[0].fine_data
//   //           ? res.data[0].fine_data.split("~")
//   //           : [0, 0, 0, "f"];
//   //         setlocal_fine_data(fine_data);
//   //         const starting_installment_month = res.data[0].deposit_month;
//   //         if (fine_data && fine_data.length > 0 && fine_data[3] == "t") {
//   //           const next_installment_month = res.data[0].next_due_month;
//   //           const current_year_deposit_date = new Date(
//   //             c_date.getFullYear(),
//   //             next_installment_month - 1,
//   //             fine_data[1]
//   //           ).setHours(0, 0, 0, 0);
//   //           const next_year_deposit_date = new Date(
//   //             c_date.getFullYear(),
//   //             next_installment_month - 1,
//   //             fine_data[1]
//   //           ).setFullYear(c_date.getFullYear() + 1);
//   //           const max_deposit_date =
//   //             next_installment_month < starting_installment_month
//   //               ? next_year_deposit_date
//   //               : current_year_deposit_date;
//   //           const today = c_date.setHours(0, 0, 0, 0);
//   //           const difference = today - max_deposit_date;
//   //           const day_milliseconds = 86400000;
//   //           const day_difference = difference / day_milliseconds;
//   //           const total_late_fine = Math.abs(day_difference * fine_data[0]);
//   //           const fine_amount =
//   //             fine_data[3] == "t" && parseInt(fine_data[2]) >= total_late_fine
//   //               ? total_late_fine
//   //               : parseInt(fine_data[2]);
//   //           // console.log(fine_amount);
//   //           late_fine_object = {
//   //             amount: fine_amount,
//   //             exemption: 0,
//   //             // fee_head: -2,
//   //             fee_head: -4,

//   //             fee_head_name: "Fine - Late Fee",
//   //             fee_type: 2,
//   //           };
//   //           setlate_fine_data(late_fine_object);
//   //         }

//   //         const F_Ms = getUnpaidFeeData(res?.data)

//   //         const single_f_month = res.data.filter((el) => {
//   //           return parseInt(el.installment_no) - 1 == el.paid_installments;
//   //         });

//   //         const i_months =
//   //           F_Ms.length > 0
//   //             ? F_Ms.map((el) => {
//   //               return el.installment_months;
//   //             })
//   //             : single_f_month.length > 0
//   //               ? single_f_month.map((el) => {
//   //                 return el.installment_months;
//   //               })
//   //               : "";

//   //         const i_nums =
//   //           F_Ms.length > 0
//   //             ? F_Ms.map((el) => {
//   //               return el.installment_no;
//   //             })
//   //             : single_f_month.length > 0
//   //               ? single_f_month.map((el) => {
//   //                 return el.installment_no;
//   //               })
//   //               : "";

//   //         setfee_months(i_months ? i_months : []);
//   //         setinstallments(i_nums ? i_nums : []);

//   //         //balance

//   //         const balance_obj = {
//   //           amount: res.data[0].fee_balance,
//   //           exemption: 0,
//   //           fee_head: -1,
//   //           fee_head_name: "Fee Balance - " + res.data[0].last_receipt_no,
//   //           fee_type: 1,
//   //         };
//   //         setbal_val_obj(balance_obj);
//   //         setclass_id(res.data[0].class_id);
//   //         // console.log({ i_months });
//   //         if (i_months) {
//   //           get_student_fee_details(
//   //             i_months.toString().split(","),
//   //             balance_obj,
//   //             res.data[0].class_id,
//   //             res.data[0],
//   //             s_reg_no,
//   //             late_fine_object,
//   //             fine_data,
//   //             c_date
//   //           );
//   //         } else if (
//   //           res.data[0].max_installments == res.data[0].paid_installments &&
//   //           res.data[0].fee_balance > 0
//   //         ) {
//   //           setstudent_fee_details([
//   //             {
//   //               amount: res.data[0].fee_balance,
//   //               exemption: 0,
//   //               fee_head: -1,
//   //               fee_head_name: "Fee Balance - " + res.data[0].last_receipt_no,
//   //               payable_amt: res.data[0].fee_balance,
//   //               fee_type: 1,
//   //             },
//   //           ]);
//   //           setpaid_amt(res.data[0].fee_balance);
//   //         }
//   //         document.querySelector("#paid_amt").focus();
//   //       } else {
//   //         OpenNotification("danger", "No student found!");
//   //         setpaid_amt(0);
//   //         setbal_val_obj("");
//   //         setstudent_fee_details([]);
//   //         setextra_fee_data([]);
//   //         setrebate(0);
//   //         setstudent_profile([]);
//   //         setclass_id("");
//   //       }
//   //     })
//   //     .catch((err) => {
//   //       console.log(err);
//   //     });
//   // };

//   // const student_heads = student_fee_details?.map((item) => { return item.fee_head });

//   const get_student_fee_func = (r_no) => {
//     setbalance_removed(false);
//     setpaid_amt(0);
//     setextra_fee_data([]);
//     setlocal_fee_details([]);
//     setlate_fine_data("");
//     let late_fine_object;
//     setstudent_fee_details([]);
//     setp_id("");
//     // console.log("current_session", current_session);

//     const s_reg_no = r_no ? r_no : reg_no;
//     get_student_fee_profile_api({
//       reg_no: s_reg_no,
//     })
//       .then((res) => {
//         // setextra_fee_data([])
//         // console.log("Res", res);
//         if (res?.data?.status == 0) {
//           OpenNotification("danger", res?.data?.msg);
//           return;
//         }

//         const currentSessionStart = 2024; // Current session start year
//         const currentSessionEnd = 2025; // Current session end year
//         const c_date = new Date(res.data?.cur_date); // Current date

//         const F_Ms = res.data?.installments?.filter((el) => {
//           const depositMonth = el.deposit_month;

//           // Determine the year for deposit based on the month
//           let depositYear =
//             depositMonth >= 1 && depositMonth <= 4
//               ? currentSessionEnd // Months 1-4 belong to next year
//               : currentSessionStart; // Rest belong to the current year

//           // Construct the deposit date
//           const depositDate = new Date(depositYear, depositMonth - 1, 15); // Assume 15th day

//           // Today's date
//           const today = new Date(c_date);
//           today.setHours(0, 0, 0, 0);

//           // Condition to check pending installments
//           return (
//             parseInt(el.installment_no) > el.paid_installments &&
//             depositDate <= today // Check if the deposit date has passed
//           );
//         });

//         if (res?.data) {
//           setcur_date(new Date(res.data?.cur_date));
//           const c_date = new Date(res.data?.cur_date);

//           //student profile
//           setp_id(res.data?.p_id);
//           setstudent_profile(res.data);

//           //fine data
//           setflag(false);

//           const fine_data = res.data?.fine_data
//             ? res.data.fine_data.split("~")
//             : [0, 0, 0, "f"];
//           setlocal_fine_data(fine_data);
//           const starting_installment_month =
//             res.data.installments[0].deposit_month;
//           if (fine_data && fine_data.length > 0 && fine_data[3] == "t") {
//             const next_installment_month =
//               res.data.installments[0].next_due_month;
//             const current_year_deposit_date = new Date(
//               c_date.getFullYear(),
//               next_installment_month - 1,
//               fine_data[1]
//             ).setHours(0, 0, 0, 0);
//             const next_year_deposit_date = new Date(
//               c_date.getFullYear(),
//               next_installment_month - 1,
//               fine_data[1]
//             ).setFullYear(c_date.getFullYear() + 1);
//             const max_deposit_date =
//               next_installment_month < starting_installment_month
//                 ? next_year_deposit_date
//                 : current_year_deposit_date;
//             const today = c_date.setHours(0, 0, 0, 0);
//             const difference = today - max_deposit_date;
//             const day_milliseconds = 86400000;
//             const day_difference = difference / day_milliseconds;
//             const total_late_fine = Math.abs(day_difference * fine_data[0]);
//             const fine_amount =
//               fine_data[3] == "t" && parseInt(fine_data[2]) >= total_late_fine
//                 ? total_late_fine
//                 : parseInt(fine_data[2]);
//             // console.log(fine_amount);
//             late_fine_object = {
//               amount: fine_amount,
//               exemption: 0,
//               // fee_head: -2,
//               fee_head: -4,

//               fee_head_name: "Fine - Late Fee",
//               fee_type: 2,
//             };
//             setlate_fine_data(late_fine_object);
//           }

//           const F_Ms = getUnpaidFeeData(res?.data);

//           // console.log("F_Ms", F_Ms);

//           const single_f_month = res.data?.installments?.filter((el) => {
//             return (
//               parseInt(el.installment_no) - 1 == res?.data?.paid_installments
//             );
//           });

//           const i_months =
//             F_Ms.length > 0
//               ? F_Ms.map((el) => {
//                   return el.installment_months;
//                 })
//               : single_f_month.length > 0
//               ? single_f_month.map((el) => {
//                   return el.installment_months;
//                 })
//               : "";
//           console.log("i_months", i_months);

//           const i_nums =
//             F_Ms.length > 0
//               ? F_Ms.map((el) => {
//                   return el.installment_no;
//                 })
//               : single_f_month.length > 0
//               ? single_f_month.map((el) => {
//                   return el.installment_no;
//                 })
//               : "";

//           setfee_months(i_months ? i_months : []);
//           setinstallments(i_nums ? i_nums : []);

//           //balance

//           const balance_obj = {
//             amount: res.data?.fee_balance,
//             exemption: 0,
//             fee_head: -1,
//             fee_head_name: "Fee Balance - " + res.data?.last_receipt_no,
//             fee_type: 1,
//           };
//           setbal_val_obj(balance_obj);
//           setclass_id(res?.data?.class_id);

//           if (i_months) {
//             get_student_fee_details(
//               i_months.toString().split(","),
//               balance_obj,
//               res.data?.class_id,
//               res.data,
//               s_reg_no,
//               late_fine_object,
//               fine_data,
//               c_date,
//               res?.data?.is_new
//             );
//           } else if (
//             res.data?.max_installments == res.data?.paid_installments &&
//             res.data?.fee_balance > 0
//           ) {
//             setstudent_fee_details([
//               {
//                 amount: res.data?.fee_balance,
//                 exemption: 0,
//                 fee_head: -1,
//                 fee_head_name: "Fee Balance - " + res.data?.last_receipt_no,
//                 payable_amt: res.data?.fee_balance,
//                 fee_type: 1,
//               },
//             ]);
//             setpaid_amt(res.data?.fee_balance);
//           }
//           document.querySelector("#paid_amt").focus();
//         } else {
//           OpenNotification("danger", "No student found!");
//           setpaid_amt(0);
//           setbal_val_obj("");
//           setstudent_fee_details([]);
//           setextra_fee_data([]);
//           setrebate(0);
//           setstudent_profile([]);
//           setclass_id("");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   const [flag2, setflag2] = useState(false);
//   console.log("student_profile", student_profile?.is_new);
//   const get_student_fee_details = (
//     fee_month,
//     balance_obj,
//     c_id,
//     st_data,
//     r_no,
//     late_fine_object,
//     fine_data,
//     c_date,
//     is_new
//   ) => {
//     const cu_date = c_date || cur_date;

//     const s_reg_no = r_no ? r_no : reg_no;
//     const starting_installment_month = st_data
//       ? st_data.deposit_month
//       : student_profile?.installments[0].deposit_month;
//     const installment_deposit_date = fine_data
//       ? fine_data[1]
//       : local_fine_data[1];
//     const promotion_id = st_data ? st_data.p_id : student_profile?.p_id;

//     const other_fine_arr = student_fee_details.filter((el) => {
//       return el.fee_type == 3;
//     });

//     const get_fee_details = (late_fine) => {
//       const fee_setting_data = getKeyData("fs");

//       get_student_fee_details_api({
//         reg_no: s_reg_no,
//         months: fee_month,
//         student_type_2: st_data
//           ? st_data.student_type_2
//           : student_profile?.student_type_2,
//         class_id: c_id ? c_id : class_id,
//         transport_opt: st_data
//           ? st_data.transport_opt
//           : student_profile?.transport_opt,
//         paid_subject: st_data
//           ? st_data.paid_subject
//           : student_profile?.paid_subject,
//         s_type: st_data ? st_data.student_type : student_profile?.student_type,
//         promotion_id,
//         fee_setting_data: fee_setting_data,
//         is_new: student_profile?.is_new ? student_profile?.is_new : is_new,
//       })
//         .then((res) => {
//           setflag2(false);
//           const res_data = res.data.map((el) => {
//             return {
//               ...el,
//               fee_type: 0,
//             };
//           });
//           if (
//             extra_fee_data.length > 0 &&
//             !(balance_obj && balance_obj.amount > 0)
//           ) {
//             setstudent_fee_details(
//               [
//                 ...res_data,
//                 ...extra_fee_data,
//                 ...late_fine,
//                 ...other_fine_arr,
//               ].map((el) => {
//                 return {
//                   amount: el.amount,
//                   exemption: el.exemption,
//                   fee_head: el.fee_head,
//                   fee_head_name: el.fee_head_name,
//                   fee_type: el.fee_type,
//                   payable_amt: parseInt(
//                     el.exemption > 0
//                       ? el.amount - (el.amount * el.exemption) / 100
//                       : el.amount
//                   ),
//                 };
//               })
//             );
//             setpaid_amt(
//               [
//                 ...res_data,
//                 ...extra_fee_data,
//                 ...late_fine,
//                 ...other_fine_arr,
//               ].reduce(
//                 (x, el) =>
//                   x +
//                   parseInt(
//                     el.exemption > 0
//                       ? el.amount - (el.amount * el.exemption) / 100
//                       : el.amount
//                   ),
//                 0
//               )
//             );
//           } else if (
//             balance_obj &&
//             balance_obj.amount > 0 &&
//             extra_fee_data.length == 0
//           ) {
//             setstudent_fee_details(
//               [...res_data, balance_obj, ...late_fine, ...other_fine_arr].map(
//                 (el) => {
//                   return {
//                     amount: el.amount,
//                     exemption: el.exemption,
//                     fee_head: el.fee_head,
//                     fee_head_name: el.fee_head_name,
//                     fee_type: el.fee_type,
//                     payable_amt: parseInt(
//                       el.exemption > 0
//                         ? el.amount - (el.amount * el.exemption) / 100
//                         : el.amount
//                     ),
//                   };
//                 }
//               )
//             );
//             setpaid_amt(
//               [
//                 ...res_data,
//                 balance_obj,
//                 ...late_fine,
//                 ...other_fine_arr,
//               ].reduce(
//                 (x, el) =>
//                   x +
//                   parseInt(
//                     el.exemption > 0
//                       ? el.amount - (el.amount * el.exemption) / 100
//                       : el.amount
//                   ),
//                 0
//               )
//             );
//           } else if (
//             extra_fee_data.length > 0 &&
//             balance_obj &&
//             balance_obj.amount > 0
//           ) {
//             setstudent_fee_details(
//               [
//                 ...res_data,
//                 balance_obj,
//                 ...extra_fee_data,
//                 ...late_fine,
//                 ...other_fine_arr,
//               ].map((el) => {
//                 return {
//                   amount: el.amount,
//                   exemption: el.exemption,
//                   fee_head: el.fee_head,
//                   fee_head_name: el.fee_head_name,
//                   fee_type: el.fee_type,
//                   payable_amt: parseInt(
//                     el.exemption > 0
//                       ? el.amount - (el.amount * el.exemption) / 100
//                       : el.amount
//                   ),
//                 };
//               })
//             );
//             setpaid_amt(
//               [
//                 ...res_data,
//                 balance_obj,
//                 ...extra_fee_data,
//                 ...late_fine,
//                 ...other_fine_arr,
//               ].reduce(
//                 (x, el) =>
//                   x +
//                   parseInt(
//                     el.exemption > 0
//                       ? el.amount - (el.amount * el.exemption) / 100
//                       : el.amount
//                   ),
//                 0
//               )
//             );
//           } else {
//             setstudent_fee_details(
//               [...res_data, ...late_fine, ...other_fine_arr].map((el) => {
//                 return {
//                   amount: el.amount,
//                   exemption: el.exemption,
//                   fee_head: el.fee_head,
//                   fee_head_name: el.fee_head_name,
//                   fee_type: el.fee_type,
//                   payable_amt: parseInt(
//                     el.exemption > 0
//                       ? el.amount - (el.amount * el.exemption) / 100
//                       : el.amount
//                   ),
//                 };
//               })
//             );
//             setpaid_amt(
//               [...res_data, ...late_fine, ...other_fine_arr].reduce(
//                 (x, el) =>
//                   x +
//                   parseInt(
//                     el.exemption > 0
//                       ? el.amount - (el.amount * el.exemption) / 100
//                       : el.amount
//                   ),
//                 0
//               )
//             );
//           }
//         })
//         .catch((err) => {
//           console.log(err);
//         });
//     };

//     if (fee_month[0] != "") {
//       const today = cu_date?.setHours(0, 0, 0, 0);
//       const current_year_deposit_date = new Date(
//         cu_date?.getFullYear(),
//         fee_month[0] - 1,
//         installment_deposit_date
//       ).setHours(0, 0, 0, 0);
//       const next_year_deposit_date = new Date(
//         cu_date?.getFullYear(),
//         fee_month[0] - 1,
//         installment_deposit_date
//       ).setFullYear(cu_date?.getFullYear() + 1);
//       const fine_cond =
//         fee_month[0] < starting_installment_month
//           ? today > next_year_deposit_date
//           : today > current_year_deposit_date;
//       const late_fine =
//         late_fine_object && late_fine_object.amount > 0 && fine_cond
//           ? [late_fine_object]
//           : late_fine_data && late_fine_data.amount > 0 && fine_cond
//           ? [late_fine_data]
//           : [];

//       get_fee_details(late_fine);
//     } else {
//       get_fee_details([]);
//     }
//   };

//   const [rebate, setrebate] = useState(0);
//   const [paid_amt, setpaid_amt] = useState("");

//   const total_amt = student_fee_details.reduce(
//     (x, el) =>
//       x +
//       parseInt(
//         el.exemption > 0
//           ? el.amount - (el.amount * el.exemption) / 100
//           : el.amount
//       ),
//     0
//   );
//   const total_amt_due = student_fee_details.reduce(
//     (x, el) => x + parseInt(el.amount),
//     0
//   );

//   const total_exemption = student_fee_details.reduce(
//     (x, el) =>
//       x + parseInt(el.exemption > 0 ? (el.amount * el.exemption) / 100 : 0),
//     0
//   );

//   const [installments, setinstallments] = useState([]);
//   const net_fees = total_amt - rebate;
//   const balance = net_fees - paid_amt;
//   const [dialogIsOpen, setIsOpen] = useState(false);

//   const openDialog = () => {
//     setIsOpen(true);
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     setIsOpen(false);
//   };
//   const [fee_data, setfee_data] = useState([]);
//   const [row_data, setrow_data] = useState({});
//   const [flag, setflag] = useState(false);

//   const payFees = () => {
//     const tt = student_profile?.installments
//       .filter(
//         (item) =>
//           Number(item.installment_no) > student_profile?.paid_installments
//       )
//       ?.filter((item, index) => {
//         return !fee_months.includes(item.installment_months);
//       });
//     const promotion_id = student_profile?.p_id;
//     var transaction_date = new Date(txn_date);
//     var formattedDate =
//       transaction_date.getFullYear() +
//       "-" +
//       String(transaction_date.getMonth() + 1).padStart(2, "0") +
//       "-" +
//       String(transaction_date.getDate()).padStart(2, "0");
//     const param_data = {
//       rct_prefix,
//       p_id,
//       promotion_id,
//       paid_amt,
//       amt_due: total_amt_due,
//       rebate: rebate || 0,
//       transaction_date: formattedDate, // Now this will contain only the date part in local time
//       exemption_amt: total_exemption,
//       installments: installments.toString(),
//       installment_months: concat_array(
//         student_profile?.installments
//           ?.filter((li) => {
//             return installments.includes(li.installment_no);
//           })
//           .map((el) => {
//             return el.installment_months;
//           })
//       ).toString(),
//       session: current_session,
//       collection_exec_id: parsed_user_data?.id,
//       payment_gateway: "Fee Counter",
//       pay_mode: value,
//       balance: balance_removed
//         ? parseInt(student_profile?.fee_balance) + parseInt(balance)
//         : balance,
//       student_fee_details,
//       txn_no: txn_id ? txn_id : "-",
//       full_paid: false,

//       paid_install_inc: fee_months.length,
//       next_due_month_arr: tt,
//       //.filter((item) => item?.installment_no != student_profile?.paid_installments),
//       fee_remark: fee_remark,
//     };
//     // console.log("param_data", param_data);
//     // {
//     //   rct_prefix,
//     //   p_id,
//     //   promotion_id,
//     //   paid_amt,
//     //   amt_due: total_amt,
//     //   rebate: rebate || 0,
//     //   transaction_date: formattedDate, // Now this will contain only the date part in local time
//     //   exemption_amt: total_exemption,
//     //   installments: installments.toString(),
//     //   installment_months: concat_array(
//     //     student_profile
//     //       .filter((li) => {
//     //         return installments.includes(li.installment_no);
//     //       })
//     //       .map((el) => {
//     //         return el.installment_months;
//     //       })
//     //   ).toString(),
//     //   session: current_session,
//     //   collection_exec_id: parsed_user_data?.id,
//     //   payment_gateway: "Fee Counter",
//     //   pay_mode: value,
//     //   balance: balance_removed
//     //     ? parseInt(student_profile[0]?.fee_balance) + parseInt(balance)
//     //     : balance,
//     //   student_fee_details,
//     //   txn_no: txn_id ? txn_id : "-",
//     //   full_paid:
//     //     student_profile.length > 0
//     //       ? student_profile[0].max_installments ==
//     //       student_profile[0].paid_installments
//     //       : false,
//     //   paid_install_inc: fee_months.length,
//     //   next_due_month_arr: student_profile.filter((item, index) => {
//     //     return (
//     //       !fee_months.includes(item.installment_months) &&
//     //       !(item.installment_no <= item.paid_installments)
//     //     );
//     //   }),
//     //   fee_remark: fee_remark,
//     // }
//     // console.log(param_data);
//     // console.log(param_data);

//     create_transaction_api(param_data)
//       .then((res) => {
//         // console.log();
//         if (res.data.status == 1) {
//           OpenNotification("success", "Payment Successfull");
//           // setstudent_profile([])
//           // setstudent_fee_details([]);
//           // setreg_no('');
//           // setp_id('');
//           // setfee_months([])
//           // setbal_val_obj('');
//           setrebate(0);
//           // setpaid_amt('');
//           // setinstallments([]);
//           setextra_fee_data([]);
//           setflag(false);
//           setvalue(1);
//           settxn_id();
//           setfee_remark("");
//           get_student_fee_func(reg_no);
//           const param_data = {
//             t_id: res.data.transaction_response.id,
//           };

//           get_recipt_details_api(param_data)
//             .then((res) => {
//               openDialog();
//               setrow_data({
//                 ...row_data,
//                 installment_months: res.data.result[0]?.installment_months,
//                 installments: res.data.result[0]?.installments,
//                 txn_date: res.data.result[0]?.txn_date,
//                 session: res.data.result[0]?.session,
//                 rct_id: res.data.result[0]?.rct_id,
//                 balance: res.data.result[0]?.balance,
//                 class_name: res.data.result[0]?.class_name,
//                 section_name: res.data.result[0]?.section_name,
//                 name: res.data.result[0]?.name,
//                 father_name: res.data.result[0]?.father_name,
//                 st_id: res.data.result[0]?.st_id,
//                 scholar_no: res.data.result[0]?.scholar_no,
//               });
//               setfee_data(res.data.result);
//               openDialog();
//             })
//             .catch((err) => {
//               console.log(err);
//             });

//           document.querySelector("#reg_no").focus();
//         } else {
//           OpenNotification("danger", "Some error occured!");
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occured");
//       });
//   };
//   const pay_fees_func = () => {
//     if (paid_amt > 0 && paid_amt <= net_fees) {
//       Openconfirm_dialog(
//         "Pay",
//         "Do you want to proceed to pay ₹" + paid_amt + "?",
//         () => {
//           payFees();
//         }
//       );
//     } else {
//       OpenNotification("danger", "Enter correct amount to be paid!");
//     }
//   };

//   // console.log(student_profile?.max_installments);
//   // const data = [
//   //   {
//   //     deposit_month: 4,
//   //     installment_no: 1,
//   //     installment_months: "4,5,6,7"
//   //   },
//   //   {
//   //     deposit_month: 8,
//   //     installment_no: 2,
//   //     installment_months: "8,9,10,11"
//   //   },
//   //   {
//   //     deposit_month: 12,
//   //     installment_no: 3,
//   //     installment_months: "2,1,3,12"
//   //   }
//   // ];

//   // const inputInstallmentNo = 2;

//   // const filtered = data.filter(item => Number(item.installment_no) > inputInstallmentNo);
//   // console.log(filtered);

//   // console.log(installments);

//   useEffect(() => {
//     if (state?.reg_no) {
//       get_student_fee_func(state.reg_no);
//       setreg_no(state.reg_no);
//     }
//   }, [state?.reg_no]);
//   const ref_p = useRef(null);
//   const generatepdf = useReactToPrint({
//     documentTitle: "",
//     content: () => ref_p.current,
//   });
//   const [value, setvalue] = useState(1);

//   const [txn_id, settxn_id] = useState();
//   const [student_details_data, setstudent_details_data] = useState();
//   const [student_data, setstudent_details] = useState();
//   return (
//     <div>
//       <NavHeading heading="Fee Collection" />

//       <Student_table_poppup
//         flag_1={true}
//         matches={matches}
//         get_student_fee_func={get_student_fee_func}
//         student_profile={student_profile}
//         setreg_no={setreg_no}
//         reg_no={reg_no}
//         flag={flag}
//         setflag={setflag}
//         setstudent_details_data={setstudent_details_data}
//         student_details_data={student_details_data}
//         setstudent_details={setstudent_details}
//         set_student_selected={() => {}}
//       />
//       <Student_Profile
//         matches={matches}
//         get_student_fee_func={get_student_fee_func}
//         student_profile={student_profile}
//         setreg_no={setreg_no}
//         reg_no={reg_no}
//         rct_prefix={rct_prefix}
//         cur_date={cur_date}
//         txn_date={txn_date}
//         settxn_date={settxn_date}
//       />

//       <hr className="ml-3 mt-1" style={{ border: "1px dashed #c9c9c9" }} />
//       <div className="grid grid-cols-5 lg:grid-cols-10 xl:gap-14 lg:gap-3 mb-0 mt-4">
//         <div
//           className={`col-span-5 lg:col-span-4 ${
//             matches_1024 ? "ml-[20px]" : "mx-5"
//           }`}
//           // style={{ paddingLeft: "20px" }}
//         >
//           <Fee_Form
//             student_profile={student_profile}
//             student_fee_details={student_fee_details}
//             setfee_months={setfee_months}
//             fee_months={fee_months}
//             get_student_fee_details={get_student_fee_details}
//             rebate={rebate}
//             setrebate={setrebate}
//             paid_amt={paid_amt}
//             setpaid_amt={setpaid_amt}
//             setfee_remark={setfee_remark}
//             fee_remark={fee_remark}
//             setinstallments={setinstallments}
//             installments={installments}
//             bal_val_obj={bal_val_obj}
//             cur_date={cur_date}
//           />
//         </div>
//         <div
//           className={`col-span-5 lg:col-span-6 relative ${
//             matches_1024 ? "mr-[20px]" : "mx-5"
//           }`}
//         >
//           <Fee_Table
//             reg_no={reg_no}
//             matches_1024={matches_1024}
//             matches={matches}
//             matches_1280={matches_1280}
//             student_profile={student_profile}
//             student_fee_details={student_fee_details}
//             setstudent_fee_details={setstudent_fee_details}
//             rebate={rebate}
//             setrebate={setrebate}
//             paid_amt={paid_amt}
//             setpaid_amt={setpaid_amt}
//             extra_fee_data={extra_fee_data}
//             setextra_fee_data={setextra_fee_data}
//             local_fee_details={local_fee_details}
//             setlocal_fee_details={setlocal_fee_details}
//             setbalance_removed={setbalance_removed}
//             settxn_id={settxn_id}
//             txn_id={txn_id}
//             setvalue={setvalue}
//             value={value}
//             flag={flag2}
//             setflag={setflag2}
//           />
//         </div>
//       </div>
//       <div
//         className="ml-0 lg:ml-2 items-center"
//         style={{
//           padding: "8px 0px 8px 12px",
//           marginTop: matches ? "" : "15px",
//           fontSize: "14px",
//           fontWeight: "bold",
//           backgroundColor: "#E8E6F3",
//           color: "#fff",
//         }}
//       >
//         <span style={{ fontSize: "16px", color: "#000" }}>
//           Net Payable Amount :
//           {/* color: paid_amt > net_fees ? 'red' : "#000"  */}
//           <span style={{ fontSize: "20px" }}>
//             {"₹" + (Get_rounded_num_inr(paid_amt) || 0)}
//           </span>
//         </span>
//         <Button
//           className="mt-1"
//           disabled={paid_amt <= 0}
//           onClick={pay_fees_func}
//           size="sm"
//           variant="solid"
//           style={{
//             fontSize: "14px",
//             marginLeft: "100px",
//             backgroundColor: "#303030",
//           }}
//         >
//           PAY NOW
//         </Button>
//       </div>
//       {/* <Dialog
//                 contentClassName="p-0 overflow-hidden"

//         isOpen={dialogIsOpen}
//         onClose={onDialogClose}
//         onRequestClose={onDialogClose}
//         width={650}
//       >
//         <div ref={ref_p}>
//           <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//             <div>&nbsp;</div>
//             <h5 className="">Fee Reciept</h5>
//             <h5 className="flex items-center justify-center cursor-pointer">
//               <HiX onClick={onDialogClose} />
//             </h5>
//           </div>
//           <Fee_rct_comp
//             student_profile={student_profile}
//             fee_data={fee_data}
//             row_data={row_data}
//             generatepdf={generatepdf}
//             dialog={true}
//             // show_footer={true}
//           />
//         </div>
//       </Dialog> */}
//       <Dialog
//         contentClassName="p-0 overflow-hidden"
//         closable={false}
//         isOpen={dialogIsOpen}
//         onClose={onDialogClose}
//         onRequestClose={onDialogClose}
//         width={600}
//       >
//         <div className="w-full pb-2">
//           <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//             <div>&nbsp;</div>
//             <h5 className="">Fee Reciept</h5>
//             <h5 className="flex items-center justify-center cursor-pointer">
//               <HiX onClick={onDialogClose} />
//             </h5>
//           </div>
//           <Fee_rct_comp
//             student_profile={student_profile}
//             fee_data={fee_data}
//             row_data={row_data}
//             generatepdf={generatepdf}
//             dialog={true}
//             show_footer={false}
//           />
//         </div>
//       </Dialog>
//       <div className="w-full hidden">
//         <div ref={ref_p} style={{ width: "100%" }}>
//           <Fee_rct_comp
//             student_profile={student_profile}
//             fee_data={fee_data}
//             row_data={row_data}
//             show_footer={true}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };
// export default Feestransction;
