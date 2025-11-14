
import React from 'react'
import FeeReportHead from './feeReportHead'
import FeeReportTable from './feeReportTable'

const Fee_Report = () => {
    return (
        <div>
            <div >
                <FeeReportHead />
            </div>
            <div>
                <FeeReportTable />
            </div>
        </div>
    )
}

export default Fee_Report