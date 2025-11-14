import React from "react";
import Header from "../../Header";
import Title from "../../Title";
import Footer from "../../Footer";
import "../../pdf_print.css";
import Content from "../../Content";
import Get_rounded_num from "utilities/GetRoundedNum";

const Estimated_Fee_collection_Print = ({
    estimated_collection,
    ref_p
}) => {
    return (
        <>
            {/* <div style={{ padding: 5, overflow: 'hidden' }}>
               
                <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                    <colgroup>
                        {Array.from({ length: 9 }).map((_, idx) => (
                            <col key={idx} style={{ width: '11.11%' }} />
                        ))}
                    </colgroup>
                    <thead style={{
                        position: 'sticky',
                        top: 0,
                        backgroundColor: 'rgb(249, 250, 252)',
                        zIndex: 2
                    }}>
                        <tr>
                            <th style={{ textAlign: 'left', padding: '8px 10px' }}>Class</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Academic</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Subject</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Transport</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Exempt</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Rebate</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Due</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Received</th>
                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Balance</th>
                        </tr>
                    </thead>
                </table>

                <div style={{ maxHeight: '480px', overflowY: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                        <colgroup>
                            {Array.from({ length: 9 }).map((_, idx) => (
                                <col key={idx} style={{ width: '11.11%' }} />
                            ))}
                        </colgroup>
                        <tbody>
                            {estimated_collection?.map((item, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                    <td style={{ textAlign: 'left', padding: '10px 10px' }}>
                                        {item.class_name} / {item.section_name}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.academic_fee).toLocaleString()}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.subject_fee).toLocaleString()}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.transport_fee).toLocaleString()}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.exempt).toLocaleString()}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.rebate).toLocaleString()}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.total_due).toLocaleString()}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.received).toLocaleString()}
                                    </td>
                                    <td style={{ textAlign: 'right', padding: '10px 10px' }}>
                                        {parseInt(item.outstanding).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>


                <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
                    <colgroup>
                        {Array.from({ length: 9 }).map((_, idx) => (
                            <col key={idx} style={{ width: '11.11%' }} />
                        ))}
                    </colgroup>
                    <tfoot style={{
                        position: 'sticky',
                        bottom: 0,
                        backgroundColor: '#f1f5f9',
                        zIndex: 2
                    }}>
                        <tr style={{ fontWeight: 'bold' }}>
                            <td style={{ textAlign: 'left', padding: '8px 10px' }}>Total</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.academic_fee.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.subject_fee.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.transport_fee.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.exempt.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.rebate.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.total_due.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.received.toLocaleString()}</td>
                            <td style={{ textAlign: 'right', padding: '8px 10px' }}>{totalSum.outstanding.toLocaleString()}</td>
                        </tr>
                    </tfoot>
                </table>
            </div> */}
            <div className="w-full hidden">
                <div
                    ref={ref_p}
                    style={{
                        width: "100%",
                        backgroundColor: "#fff",
                        minHeight: "100vh",
                        position: "relative",
                    }}
                >
                    <div className="print_container" style={{ width: "100%" }}>
                        <Header img_ml={"5px"} div_pl={"90px"} />
                        <table className="print-component" style={{ width: "100%" }}>

                            <thead>
                                <tr>
                                    <th>
                                        <div>
                                            <Title
                                                subtitle={
                                                    <div className="w-full flex justify-center items-center relative">
                                                        <div className="absolute left-4">
                                                            Records ({estimated_collection?.length})
                                                        </div>
                                                        {/* {class_names.length > maxClassesToShow
                                                          ? class_names
                                                            .slice(0, maxClassesToShow)
                                                            .join(", ") + " + more"
                                                          : class_names.join(", ")} */}

                                                    </div>
                                                }
                                                title={"Estimated Fee Collection"}
                                            />
                                        </div>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>
                                        <Content orientation="portrait">
                                            <div className="w-full">
                                                <table style={{ width: "100%", marginTop: "10px" }}>
                                                    <thead>
                                                        <tr style={{
                                                            color: "#000",
                                                            borderTop: "1px dashed  #000",
                                                            borderBottom: "1px dashed #000",
                                                        }}>
                                                            <th style={{ textAlign: 'left', padding: '8px 10px' }}>Class</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Academic</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Subject</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Transport</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Exempt</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Rebate</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Due</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Received</th>
                                                            <th style={{ textAlign: 'right', padding: '8px 10px' }}>Balance</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="border-b text-black">
                                                        {estimated_collection?.map((item, index) => (
                                                            <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                                                <td style={{ textAlign: "left", paddingLeft: "10px" }}>
                                                                    {item.class_name} / {item.section_name}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(Number(item.academic_fee) || 0).toLocaleString()}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(Number(item.subject_fee) || 0).toLocaleString()}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(Number(item.transport_fee) || 0).toLocaleString()}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(Number(item.exempt) || 0).toLocaleString()}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(Number(item.rebate) || 0).toLocaleString()}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(
                                                                        (Number(item?.academic_fee) || 0) +
                                                                        (Number(item?.subject_fee) || 0) +
                                                                        (Number(item?.transport_fee) || 0) -
                                                                        ((Number(item?.exempt) || 0) + (Number(item?.rebate) || 0))
                                                                    ).toLocaleString()}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(Number(item.received) || 0).toLocaleString()}
                                                                </td>
                                                                <td style={{ textAlign: "right" }}>
                                                                    {(
                                                                        (Number(item?.academic_fee) || 0) +
                                                                        (Number(item?.subject_fee) || 0) +
                                                                        (Number(item?.transport_fee) || 0) -
                                                                        ((Number(item?.exempt) || 0) +
                                                                            (Number(item?.rebate) || 0) +
                                                                            (Number(item?.received) || 0))
                                                                    ).toLocaleString()}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>

                                                    {/* Footer row with totals */}
                                                    <tfoot>
                                                        <tr
                                                            style={{
                                                                color: "#000",
                                                                borderTop: "1px dashed  #000",
                                                                borderBottom: "1px dashed #000",
                                                            }}
                                                        >
                                                            <td style={{ textAlign: "left", paddingLeft: "10px" }}>Total</td>

                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce(
                                                                    (sum, i) => sum + (Number(i.academic_fee) || 0),
                                                                    0
                                                                ).toLocaleString()}
                                                            </td>

                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce(
                                                                    (sum, i) => sum + (Number(i.subject_fee) || 0),
                                                                    0
                                                                ).toLocaleString()}
                                                            </td>

                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce(
                                                                    (sum, i) => sum + (Number(i.transport_fee) || 0),
                                                                    0
                                                                ).toLocaleString()}
                                                            </td>

                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce(
                                                                    (sum, i) => sum + (Number(i.exempt) || 0),
                                                                    0
                                                                ).toLocaleString()}
                                                            </td>

                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce(
                                                                    (sum, i) => sum + (Number(i.rebate) || 0),
                                                                    0
                                                                ).toLocaleString()}
                                                            </td>

                                                            {/* ✅ total_due calculated */}
                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce((sum, i) => {
                                                                    const academicFee = Number(i.academic_fee) || 0;
                                                                    const subjectFee = Number(i.subject_fee) || 0;
                                                                    const transportFee = Number(i.transport_fee) || 0;
                                                                    const exempt = Number(i.exempt) || 0;
                                                                    const rebate = Number(i.rebate) || 0;
                                                                    const total_due =
                                                                        academicFee + subjectFee + transportFee - exempt - rebate;
                                                                    return sum + total_due;
                                                                }, 0).toLocaleString()}
                                                            </td>

                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce(
                                                                    (sum, i) => sum + (Number(i.received) || 0),
                                                                    0
                                                                ).toLocaleString()}
                                                            </td>

                                                            {/* ✅ outstanding calculated */}
                                                            <td style={{ textAlign: "right" }}>
                                                                {estimated_collection.reduce((sum, i) => {
                                                                    const academicFee = Number(i.academic_fee) || 0;
                                                                    const subjectFee = Number(i.subject_fee) || 0;
                                                                    const transportFee = Number(i.transport_fee) || 0;
                                                                    const exempt = Number(i.exempt) || 0;
                                                                    const rebate = Number(i.rebate) || 0;
                                                                    const received = Number(i.received) || 0;
                                                                    const total_due =
                                                                        academicFee + subjectFee + transportFee - exempt - rebate;
                                                                    const outstanding = total_due - received;
                                                                    return sum + outstanding;
                                                                }, 0).toLocaleString()}
                                                            </td>
                                                        </tr>
                                                    </tfoot>

                                                </table>

                                            </div>
                                        </Content>

                                    </td>
                                </tr>
                            </tbody>
                            <div className="table-footer">
                                <Footer top={true} />
                            </div>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Estimated_Fee_collection_Print;