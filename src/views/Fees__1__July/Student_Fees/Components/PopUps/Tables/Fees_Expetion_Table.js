import { Table } from 'components/ui'
import React from 'react'
const { Tr, Th, Td, THead, TBody } = Table

const Fees_Expetion_Table = ({ exemption_arr }) => {
    return (
        <div className='w-full   mt-6 border' style={{ height: '337px', overflowY: 'auto' }}>
            <Table className="">
                <THead >
                    <Tr >
                        <Th style={{ textAlign: "center" }}>#</Th>
                        <Th style={{ textAlign: "center" }} > Fee Head</Th>
                        <Th style={{ textAlign: "end" }} >Amount</Th>
                        <Th style={{ textAlign: "center" }} > Exemption</Th>
                        <Th style={{ textAlign: "end" }} >Payable amount</Th>
                    </Tr>
                </THead>
                <TBody >
                    {
                        exemption_arr.length > 0 &&
                        exemption_arr.map((item, index) => {
                            const exemption = item.exemption;
                            const fee_header = item.fee_header.fee_header;
                            const total_fees = item.fee_header.m_fees[0].amount;
                            const payable_fees = total_fees - (total_fees * exemption / 100);

                            return (
                                <Tr className="border-b" key={index} style={{ cursor: 'pointer',borderBottom:"1px solid #e5e7eb" }}>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>{index + 1}</Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>{fee_header}</Td>
                                    <Td style={{ margin: '0px', padding: '10px 25px 10px 0px', textAlign: "end" }}>{"₹"+total_fees}</Td>
                                    <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>{exemption +"%"}</Td>
                                    <Td style={{ margin: '0px', padding: '10px 25px 10px 0px', textAlign: "end" }}>{"₹"+payable_fees}</Td>
                                </Tr>
                            )
                        })
                    }
                </TBody>
            </Table>


        </div>
    )
}

export default Fees_Expetion_Table