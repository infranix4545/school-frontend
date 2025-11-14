// import { Dropdown, Table, Tooltip } from 'components/ui'
// import React, { useState } from 'react'
// import Get_rounded_num from 'utilities/GetRoundedNum';
// import { getCovertedDate } from 'utilities/Getdate';
// import Fee_reciept from 'views/PDF/Components/Fee_reciept';
// const { Tr, Th, Td, THead, TBody } = Table

// const Fee_history_table = ({ data, student_profile }) => {

//     const [fee_data, setfee_data] = useState([]);
//     const [row_data, setrow_data] = useState({});

//     // console.log(student_profile);
//     const fee_balance = student_profile?.fee_balance;
//     // console.log("===>", data);
//     function sortByIdDesc(data) {
//         return data.sort((a, b) => b.id - a.id);
//     }
//     return (
//         <>
//             <div
//                 className='w-full border'
//                 style={{ height: '420px', marginTop: "10px", overflowY: 'auto', paddingBottom: '50px' }} // Added paddingBottom
//             >
//                 <Table className="">
//                     <THead>
//                         <Tr>
//                             <Th style={{ textAlign: "center", width: "10px" }}>#</Th>
//                             <Th style={{ textAlign: "center", width: "130px" }}>RCT No.</Th>
//                             <Th style={{ textAlign: "center" }}>Date</Th>
//                             <Th style={{ textAlign: "center", width: "110px" }}>Amount</Th>
//                             <Th style={{ textAlign: "center", maxWidth: "80px" }}>Balance</Th>
//                             <Th style={{ textAlign: "center", width: "185px" }}>Months</Th>
//                         </Tr>
//                     </THead>
//                     {
//                         sortByIdDesc(data).map((row, index) => {
//                             const months = row?.installment_months?.sort();
//                             const isCancelled = row.cancel_status === 1;
//                             return (
//                                 <TBody style={{
//                                     textDecoration: isCancelled ? 'line-through' : 'none', // Apply strike-through for cancelled rows
//                                     color: isCancelled ? 'gray' : 'inherit' // Optional: Change text color for better visibility
//                                 }}>
//                                     <Fee_reciept
//                                         setrow_data={setrow_data}
//                                         row_data={row_data}
//                                         row={row}
//                                         student_profile={student_profile}
//                                         fee_data={fee_data}
//                                         setfee_data={setfee_data}
//                                     >
//                                         <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
//                                             {index + 1}
//                                         </Td>
//                                         <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
//                                             {row.rct_id}
//                                         </Td>
//                                         <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
//                                             {getCovertedDate(row.txn_date)}
//                                         </Td>
//                                         <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>
//                                             <p style={{ textAlign: "end", paddingRight: "25px" }}>
//                                                 {"₹" + Get_rounded_num(row.paid_amt, 2)}
//                                             </p>
//                                         </Td>
//                                         <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "start" }}>
//                                             <p style={{ textAlign: "end", paddingRight: "45px" }}>
//                                                 {"₹" + Get_rounded_num(row.balance, 2)}
//                                             </p>
//                                         </Td>
//                                         <Td style={{
//                                             margin: '0px',
//                                             fontSize: "12px",
//                                             padding: '10px 0px',
//                                             textAlign: "center",
//                                         }}>
//                                             <div style={{ width: "235px", wordWrap: "break-word" }}>
//                                                 {
//                                                     months && Array.isArray(months) && months.length > 0 ? (
//                                                         months.reduce((acc, el, index) => {
//                                                             const formattedMonth = el
//                                                                 ? Intl.DateTimeFormat('en', { month: 'short' }).format(new Date(el))
//                                                                 : ''; // Handle undefined or invalid dates
//                                                             if (index % 6 === 0) acc.push([]); // Start a new line after every 5 months
//                                                             acc[acc.length - 1].push(formattedMonth);
//                                                             return acc;
//                                                         }, []).map((line, lineIndex) => (
//                                                             <div key={lineIndex}>
//                                                                 {line.join(', ')}
//                                                             </div>
//                                                         ))
//                                                     ) : (
//                                                         <span>Fee Balance Fee</span> // Display "Fee Balance Fee" when months are not available
//                                                     )
//                                                 }
//                                             </div>
//                                         </Td>

