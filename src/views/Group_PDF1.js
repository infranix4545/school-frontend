import React, { useRef } from 'react'
import img_logo from "assets/images/rlblogo.png"
import { useReactToPrint } from 'react-to-print';
import { AiFillPrinter } from 'react-icons/ai';
import Header from './PDF/Header';
import Title from './PDF/Title';
import Footer from './PDF/Footer';
import Content from './PDF/Content';
import './pdf_print.css';

const Group_PDF1 = () => {

    const generatepdf = useReactToPrint({
        content: () => ref_p.current,
        documentTitle: ""
    });
    const ref_p = useRef(null);

    const create_pdf = () => {
        generatepdf()
    }

    const tableCellStyle = {
        border: '1px solid #000',
        padding: '2px',
        paddingRight: "4px",
        color: "#000"
    };

    const tableStyle = {
        border: '1px solid #000',
        borderCollapse: 'collapse',
        width: '100%',
    };

    const thStyle = {
        border: '1px solid #000',
        padding: '2px',
        textAlign: 'left',
        color: "#000"

    };

    const tdStyle = {
        border: '1px solid #000',
        padding: '1px',
        fontSize: "13px",
        paddingLeft: "4px",
        color: "#000"
    };

    return (
        <>
            <p
                style={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "600",
                    width: "60px",
                    position: "fixed",
                    top: "80px",
                    right: "20px",
                    zIndex: 100
                }}
                className='cursor-pointer hover:underline'
                onClick={() => {
                    setTimeout(() => {
                        create_pdf();
                    }, 200);
                }
                }
            >
                Print
                &nbsp;
                <AiFillPrinter />
            </p>
            <div ref={ref_p} style={{ width: "70%", backgroundColor: "#fff", position: "relative" }}>
                <Header img_ml={'5px'} div_pl={'90px'} />
                <Title title={'Fee Reciept'} />
                <Content>
                    <div style={{ color: "#000" }} className='flex justify-between mt-2 mb-2 w-full'>
                        <div className='flex flex-col mt-1'>

                            <table>
                                <tbody>
                                    <tr>
                                        <td className='pl-2 min-w-[40%] text-[13px] '>Receipt No</td>
                                        <td className='text-[13px] font-semibold  pl-2'>:</td>
                                        <td className='text-[13px]    pl-2'>RCT786045</td>
                                    </tr>
                                    <tr>
                                        <td className='pl-2 min-w-[40%] text-[13px]'>Deposit Date</td>
                                        <td className='text-[13px] font-semibold  pl-2'>:</td>
                                        <td className='text-[13px]   pl-2'>27-Oct-2023 </td>
                                    </tr>
                                    <tr>
                                        <td className='pl-2 min-w-[40%] text-[13px]'>Session</td>
                                        <td className='text-[13px] font-semibold  pl-2'>:</td>
                                        <td className='text-[13px]    pl-2'>2023-2024 </td>
                                    </tr>
                                    <tr>
                                        <td className='pl-2 min-w-[40%] text-[13px]'>Installments</td>
                                        <td className='text-[13px] font-semibold  pl-2'>:</td>
                                        <td className='text-[13px]   pl-2'>

                                            <span className='font-extrabold text-[13px] '>2<sup>nd</sup> & 4<sup>th</sup> </span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                        <td className='text-[13px]  pl-2 max-w-[160px]' style={{ wordBreak: 'break-word' }}>
                                            <div className='text-[11px] leading-3'>(Oct, Nov, Dec, Jan)</div>
                                        </td>

                                    </tr>
                                </tbody>
                            </table>


                        </div>

                        <div className='mr-2'>
                            <table>
                                <tbody>
                                    <tr>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='pl-2 w-[80px] text-[13px]'>Reg No</td>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='text-[13px] font-semibold min-w-[160px] pl-2'>ST677777</td>
                                    </tr>
                                    <tr>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='pl-2 w-[80px] text-[13px]'>Name</td>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='text-[13px] font-semibold min-w-[160px] pl-2'>Mitchel Starc </td>
                                    </tr>
                                    <tr>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='pl-2 w-[80px] text-[13px]'>Father</td>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='text-[13px] font-semibold min-w-[160px] pl-2'>Andrew </td>
                                    </tr>
                                    <tr>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='pl-2 w-[80px] text-[13px]'>Class</td>
                                        <td style={{ ...tableCellStyle, paddingLeft: "4px" }} className='text-[13px] font-semibold min-w-[160px] pl-2'>vii - A</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div>
                        <hr style={{ height: "1px", backgroundColor: "#000", opacity: 0.5 }} />
                    </div>
                    <div className='mt-2 px-2'>
                        <table style={tableStyle}>
                            <thead>
                                <tr>
                                    <th style={thStyle} className='text-[14px] text-center w-[5%]'>SrNo</th>
                                    <th style={thStyle} className='text-[14px] min-w-[88%] pl-2'> Particulars</th>
                                    <th style={{ ...thStyle, textAlign: "right", paddingRight: '4px' }} className='text-[14px]  w-[110px] ' > Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style={tdStyle} className='text-center'>1</td>
                                    <td style={tdStyle}>
                                        <div className='flex justify-between'>
                                            <span className=''>
                                                Admission Fee
                                            </span>
                                            <span className='mr-16'>
                                                @20%
                                            </span>
                                        </div>


                                    </td>
                                    <td style={{ ...tdStyle, paddingRight: '4px' }} className='text-right pr-2'>5,000.00</td>
                                </tr>

                                <tr>
                                    <td style={tdStyle} className='text-center'>2</td>
                                    <td style={tdStyle} className='pl-2'>Admission Fee</td>
                                    <td style={{ ...tdStyle, paddingRight: '4px' }} className='text-right pr-2'>5,000.00</td>
                                </tr>
                                <tr>
                                    <td style={tdStyle} className='text-center'>3</td>
                                    <td style={tdStyle} className=''>Admission Fee</td>
                                    <td style={{ ...tdStyle, paddingRight: '4px' }} className='text-right pr-2'>5,000.00</td>
                                </tr>
                                <tr>
                                    <td style={tdStyle} className='text-center'>4</td>
                                    <td style={tdStyle} className='pl-2'>Admission Fee</td>
                                    <td style={{ ...tdStyle, paddingRight: '4px' }} className='text-right pr-2'>5,000.00</td>
                                </tr>
                                <tr>
                                    <td style={tdStyle} className='text-center'>5</td>
                                    <td style={tdStyle} className='pl-2'>Admission Fee</td>
                                    <td style={{ ...tdStyle, paddingRight: '4px' }} className='text-right pr-2'>5,000.00</td>
                                </tr>
                                <tr>
                                    <td style={tdStyle} className='text-center'>6</td>
                                    <td style={tdStyle} className='pl-2'>Admission Fee</td>
                                    <td style={{ ...tdStyle, paddingRight: '4px' }} className='text-right pr-2'>5,000.00</td>
                                </tr>
                                <tr>
                                    <td style={tdStyle} className='text-center'>7</td>
                                    <td style={tdStyle}>
                                        <div className='flex justify-between'>
                                            <span className=''>
                                                Tuition Fee
                                            </span>
                                            <span className='mr-16'>
                                                @25%
                                            </span>
                                        </div>


                                    </td>
                                    <td style={{ ...tdStyle, paddingRight: '4px' }} className='text-right pr-2'>5,000.00</td>
                                </tr>
                            </tbody>
                        </table>



                    </div>



                    <div className='flex justify-between px-2' style={{ alignItems: 'end' }}>
                        <div className='flex align-bottom text-[12px] text-black font-bold '>
                            <p>Counter Signature...</p>
                        </div>

                        <div className='text-right flex justify-end'>
                            <table>
                                <tbody>
                                    <tr>
                                        <td className='text-[14px] font-semibold pr-1 border-b border-l border-r border-black w-[110px]' style={{ padding: "2px", paddingRight: "4px", color: "#000" }}>Total</td>
                                        <td style={{ padding: "2px", paddingRight: "4px", color: "#000" }} className='text-[14px] font-semibold w-[110px] border-b border-l border-r border-black ' >10,800.00</td>
                                    </tr>
                                    <tr>
                                        <td style={tableCellStyle} className='text-[14px] pr-1 '>(-) Rebate</td>
                                        <td style={tableCellStyle} className='text-[14px]  w-[75px] pr-2'>xyz</td>
                                    </tr>
                                    <tr>
                                        <td style={tableCellStyle} className='text-[14px] pr-1'>Balance</td>
                                        <td style={tableCellStyle} className='text-[14px]  w-[75px] pr-2'>xxxx</td>
                                    </tr>
                                    <tr>
                                        <td style={tableCellStyle} className='text-[14px] pr-1'>Exemption</td>
                                        <td style={tableCellStyle} className='text-[14px]  w-[75px] pr-2'>vii</td>
                                    </tr>
                                    <tr>
                                        <td style={tableCellStyle} className='text-[14px] pr-1 font-semibold'>TOTAL PAID</td>
                                        <td style={tableCellStyle} className='text-[14px] font-semibold pr-2'>7,000.00</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Content>
                <Footer />
            </div >
        </>
    )
}

export default Group_PDF1