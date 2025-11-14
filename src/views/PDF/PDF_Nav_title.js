import { Button, Dialog } from 'components/ui'
import React, { useState } from 'react'
import { Trans } from 'react-i18next'
import Class_wise_fees from './Components/Class_wise_fees';
import Daily_fee_collection from './Components/Daily_fee_collection';
import Balance_fee_report from './Components/Balance_fee_report';
import Fee_collection_chart from './Components/Fee_collection_chart';
import Student_marks_summary from './Components/Student_marks_summary';
import Class_test_report from './Components/Class_test_report';
import Exam_marks_report from './Components/Exam_marks_report';
import Class_wise_full_exam_report from './Components/Class_wise_full_exam_report';
import Class_wise_full_test_report from './Components/Class_wise_test_report';
import Defaulter_list_report from './Components/Defaulter_list';
import Fee_transaction_rct from './Components/Fee_transaction_rct';
import St_transport_report from './Components/St_transport_report';
import St_subject_report from './Components/St_subject_report';

const PDF_Nav_title = ({ subNav }) => {
    return (
        <>
            {
                subNav?.id == 'class-wise-fees' &&
                <Class_wise_fees subNav={subNav} />
            }
            {/*{
                subNav?.id == 'daily-fee-collection' &&
                <Daily_fee_collection subNav={subNav} />
            }*/}
            {
                subNav?.id == 'fee-collection-chart' &&
                <Fee_collection_chart subNav={subNav} />
            }
            {
                subNav?.id == 'studnet-marks-summary' &&
                <Student_marks_summary subNav={subNav} />
            }
            {
                subNav?.id == 'class-test-report' &&
                <Class_test_report subNav={subNav} />
            }
            {
                subNav?.id == 'exam-marks-report' &&
                <Exam_marks_report subNav={subNav} />
            }
            {
                subNav?.id == 'class-wise-full-exam-report' &&
                <Class_wise_full_exam_report subNav={subNav} />
            }
            {
                subNav?.id == 'class-wise-test-report' &&
                <Class_wise_full_test_report subNav={subNav} />
            }
            {
                subNav?.id == 'fee-defaulters-report' &&
                <Defaulter_list_report subNav={subNav} />
            }
            {
                subNav?.id == 'fee-transaction-rct' &&
                <Fee_transaction_rct subNav={subNav} />
            }
            {
                subNav?.id == 'st-transport-report' &&
                <St_transport_report subNav={subNav} />
            }
            {
                subNav?.id == 'st-subject-report' &&
                <St_subject_report subNav={subNav} />
            }
        </>
    )
}

export default PDF_Nav_title