import { Table, Tooltip } from "components/ui";
import React, { useEffect, useState } from "react";
import {
    get_student_fee_history_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Fee_reciept from "views/PDF/Components/Fee_reciept";
import CryptoJS from "crypto-js";

import Get_rounded_num from "utilities/GetRoundedNum";
import { getCovertedDate } from "utilities/Getdate";
import { GiCancel } from "react-icons/gi";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useSelector } from "react-redux";
const { Tr, Th, Td, THead, TBody } = Table
const FeeHistoryModal = ({ reg_no, student_profile, setflag, dummy_data, onCancel, updated_id, setcancel_params, isCalled, setisCalled }) => {
    const [history_arr, sethistory_arr] = useState([]);

    const get_fee_history = () => {
        if (dummy_data?.promotion_id && !isCalled)
            get_student_fee_history_api({
                p_id: dummy_data?.promotion_id,
            })
                .then((result) => {
                    // console.log(result);
                    setisCalled(true)

                    if (result.data) {
                        // setflag(true)
                        const resp_ins_data = result.data?.filter((el) => {
                            return el.installment_months != null;
                        });
                        const resp_non_ins_data = result.data?.filter((el) => {
                            return el.installment_months == null;
                        });
                        // let new_result;
                        if (resp_ins_data.length > 0) {
                            let combinedData = {};

                            // Iterate through the original
                            // console.log('resp_ins_data',resp_ins_data);
                            resp_ins_data.forEach((entry) => {
                                if (!combinedData[entry.id]) {
                                    // If 'id' not in the combined data, add a new entry without 'id'
                                    combinedData[entry.id] = {
                                        ...entry,
                                        installment_months: entry.installment_months
                                            .split(",")
                                            .map((el) => {
                                                return el;
                                            }),
                                    };
                                } else {
                                    // If 'id' is already in the combined data, update the 'installment_months' field

                                    combinedData[entry.id].installment_months = Array.from(
                                        new Set([
                                            ...combinedData[entry.id].installment_months,
                                            ...entry.installment_months.split(",").map((el) => {
                                                return el;
                                            }),
                                        ])
                                    );
                                }
                            });

                            // Convert the combined data object into an array and remove 'id' field
                            let new_result = Object.values(combinedData).map((entry) => {
                                // delete entry.id;
                                return entry;
                            });
                            if (resp_non_ins_data.length > 0) {
                                sethistory_arr([...new_result, ...resp_non_ins_data]);
                            } else {
                                sethistory_arr(new_result);
                            }
                        } else {
                            sethistory_arr(resp_non_ins_data);
                        }
                        // sethistory_arr([...new_result, ...resp_non_ins_data]);
                    } else {
                        // setIsOpen(false)
                    }
                })
                .catch((err) => {
                    console.log(err);
                    OpenNotification("danger", "Some error occured!");
                });
    };
    const [fee_data, setfee_data] = useState([]);
    const [row_data, setrow_data] = useState({});

    useEffect(() => {
        get_fee_history()
    }, [dummy_data])
    const total_amt = history_arr.reduce((acc, tt) => {
        return tt.cancel_status === 1 ? acc : acc + parseInt(tt.paid_amt);
    }, 0);
    const total_balance = history_arr.reduce((acc, tt) => {
        return tt.cancel_status === 1 ? acc : acc + parseInt(tt.balance);
    }, 0);
    function sortByIdDesc(data) {
        return data.sort((a, b) => b.id - a.id);
    }
    const updateCancelStatus = (id) => {
        sethistory_arr(prevState =>
            prevState.map(item =>
                item.id === id ? { ...item, cancel_status: 1 } : item
            )
        );
    };

    useEffect(() => {
        if (updated_id != 0) {
            updateCancelStatus(updated_id)
        }
    }, [updated_id])

    const { user } = useSelector((state) => state?.auth);

    const parsed_user_data = user
        ? JSON.parse(
            CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
                CryptoJS.enc.Utf8
            )
        )
        : {};
    const current_session = parsed_user_data.session_year;
    return (
        <>

            <div
                className='w-full border'
                style={{ height: '420px', marginTop: "10px", overflowY: 'auto', paddingBottom: '50px' }} // Added paddingBottom
            >
                <Table className="">
                    <THead>
                        <Tr>
                            <Th style={{ textAlign: "center", width: "10px" }}>#</Th>
                            <Th style={{ textAlign: "center", width: "130px" }}>RCT#</Th>
                            <Th style={{ textAlign: "center" }}>Date</Th>
                            <Th style={{ textAlign: "center", width: "110px" }}>Amount</Th>
                            <Th style={{ textAlign: "center", maxWidth: "80px" }}>Balance</Th>
                            <Th style={{ textAlign: "center", width: "185px" }}>Months</Th>
                            <Th style={{ textAlign: "center", width: "10px" }}></Th>

                        </Tr>
                    </THead>
                    {
                        sortByIdDesc(history_arr)?.map((row, index) => {
                            const months = row?.installment_months;
                            const isCancelled = row.cancel_status === 1;
                            const highestIdRow = history_arr
                                .filter(row => row.cancel_status == 0)
                                .reduce((max, row) => (row.id > (max?.id || 0) ? row : max), null);
                            const showCancelIcon = highestIdRow && row.id == highestIdRow.id;
                            return (
                                <TBody style={{
                                    textDecoration: isCancelled ? 'line-through' : 'none', // Apply strike-through for cancelled rows
                                    color: isCancelled ? 'gray' : 'inherit' // Optional: Change text color for better visibility
                                }}>
                                    {/* <Fee_reciept
                                        setrow_data={setrow_data}
                                        row_data={row_data}
                                        row={row}
                                        student_profile={student_profile}
                                        fee_data={fee_data}
                                        setfee_data={setfee_data}
                                    > */}
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
                                        {index + 1}
                                    </Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
                                        {row.rct_id}
                                    </Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
                                        {getCovertedDate(row.txn_date)}
                                    </Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
                                        <p style={{ textAlign: "end", paddingRight: "25px" }}>
                                            {"₹" + Get_rounded_num(row.paid_amt, 2)}
                                        </p>
                                    </Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "start" }}>
                                        <p style={{ textAlign: "end", paddingRight: "45px" }}>
                                            {"₹" + Get_rounded_num(row.balance, 2)}
                                        </p>
                                    </Td>
                                    <Td style={{
                                        margin: '0px',
                                        fontSize: "12px",
                                        padding: '10px 0px',
                                        textAlign: "center",
                                    }}>
                                        <div style={{ width: "235px", wordWrap: "break-word" }}>
                                            {
                                                months && Array.isArray(months) && months.length > 0 ? (
                                                    months.reduce((acc, el, index) => {
                                                        const formattedMonth = el
                                                            ? Intl.DateTimeFormat('en', { month: 'short' }).format(new Date(el))
                                                            : ''; // Handle undefined or invalid dates
                                                        if (index % 6 === 0) acc.push([]); // Start a new line after every 5 months
                                                        acc[acc.length - 1].push(formattedMonth);
                                                        return acc;
                                                    }, []).map((line, lineIndex) => (
                                                        <div key={lineIndex}>
                                                            {line.join(', ')}
                                                        </div>
                                                    ))
                                                ) : (
                                                    <span>Fee Balance Fee</span> // Display "Fee Balance Fee" when months are not available
                                                )
                                            }
                                        </div>
                                    </Td>
                                    <Td>
                                        <Tooltip title="Cancel">
                                            {showCancelIcon && <GiCancel className="cursor-pointer" onClick={() => {
                                                const latest_data = history_arr
                                                    .filter(row => row.cancel_status == 0)
                                                if (latest_data?.length == 1) {
                                                    const param = {
                                                        last_paid_amt: 0,
                                                        // last_balance: tt[0]?.balance,
                                                        last_balance: 0,
                                                        last_paid_install_inc: 0,
                                                        next_due_month: row?.installment_months[0],
                                                        last_rct_id: 0,
                                                        cancel_rct_id: row?.id,
                                                        full_paid: 0,
                                                        promotion_id: row?.p_id,
                                                        session_data: current_session,
                                                        last_paid: null
                                                    };

                                                    setcancel_params(param)
                                                    onCancel()
                                                } else {
                                                    const param = {
                                                        last_paid_amt: sortByIdDesc(history_arr?.filter((item) => item?.cancel_status != 1))[1]?.paid_amt,
                                                        last_balance: sortByIdDesc(history_arr?.filter((item) => item?.cancel_status != 1))[1]?.balance,
                                                        last_paid_install_inc: sortByIdDesc(history_arr?.filter((item) => item?.cancel_status != 1))[1]?.installments,
                                                        next_due_month: row?.installment_months[0],
                                                        last_rct_id: sortByIdDesc(history_arr?.filter((item) => item?.cancel_status != 1))[1]?.id,
                                                        cancel_rct_id: row?.id,
                                                        full_paid: 0,
                                                        promotion_id: row?.p_id,
                                                        session_data: current_session,
                                                        last_paid: sortByIdDesc(history_arr?.filter((item) => item?.cancel_status != 1))[1]?.txn_date
                                                    };
                                                    console.log("param", param);

                                                    setcancel_params(param)
                                                    onCancel()
                                                }
                                            }} />}
                                        </Tooltip>
                                    </Td>
                                </TBody>
                            );
                        })
                    }
                </Table>
            </div>
            <div
                style={{
                    height: "40px",
                    width: "100%",
                    backgroundColor: "#dcdcdc",
                    position: "absolute",
                    bottom: "0px",
                    display: "flex",
                    alignItems: "center"
                }}
            >
                <div style={{ width: "100%", position: "relative", display: "flex", alignItems: "center" }}>
                    <p className="ml-5">
                        <span style={{ fontWeight: "bold" }}>Total </span>&nbsp;
                    </p>
                    <span
                        style={{ fontWeight: "bold", position: "absolute", left: "18%" }}
                    >
                        {
                            "₹"
                            +
                            Get_rounded_num(total_amt, 2)
                        }
                    </span>
                    <span style={{ fontWeight: "bold", position: "absolute", left: "55%" }}>
                        {"₹" + Get_rounded_num(total_balance, 2)}
                    </span>&nbsp;
                </div>
            </div>

        </>
    );
};

export default FeeHistoryModal;