//                                     </Fee_reciept>
//                                 </TBody>
//                             );
//                         })
//                     }
//                 </Table>
//             </div>
//             <div
//                 style={{
//                     height: "40px",
//                     width: "100%",
//                     backgroundColor: "#dcdcdc",
//                     position: "absolute",
//                     bottom: "0px",
//                     display: "flex",
//                     alignItems: "center"
//                 }}
//             >
//                 <div style={{ width: "100%", position: "relative", display: "flex", alignItems: "center" }}>
//                     <p className="ml-5">
//                         <span style={{ fontWeight: "bold" }}>Total </span>&nbsp;
//                     </p>
//                     <span
//                         style={{ fontWeight: "bold", position: "absolute", left: "43%" }}
//                     >
//                         {
//                             "₹"
//                             +
//                             Get_rounded_num(data.reduce((x, el) => x + el.paid_amt, 0), 2)
//                         }
//                     </span>
//                     <span style={{ fontWeight: "bold", position: "absolute", left: "62%" }}>
//                         {"₹" + Get_rounded_num(fee_balance, 2)}
//                     </span>&nbsp;
//                 </div>
//             </div>

//         </>
//     )
// }

// export default Fee_history_table



import { useMediaQuery } from '@mui/material';
import { Dropdown, Table, Tooltip } from 'components/ui'
import React, { useState } from 'react'
import Get_rounded_num from 'utilities/GetRoundedNum';
import { getCovertedDate } from 'utilities/Getdate';
import Fee_reciept from 'views/PDF/Components/Fee_reciept';
const { Tr, Th, Td, THead, TBody } = Table

const Fee_history_table = ({ data, student_profile }) => {

    const [fee_data, setfee_data] = useState([]);
    const [row_data, setrow_data] = useState({});

    // console.log(student_profile);
    const fee_balance = student_profile?.fee_balance;
    // console.log("===>", data);
    function sortByIdDesc(data) {
        return data.sort((a, b) => b.id - a.id);
    }
    const uiMatches = useMediaQuery("(min-width:1152px)");
    return (
        <>
            <div
                className='w-full border'
                style={{ height: '380px', marginTop: "10px", overflowY: 'auto', paddingBottom: '50px' }} // Added paddingBottom
            >
                <table className="w-full">
                    <thead>
                        <tr className={`h-[35px] ${uiMatches ? "" : "text-[13px]"}`}>
                            <th className='pl-2 border-b text-left'>#</th>
                            <th className='pl-2 border-b text-left'>RCT#</th>
                            <th className='pl-2 border-b text-left'>Date</th>
                            <th className='pl-2 border-b text-right'>Amount</th>
                            <th className='pl-2 border-b text-right'>Balance</th>
                            <th className='pl-2 border-b text-center'>Months</th>
                        </tr>
                    </thead>
                    {
                        sortByIdDesc(data).map((row, index) => {
                            const months = row?.installment_months?.sort();
                            const isCancelled = row.cancel_status === 1;
                            return (
                                <tbody
                                    className={`h-[35px] ${uiMatches ? "" : "text-[12px]"}`}
                                    style={{
                                        textDecoration: isCancelled ? 'line-through' : 'none', // Apply strike-through for cancelled rows
                                        color: isCancelled ? 'gray' : 'inherit' // Optional: Change text color for better visibility
                                    }}>
                                    <Fee_reciept
                                        setrow_data={setrow_data}
                                        row_data={row_data}
                                        row={row}
                                        student_profile={student_profile}
                                        fee_data={fee_data}
                                        setfee_data={setfee_data}
                                    >
                                        <td className='pl-2 text-left h-[40px] border-b' >
                                            {index + 1}
                                        </td>
                                        <td className='pl-2 border-b text-left' >
                                            {row.rct_id}
                                        </td>
                                        <td className='pl-2 border-b text-left'>
                                            {getCovertedDate(row.txn_date)}
                                        </td>
                                        <td className='pl-2 border-b text-right'>
                                            <p >
                                                {"₹" + Get_rounded_num(row.paid_amt, 2)}
                                            </p>
                                        </td>
                                        <td className='pl-2 border-b text-right' >
                                            <p >
                                                {"₹" + Get_rounded_num(row.balance, 2)}
                                            </p>
                                        </td>
                                        <td className='pl-2 border-b text-center'
                                        >
                                            <div
                                            >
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
                                        </td>
                                    </Fee_reciept>
                                </tbody>
                            );
                        })
                    }
                </table>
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
                        style={{ fontWeight: "bold", position: "absolute", left: "43%" }}
                    >
                        {
                            "₹"
                            +
                            Get_rounded_num(data?.filter((item) => item?.cancel_status != 1).reduce((x, el) => x + parseInt(el.paid_amt), 0), 2)
                        }
                    </span>
                    <span style={{ fontWeight: "bold", position: "absolute", left: "62%" }}>
                        {"₹" + Get_rounded_num(fee_balance, 2)}
                    </span>&nbsp;
                </div>
            </div>

        </>
    )
}

export default Fee_history_table