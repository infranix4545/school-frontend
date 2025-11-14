import { Button, Dialog, Input, Select } from 'components/ui'
import React, { useState } from 'react'

const FeeCancellationDialog = ({ onDialogCancel, onDialogsubmit, loader }) => {
    const [dialogIsOpen, setIsOpen] = useState(false)
    const [reason, setReason] = useState('')
    const [showTextBox, setShowTextBox] = useState(false)




    const onDialogClose = (e) => {
        console.log('Dialog closed', e)
        setIsOpen(false)
        setReason('')
        setShowTextBox(false)
    }

    const onDialogOk = (e) => {
        console.log('Reason submitted:', reason)
        setIsOpen(false)
        setReason('')
        setShowTextBox(false)
    }

    const handleReasonChange = (e) => {
        const inputText = e.target.value
        if (inputText.length <= 100) {
            setReason(inputText)
        }
    }
    const [selectedreason, setselectedreason] = useState()
    const handleOptionChange = (e) => {
        setselectedreason(e)
        setShowTextBox(e.value === 3)
    }
    const options = [
        { value: 1, label: 'Duplicate Payment', },
        { value: 2, label: 'Incorrect Amount', },
        { value: 3, label: 'Other', },
    ]
    return (
        <div>

            {/* <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            > */}
            <h5 className="mb-4">Fee Cancellation - Cancelled by: John Doe</h5>
            <p className="mb-4 text-gray-600">
                Please select the reason for the cancellation.
            </p>

            {/* <select
                    className="w-full mb-4 p-2 border rounded"
                    onChange={handleOptionChange}
                >
                    <option value="Duplicate Payment">Duplicate Payment</option>
                    <option value="Incorrect Amount">Incorrect Amount</option>
                    <option value="Other">Other</option>
                </select> */}
            <Select
                placeholder="Please Select"
                onChange={handleOptionChange}
                options={options}
            ></Select>
            {showTextBox && (
                <div className="mb-4">
                    {/* <textarea
                            className="w-full p-2 border rounded"
                            rows={4}
                            placeholder="Enter reason (10-100 characters)"
                            value={reason}
                            onChange={handleReasonChange}
                        /> */}
                    <Input value={reason}
                        onChange={handleReasonChange} className="mt-4" placeholder="Text area example" textArea />
                    <p className="text-right text-sm text-gray-500">
                        {reason.length}/100
                    </p>
                </div>
            )}

            <div className="text-right mt-6">
                <Button
                    className="ltr:mr-2 rtl:ml-2"
                    variant="plain"
                    onClick={onDialogCancel}
                >
                    Cancel
                </Button>
                <Button
                    variant="solid"
                    loading={loader}
                    onClick={() => {
                        onDialogsubmit(selectedreason, reason)
                    }}
                    disabled={showTextBox && (reason.length < 10 || reason.length > 100)}
                >
                    Confirm
                </Button>
            </div>
            {/* </Dialog> */}
        </div>
    )
}

export default FeeCancellationDialog
