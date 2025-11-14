import { FormContainer, Button, FormItem, Input, Select, Radio, } from 'components/ui'
import { Field, Form, Formik } from 'formik'
import React, { useState } from 'react'
import { create_subject_api, update_subject_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import { CleanNumText } from 'utilities/remove_special_chars';

const AddSubjectForm = ({ class_id, onDialogOk, table_elem, row_data, get_subjects }) => {

    const Options = [
        { value: true, label: 'Yes' },
        { value: false, label: 'No' },
    ];

    const [paid, setpaid] = useState(table_elem ? row_data.is_paid : false);
    const [subject_name, setsubject_name] = useState(table_elem ? row_data.subject : '');
    const [price, setprice] = useState(table_elem ? row_data.price : 0);
    const [subject_code, setsubject_code] = useState(table_elem ? row_data.subject_code : '');

    const create_subject = () => {
        create_subject_api({
            class_id: class_id,
            subject: subject_name,
            subject_code: subject_code,
            is_paid: paid,
            price: price
        }).then((res) => {
            console.log(res);
            if (res.data.status == 1) {
                OpenNotification('success', 'Subject created successfully');
                get_subjects(class_id);
                onDialogOk();
            }
            else {
                OpenNotification('danger', 'Some error occured');
            }
        }).catch((err) => {
            console.error(err);
        })
    }

    const update_subject = () => {
        update_subject_api({
            subject: subject_name,
            subject_code: subject_code,
            is_paid: paid,
            price: price,
            id: row_data.id
        }).then((res) => {
            console.log(res);
            if (res.data.status == 1) {
                OpenNotification('success', 'Subject updated successfully');
                get_subjects(class_id);
                onDialogOk();
            }
            else {
                OpenNotification('danger', 'Some error occured');
            }
        }).catch((err) => {
            console.error(err);
        })
    }


    return (
        <div>

            <Formik >
                <Form>
                    <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 lg:gap-5 gap-0">
                        <FormItem
                            className=" py-0"
                            label="Subject"
                        >
                            <Input
                                type="text"
                                autoComplete="off"
                                size="sm"
                                placeholder="Subject Name"
                                value={subject_name}
                                onChange={(e) => {
                                    setsubject_name(e.target.value);
                                }}
                            />

                        </FormItem>
                        <FormItem
                            className="  py-0"
                            label="Subject Code"
                        >

                            <Input
                                type="text"
                                autoComplete="off"
                                size="sm"
                                placeholder="Subject Code"
                                value={subject_code}
                                onChange={(e) => {
                                    setsubject_code(e.target.value)
                                }}
                            />

                        </FormItem>

                    </FormContainer>
                    <FormContainer className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 lg:gap-5 gap-0">
                        <FormItem
                            className="  py-0"
                            label="Paid"
                        >
                            <Select
                                size="sm"
                                options={Options}
                                onChange={(e) => {
                                    setprice(0);
                                    setpaid(e.value);
                                }}
                                value={paid ? Options.filter(paid_id => paid_id.value == paid) : paid == false && Options?.filter((item)=> item?.value == false)}

                            />
                        </FormItem>

                        <FormItem
                            className=" py-0"
                            label="Amount"
                        >
                            <Input
                                prefix="Rs" suffix=".00"
                                type="text"
                                autoComplete="off"
                                size="sm"
                                disabled={!paid}
                                placeholder="Amount"
                                value={price}
                                onChange={(e) => {
                                    setprice(CleanNumText(e.target.value));
                                }}
                            />
                        </FormItem>
                    </FormContainer>
                </Form>
            </Formik>
            <div className="text-right mt-6">
                <Button variant="solid" onClick={() => {
                    if (subject_name != '') {
                        if (row_data?.id) {
                            update_subject()
                        }
                        else {
                            create_subject()
                        }
                    }
                    else{
                        OpenNotification('danger','Enter subject name!');
                    }
                }}>
                    Save
                </Button>
            </div>
        </div>
    )
}

export default AddSubjectForm