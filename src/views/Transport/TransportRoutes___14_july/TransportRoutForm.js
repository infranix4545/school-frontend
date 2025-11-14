


import React, { useEffect, useState } from 'react'
import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, Card } from 'components/ui'
import * as Yup from 'yup'
import { Field, Form, Formik } from 'formik'
import { create_routes_api, create_transports_api, get_pickups_api, get_routes_api, update_routes_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { CleanNumText } from 'utilities/remove_special_chars'
import { useDispatch, useSelector } from 'react-redux'
import { setrouteslist } from '../store/dataSlice'

const validationSchema = Yup.object().shape({
    pickup_id: Yup.string().required(' '),
    one_way_fare: Yup.number().required(' '),
    two_way_fare: Yup.number().required(' ')
})

const options = [
    { value: 'Khurram nagar Lucknow 226010', label: 'Khurram nagar Lucknow 226010' },
    { value: 'Integral University Lucknow 226026 ', label: 'Integral University Lucknow 226026' },
]



const TransportRoutForm = ({ vehicle_num, setvehicle_num, upd_data, setupd_data, assign_pickup }) => {

    const [pickup_list, setpickup_list] = useState([]);
    const [pickup_id, setpickup_id] = useState('')
    const dispatch = useDispatch()
    const get_routes = () => {
        get_routes_api()
            .then((res) => {
                dispatch(setrouteslist(res?.data))
            })
            .catch((err) => {
                console.log(err);
            });
    };
    const create_route = (values) => {
        create_routes_api(
            {
                vehicle_id: vehicle_num,
                ...values
            }).then((res) => {
                console.log(res);
                OpenNotification('success', 'Route created successfully!!')
                get_routes();
                setvehicle_num(0);
                // settransport_type('');
                // setpickup_list(res.)
            }).catch((err) => {
                console.log(err);
            })
    }

    const update_route = (values) => {
        update_routes_api(values).then((res) => {

            OpenNotification('success', 'Route updated successfully!!')
            get_routes();
            setupd_data('');
            // setvehicle_num(0)
            // setpickup_list(res.)
        }).catch((err) => {
            console.log(err);
        })
    }

    const store_data = useSelector(state => state?.transport?.data)


    const get_pickups = () => {
        // get_pickups_api().then((res) => {
        //     console.log(res.data);
        const assignedPickupIds = assign_pickup?.map(ap => ap?.pickup_id) || [];

        setpickup_list(
            store_data?.pickuplist
                ?.map(item => ({
                    label: `${item?.location_name} (${item?.distance} kms)`,
                    value: item?.id
                }))
                ?.filter(item => !assignedPickupIds.includes(item?.value))
        );

        // }).catch((err) => {
        //     console.log(err);
        // })
    }

    useEffect(get_pickups, [assign_pickup]);

    return (
        <Card bodyClass="p-2 m-0 " className="  w-full pt-1 px-1  mt-5">
            <Formik
                initialValues={upd_data?.id > 0 ? {
                    id: upd_data.id,
                    pickup_id: upd_data.pickup_id,
                    one_way_fare: upd_data.one_way_fare,
                    two_way_fare: upd_data.two_way_fare,
                } : { pickup_id: '', one_way_fare: '', two_way_fare: '' }}
                validationSchema={validationSchema}
                // onSubmit={(values, { resetForm, setSubmitting }) => {
                //     if (vehicle_num == '') {
                //         OpenNotification('danger', 'Select vehicle number first!')
                //     }
                //     else {
                //         if (upd_data?.id > 0) {
                //             update_route(values);
                //         }
                //         else {
                //             create_route(values);
                //         }
                //         setSubmitting(false);
                //         resetForm();
                //     }
                // }}
                onSubmit={(values, { resetForm, setSubmitting }) => {
                    if (vehicle_num == '') {
                        OpenNotification('danger', 'Select vehicle number first!');
                    } else {
                        if (upd_data?.id > 0) {
                            // Detect changes
                            let changedFlags = {
                                one_way_fare_changed: false,
                                two_way_fare_changed: false
                            };

                            if (values.one_way_fare !== upd_data.one_way_fare) {
                                changedFlags.one_way_fare_changed = true;
                            }
                            if (values.two_way_fare !== upd_data.two_way_fare) {
                                changedFlags.two_way_fare_changed = true;
                            }

                            // Pass flags to API
                            console.log(changedFlags);
                            
                            // update_route({
                            //     ...values,
                            //     ...changedFlags
                            // });
                        } else {
                            create_route(values);
                        }

                        setSubmitting(false);
                        resetForm();
                    }
                }}

            >
                {({ touched, errors, resetForm }) => (
                    <Form>
                        <div className='grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-1 xl:gap-0 lg:gap-0 gap-5'>
                            <div className='col-span-1 '>
                                <FormContainer className=''>
                                    <FormItem
                                        className=" m-0 whitespace-nowrap"
                                        style={{ margin: '0px' }}
                                        asterisk
                                        label="PickUp Point"
                                        errorEnd={true}
                                        invalid={errors.pickup_id && touched.pickup_id}
                                        errorMessage={errors.pickup_id}
                                    >
                                        <Field size={"sm"} name="pickup_id">
                                            {({ field, form }) => (
                                                <Select
                                                    size={"sm"}
                                                    options={pickup_list}
                                                    isDisabled={pickup_list.length == 0}
                                                    value={pickup_list.filter((item) => { return item.value == field.value })}
                                                    onChange={(e) => {
                                                        form.setFieldValue(field.name, e.value);
                                                    }}
                                                />
                                            )}
                                        </Field>
                                    </FormItem>
                                </FormContainer>
                            </div>
                            <div className='col-span-1'>
                                <FormContainer className='mt-5 flex gap-5'>
                                    <FormItem
                                        className=" m-0 whitespace-nowrap w-full"
                                        style={{ margin: '0px' }}
                                        asterisk
                                        label="RoundTrip(₹)"
                                        invalid={errors.two_way_fare && touched.two_way_fare}
                                        errorMessage={errors.two_way_fare}
                                        errorEnd={true}
                                    >
                                        <Field name="two_way_fare">
                                            {({ field, form }) => (
                                                <Input
                                                    size={"sm"}
                                                    placeholder="enter charge"
                                                    field={field}
                                                    form={form}
                                                    value={field.value}
                                                    onChange={(e) => {
                                                        form.setFieldValue(field.name, CleanNumText(e.target.value));
                                                    }}
                                                />
                                            )}
                                        </Field>
                                    </FormItem>
                                    <FormItem
                                        className=" m-0 whitespace-nowrap w-full"
                                        style={{ margin: '0px' }}
                                        asterisk
                                        label="OneWay(₹)"
                                        invalid={errors.one_way_fare && touched.one_way_fare}
                                        errorMessage={errors.one_way_fare}
                                        errorEnd={true}
                                    >
                                        <Field name="one_way_fare">
                                            {({ field, form }) => (
                                                <Input
                                                    size={"sm"}
                                                    placeholder="enter charge"
                                                    field={field}
                                                    form={form}
                                                    value={field.value}
                                                    onChange={(e) => {
                                                        form.setFieldValue(field.name, CleanNumText(e.target.value));
                                                    }}
                                                />
                                            )}
                                        </Field>
                                    </FormItem>
                                </FormContainer>
                            </div>
                        </div>

                        <div className='my-2 flex justify-end gap-3 '>
                            {upd_data?.id > 0 &&
                                <div
                                    style={{
                                        backgroundColor: "red",
                                        height: "35px",
                                        width: "70px",
                                        cursor: "pointer",
                                        borderRadius: "6px",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        color: "#fff",
                                        fontWeight: '600'
                                    }}
                                    onClick={() => {
                                        setupd_data({});
                                    }}
                                    type="submit" variant="solid" color="red-600" size={"sm"}>
                                    Reset
                                </div>
                            }
                            <Button size="sm" variant="solid">{upd_data?.id > 0 ? 'Update' : 'Save'}</Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </Card>
    )
}
export default TransportRoutForm