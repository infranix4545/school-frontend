import React from 'react'

import Header from '../../Header';
import Title from '../../Title';
import Footer from '../../Footer';
import '../../pdf_print.css';
import Content from '../../Content';
import { FormatDateToDDMMYYYY } from 'utilities/Formate_date';
import { Get_rounded_num_inr } from 'utilities/GetRoundedNum';

const St_subject_report_comp = ({ ref_p, class_names, section_names, start_date, end_date, classes, fee_arr }) => {

    return (
        <>
            <div className='w-full hidden'>
                <div ref={ref_p} style={{ width: "100%", backgroundColor: "#fff", minHeight: "100vh", position: "relative" }}>
                    <Header img_ml={'5px'} div_pl={'90px'} />
                    <table className="print-component" style={{ width: "100%" }}>
                        <thead>
                            <tr>
                                <th>
                                    <div>
                                        <Title
                                            subtitle={
                                                <div className='w-full flex justify-center items-center relative'>
                                                    <div className='absolute left-4'>Records ({fee_arr.length})</div>
                                                    {'From ' + FormatDateToDDMMYYYY(start_date) + " to " + FormatDateToDDMMYYYY(end_date)}
                                                </div>
                                            }
                                            title={'Subject Choice'} border_b_null={true} />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <Content>
                                        <div className='w-full'>
                                            <table style={{ width: "100%" }}>
                                                <thead>
                                                    <tr style={{ color: "#000", borderTop: "1px dashed  #000", borderBottom: "1px dashed #000" }}>
                                                        <th className='pl-3' style={{ textAlign: "start" }}>#</th>

                                                        <th className='pl-3' style={{ textAlign: "start" }}>RegNo</th>
                                                        <th className='pl-3' style={{ textAlign: "start" }}>Name</th>
                                                        <th style={{ textAlign: "center" }}>Class</th>
                                                        <th className='pl-3' style={{ textAlign: "start" }}>Subject</th>
                                                        <th className='pr-3' style={{ textAlign: "end" }}>Amount</th>
                                                    </tr>
                                                </thead>
                                                <tbody className='border-b'>
                                                    {
                                                        fee_arr.length > 0 &&
                                                        fee_arr.map((li, index) => {
                                                            return (
                                                                <tr style={{ color: "#000" }}>
                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{index + 1}</td>
                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{li.regno}</td>
                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{li.name}</td>
                                                                    <td style={{ textAlign: "center" }}>{li.class_name}</td>
                                                                    <td className='pl-3' style={{ textAlign: "start" }}>{li.subject_name}</td>
                                                                    <td className='pr-3' style={{ textAlign: "end" }}>{Get_rounded_num_inr(li.amount)}</td>
                                                                </tr>
                                                            )
                                                        })
                                                    }
                                                </tbody>
                                            </table>
                                            <div className='w-full flex justify-between items-center border-y py-1 text-black px-2'>
                                                <b className="text-lg">Total</b>
                                                <b>
                                                    {
                                                        parseFloat(fee_arr.reduce((x, y) => x + parseInt(y.amount), 0)).toFixed(2)
                                                    }
                                                </b>
                                            </div>
                                        </div>
                                    </Content>
                                </td>
                            </tr>
                        </tbody>
                        <tfoot className="table-footer" style={{ border: "none" }}>
                            <tr style={{ border: "none" }}>
                                <td style={{ border: "none" }}>
                                    <Footer />
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div >
            </div>
        </>
    )
}

export default St_subject_report_comp