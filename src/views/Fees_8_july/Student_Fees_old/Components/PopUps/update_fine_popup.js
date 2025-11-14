import React, { forwardRef, useState } from 'react'
import { Button, Dialog, FormContainer, FormItem, Select, Input } from 'components/ui'
import { Field, Formik, Form } from 'formik'
import useMediaQuery from '@mui/material/useMediaQuery';
import add_fine_pic from "../../../../../assets/ui/increase money.png"
import { HiX } from 'react-icons/hi';
import OpenNotification from 'utilities/ToastNotification';
import { add_fine_api, update_fine_api } from 'services/SchoolService';

const UpdateFinePopup = (props) => {
    const { student_profile, setpaid_amt, student_fee_details,
        setstudent_fee_details, dialogIsOpen, setIsOpen, openDialog, amount, setamount,rebate
    } = props;

    const matches = useMediaQuery('(max-width:1023px)');


    const onDialogClose = e => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = e => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }

    const update_fine = (values) => {
        const updated_item = {
            amount: values.amount,
            payable_amt: parseInt(values.amount)
        }
        const new_fee_details = student_fee_details.map((el) => {
            if (el.fee_type == 2) {
                return {
                    ...el,
                    ...updated_item
                }
            }
            else {
                return el
            }
        });
        setstudent_fee_details(new_fee_details);
        setpaid_amt(new_fee_details.reduce((x, el) => x + parseInt(el.exemption > 0 ? el.amount - (el.amount * el.exemption / 100) : el.amount), 0) - (rebate || 0));
        OpenNotification('success', 'Successfully updated fine');
        onDialogClose();
    }

    const cancel_fine = () => {
        const new_fee_details = student_fee_details.filter((el) => {
            return el.fee_type != 2
        });
        setstudent_fee_details(new_fee_details);
        setpaid_amt(new_fee_details.reduce((x, el) => x + parseInt(el.exemption > 0 ? el.amount - (el.amount * el.exemption / 100) : el.amount), 0) - (rebate || 0));
        OpenNotification('success', 'Successfully cancelled fine');
        onDialogClose();
    }

    const fine_data = (student_profile && student_profile.length > 0) ? student_profile[0].fine_data : '';
    const max_limit = fine_data ? fine_data.split('~')[2] : ''

    return (
        <>

            <Dialog
                contentClassName="p-0 overflow-hidden"
                closable={false}
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={350}
            >
                <div className='px-4 flex justify-between py-3 bg-slate-50  border-t-4'>
                    <h5 className="">Fine - Late Fee</h5>
                    <h5 className="flex items-center justify-center cursor-pointer">
                        <HiX onClick={onDialogClose} /></h5>
                </div>
                <div className="px-3">

                    <FormContainer className="grid grid-cols-3 lg:grid-cols-3 xl:grid-cols-3  gap-3 mb-0 ">
                        <FormItem
                            className="mx-1 col-span-3  m-0 mt-3 whitespace-nowrap  "
                            // layout={matches ? "vertical" : "horizontal"}
                            // style={!matches ? { alignItems: 'normal' } : {}}
                            asterisk
                            label={"Amount (Max Limit : ₹" + max_limit + ")"}
                        >
                            <Input
                                value={amount}
                                onChange={(e) => {
                                    setamount(e.target.value.replace(/\D/g, ''))
                                }}
                                type="text"
                                autoComplete="off"
                                name="amount"
                                placeholder="Amt." />
                        </FormItem>
                    </FormContainer>
                    <div className="text-right my-3 mr-1 ">
                        <Button className="ltr:mr-2 rtl:ml-2 bg-red-500"
                            size="sm"
                            style={{ color: "#fff", backgroundColor: "red" }}
                            variant="solid"
                            onClick={cancel_fine}>Cancel Fine</Button>
                        <Button size="sm" variant="solid" type="submit" onClick={() => {
                            {
                                if (amount == 0) {
                                    OpenNotification('danger', 'Enter amount!')
                                }
                                else {
                                    update_fine({
                                        amount: amount
                                    });
                                }
                            }
                        }}>UPDATE</Button>
                    </div>
                </div>


            </Dialog>
        </>
    )
}


export default UpdateFinePopup