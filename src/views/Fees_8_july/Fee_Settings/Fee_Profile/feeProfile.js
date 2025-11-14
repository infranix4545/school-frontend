import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, Card } from 'components/ui'
import { Field, Form, Formik } from 'formik';
import React, { forwardRef, useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { create_feeprofile, get_fee_headers_api, update_fee_profile_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';
import * as Yup from "yup";

const FeeProfile = (props, ref) => {
    const { initialData, update_data, setupdate_data, profile_arr, setprofile_arr, get_fee_profile } = props;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"]

    const [month_arr, setmonth_arr] = useState([]);
    const [class_id, setclass_id] = useState(0);
    const [amt, setamt] = useState(0);
    const [fee_head, setfee_head] = useState('');
    const [student_type, setstudent_type] = useState(0)
    const [header_arr, setheader_arr] = useState([]);
    const [new_months, setnew_months] = useState([])

    const changeMonth = (month) => {
        if (month_arr.includes(month)) {
            setmonth_arr(month_arr.filter((item, index) => { return index != month_arr.indexOf(month) }));
        }
        else {
            setmonth_arr([...month_arr, month]);
        }
        if (new_months.includes(month)) {
            setnew_months(new_months.filter((item, index) => { return index != new_months.indexOf(month) }));
        }
        else if (!month_arr.includes(month)) {
            setnew_months([...new_months, month]);
        }
    }

    const class_data = useSelector((state) => state.base.class_data.classes)

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    })
    // console.log({class_data,class_options});

    const create_fee_profile_func = (values) => {
        create_feeprofile(values).then((res) => {
            console.log(res);
            const fee_p_resp = res.data.fee_p_response;
            const resp_data = {
                ...fee_p_resp,
                fee_header: {
                    fee_header: values.fee_head_name
                },
                m_fee_months: res.data.fee_months_response
            };
            console.log({
                resp_data, arr: [
                    resp_data,
                    ...profile_arr
                ]
            })
            setprofile_arr([
                resp_data,
                ...profile_arr
            ])
            OpenNotification('success', 'Fee profile created successfully');
        }).catch((err) => {
            console.error(err);
        })
    }


    const validationSchema = Yup.object().shape({
        class_id: Yup.number().required(' '),
        fee_head: Yup.number().required(' '),
        amount: Yup.number().required(' '),
        student_type: Yup.string().required('Required')
    })

    const get_headers = (id) => {
        get_fee_headers_api({
            class_id: id
        }).then((res) => {
            setheader_arr(res.data.map((item) => {
                return {
                    label: item.fee_header,
                    value: item.id
                }
            }));
        }).catch((err) => {
            console.log(err);
        })
    };

    useEffect(() => {
        if (update_data?.id) {
            get_headers(update_data.class_id);
            setmonth_arr(update_data.m_fee_months.map((item) => {
                return item.month
            }));
        }
    }, []);

    return (
        <Card bodyStyle={{
            padding: "5px 15px"
        }}>
            <Formik
                initialValues={update_data?.id ? update_data : initialData}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                    if (month_arr.length > 0) {
                        if (update_data?.id) {
                            const delete_months = update_data.m_fee_months.filter((item) => {
                                return !month_arr.includes(item.month)
                            });
                            update_fee_profile_api({
                                new_months,
                                delete_months: delete_months.length ? delete_months.map((item) => {
                                    return item.id
                                }) : [],
                                ...values
                            }).then((res) => {
                                OpenNotification('success', 'Fee profile updated successfully');
                                get_fee_profile();
                                setupdate_data('');
                            }).catch((err) => {
                                console.log(err);
                            })
                        }
                        else {
                            create_fee_profile_func({
                                month_arr,
                                ...values
                            })
                        }
                    }
                    else {
                        OpenNotification('danger', 'Please select atleast 1 month!!');
                    }
                }}
            >
                {({ values, touched, errors, isSubmitting }) => (
                    <Form>
                        <div className='flex justify-between gap-5'>
                            <div className='flex-auto mt-2'>
                                <FormContainer className="" >
                                    <FormItem
                                        invalid={errors.class_id && touched.class_id}
                                        errorMessage={errors.class_id}
                                        label="Class"
                                    >
                                        <Field name="class_id">
                                            {({ field, form }) => (
                                                <Select
                                                    field={field}
                                                    form={form}
                                                    size={"sm"}
                                                    options={class_options}
                                                    value={field.value ? class_options.filter((item) => { return item.value == field.value }) : ''}
                                                    onChange={(e) => {
                                                        form.setFieldValue(field.name, e.value)
                                                        setclass_id(e.value);
                                                        get_headers(e.value);
                                                    }}
                                                />
                                            )}
                                        </Field>
                                    </FormItem>
                                </FormContainer>
                                <FormContainer>
                                    <FormItem
                                        invalid={errors.fee_head && touched.fee_head}
                                        errorMessage={errors.fee_head}
                                        label="Fee Head"
                                    >
                                        <Field
                                            name="fee_head"
                                        >
                                            {({ field, form }) => (
                                                <Select
                                                    field={field}
                                                    form={form}
                                                    size={"sm"}
                                                    options={header_arr}
                                                    isDisabled={header_arr.length == 0}
                                                    value={field.value ? header_arr.filter((item) => { return item.value == field.value }) : ''}
                                                    onChange={(e) => {
                                                        form.setFieldValue(field.name, e.value);
                                                        values.fee_head_name = e.label;
                                                        setclass_id(e.value);
                                                    }}
                                                />
                                            )}
                                        </Field>
                                    </FormItem>
                                </FormContainer>
                                <FormContainer>
                                    <FormItem

                                        asterisk
                                        invalid={errors.amount && touched.amount}
                                        errorMessage={errors.amount}
                                        label="Amount"
                                    >
                                        <Field
                                            type="number"
                                            size="sm"
                                            autoComplete="off"
                                            placeholder="Enter Amount"
                                            name="amount"
                                            component={Input}
                                        />
                                    </FormItem>
                                </FormContainer>
                                <FormContainer>
                                    <FormItem
                                        className="whitespace-nowrap "

                                        asterisk
                                        invalid={errors.student_type && touched.student_type}
                                        errorMessage={errors.student_type}
                                        label="Student"
                                    >
                                        <Field name="student_type">
                                            {({ field, form }) => (
                                                <Radio.Group value={field.value}
                                                    className=" md:py-0 flex-wrap xl:flex-nowrap  "
                                                    style={{ height: '100%', width: '100%' }}
                                                    onChange={(e) => {
                                                        form.setFieldValue(field.name, e)
                                                    }}
                                                >
                                                    <Radio value={1} className="py-1">New</Radio>
                                                    <Radio value={2} className="py-1">Old</Radio>
                                                    <Radio value={0} className="py-1">Both</Radio>
                                                </Radio.Group>
                                            )}
                                        </Field>
                                    </FormItem>
                                </FormContainer>
                            </div>
                            <div>
                                <div className=' flex  items-center pl-4  mt-2 ' >
                                    <Checkbox value="Month" className="m-0 p-0 "
                                        style={{ width: '17px', height: '17px', }}
                                        checked={month_arr.length == months.length}
                                        onClick={() => {
                                            if (month_arr.length == months.length) {
                                                setmonth_arr([]);
                                            } else {
                                                if (update_data?.id) {
                                                    setnew_months(months.filter((item) => {
                                                        return !update_data.m_fee_months.map((ele) => { return ele.month }).includes(item)
                                                    }))
                                                }
                                                setmonth_arr(months);
                                            }
                                        }} ></Checkbox>
                                    <p className='m-0 pl-2' style={{ fontWeight: '600', fontSize: '15px' }}>Month</p>
                                </div>
                                <div style={{ width: "150px", marginTop: "6px" }}
                                    className="gap-y-0 border px-2">
                                    <div className="pt-1 px-2" style={{ fontSize: '15px' }} >
                                        {
                                            months.map((item) => {
                                                return (
                                                    <Checkbox
                                                        className="items-center"
                                                        value={item}
                                                        style={{ width: '17px', height: '17px', }}
                                                        onChange={() => changeMonth(item)}
                                                        checked={month_arr.includes(item)}
                                                    >
                                                        <span style={{ fontSize: "13px" }}>
                                                            {item}
                                                        </span>
                                                    </Checkbox>
                                                )
                                            })
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='w-full flex justify-end pb-3'>
                            <Button
                                variant="solid"
                                size={"sm"}
                                type="submit"
                            // onClick={create_fee_profile_func}
                            >Save</Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </Card>
    )
}

FeeProfile.defaultProps = {
    initialData: {
        class_id: '',
        fee_head: '',
        amount: '',
        fee_head_name: '',
        student_type: 0
    }
}

export default FeeProfile