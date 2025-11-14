import React, { useEffect, useState } from 'react'
import { get_fee_headers_api } from 'services/SchoolService';
import { get_month } from 'utilities/GetMonths';

const Fee_chart_table = ({ fee_structure,header_arr }) => {


    // const [header_arr, setheader_arr] = useState([])

    // const get_headers = () => {
    //     get_fee_headers_api({
    //         no_extra: true
    //     }).then((res) => {
    //         // console.log(res.data);
    //         setheader_arr(res.data)
    //     }).catch((err) => {
    //         console.log(err);
    //     })
    // };

    // useEffect(get_headers, []);

    return (
        <div className='w-full'>
            <table className='w-full'>
                <thead className='border-b'>
                    <th style={{
                        fontWeight: "600",
                        padding: "6px 0px",
                        backgroundColor: "rgb(249 250 251/var(--tw-bg-opacity))",
                        color: "rgb(107 114 128/var(--tw-text-opacity))"
                    }}>Months</th>
                    {

                        header_arr.length > 0 &&
                        header_arr.map((el) => {
                            return (
                                <th style={{
                                    // width:"200px",
                                    fontWeight: "600",
                                    padding: "6px 0px",
                                    backgroundColor: "rgb(249 250 251/var(--tw-bg-opacity))",
                                    color: "rgb(107 114 128/var(--tw-text-opacity))",
                                    textAlign:"end"
                                }}>{el.fee_header}</th>
                            )
                        })
                    }
                    <th style={{
                        fontWeight: "600",
                        padding: "6px 10px 6px 0px",
                        backgroundColor: "rgb(249 250 251/var(--tw-bg-opacity))",
                        color: "rgb(107 114 128/var(--tw-text-opacity))",
                        textAlign:"end"
                    }}>Total</th>
                </thead>
                <tbody>
                    {
                        fee_structure.length > 0 &&
                        fee_structure.map((el) => {
                            return (
                                <tr className='border-b'>

                                    <td style={{ textAlign: "center", padding: "5px 0px" }}>
                                        {get_month(el.month)}
                                    </td>
                                    {
                                        header_arr.length > 0 &&
                                        header_arr.map((li, index) => {
                                            return (
                                                <td id={"li" + index} style={{ textAlign: "end", padding: "5px 0px" }}>
                                                    {el[li.fee_header.toLowerCase()] || '-'}
                                                </td>
                                            )
                                        })
                                    }
                                    <td style={{ textAlign: "end", padding: "5px 10px 5px 0px" }}
                                    >
                                        {
                                            header_arr.length > 0 &&
                                            header_arr.map((li) => {
                                                return el[li.fee_header.toLowerCase()] || 0
                                            }).reduce((x, y) => x + y, 0)
                                        }
                                    </td>
                                </tr>
                            )
                        })
                    }
                    <tr className='bg-slate-100'>

                        <td style={{ textAlign: "center", padding: "5px 0px", fontWeight: "700" }}>
                            Total
                        </td>
                        {
                            header_arr.length > 0 &&
                            header_arr.map((li) => {
                                return (
                                    <td style={{ textAlign: "end", padding: "5px 0px", fontWeight: "700" }}>
                                        {
                                            fee_structure.length > 0 &&
                                            fee_structure.map((el) => {
                                                return el[li.fee_header.toLowerCase()] || 0
                                            }).reduce((x, y) => x + y, 0)
                                        }
                                    </td>
                                )
                            })
                        }
                        <td style={{ textAlign: "end", padding: "5px 10px 5px 0px", fontWeight: "700" }}>
                            {"₹" +(
                                header_arr.length > 0 &&
                                header_arr.map((li) => {
                                    return (
                                        fee_structure.length > 0 &&
                                        fee_structure.map((el) => {
                                            return el[li.fee_header.toLowerCase()] || 0
                                        }).reduce((x, y) => x + y, 0)
                                    )
                                }).reduce((x, y) => x + y, 0))
                            }
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default Fee_chart_table