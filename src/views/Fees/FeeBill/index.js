import React, { useEffect, useRef, useState } from "react";
import { get_student_fee_profile_api, get_student_fee_details_api, get_fee_installment_options_api, get_class_student_fee_profile, get_student_fee_bill_api, get_student_table_list } from "services/SchoolService";
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import OpenNotification from "utilities/ToastNotification";
import { useDispatch, useSelector } from "react-redux";
import { useMediaQuery } from "@mui/material";
import { month_options } from "utilities/GetMonths";
import DDL from "utilities/DDL";
import { SearchOutlined } from "@mui/icons-material";
import CryptoJS from "crypto-js";
import DownloadDDL from "utilities/DownloadDDL";
import FeeBillPrintComp from "./FeeBillPrintComp";
import { useReactToPrint } from "react-to-print";
import { Button, Dialog, Input, Tooltip } from "components/ui";
import { FaFilePdf } from "react-icons/fa6";
import NavHeading from "utilities/NavHeading";
import { setSelectedRow } from "views/store/stateSlice";
import Student_table_poppup from "../Student_Fees/Components/PopUps/student_table_popup";
import { HiOutlinePrinter, HiSearch } from "react-icons/hi";
import { get_unique_arr_of_obj } from "utilities/Get_arr_sum";
import { Spinner } from "reactstrap";
export const Receipt = ({ student, school }) => (
    <div className="bg-white w-full border border-black p-3 rounded-md  mb-6">
        <div className="text-center border-b border-gray-400 pb-3 mb-3">
            <h1 className="text-xl font-bold uppercase">
                {school?.name || "School Name"}
            </h1>
            <p className="text-sm text-black">{school?.address || "School Address"}</p>
            <p className="text-xs text-black">
                {school?.phone || " "} | {school?.email || " "} | {school?.website || " "}
            </p>
        </div>

        <h2 className="text-center font-semibold text-black text-base underline mb-4">
            Fee Bill - 2025-26
        </h2>

        <div className="grid grid-cols-2 gap-2  text-black text-sm mb-4">
            {/* <div className="space-y-1">
          <p>
            <span className="font-semibold ">Class  - </span> {student.className}/{student.SectionName}
          </p>
          <p>
            <span className="font-semibold ">Due On - </span> {student.date}
          </p>
          <p>
            <span className="font-semibold ">Inst   - </span>{" "}
            {student.installment}
          </p>
        </div> */}
            <div className="grid grid-cols-2 gap-2 text-black text-sm mb-1">
                <div className="col-span-2 text-black p-2 rounded-md space-y-1">
                    <div className="flex items-center">
                        <div className="w-20 font-semibold">Class</div>
                        <div className="w-2 text-center">-</div>
                        <div className="flex-1 pl-2">{student.className}/{student.SectionName}</div>
                    </div>

                    <div className="flex items-center">
                        <div className="w-20 font-semibold">Due On</div>
                        <div className="w-2 text-center">-</div>
                        <div className="flex-1 pl-2">{student.date}</div>
                    </div>

                    <div className="flex items-center">
                        <div className="w-20 font-semibold">Inst</div>
                        <div className="w-2 text-center">-</div>
                        <div className="flex-1 pl-2">{student?.installment_no?.toString()}</div>
                    </div>
                </div>
            </div>





            <div className="text-sm text-black">
                <table className="w-full border-collapse">
                    <tbody>
                        <tr>
                            <td className="border border-black  p-1 font-semibold w-1/3">
                                Reg No.
                            </td>
                            <td className="border border-black p-1">{student.regNo}</td>
                        </tr>
                        <tr>
                            <td className="border border-black  p-1 font-semibold">Name</td>
                            <td className="border border-black p-1">{student.name}</td>
                        </tr>
                        <tr>
                            <td className="border border-black  p-1 font-semibold">Father</td>
                            <td className="border border-black p-1">{student.father}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <table className="w-full border border-black text-black text-sm  border-collapse">
            <thead>
                <tr>
                    <th className="border border-black p-1 text-left w-10">#</th>
                    <th className="border border-black  p-1 text-left">Particulars</th>
                    <th className="border border-black  p-1 text-right">Amount</th>
                </tr>
            </thead>
            <tbody>
                {student.feeItems
                    .filter((item) => parseFloat(item.display_amt) > 0) // ✅ Only include items with display_amt > 0
                    .map((item) => (
                        <tr key={item.id}>
                            <td className="border border-black pl-3">{item.id}</td>
                            <td className="border border-black p-1">
                                <div className="flex justify-between pl-2 pr-2">
                                    <span className="flex-1">{item.head}</span>
                                    <span className="inline-block w-[55px] text-center">
                                        {item.exemptionPercent > 0 ? `@${item.exemptionPercent}%` : ""}
                                    </span>
                                </div>
                            </td>
                            <td className="border border-black pr-3 text-right">
                                {parseFloat(item.display_amt).toFixed(2)}
                            </td>
                        </tr>
                    ))}

            </tbody>
        </table>

        <div className="flex justify-end text-black text-sm ">
            <table className=" w-[60%] border-collapse">
                <tbody>
                    <tr>
                        <td className="p-2 font-semibold text-right border-l border-b border-r border-black">
                            Total Amount
                        </td>
                        <td className="p-2 text-right border-l border-b border-r border-black">
                            {student.totalAmount.toFixed(2)}
                        </td>
                    </tr>
                    {student?.totalExempt > 0 && <tr>
                        <td className="border border-black p-2 font-semibold text-right">
                            Exempt
                        </td>
                        <td className="border border-black p-2  text-right">
                            {student.totalExempt.toFixed(2)}
                        </td>
                    </tr>}
                    <tr>
                        <td className="border border-black p-2 font-semibold text-right">
                            Net Payable Amount
                        </td>
                        <td className="border border-black p-2 font-bold text-right">
                            {(student?.totalAmount || 0 - student?.totalExempt || 0).toFixed(2)}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>


        {/* ---------- Receipt Section ---------- */}
        <div className="mt-6 text-black text-sm p-3">
            <h4 className="mb-2 underline  font-bold text-center ">
                Reciept
            </h4>
            <p className="mb-2">
                Received the above amount by crossed Cheque No./Demand Draft/Online
                Transaction of Rs.{" "}
                <span className="font-bold">{student.totalAmount.toFixed(2)}</span>{" "}
                (In words {student.amountInWords || "__________"}).
            </p>
            <p className="mb-2">
                Bank: ______________________ Branch: ______________________
            </p>
            <p className="mb-3 italic text-xs">
                *Receipt will be valid only on encashment of the above cheque.
            </p>
            <div className="flex justify-between items-center mt-4">
                <div className="font-semibold underline">STAMP OF BRANCH</div>
                <div className="text-right">
                    <p>Counter Signature ...</p>
                </div>
            </div>
        </div>
    </div >
);
const FeeBill = () => {
    const [print_comp, setprint_comp] = useState(false);
    const schoolData = getKeyData("sd");
    const [school] = useState(schoolData || {});

    const [regNoInput, setRegNoInput] = useState("");
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
        const [isloading, setIsLoading] = useState(false);

    const store = useSelector((state) => state?.base?.session_list);

    const monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    const getNextDueMonth = (nextDueMonth) => {
        if (!nextDueMonth) return "-";
        const monthName = monthNames[nextDueMonth - 1];
        return `${nextDueMonth} (${monthName})`;
    };
    const [printData, setprintData] = useState([])

        ;



    const handleSearch = async (s_reg) => {



        try {
            // 🔹 Call same API but with reg_no instead of class_id
            const res = await get_class_student_fee_profile({
                reg_no: s_reg || reg_no, // 👈 pass reg_no
                installment_no: flag,
                limit: 1,
            });

            const studentProfile = res?.data?.data?.[0];

            if (!studentProfile) {
                // OpenNotification("warning", "No student found with this registration number");
                return;
            }

            // ✅ Use the same logic you already use for single student
            setselectedStudent(studentProfile);

            // if (print) {
            //     const feeRes = await get_student_fee_bill_api({
            //         p_id: [studentProfile?.promotion_id],
            //         month: flag,
            //     });

            //     setprintData(feeRes.data.data);
            //     create_pdf();
            // } else {
            const fine_data = studentProfile?.fine_data
                ? studentProfile.fine_data.split("~")
                : [0, 0, 0, "f"];

            let balance_obj;
            if (studentProfile?.fee_balance) {
                balance_obj = {
                    amount: studentProfile?.fee_balance,
                    exemption: 0,
                    fee_head: -1,
                    fee_head_name:
                        "Fee Balance - " + (studentProfile?.last_receipt_no ?? 0),
                    fee_type: 1,
                };
                set_balance_obj(balance_obj);
            }

            let late_fine_object = {};
            const starting_installment_month =
                studentProfile.installments[0].deposit_month;

            if (fine_data && fine_data.length > 0 && fine_data[3] === "t") {
                const next_due_month = studentProfile?.next_due_month;
                const paid_installments =
                    studentProfile?.paid_installments || 0;
                const total_installments =
                    studentProfile?.max_installments || 12;

                const nextInstallmentObj = studentProfile.installments.find(
                    (ins) => parseInt(ins.deposit_month) === next_due_month
                );

                if (nextInstallmentObj) {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);

                    let dueYear = today.getFullYear();
                    if (next_due_month < starting_installment_month) {
                        if (today.getMonth() + 1 >= starting_installment_month) {
                            dueYear = today.getFullYear() + 1;
                        }
                    }

                    const dueDate = new Date(
                        dueYear,
                        next_due_month - 1,
                        parseInt(fine_data[1])
                    );
                    dueDate.setHours(0, 0, 0, 0);

                    let fine_amount = 0;

                    if (today > dueDate && paid_installments < total_installments) {
                        const diffDays = Math.floor(
                            (today - dueDate) / (1000 * 60 * 60 * 24)
                        );
                        fine_amount = diffDays * parseInt(fine_data[0]);
                        if (fine_amount > parseInt(fine_data[2])) {
                            fine_amount = parseInt(fine_data[2]);
                        }
                    }

                    late_fine_object = {
                        amount: fine_amount,
                        exemption: 0,
                        fee_head: -4,
                        fee_head_name: "Fine - Late Fee",
                        fee_type: 2,
                    };
                    set_late_fine_fee(late_fine_object);
                } else {
                    set_late_fine_fee(null);
                }
            }

            const feeRes = await get_student_fee_bill_api({
                p_id: [studentProfile?.promotion_id],
                month: flag,
            });

            const merged = mergeFeeHeadsAcrossMonths(
                feeRes?.data?.students[0]?.months
            );

            const feeItems =
                merged?.map((item, index) => {
                    const amount = Number(item.amount) || 0;
                    const exemptionPercent = Number(item.exemption) || 0;
                    const exemptAmount = parseFloat(
                        ((amount * exemptionPercent) / 100).toFixed(2)
                    );
                    const cleanHead = (item.fee_head_name || "-").replace(
                        /~\d+$/,
                        ""
                    );
                    const displayHead =
                        exemptionPercent > 0 ? `${cleanHead}` : cleanHead;

                    return {
                        id: index + 1,
                        head: displayHead,
                        amount: parseFloat(amount.toFixed(2)),
                        display_amt: amount - exemptAmount,
                        exemptAmount,
                        exemptionPercent,
                        fee_month: item?.fee_month,
                    };
                }) || [];

            if (late_fine_object?.amount > 0) {
                feeItems.push({
                    id: feeItems.length + 1,
                    head: late_fine_object.fee_head_name,
                    amount: parseFloat(late_fine_object.amount.toFixed(2)),
                    exemptAmount: 0,
                    exemptionPercent: 0,
                    fee_month:
                        feeItems[0]?.fee_month ||
                        studentProfile?.next_due_month ||
                        null,
                    display_amt: parseFloat(late_fine_object.amount.toFixed(2)),
                });
            }

            if (balance_obj?.amount > 0) {
                feeItems.push({
                    id: feeItems.length + 1,
                    head: balance_obj.fee_head_name,
                    amount: parseFloat(balance_obj.amount.toFixed(2)),
                    exemptAmount: 0,
                    exemptionPercent: 0,
                    fee_month:
                        feeItems[0]?.fee_month ||
                        studentProfile?.next_due_month ||
                        null,
                    display_amt: parseFloat(balance_obj.amount.toFixed(2)),
                });
            }

            const totalAmount = parseFloat(
                feeItems.reduce((sum, i) => sum + i.amount, 0).toFixed(2)
            );
            const totalExempt = parseFloat(
                feeItems.reduce((sum, i) => sum + i.exemptAmount, 0).toFixed(2)
            );

            const fine_late_fees = feeRes?.data?.fine_late_fees;
            const month = flag;
            const session_start_month = 4;
            const late_data = getFineDateString(
                fine_late_fees,
                month,
                session_start_month
            );

            const mappedData = [
                {
                    date: late_data?.full_date,
                    regNo: studentProfile?.student_id || "-",
                    name: studentProfile?.name || "-",
                    father: studentProfile?.father_name || "-",
                    mother: studentProfile?.mother_name || "-",
                    className: studentProfile?.class_name || "-",
                    SectionName: studentProfile?.section_name || "-",
                    installment: getNextDueMonth(
                        studentProfile.next_due_month
                    ),
                    feeItems,
                    totalAmount,
                    totalExempt,
                    installment_no: getInstallmentNos(
                        feeItems[0]?.fee_month,
                        installment_options
                    ),
                },
            ];

            setStudents(mappedData);

            // }


        } catch (err) {
            console.error(err);
            // OpenNotification("error", "Something went wrong while searching student");
        }
    };



    const uiMatches = useMediaQuery("(min-width:1152px)");
    const [flag, setselected_flag] = useState([])

    const class_data = useSelector((state) => state.base.class_data.classes);
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id,
        };
    });
    const [class_id, setclass_id] = useState(class_options[0]?.value);


    const [classes, setclasses] = useState(
        class_options?.map((item) => item?.value)
    );
    const [class_name, setclass_name] = useState(class_data[0]?.class);

    const paging_classes = class_options.filter((el) => {
        return classes?.includes(el.value);
    });
    const getInstallmentsUpToMatchedMonth = (tt, currentMonth) => {
        const monthNameToNumber = {
            Jan: 1, Feb: 2, Mar: 3,
            Apr: 4, May: 5, Jun: 6,
            Jul: 7, Aug: 8, Sep: 9,
            Oct: 10, Nov: 11, Dec: 12
        };

        let matchedIndex = -1;
        let lastMonthNumber = null;

        for (let i = 0; i < tt.length; i++) {
            const monthPart = tt[i].label.match(/\(([^)]+)\)/)?.[1];
            if (!monthPart) continue;

            const monthList = monthPart.split(',').map(m => m.trim());
            const monthNums = monthList.map(m => monthNameToNumber[m]).filter(Boolean);

            if (monthNums.includes(currentMonth)) {
                matchedIndex = i;
                const lastMonth = monthList[monthList.length - 1];
                lastMonthNumber = monthNameToNumber[lastMonth];
                break;
            }
        }

        if (matchedIndex === -1) return { installments: [], lastMonthNumber: null };

        return {
            installments: tt.slice(0, matchedIndex + 1),
            lastMonthNumber
        };
    };
    const getLastMonthAndNumberFromList = (months) => {
        const monthNameToNumber = {
            Jan: 1, Feb: 2, Mar: 3,
            Apr: 4, May: 5, Jun: 6,
            Jul: 7, Aug: 8, Sep: 9,
            Oct: 10, Nov: 11, Dec: 12
        };

        if (!months || months.length === 0) return null;

        const lastMonth = months[months.length - 1];
        return {
            name: lastMonth,
            number: monthNameToNumber[lastMonth] || null
        };
    };

    const extractMonthsFromLabel = (label) => {
        const match = label.match(/\(([^)]+)\)/); // capture content inside ()
        if (!match) return [];

        return match[1].split(',').map(m => m.trim()); // split by comma and trim
    };
    const [installment_options, setinstallment_options] = useState([]);

    const [selected_installments, setselected_installments] = useState([]);

    // const select_item = (el, status) => {

    //     const months = extractMonthsFromLabel(el.label);
    //     setselected_installments([getLastMonthAndNumberFromList(months)?.number]);
    //     setselected_flag(getLastMonthAndNumberFromList(months)?.number)
    //     get_fee_details(getLastMonthAndNumberFromList(months)?.number)
    // };
    const select_item = async (el, status) => {
        try {
            const months = extractMonthsFromLabel(el.label);
            const { number: lastMonthNumber } = getLastMonthAndNumberFromList(months);

            setselected_installments([lastMonthNumber]);
            setselected_flag(lastMonthNumber);

            // ✅ Call your main API to get student profile for selected installment
            const res = await get_class_student_fee_profile({
                class_id: class_id, // 👈 from state
                installment_no: lastMonthNumber,
                limit: 1,
            });

            const studentProfile = res?.data?.data?.[0];
            setselectedStudent(studentProfile);

            if (!studentProfile) {
                OpenNotification("warning", "No student data found for this installment");
                return;
            }

            // ✅ Reuse your same logic as before
            // if (print) {
            //     const feeRes = await get_student_fee_bill_api({
            //         p_id: [studentProfile?.promotion_id],
            //         month: lastMonthNumber,
            //     });

            //     setprintData(feeRes.data.data);
            //     create_pdf();
            //     return;
            // }

            const fine_data = studentProfile?.fine_data
                ? studentProfile.fine_data.split("~")
                : [0, 0, 0, "f"];

            let balance_obj;
            if (studentProfile?.fee_balance) {
                balance_obj = {
                    amount: studentProfile?.fee_balance,
                    exemption: 0,
                    fee_head: -1,
                    fee_head_name:
                        "Fee Balance - " + (studentProfile?.last_receipt_no ?? 0),
                    fee_type: 1,
                };
                set_balance_obj(balance_obj);
            }

            let late_fine_object = {};
            const starting_installment_month = studentProfile.installments[0].deposit_month;

            if (fine_data && fine_data.length > 0 && fine_data[3] === "t") {
                const next_due_month = studentProfile?.next_due_month;
                const paid_installments = studentProfile?.paid_installments || 0;
                const total_installments = studentProfile?.max_installments || 12;

                const nextInstallmentObj = studentProfile.installments.find(
                    (ins) => parseInt(ins.deposit_month) === next_due_month
                );

                if (nextInstallmentObj) {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);

                    let dueYear = today.getFullYear();
                    if (next_due_month < starting_installment_month) {
                        if (today.getMonth() + 1 >= starting_installment_month) {
                            dueYear = today.getFullYear() + 1;
                        }
                    }

                    const dueDate = new Date(
                        dueYear,
                        next_due_month - 1,
                        parseInt(fine_data[1])
                    );
                    dueDate.setHours(0, 0, 0, 0);

                    let fine_amount = 0;

                    if (today > dueDate && paid_installments < total_installments) {
                        const diffDays = Math.floor(
                            (today - dueDate) / (1000 * 60 * 60 * 24)
                        );
                        fine_amount = diffDays * parseInt(fine_data[0]);
                        if (fine_amount > parseInt(fine_data[2])) {
                            fine_amount = parseInt(fine_data[2]);
                        }
                    }

                    late_fine_object = {
                        amount: fine_amount,
                        exemption: 0,
                        fee_head: -4,
                        fee_head_name: "Fine - Late Fee",
                        fee_type: 2,
                    };
                    set_late_fine_fee(late_fine_object);
                } else {
                    set_late_fine_fee(null);
                }
            }

            const feeRes = await get_student_fee_bill_api({
                p_id: [studentProfile?.promotion_id],
                month: lastMonthNumber,
            });

            const merged = mergeFeeHeadsAcrossMonths(
                feeRes?.data?.students[0]?.months
            );

            const feeItems =
                merged?.map((item, index) => {
                    const amount = Number(item.amount) || 0;
                    const exemptionPercent = Number(item.exemption) || 0;
                    const exemptAmount = parseFloat(
                        ((amount * exemptionPercent) / 100).toFixed(2)
                    );
                    const cleanHead = (item.fee_head_name || "-").replace(/~\d+$/, "");
                    const displayHead =
                        exemptionPercent > 0 ? `${cleanHead}` : cleanHead;

                    return {
                        id: index + 1,
                        head: displayHead,
                        amount: parseFloat(amount.toFixed(2)),
                        display_amt: amount - exemptAmount,
                        exemptAmount,
                        exemptionPercent,
                        fee_month: item?.fee_month,
                    };
                }) || [];

            if (late_fine_object?.amount > 0) {
                feeItems.push({
                    id: feeItems.length + 1,
                    head: late_fine_object.fee_head_name,
                    amount: parseFloat(late_fine_object.amount.toFixed(2)),
                    exemptAmount: 0,
                    exemptionPercent: 0,
                    fee_month:
                        feeItems[0]?.fee_month ||
                        studentProfile?.next_due_month ||
                        null,
                    display_amt: parseFloat(late_fine_object.amount.toFixed(2)),
                });
            }

            if (balance_obj?.amount > 0) {
                feeItems.push({
                    id: feeItems.length + 1,
                    head: balance_obj.fee_head_name,
                    amount: parseFloat(balance_obj.amount.toFixed(2)),
                    exemptAmount: 0,
                    exemptionPercent: 0,
                    fee_month:
                        feeItems[0]?.fee_month ||
                        studentProfile?.next_due_month ||
                        null,
                    display_amt: parseFloat(balance_obj.amount.toFixed(2)),
                });
            }

            const totalAmount = parseFloat(
                feeItems.reduce((sum, i) => sum + i.amount, 0).toFixed(2)
            );
            const totalExempt = parseFloat(
                feeItems.reduce((sum, i) => sum + i.exemptAmount, 0).toFixed(2)
            );

            const fine_late_fees = feeRes?.data?.fine_late_fees;
            const session_start_month = 4;
            const late_data = getFineDateString(
                fine_late_fees,
                lastMonthNumber,
                session_start_month
            );

            const mappedData = [
                {
                    date: late_data?.full_date,
                    regNo: studentProfile?.student_id || "-",
                    name: studentProfile?.name || "-",
                    father: studentProfile?.father_name || "-",
                    mother: studentProfile?.mother_name || "-",
                    className: studentProfile?.class_name || "-",
                    SectionName: studentProfile?.section_name || "-",
                    installment: getNextDueMonth(studentProfile.next_due_month),
                    feeItems,
                    totalAmount,
                    totalExempt,
                    installment_no: getInstallmentNos(
                        feeItems[0]?.fee_month,
                        installment_options
                    ),
                },
            ];

            setStudents(mappedData);

        } catch (err) {
            console.error("❌ Error in select_item:", err);
            OpenNotification("error", "Something went wrong while fetching data");
        }
    };
    const [paging_ids, setpaging_ids] = useState([]);

    const get_student_list = async () => {
        const result = await get_student_table_list({
            query: "",
            class_text: class_id,
            section_text: "",
        });
        setpaging_ids(
            get_unique_arr_of_obj(
                result.data?.rows.map((li) => {
                    return {
                        st_id: li.st_id,
                        name: li.name,
                        father_name: li.father_name,
                        id: li?.id,
                    };
                }),
                "st_id"
            )
        );
    };
    const remove_item = (el, status) => {
        setselected_installments(
            selected_installments.filter((li) => {
                return li !== el.value;
            })
        );
    };
    function getUnpaidFeeData(feeData, sessionYear = null) {
        const today = new Date();
        const currentMonth = today.getMonth() + 1; // JS months are 0-based
        const currentYear = today.getFullYear();
        // console.log('feeData', feeData);

        const firstInstallmentMonth = feeData?.installments[0]?.deposit_month || 4; // Default: April

        // ✅ Extract session years
        let sessionStartYear, sessionEndYear;
        if (sessionYear) {
            const [startY, endY] = sessionYear
                .split("-")
                .map((s) => parseInt(s.trim()));
            sessionStartYear = startY;
            sessionEndYear = endY < 100 ? startY + 1 : endY; // handle "2025-26" or "2025-2026"
        } else {
            sessionStartYear =
                currentMonth < firstInstallmentMonth ? currentYear - 1 : currentYear;
            sessionEndYear = sessionStartYear + 1;
        }

        const unpaidInstallments = [];
        const unpaidFeeData = [];

        feeData?.installments?.forEach((fee) => {
            const months = fee.installment_months.split(",").map(Number);
            let isUnpaid = false;

            for (let month of months) {
                // 🎯 Determine the year this month belongs to
                const monthYear =
                    month >= firstInstallmentMonth ? sessionStartYear : sessionEndYear;

                const isWithinSession =
                    (monthYear === sessionStartYear && month >= firstInstallmentMonth) ||
                    (monthYear === sessionEndYear && month < firstInstallmentMonth);

                const isPastOrCurrent =
                    monthYear < currentYear ||
                    (monthYear === currentYear && month <= currentMonth);

                const isNotPaid =
                    parseInt(fee.installment_no) > feeData.paid_installments;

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
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user
        ? JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        )
        : {};
    const current_session = parsed_user_data.session_year;
    const [selectedStudent, setselectedStudent] = useState([])
    const mergeFeeHeadsAcrossMonths = (monthlyData) => {
        const combinedMap = {};

        monthlyData.forEach((monthRecord) => {
            const feeMonth = monthRecord.month;

            monthRecord.data.forEach((item) => {
                const key = `${item.fee_head_name}-${item.fee_head}`;

                if (combinedMap[key]) {
                    // Sum the amounts
                    combinedMap[key].amount = (
                        parseFloat(combinedMap[key].amount) + parseFloat(item.amount)
                    ).toFixed(2);

                    // Merge the months
                    if (!combinedMap[key].fee_month.includes(feeMonth)) {
                        combinedMap[key].fee_month.push(feeMonth);
                    }

                    // ❌ Don't modify exemption again
                } else {
                    combinedMap[key] = {
                        fee_head_name: item.fee_head_name,
                        fee_head: item.fee_head,
                        amount: parseFloat(item.amount).toFixed(2),
                        exemption: item.exemption, // keep as is
                        fee_month: [feeMonth],
                    };
                }
            });
        });

        return Object.values(combinedMap);
    };


    function getInstallmentNos(months, int_m) {
        // coerce months to array (accept single number/string or array)
        let arr = [];
        if (months == null) {
            arr = [];
        } else if (Array.isArray(months)) {
            arr = months;
        } else {
            arr = [months];
        }

        // unique and filter falsy values
        arr = Array.from(new Set(arr.filter((m) => m !== null && m !== undefined)));

        const result = arr
            .map((m) => {
                // find in provided installment_options (int_m) or global installment_options fallback
                const found = (int_m || installment_options)?.find((ins) => Number(ins.value) === Number(m));
                return found ? found.installment_no : null;
            })
            .filter((n) => n !== null); // remove unmatched

        return result;
    }

    function getFineDateString(fineLateFees, month, sessionStartMonth = 4) {
        if (!fineLateFees) return null;

        const [fine_per_day, deposit_day, max_limit, fine_status] = fineLateFees.split("~");

        // Ensure numbers
        const monthNum = Number(month);
        const dayNum = Number(deposit_day);
        const currentYear = new Date().getFullYear();

        // Handle session-based year logic
        const year = monthNum < sessionStartMonth ? currentYear + 1 : currentYear;

        // Create a valid date
        const dateObj = new Date(year, monthNum - 1, dayNum);

        if (isNaN(dateObj)) {
            console.error("❌ Invalid date generated:", { monthNum, dayNum, year });
            return null;
        }

        // Format: "18 Oct 2025"
        const formattedDate = dateObj.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

        return {
            fine_per_day: Number(fine_per_day),
            deposit_day: dayNum,
            max_limit: Number(max_limit),
            fine_status: fine_status === "true",
            full_date: formattedDate,
        };
    }
    const [late_fine_fee, set_late_fine_fee] = useState([])
    const [balance_obj, set_balance_obj] = useState([])

    const get_data = (classId, print) => {
        if (classes?.length == 0) return
        let inst_options = []
        get_fee_installment_options_api({ })
            .then((res) => {
                inst_options = res.data.result
                    .sort((a, b) => a.installment_no - b.installment_no) // Sort by installment_no ascending
                    .map((el) => {
                        const months = month_options
                            .filter((li) =>
                                el.installment_months
                                    .split(",")
                                    .includes(JSON.stringify(li.value))
                            )
                            .map((li) => li.label)
                            .toString();

                        return {
                            label: "Installment - " + el.installment_no + " (" + months + ")" + '_' + el?.class_id,
                            value: el?.deposit_month,
                            installment_no: el?.installment_no,
                        };
                    })

                setinstallment_options(inst_options);
                const tt = res?.data?.result
                    .sort((a, b) => a.installment_no - b.installment_no) // Sort by installment_no ascending
                    .map((el) => {
                        const months = month_options
                            .filter((li) =>
                                el.installment_months
                                    .split(",")
                                    .includes(JSON.stringify(li.value))
                            )
                            .map((li) => li.label)
                            .toString();

                        return {
                            label: "Installment - " + el.installment_no + " (" + months + ")",
                            value: el.deposit_month,
                        };
                    })
                const d = new Date();
                let month = d.getMonth();
                const currentMonth = month + 1;
                const result = getInstallmentsUpToMatchedMonth(tt, currentMonth);
                setselected_flag(result?.lastMonthNumber);
                get_class_student_fee_profile({ class_id: classId ? classId : class_id, installment_no: result?.lastMonthNumber, limit: 1, session_start: store?.session_start }).then(async (res) => {
                    const studentProfile = res?.data?.data[0]
                    setselectedStudent(studentProfile)
                    if (res?.data?.data?.length > 0) {
                        if (print) {
                            const feeRes = await get_student_fee_bill_api({
                                "p_id": [studentProfile?.promotion_id],
                                "month": result?.lastMonthNumber
                            });

                            setprintData(feeRes.data.data);
                            create_pdf();

                        } else {
                            // fetchStudentData(res?.data, print)
                            const fine_data = studentProfile?.fine_data
                                ? studentProfile.fine_data.split("~")
                                : [0, 0, 0, "f"];
                            // setlocal_fine_data(fine_data);
                            let balance_obj;
                            if (studentProfile?.fee_balance) {
                                balance_obj = {
                                    amount: studentProfile?.fee_balance,
                                    exemption: 0,
                                    fee_head: -1,
                                    fee_head_name: "Fee Balance - " + studentProfile?.last_receipt_no ?? 0,
                                    fee_type: 1,
                                };
                                set_balance_obj(balance_obj)
                            }
                            let late_fine_object = {};
                            const starting_installment_month = studentProfile.installments[0].deposit_month; // usually 4 = April

                            if (fine_data && fine_data.length > 0 && fine_data[3] === "t") {
                                const next_due_month = studentProfile?.next_due_month;
                                const paid_installments = studentProfile?.paid_installments || 0;
                                const total_installments = studentProfile?.max_installments || 12;

                                const nextInstallmentObj = studentProfile.installments.find(
                                    (ins) => parseInt(ins.deposit_month) === next_due_month
                                );

                                if (!nextInstallmentObj) {
                                    // setlate_fine_data(null);
                                    set_late_fine_fee(null)
                                    return;
                                }

                                const today = new Date();
                                today.setHours(0, 0, 0, 0);

                                // Determine due date for the next installment
                                let dueYear = today.getFullYear();
                                if (next_due_month < starting_installment_month) {
                                    // Belongs to next session
                                    if (today.getMonth() + 1 >= starting_installment_month) {
                                        dueYear = today.getFullYear() + 1;
                                    }
                                }

                                const dueDate = new Date(dueYear, next_due_month - 1, parseInt(fine_data[1]));
                                dueDate.setHours(0, 0, 0, 0);

                                let fine_amount = 0;

                                // ✅ If today is after dueDate → calculate late fine
                                if (today > dueDate && paid_installments < total_installments) {
                                    const diffDays = Math.floor((today - dueDate) / (1000 * 60 * 60 * 24));
                                    fine_amount = diffDays * parseInt(fine_data[0]); // per day fine
                                    if (fine_amount > parseInt(fine_data[2])) {
                                        fine_amount = parseInt(fine_data[2]); // cap at max fine
                                    }
                                }

                                late_fine_object = {
                                    amount: fine_amount,
                                    exemption: 0,
                                    fee_head: -4,
                                    fee_head_name: "Fine - Late Fee",
                                    fee_type: 2,
                                };
                                set_late_fine_fee(late_fine_object)
                            }

                            const feeRes = await get_student_fee_bill_api({
                                "p_id": [studentProfile?.promotion_id],
                                "month": result?.lastMonthNumber
                            });

                            const merged = mergeFeeHeadsAcrossMonths(feeRes?.data?.students[0]?.months);

                            const feeItems =
                                merged?.map((item, index) => {
                                    const amount = Number(item.amount) || 0;
                                    const exemptionPercent = Number(item.exemption) || 0;

                                    // Calculate actual exempt amount (₹)
                                    const exemptAmount = parseFloat(((amount * exemptionPercent) / 100).toFixed(2));

                                    // Clean up fee head name (~1, ~2, etc.)
                                    const cleanHead = (item.fee_head_name || "-").replace(/~\d+$/, "");

                                    // Show exemption inline if > 0
                                    const displayHead = exemptionPercent > 0 ? `${cleanHead}` : cleanHead;

                                    return {
                                        id: index + 1,
                                        head: displayHead,
                                        amount: parseFloat(amount.toFixed(2)),
                                        display_amt: ((amount) - (exemptAmount)),
                                        exemptAmount,
                                        exemptionPercent,
                                        fee_month: item?.fee_month,
                                    };
                                }) || [];

                            // Step 2: If late fine applies, push it into the feeItems array
                            if (late_fine_object?.amount && late_fine_object?.amount > 0) {
                                feeItems.push({
                                    id: feeItems.length + 1,
                                    head: late_fine_object.fee_head_name,
                                    amount: parseFloat(late_fine_object.amount.toFixed(2)),
                                    exemptAmount: 0,
                                    exemptionPercent: 0,
                                    fee_month: feeItems[0]?.fee_month || studentProfile?.next_due_month || null,
                                    display_amt: parseFloat(late_fine_object.amount.toFixed(2)),
                                });
                            }

                            if (balance_obj?.amount && balance_obj?.amount > 0) {
                                feeItems.push({
                                    id: feeItems.length + 1,
                                    head: balance_obj.fee_head_name,
                                    amount: parseFloat(balance_obj.amount.toFixed(2)),
                                    exemptAmount: 0,
                                    exemptionPercent: 0,
                                    fee_month: feeItems[0]?.fee_month || studentProfile?.next_due_month || null,
                                    display_amt: parseFloat(balance_obj.amount.toFixed(2)),
                                });
                            }

                            //  Total calculations with 2-decimal precision
                            const totalAmount = parseFloat(
                                feeItems.reduce((sum, i) => sum + i.amount, 0).toFixed(2)
                            );
                            const totalExempt = parseFloat(
                                feeItems.reduce((sum, i) => sum + i.exemptAmount, 0).toFixed(2)
                            );
                            const fine_late_fees = feeRes?.data?.fine_late_fees;
                            const month = result?.lastMonthNumber;
                            const session_start_month = 4;
                            const late_data = getFineDateString(fine_late_fees, month, session_start_month);
                            // ✅ Now safely map all the data together
                            const mappedData = [
                                {
                                    date: late_data?.full_date,
                                    regNo: studentProfile?.student_id || "-",
                                    name: studentProfile?.name || "-",
                                    father: studentProfile?.father_name || "-",
                                    mother: studentProfile?.mother_name || "-",
                                    className: studentProfile?.class_name || "-",
                                    SectionName: studentProfile?.section_name || "-",
                                    installment: getNextDueMonth(studentProfile.next_due_month),
                                    feeItems,
                                    totalAmount,
                                    totalExempt,
                                    installment_no: getInstallmentNos(feeItems[0]?.fee_month, inst_options),
                                },
                            ];
                            setStudents(mappedData);
                        }
                    }
                }).catch((err) => {
                    console.error(err);
                })
                setselected_installments((prev) => {
                    if (prev && prev.length > 0) {
                        return prev; // already set, don't overwrite
                    }
                    return [currentMonth]; // only set if empty
                });

            })
            .catch((err) => {
                console.log(err);
            });
    };
    useEffect(() => {
        get_data()
    }, [])
    const filter_class_data = (arr, class_id) => {
        return arr
            .filter((item) => item?.label?.split('_')[1] == class_id)
            .map((item) => ({
                ...item,
                label: item?.label?.split('_')[0],
            }));
    };
    const ref_p = useRef(null);
    const [allPrintData, setAllPrintData] = useState([]);

    const generatepdf = useReactToPrint({
        documentTitle: "Fee Bill",
        content: () => ref_p.current,
        onAfterPrint: () => {
            setprint_comp(false);
            setIsLoading(false); 
        }
    });

    const create_pdf = () => {
        setprint_comp(true);
        setTimeout(() => {
            generatepdf();
        }, 3000);
    };
    const [printoptions, setprintoptions] = useState([]);


    const fetchAllStudentsFeeProfiles = async (class_id, month) => {
        try {
            const res = await get_class_student_fee_profile({
                class_id,
                installment_no: month,
                s_reg_no: printoptions,
                flag: 2
            });
            return res?.data?.data || [];
        } catch (error) {
            console.error("Error fetching class student profiles:", error);
            return [];
        }
    };

    const handlePrintAllStudents = async () => {
        try {
            setIsLoading(true);
            console.log("▶ Fetching all student fee profiles...");
            const studentsRes = await fetchAllStudentsFeeProfiles(class_id, flag);

            // ✅ Always normalize to array
            const students =
                Array.isArray(studentsRes?.data)
                    ? studentsRes.data
                    : Array.isArray(studentsRes)
                        ? studentsRes
                        : [];


            if (!Array.isArray(students) || students.length === 0) {
                alert("No students found for this class.");
                return;
            }

            const promotionIds = students.map((s) => s?.promotion_id).filter(Boolean);
            console.log("🆔 Promotion IDs:", promotionIds);

            if (promotionIds.length === 0) {
                alert("No promotion IDs found for students.");
                return;
            }

            console.log("▶ Fetching fee details for all students...");
            const feeRes = await get_student_fee_bill_api({
                p_id: promotionIds,
                month: flag,
            });

            console.log("✅ Fee API raw response:", JSON.stringify(feeRes, null, 2));

            // === 🔹 Step 1: Extract months properly and attach p_id
            let allMonths = [];

            if (Array.isArray(feeRes?.data?.students)) {
                console.log("🧩 Found feeRes.data.students array");
                allMonths = feeRes.data.students.flatMap((student) =>
                    (student?.months || []).map((m) => ({
                        ...m,
                        p_id: student?.p_id,
                        student_name: student?.student_name,
                    }))
                );
            } else if (Array.isArray(feeRes?.data?.student)) {
                console.log("🧩 Found feeRes.data.student array");
                allMonths = (feeRes.data.student || []).flatMap((student) =>
                    (student?.months || []).map((m) => ({
                        ...m,
                        p_id: student?.p_id,
                        student_name: student?.student_name,
                    }))
                );
            } else {
                console.log("❌ No valid students data array found in feeRes.data");
            }

            console.log("📅 Total month records fetched:", allMonths.length);
            console.log("🧾 Sample month record:", allMonths[0]);

            // === 🔹 Step 2: Extract late fine fees and merge
            const fine_late_fees = Array.isArray(feeRes?.data?.fine_late_fees)
                ? feeRes.data.fine_late_fees
                : [];
            console.log("💸 Total late fine records:", fine_late_fees.length);
            console.log("💸 Sample fine record:", fine_late_fees[0]);

            const session_start_month = 4;

            // === 🔹 Step 3: Build feeMap grouped by p_id
            const feeMap = {};

            // Add month-based records
            (allMonths || []).forEach((monthEntry) => {
                const id = monthEntry?.p_id;
                if (!id) return;
                if (!Array.isArray(feeMap[id])) feeMap[id] = [];
                feeMap[id].push({
                    ...monthEntry,
                    type: "month_fee",
                });
            });

            // Add fines under correct p_id
            (fine_late_fees || []).forEach((fine) => {
                const id = fine?.p_id || fine?.promotion_id || fine?.student_id;
                if (!id) return;
                if (!Array.isArray(feeMap[id])) feeMap[id] = [];
                feeMap[id].push({
                    ...fine,
                    type: "fine_late_fee",
                });
            });

            console.log("🗂️ Grouped feeMap keys:", Object.keys(feeMap));
            Object.entries(feeMap).forEach(([key, val]) =>
                console.log(`🧍 p_id=${key} ➜ ${val.length} records`)
            );

            // === 🔹 Step 4: Process all students with merged data
            // const allFeeData = students.map((student, studentIndex) => {
            //     console.log(`\n👩‍🎓 Processing student #${studentIndex + 1}:`, student?.name);
            //     console.log("student?.promotion_id:", student?.promotion_id);

            //     const feeRecords = Array.isArray(feeMap[student?.promotion_id])
            //         ? feeMap[student.promotion_id]
            //         : [];

            //     console.log(`➡ Fee records found: ${feeRecords.length}`);
            //     console.log("   Sample feeRecord:", feeRecords[0]);

            //     // Merge all months into single combined list (your helper)
            //     const merged = mergeFeeHeadsAcrossMonths(feeRecords || []);
            //     console.log("   Merged fee items count:", merged?.length || 0);
            //     if (!merged?.length) console.log("⚠️ No merged fee items found");

            //     const fallbackMonths = Array.from(
            //         new Set((feeRecords || []).map((r) => r?.month).filter(Boolean))
            //     );
            //     console.log("   Fallback months:", fallbackMonths);

            //     // Fine info
            //     const fine_data = student?.fine_data
            //         ? student.fine_data.split("~")
            //         : [0, 0, 0, "f"];
            //     console.log("   Fine data parsed:", fine_data);

            //     // === Build fee items
            //     const feeItems = (merged || []).map((item, index) => {
            //         const amount = Number(item?.amount) || 0;
            //         const exemptionPercent = Number(item?.exemption) || 0;
            //         const exemptAmount = parseFloat(((amount * exemptionPercent) / 100).toFixed(2));
            //         const cleanHead = (item?.fee_head_name || "-").replace(/~\d+$/, "");
            //         const fee_month =
            //             item?.fee_month ??
            //             fallbackMonths[0] ??
            //             student?.next_due_month ??
            //             null;

            //         return {
            //             id: index + 1,
            //             head: cleanHead,
            //             amount,
            //             display_amt: amount - exemptAmount,
            //             exemptAmount,
            //             exemptionPercent,
            //             fee_month,

            //         };
            //     });

            //     // === Add fine_late_fee item if exists for this student
            //     const finesForStudent = (feeRecords || []).filter(
            //         (r) => r?.type === "fine_late_fee"
            //     );
            //     if (finesForStudent.length > 0) {
            //         finesForStudent.forEach((fine, i) => {
            //             feeItems.push({
            //                 id: feeItems.length + i + 1,
            //                 head: fine?.fine_type || "Late Fine",
            //                 amount: Number(fine?.fine_amount) || 0,
            //                 display_amt: Number(fine?.fine_amount) || 0,
            //                 exemptionPercent: 0,
            //                 exemptAmount: 0,
            //                 fee_month: fine?.month || null,
            //             });
            //         });
            //         console.log(`➕ Added ${finesForStudent.length} fine items`);
            //     }

            //     console.log(`   ✅ Total feeItems before fine/balance: ${feeItems.length}`);
            //     console.log("   ✅ Final feeItems array:", feeItems);

            //     const totalAmount = feeItems.reduce((s, i) => s + (i?.amount || 0), 0);
            //     console.log("💰 Total calculated amount:", totalAmount);

            //     return {
            //         name: student?.name,
            //         regNo: student?.student_id,
            //         feeItems,
            //         totalAmount,

            //     };
            // });
            // === 🔹 Step 4: Process all students with merged data
            const allFeeData = students.map((student, studentIndex) => {
                console.log(`\n👩‍🎓 Processing student #${studentIndex + 1}:`, student?.student_name);
                console.log("student?.promotion_id:", student?.promotion_id);

                const feeRecords = Array.isArray(feeMap[student?.promotion_id])
                    ? feeMap[student.promotion_id]
                    : [];

                console.log(`➡ Fee records found: ${feeRecords.length}`);
                console.log("   Sample feeRecord:", feeRecords[0]);

                // ✅ Merge all months into a single combined list (your helper)
                const merged = mergeFeeHeadsAcrossMonths(feeRecords || []);
                console.log("   Merged fee items count:", merged?.length || 0);
                if (!merged?.length) console.log("⚠️ No merged fee items found");

                const fallbackMonths = Array.from(
                    new Set((feeRecords || []).map((r) => r?.month).filter(Boolean))
                );
                console.log("   Fallback months:", fallbackMonths);

                // === Build base fee items
                const feeItems = (merged || []).map((item, index) => {
                    const amount = Number(item?.amount) || 0;
                    const exemptionPercent = Number(item?.exemption) || 0;
                    const exemptAmount = parseFloat(((amount * exemptionPercent) / 100).toFixed(2));
                    const cleanHead = (item?.fee_head_name || "-").replace(/~\d+$/, "");
                    const fee_month =
                        item?.fee_month ??
                        fallbackMonths[0] ??
                        student?.next_due_month ??
                        null;

                    return {
                        id: index + 1,
                        head: cleanHead,
                        amount,
                        display_amt: amount - exemptAmount,
                        exemptAmount,
                        exemptionPercent,
                        fee_month,
                    };
                });

                // === 🔹 Add fine_late_fee item(s) if exists for this student
                const finesForStudent = (feeRecords || []).filter(
                    (r) => r?.type === "fine_late_fee"
                );

                if (finesForStudent.length > 0) {
                    finesForStudent.forEach((fine, i) => {
                        const fineAmount =
                            Number(fine?.fine_amount || fine?.amount || 0);
                        feeItems.push({
                            id: feeItems.length + i + 1,
                            head: fine?.fine_type || "Fine - Late Fee",
                            amount: fineAmount,
                            display_amt: fineAmount,
                            exemptAmount: 0,
                            exemptionPercent: 0,
                            fee_month: fine?.months || fine?.month || [],
                        });
                    });
                    console.log(`➕ Added ${finesForStudent.length} fine items`);
                }

                console.log(`   ✅ Total feeItems (including fines): ${feeItems.length}`);

                // === Compute totals
                const totalAmount = feeItems.reduce((sum, i) => sum + (i.amount || 0), 0);
                const totalExempt = feeItems.reduce((sum, i) => sum + (i.exemptAmount || 0), 0);

                // === 🔹 Build final printable object with all details
                const feeMonthsAll = feeItems.flatMap((f) =>
                    Array.isArray(f.fee_month) ? f.fee_month : [f.fee_month]
                );
                const uniqueMonths = [...new Set(feeMonthsAll.filter(Boolean))];

                const installmentName = `${uniqueMonths
                    .map((m) => `${m}`)
                    .join(", ")}`;

                return {
                    date: new Date().toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                    }),
                    regNo: student?.reg_no || student?.student_id || "-",
                    name: student?.student_name || student?.name || "-",
                    father: student?.father_name || "-",
                    mother: student?.mother_name || "-",
                    className: student?.class_name || "-",
                    SectionName: student?.section_name || "-",
                    installment: installmentName || "-",
                    feeItems,
                    totalAmount,
                    totalExempt,
                    installment_no: uniqueMonths,
                };
            });

            console.log("\n🎯 Final processed students:", allFeeData.length);
            console.log("   Sample processed student:", allFeeData[0]);

            setAllPrintData(allFeeData);
            create_pdf(allFeeData);
        } catch (err) {
            console.error("❌ Error printing all students:", err);
        }
    };
    const [student_details, setstudent_details] = useState([]);
    const [reg_no, setreg_no] = useState("");

    const dispatch = useDispatch()
    const get_student_details = (flag) => {
        if (reg_no == "") {
            return;
        }
        if (reg_no > 0) {
            get_student_table_list({
                query: student_details?.id || reg_no,
                reg_flag: flag,
                setting_data: 1
                // pageSize: 20,
                // class_text: class_id ? JSON.stringify(class_id) : "",
                // section_text: section_id ? JSON.stringify(section_id) : "",
            })
                .then((res) => {

                    if (res.data?.rows.length > 0) {
                        dispatch(setSelectedRow(res.data))
                        setstudent_details_data(res.data?.rows?.[0]);
                        setstudent_details(res.data?.rows?.[0])

                        const c_id = res.data?.rows[0].promotion_table?.class_id;
                        const p_id = res.data?.rows[0].promotion_table?.id;
                        // console.log("p_id",p_id);
                        // sethead_arr([])

                    } else {
                        OpenNotification(
                            "danger",
                            "Please enter a correct registration number"
                        );
                        setstudent_details_data([]);
                        setclass_id("");
                    }
                })
                .catch((err) => {
                    console.log(err);
                });
        } else {
            setstudent_details([]);
            setclass_id("");
        }
    };
    const [enterPressed, setEnterPressed] = useState(false);
    const enterPressedRef = useRef(false); // track enterPressed reliably


    const enterKeyPressed = (event) => {
        if (event.charCode === 13) {
            // get_student_details(true);
            handleSearch()
            setEnterPressed(true); // Set flag when Enter is pressed
            return true;
        }
        return false;
    };

    // const s_name = student_details.length > 0 && student_details[0].name;
    // const s_father_name =
    //   student_details.length > 0 && student_details[0].father_name;
    // const s_class =
    //   student_details.length > 0 &&
    //   student_details[0].promotion_table?.class_name;
    const [student_details_data, setstudent_details_data] = useState()

    const s_name = student_details_data && student_details_data?.name;


    const s_father_name =
        student_details_data && student_details_data?.father_name;
    const s_class =
        student_details_data &&
        student_details_data?.promotion_table?.class_name;

    useEffect(() => {
        document.getElementById("st_reg_input").focus();
    }, []);

    useEffect(() => {
        if (enterPressed) {
            // Enter key logic
            // get_student_details();
            setEnterPressed(false); // Reset enterPressed
        } else {
            // Debounce logic for reg_no

        }
    }, [enterPressed]);


    // console.log("student_details_data",student_details_data?.promotion_table?.class_id);
    // console.log("student_details", student_details?.id);

    const [dialogIsOpen, setIsOpen] = useState(false);

    const openDialog = () => {
        setIsOpen(true);
    };

    const onDialogClose = (e) => {
        console.log("onDialogClose", e);
        setIsOpen(false);
    };
    const student_options = paging_ids?.map((item) => ({
        label: item?.name + "_" + item?.id,
        value: item?.id,
    }));
    const onDialogOk = async (e) => {
        handlePrintAllStudents()
    }

    return (
        <>

            {print_comp && (
                <FeeBillPrintComp
                    ref_p={ref_p}
                    school={school}
                    students={allPrintData}
                />
            )}
            <NavHeading heading={"FEE Bill"} />
            <div className="flex flex-col items-center bg-gray-50 p-4 print:bg-white">
                {/* mb-4 */}
                <div className="flex justify-between items-center  w-full max-w-4xl">
                    {/* Left: Search input */}
                    <div className="relative flex">
                        {/* <div className="flex  "> */}
                        <div className="">
                            <Input
                                style={{
                                    boxShadow:
                                        "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
                                }}
                                type="text"
                                id="st_reg_input"
                                onChange={(e) => setreg_no(e.target.value)}
                                onKeyPress={enterKeyPressed}
                                value={reg_no}
                                size="sm"
                                placeholder="Registration Number"
                                suffix={
                                    <HiSearch
                                        className="text-lg cursor-pointer"
                                        onClick={get_student_details}
                                    />
                                }
                            />
                        </div>
                        <Student_table_poppup
                            text={""}
                            class_id={""}
                            section_id={""}
                            get_student_details={get_student_details}
                            setreg_no={setreg_no}
                            setstudent_details_data={setstudent_details_data}
                            student_details_data={student_details_data}
                            setstudent_details={setstudent_details}
                            reg_no={reg_no}
                            flag_1={false}
                            returnData={(e) => {
                                handleSearch(e?.id)
                                setclass_id(e?.promotion_table?.class_id)
                            }}
                            set_student_selected={(e) => {
                                if (e) {
                                    enterPressedRef.current = enterPressed;
                                    // handleSearch(student_details?.id)
                                    // setTriggerStudentSelect(true); // this explicitly triggers the useEffect logic
                                }
                            }}

                        />
                        {/* </div> */}
                    </div>

                    {/* Right: Dropdown + PDF icon */}
                    <div className="flex items-center gap-3">
                        <DDL
                            hide_all_flag={true}
                            select_item={select_item}
                            remove_item={remove_item}
                            checkall={(el) => setselected_installments(el)}
                            options={filter_class_data(
                                installment_options?.filter((item) => item?.value !== "All"),
                                class_id
                            )}
                            className="w-[200px]"
                            selected_arr={selected_installments}
                            defaultTitle="Installments"
                            title_maxLength={10}
                            title={selected_installments
                                .map((num) =>
                                    new Date(0, num - 1).toLocaleString("default", { month: "short" })
                                )
                                .join(", ")}
                            status={1}
                            disabled={!classes?.length > 0}
                        />

                        <div
                            style={{
                                padding: "5px 5px 0px 5px",
                                borderRadius: "8px",
                                border: "1px solid #D1D5DB",
                                cursor: "pointer",
                            }}
                            onClick={() => {
                                get_student_list()
                                openDialog();
                            }}
                        >
                            <Tooltip title={"Print"}>
                                <HiOutlinePrinter size={24} />
                            </Tooltip>
                        </div>
                    </div>
                </div>



         
            </div>
                   {loading ? (
                    <p>Loading...</p>
                ) : (
                    <div className="flex flex-col  w-full max-w-6xl mx-auto">
                        {students.map((stu, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-6xl">
                                <div>
                                    <Receipt student={stu} school={school} />
                                </div>
                                <div >
                                    <Receipt student={stu} school={school} />
                                </div>
                            </div>
                        ))}
                    </div>

                )}
                <div
                    style={{ position: "fixed", bottom: "0px" }}
                    className="w-full flex items-center gap-2 bg-white border-t p-2 overflow-x-auto"
                >
                    {paging_classes.length > 0 &&
                        paging_classes.map((li) => {
                            const isSelected = li.value == class_id;
                            // console.log('<<<<<<<<li.value>>>>', li.value, +'<<<<<class_id>>>>' + class_id);
                            const baseStyle = {
                                padding: "8px",
                                cursor: "pointer",
                                whiteSpace: "nowrap",
                                borderRadius: "6px",
                                transition: "all 0.15s ease-in-out",
                                fontSize: uiMatches ? "14px" : "12px",
                                ...(isSelected
                                    ? {
                                        backgroundColor: "#F3F5FF",
                                        color: "#5046E3",
                                        fontWeight: "600",
                                    }
                                    : {
                                        color: "#000000",
                                    }),
                            };

                            return (
                                <div
                                    key={li.value}
                                    style={baseStyle}
                                    onClick={() => {
                                        setclass_id(li.value);
                                        setclass_name(li?.label);
                                        get_data(li?.value)
                                    }}
                                >
                                    {li.label}
                                </div>
                            );
                        })}
                </div>
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            >
                <h5 className="mb-4">Print Report</h5>
                <DDL
                    className={"w-full"}
                    selected_arr={printoptions}
                    defaultTitle={"Students"}
                    options={student_options}
                    title={student_options
                        .filter((li) => {
                            return printoptions.includes(parseInt(li.value));
                        })
                        .map((li) => {
                            return li.label;
                        })
                        .toString()}
                    title_maxLength={40}
                    checkall={(el) => {
                        setprintoptions(el);
                    }}
                    select_item={(el, status) => {
                        setprintoptions([...printoptions, parseInt(el.value)]);
                    }}
                    remove_item={(el, status) => {
                        setprintoptions(
                            printoptions.filter((li) => {
                                return li != parseInt(el.value);
                            })
                        );
                    }}
                    prefix="Print"
                />
                <div className="text-right mt-6">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={onDialogClose}
                         disabled={isloading}
                    >
                        Cancel
                    </Button>
                    <Button variant="solid" onClick={onDialogOk} disabled={isloading}>
                        {/* Print */}
                         {isloading ? (
                        <div className="flex items-center gap-2">
                            <Spinner size="sm" /> 
                        </div>
                    ) : (
                        "Print"
                    )}
                    </Button>
                </div>
            </Dialog>
        </>
    );
};

export default FeeBill;