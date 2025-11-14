

import { Select, Table, Button } from 'components/ui'
import { HiOutlinePrinter, HiPencilAlt, HiPrinter, HiTrash } from 'react-icons/hi'
import React from 'react'
const { Tr, Th, Td, THead, TBody, TFoot } = Table
const FeeReportTable = () => {
    return (
        <div className=''>

            <div className=' mt-2 border' style={{ overflowX: 'auto' }} >
                <Table className="">
                    <THead >
                        <Tr >
                            <Th style={{ textAlign: "center" }}>Month</Th>
                            <Th style={{ textAlign: "center" }} >Tuition</Th>
                            <Th style={{ textAlign: "center" }} >Admission</Th>
                            <Th style={{ textAlign: "center" }}>Computer</Th>
                            <Th style={{ textAlign: "center" }} > Lab</Th>
                            <Th style={{ textAlign: "center" }} >Science</Th>
                            <Th style={{ textAlign: "center" }} >Total</Th>
                            <Th style={{ textAlign: "center" }} ></Th>
                        </Tr>
                    </THead>
                    <TBody >
                        <Tr>
                            <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>Jan</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>3000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>6000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2500</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2300</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>16000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                <div style={{ fontSize: '20px', cursor: 'pointer' }}><HiOutlinePrinter /></div>
                            </Td>


                        </Tr>

                        <Tr>
                            <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>Feb</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>200</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>3030</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>6600</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2300</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2600</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>12000</Td>

                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                <div style={{ fontSize: '20px', cursor: 'pointer' }}><HiOutlinePrinter /></div>
                            </Td>
                        </Tr>

                        <Tr>
                            <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>Mar</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>9000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>300</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>66300</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2501</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>238</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>11000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                <div style={{ fontSize: '20px', cursor: 'pointer' }}><HiOutlinePrinter /></div>
                            </Td>

                        </Tr>

                        <Tr>
                            <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>Apr</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2030</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>600</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>6090</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2590</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2360</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>16060</Td>

                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                <div style={{ fontSize: '20px', cursor: 'pointer' }}><HiOutlinePrinter /></div>
                            </Td>
                        </Tr>

                        <Tr>
                            <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>May</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2600</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>3090</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>6030</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2500</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2390</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>16800</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                <div style={{ fontSize: '20px', cursor: 'pointer' }}><HiOutlinePrinter /></div>
                            </Td>

                        </Tr>
                        <Tr>
                            <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>Jun</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2600</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>3000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>6030</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2500</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2390</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>16600</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                <div style={{ fontSize: '20px' }}><HiOutlinePrinter /></div>
                            </Td>

                        </Tr>
                        <Tr>
                            <Td style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>Jul</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2630</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>380</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>630</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>200</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2360</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>30000</Td>
                            <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                <div style={{ fontSize: '20px', cursor: 'pointer' }}><HiOutlinePrinter /></div>
                            </Td>

                        </Tr>



                    </TBody>

                    <TFoot>
                        {/* <TFootRows label="Subtotal" value={summary.subTotal} />
                        <TFootRows label="Delivery fee" value={summary.deliveryFees} />
                        <TFootRows label="Tax(6%)" value={summary.tax} /> */}
                        <Tr>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '10px 0px', textAlign: "center" }}>Total</Td>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2600</Td>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '0px', textAlign: "center" }}>3090</Td>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '0px', textAlign: "center" }}>6030</Td>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2500</Td>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '0px', textAlign: "center" }}>2390</Td>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '0px', textAlign: "center" }}>16800</Td>
                            <Td className="font-semibold text-base" style={{ margin: '0px', padding: '0px', textAlign: " center" }}>
                                <div style={{ fontSize: '20px', fontWeight: 'bold', cursor: 'pointer' }}><HiPrinter /></div>
                            </Td>
                        </Tr>
                    </TFoot>
                </Table>
            </div>
        </div >
    )
}
export default FeeReportTable