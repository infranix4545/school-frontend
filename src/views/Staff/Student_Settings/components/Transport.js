import React, { useEffect, useState } from 'react'
import { FormContainer, FormItem, Tabs, Select, Card, Button, Input } from 'components/ui'
import { Radio } from 'components/ui'
import { Form, Formik, Field } from 'formik'
// import { Input } from 'postcss'
import { create_st_transport_api, get_st_tranport_data, upd_st_transport_api } from 'services/SchoolService'
import * as Yup from 'yup';
import OpenNotification from 'utilities/ToastNotification'

const Transport = ({ reg_no, st_transport_data, setst_transport_data, get_pickups,
    st_vehicle_data, setst_vehicle_data, get_transports, student_details, selected_transport,
    st_pickup_arr, setst_pickup_arr, setselected_transport, promotion_id
}) => {
    const [value, setValue] = useState('Banana');
    const [exemption, setexemption] = useState(selected_transport?.id ? selected_transport?.exemption : 0);

    useEffect(() => {
        setexemption(selected_transport?.exemption);
    }, [selected_transport])

    const onChange = val => {
        setValue(val)
    }
    const options = [
        { value: 'foo', label: 'Foo' },
        { value: 'bar', label: 'Bar' },
    ]

    const way_options = [
        { value: 1, label: 'One Way' },
        { value: 2, label: 'Two Way' }
    ]

    console.log(selected_transport);
    // const pick_up_options = []

    const initialData = {
        vehicle_type: 1,
        pickup_point: '',
        location_name: '',
        vehicle: '',
        way: 1,
        route_id: '',
        charge: 0,
        exemption: 0,
        promotion_id
        // promotion_id:0
    }

    const initialData_1 = {
        id: selected_transport?.id,
        vehicle_type: selected_transport?.id ? selected_transport?.routes_table?.transports_table.transport_type : 1,
        pickup_point: selected_transport?.id ? selected_transport?.routes_table?.pickup_id : '',
        location_name: selected_transport?.id ? selected_transport?.location_name : '',
        vehicle: selected_transport?.id ? selected_transport?.routes_table?.vehicle_id : '',
        way: selected_transport?.id ? selected_transport?.trip_type : 1,
        route_id: selected_transport?.id ? selected_transport?.route_id : '',
        charge: selected_transport?.id ? selected_transport?.charge : '',
        exemption: selected_transport?.id ? selected_transport?.exemption : '',
        one_way_fare: selected_transport?.routes_table?.one_way_fare || 0,
        two_way_fare: selected_transport?.routes_table?.two_way_fare || 0,
        promotion_id
        // promotion_id:0
    }

    const validationSchema = Yup.object().shape({
        pickup_point: Yup.string().required(' '),
        vehicle: Yup.string().required(' ')
    })

    const create_student_transport = (values) => {
        create_st_transport_api({
            ...values,
            trip_type: values.way,
            exemption: parseInt(exemption),
            promotion_id
        }).then((res) => {
            console.log(res);
            if (res.data.status == 1) {
                setselected_transport({
                    charge: values.charge,
                    location_name: values.location_name,
                    exemption
                })
                OpenNotification('success', 'Student transport created successfully!')
            }
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
        })
    }

    const update_student_transport = (values) => {
        upd_st_transport_api({
            ...values,
            trip_type: values.way,
            exemption: parseInt(exemption)
        }).then((res) => {
            console.log(res);
            if (res.data.status == 1) {
                setselected_transport({
                    charge: values.charge,
                    location_name: values.location_name,
                    exemption
                })
                OpenNotification('success', 'Student transport update successfully!')
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured!')
        })
    }

    return (
        <div>
            <Formik
                initialValues={selected_transport?.id ? initialData_1 : initialData}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values);
                    if (selected_transport?.id > 0) {
                        update_student_transport(values);
                    }
                    else if (student_details.length > 0) {
                        create_student_transport(values);
                    }
                    else {
                        OpenNotification('danger', 'Enter registration no of the student')
                    }
                }}
                validationSchema={validationSchema}
            >
                {({ values, touched, errors, resetForm }) => (
                    <Form>
                        <FormContainer >
                            <FormItem
                                label=""
                                style={{ margin: "0px", padding: "0px" }}
                                className="m-0 p-0 my-2"
                            >
                                <Field name="vehicle_type">
                                    {({ field, form }) => (
                                        <Radio.Group
                                            value={field.value}
                                            onChange={(val) => {
                                                form.setFieldValue(
                                                    field.name,
                                                    val
                                                );
                                                values.pickup_point = '';
                                                values.charge = '';
                                                values.vehicle = '';
                                                get_pickups(val);
                                            }
                                            }
                                        >
                                            <Radio value={2}>Bus</Radio>
                                            <Radio value={1}>Rickshaw</Radio>
                                            <Radio value={3}>Van</Radio>

                                        </Radio.Group>
                                    )}
                                </Field>
                            </FormItem>

                            <FormItem
                                label=""
                                style={{ margin: "0px", padding: "0px", width: "60%" }}
                                invalid={errors.pickup_point && touched.pickup_point}
                                errorMessage={errors.pickup_point}
                                className="m-0 p-0 my-2"
                            >
                                <Field
                                    size="sm"
                                    name="pickup_point"

                                >
                                    {({ field, form }) => (
                                        <Select
                                            field={field}
                                            form={form}
                                            size="sm"
                                            placeholder="Select pickup point.."
                                            options={st_pickup_arr}
                                            value={st_pickup_arr.length > 0 && st_pickup_arr.filter((el) => { return el.value == field.value })}
                                            onChange={(e) => {
                                                form.setFieldValue(
                                                    field.name,
                                                    e.value
                                                );
                                                // console.log(values.vehicle_type, e);
                                                values.charge = '';
                                                values.vehicle = '';
                                                values.location_name = e.label;
                                                get_transports(values.vehicle_type, e.value);
                                            }}
                                        />
                                    )}
                                </Field>
                            </FormItem>
                        </FormContainer>

                        <FormContainer className="flex gap-5">
                            <FormItem
                                label=""
                                className="flex-1"
                                invalid={errors.vehicle && touched.vehicle}
                                errorMessage={errors.vehicle}
                            >
                                <Field name="vehicle">
                                    {({ field, form }) => (
                                        <Select
                                            placeholder="Select vehicle.."
                                            field={field}
                                            form={form}
                                            options={st_vehicle_data}
                                            value={st_vehicle_data.length > 0 && st_vehicle_data.filter((el) => { return el.value == field.value })}
                                            onChange={(e) => {
                                                form.setFieldValue(
                                                    field.name,
                                                    e.value
                                                );
                                                // console.log(values.pickup_point);
                                                values.route_id = e.route_id
                                                values.charge = e.one_way_fare;
                                                values.one_way_fare = e.one_way_fare;
                                                values.two_way_fare = e.two_way_fare;

                                            }}
                                            size="sm"
                                        />
                                    )}
                                </Field>
                            </FormItem>

                            <FormItem
                                label=""
                                className="flex-1"
                            >
                                <Field name="way">
                                    {({ field, form }) => (
                                        <Select
                                            field={field}
                                            form={form}
                                            options={way_options}
                                            isDisabled={values.vehicle == '' || values.vehicle == 0}
                                            size="sm"
                                            placeholder="Way"
                                            value={way_options.filter((el) => { return el.value == field.value })}
                                            onChange={(e) => {
                                                form.setFieldValue(
                                                    field.name,
                                                    e.value
                                                );


                                                if (e.value == 1) {
                                                    values.charge = values.one_way_fare
                                                }
                                                else {
                                                    values.charge = values.two_way_fare
                                                }
                                                console.log({ e, values });
                                            }}
                                        />
                                    )}
                                </Field>
                            </FormItem>
                        </FormContainer>
                        <div>
                            <Card bodyClass="p-0 m-0 flex flex-col justify-between w-full h-full relative" className=" w-full rounded-none border-0 ">
                                <div>
                                    <p className='flex items-center'>
                                        <span className='w-[130px] m-1 font-semibold inline-block flex justify-between items-center'>
                                            <span>Pickup point</span>
                                            <span>:</span>
                                        </span>
                                        <span className="ml-2">
                                            {st_pickup_arr.filter((el) => { return el.value == values.pickup_point })[0]?.label}
                                        </span>
                                    </p>
                                    <div className='flex items-center relative'>
                                        <span className='w-[130px] m-1 font-semibold inline-block flex justify-between items-center'>
                                            <span>Charge</span>
                                            <span>:</span>
                                        </span>
                                        <span className='ml-2'>
                                            {
                                                "₹" + values.charge
                                            }
                                        </span>
                                    </div>
                                    <div className='flex items-center relative'>
                                        <span className='w-[130px] m-1 font-semibold inline-block flex justify-between items-center'>
                                            <span>Exemption (in %)</span>
                                            <span>:</span>
                                        </span>
                                        <Input
                                            className="w-28 ml-2"
                                            size="sm"
                                            type="number" autoComplete="off" name="exemption"
                                            value={exemption}
                                            onChange={(e) => {
                                                setexemption(e.target.value);
                                            }}
                                            placeholder="Exemption %" />
                                    </div>
                                </div>
                            </Card>
                            <div className=" mx-2 mb-2 flex flex-row-reverse ">
                                <Button className="cursor-pointer" size="sm" type="submit" variant="solid">
                                    {selected_transport?.id ? 'Update' : 'Save'}
                                </Button>
                            </div>
                        </div>
                    </Form>
                )}
            </Formik>
        </div >
    )
}

export default Transport