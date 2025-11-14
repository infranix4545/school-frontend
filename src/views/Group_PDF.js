import React, { useRef, useState } from 'react'
import img_logo from "assets/images/rlblogo.png"
import { useReactToPrint } from 'react-to-print';
import { AiFillPrinter } from 'react-icons/ai';
import Header from './PDF/Header';
import Title from './PDF/Title';
import Footer from './PDF/Footer';
import './pdf_print.css';
import Content from './PDF/Content';

const Group_PDF = () => {
    const [print_flag, setprint_flag] = useState(false);
    const generatepdf = useReactToPrint({
        documentTitle: "",
        // onBeforePrint: () => {
        //     setprint_flag(true);
        // },
        onAfterPrint: () => {
            setprint_flag(false);
        },
        content: () => ref_p.current,
    });
    const ref_p = useRef(null);

    const create_pdf = () => {
        setprint_flag(true);
        setTimeout(() => {
            generatepdf();
        }, 200);
    };

    const table_div =
        <div className='w-full mt-4'>
            <div className='w-full flex justify-between items-center px-3' style={{ color: "#000" }}>
                <span style={{ fontSize: "16px", fontWeight: "600" }}>
                    <span style={{ fontSize: "12px" }}>CLASS</span>: 2nd
                </span>
                <span style={{ fontSize: "14px", fontWeight: "600" }}>
                    11800.00
                </span>
            </div>
            <table style={{ width: "100%" }}>
                <thead>
                    <tr style={{ color: "#000", borderTop: "1px dashed #000", borderBottom: "1px dashed #000" }}>
                        <th className='pl-3' style={{ textAlign: "start" }}>RegNo</th>
                        <th style={{ textAlign: "center" }}>Name</th>
                        <th style={{ textAlign: "center" }}>Father</th>
                        <th style={{ textAlign: "center" }}>Class</th>
                        <th className='pr-3' style={{ textAlign: "end" }}>Amount</th>
                    </tr>
                </thead>
                <tbody className='border-b'>
                    <tr style={{ color: "#000" }}>
                        <td className='pl-3' style={{ textAlign: "start" }}>ST001</td>
                        <td style={{ textAlign: "center" }}>Atul Yadav</td>
                        <td style={{ textAlign: "center" }}>Alok Singh Yadav</td>
                        <td style={{ textAlign: "center" }}>12th / A</td>
                        <td className='pr-3' style={{ textAlign: "end" }}>3550.00</td>
                    </tr>
                    <tr style={{ color: "#000" }}>
                        <td className='pl-3' style={{ textAlign: "start" }}>ST001</td>
                        <td style={{ textAlign: "center" }}>Atul Yadav</td>
                        <td style={{ textAlign: "center" }}>Alok Singh Yadav</td>
                        <td style={{ textAlign: "center" }}>12th / A</td>
                        <td className='pr-3' style={{ textAlign: "end" }}>3550.00</td>
                    </tr>
                </tbody>
            </table>
        </div>;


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
            <div ref={ref_p} style={{ width: "100%", minHeight: "100vh", backgroundColor: "#fff", position: "relative" }}>
                <Header print_flag={print_flag} />
                <Title title={'Class-wise Fee Collection'} subtitle={'On dated 11-10-2023 to 20-10-2023'} />
                <Content>
                    <div className='w-full py-2 px-2'>
                        <div className='w-full'>
                            <div className='w-full flex justify-between items-center px-3' style={{ color: "#000" }}>
                                <span style={{ fontSize: "16px", fontWeight: "600" }}>
                                    <span style={{ fontSize: "12px" }}>CLASS</span>: 1st
                                </span>
                                <span style={{ fontSize: "14px", fontWeight: "600" }}>
                                    11800.00
                                </span>
                            </div>
                            <table style={{ width: "100%" }}>
                                <thead>
                                    <tr style={{ color: "#000", borderTop: "1px dashed  #000", borderBottom: "1px dashed #000" }}>
                                        <th className='pl-3' style={{ textAlign: "start" }}>RegNo</th>
                                        <th style={{ textAlign: "center" }}>Name</th>
                                        <th style={{ textAlign: "center" }}>Father</th>
                                        <th style={{ textAlign: "center" }}>Class</th>
                                        <th className='pr-3' style={{ textAlign: "end" }}>Amount</th>
                                    </tr>
                                </thead>
                                <tbody className='border-b'>
                                    <tr style={{ color: "#000" }}>
                                        <td className='pl-3' style={{ textAlign: "start" }}>ST001</td>
                                        <td style={{ textAlign: "center" }}>Atul Yadav</td>
                                        <td style={{ textAlign: "center" }}>Alok Singh Yadav</td>
                                        <td style={{ textAlign: "center" }}>12th / A</td>
                                        <td className='pr-3' style={{ textAlign: "end" }}>3550.00</td>
                                    </tr>
                                    <tr style={{ color: "#000" }}>
                                        <td className='pl-3' style={{ textAlign: "start" }}>ST001</td>
                                        <td style={{ textAlign: "center" }}>Atul Yadav</td>
                                        <td style={{ textAlign: "center" }}>Alok Singh Yadav</td>
                                        <td style={{ textAlign: "center" }}>12th / A</td>
                                        <td className='pr-3' style={{ textAlign: "end" }}>3550.00</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        {table_div}
                        <div className='w-full flex justify-end items-center px-3 mt-2 pb-2 border-b' style={{ color: "#000" }}>
                            <span style={{ fontSize: "16px", fontWeight: "600" }}>
                                TOTAL :
                            </span>
                            &nbsp;
                            <span style={{ fontSize: "16px", fontWeight: "600" }}>
                                11800.00
                            </span>
                        </div>
                    </div>
                </Content>
                <Footer />
            </div >
        </>
    )
}

export default Group_PDF