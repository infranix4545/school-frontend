import React, { useEffect, useRef, useState } from 'react'
import Header from '../../Header';
import Title from '../../Title';
import Footer from '../../Footer';
import '../../pdf_print.css';
import Content from '../../Content';

const Class_wise_full_test_report_comp = ({ ref_p, class_name, section_name, subject_name, marks_arr }) => {

    return (
        <>
            <div className='w-full hidden'>
                <div ref={ref_p} style={{ width: "100%", backgroundColor: "#fff", minHeight: "100vh", position: "relative" }}>

                    <div className='print_container' style={{ width: "100%" }}>
                        <Header img_ml={'5px'} div_pl={'90px'} />
                        <table className="print-component" style={{ width: "100%" }}>
                            <thead>
                                <tr>
                                    <th>
                                        <div>
                                            <Title
                                                subtitle={
                                                    <div className='w-full flex justify-center items-center relative'>
                                                        <div className='absolute left-4'>Records ({marks_arr?.td?.length})</div>
                                                        {class_name + ' / ' + section_name + ' - ' + subject_name}
                                                    </div>
                                                }
                                                title={'Classwise Test'} />
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <Content orientation='portrait'>
                                            <div className='w-full'>
                                                <table style={{ width: "100%" }}>
                                                    <thead>
                                                        <tr style={{ color: "#000", borderTop: "1px dashed  #000", borderBottom: "1px dashed #000" }}>
                                                            {
                                                                marks_arr?.th?.length > 0 &&
                                                                marks_arr?.th?.map((el) => {
                                                                    return (
                                                                        <th style={el == 'Name' ? { textAlign: "start", paddingLeft: "10px", fontSize: "10px" } : { textAlign: "end", paddingRight: "10px", fontSize: "10px" }}>{el}</th>
                                                                    )
                                                                })
                                                            }
                                                        </tr>
                                                    </thead>
                                                    <tbody className='border-b'>
                                                        {
                                                            marks_arr?.td?.length > 0 &&
                                                            marks_arr?.td?.map((el, index) => {
                                                                return (
                                                                    <tr style={{ color: "#000" }}>
                                                                        <td
                                                                            style={{ textAlign: "end", paddingRight: "10px" }}>
                                                                            {index + 1}
                                                                        </td>
                                                                        {
                                                                            el.map((li, id) => {
                                                                                return (
                                                                                    <td
                                                                                        className='text-[8px]'
                                                                                        style={id == 2 ? { textAlign: "start", paddingLeft: "10px", fontSize: "10px" } : { textAlign: "end", paddingRight: "10px", fontSize: "10px" }}>
                                                                                        {li}
                                                                                    </td>
                                                                                )
                                                                            })
                                                                        }
                                                                    </tr>
                                                                )
                                                            })
                                                        }
                                                    </tbody>
                                                </table>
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
                    </div>

                </div >
            </div>
        </>
    )
}

export default Class_wise_full_test_report_comp

