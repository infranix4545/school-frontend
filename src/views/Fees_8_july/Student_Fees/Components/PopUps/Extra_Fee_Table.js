import { Checkbox, Table } from 'components/ui'
import React, { useState } from 'react'
const { Tr, Th, Td, THead, TBody } = Table

const Extra_Fee_Table = ({ extra_fee_arr, setpaid_amt,
    setextra_fee_data, extra_fee_data,
    student_fee_details, setstudent_fee_details, local_fee_details, setlocal_fee_details }) => {


    const add_extra_fee = (item) => {
        const added_item = {
            amount: item.amount,
            exemption: item.exemption,
            fee_head: item.fee_head,
            fee_head_name: item.fee_header,
            payable_amt: parseInt(item.amount),
            fee_type: 6
        };
        setextra_fee_data([...extra_fee_data, added_item])
        if (local_fee_details.length > student_fee_details) {
            setlocal_fee_details([...local_fee_details, added_item]);
        }
        else {
            setlocal_fee_details([...student_fee_details, added_item]);
        }
    }

    const add__whole_table_extra_fee = () => {
        const added_items = extra_fee_arr.map((el) => {
            return {
                amount
                    :
                    el.amount,
                exemption
                    :
                    0,
                fee_head
                    :
                    el.fee_head,
                fee_head_name
                    :
                    el.fee_header,
                payable_amt: parseInt(el.amount),
                fee_type: 6

            }
        })
        setlocal_fee_details([...student_fee_details, ...added_items]);
        setextra_fee_data(added_items);
    }

    const remove_extra_fee_ele = (id) => {
        setlocal_fee_details(local_fee_details.filter((el) => {
            return el.fee_head != id;
        }))
        setextra_fee_data(extra_fee_data.filter((el) => {
            return el.fee_head != id
        }))
        // setlocal_fee_details([...student_fee_details, ...added_items]);
    }

    const remove__whole_table_extra_fee = () => {
        const removed_items = extra_fee_arr.map((el) => {
            return el.fee_head
        })
        setlocal_fee_details(local_fee_details.filter((el) => {
            return !removed_items.includes(el.fee_head)
        }))
        setextra_fee_data([]);
        // setlocal_fee_details([...student_fee_details, ...added_items]);
    }

    function isArraySubset(subsetArray, supersetArray) {
        return subsetArray.every(item => supersetArray.includes(item));
    }

    return (
        <table style={{ width: "100%" }}>
            <thead>
                <tr className="py-2 border-b bg-slate-50" style={{fontSize:"13px"}} >
                    <th style={{ padding: "4px 0px" }}>
                        <Checkbox
                            className="mt-1"
                            onClick={() => {
                                if (isArraySubset(extra_fee_arr.map((el) => { return el.fee_head }), local_fee_details.map((el) => { return el.fee_head }))) {
                                    remove__whole_table_extra_fee();
                                }
                                else {
                                    add__whole_table_extra_fee();
                                }
                            }}
                            checked={isArraySubset(extra_fee_arr.map((el) => { return el.fee_head }), local_fee_details.map((el) => { return el.fee_head }))} />
                    </th>
                    <th>FEE HEAD</th>
                    <th>AMOUNT</th>
                    <th>EXEMPTION (%)</th>
                </tr>
            </thead>
            <tbody>
                {
                    extra_fee_arr.map((item, index) => {
                        console.log(item);
                        return (
                            <tr className='cursor-pointer' onClick={() => {
                                if (local_fee_details.map((el) => { return el.fee_head }).includes(item.fee_head)) {
                                    remove_extra_fee_ele(item.fee_head);
                                }
                                else {
                                    add_extra_fee(item);
                                }
                            }} style={{ borderBottom: "1px solid #e5e7eb" }}>
                                <td className="w-full flex justify-center items-center" style={{ padding: "6px 0px" }} >
                                    <Checkbox checked={local_fee_details.map((el) => { return el.fee_head }).includes(item.fee_head)} />
                                </td>
                                <td  >
                                    <div className="w-full flex justify-center items-center">{item.fee_header}</div>
                                </td>
                                <td >
                                    <div className="w-full flex justify-center items-center">{item.amount}</div></td>
                                <td >
                                    <div className="w-full flex justify-center items-center">
                                        {item.exemption}
                                    </div>
                                </td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    )
}

export default Extra_Fee_Table