import React from 'react'
import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, Card } from 'components/ui'
import * as Yup from 'yup'
import { Field, Form, Formik } from 'formik'
import { create_pickups_api, get_pickups_api, update_pickups_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { CleanNumText } from 'utilities/remove_special_chars'
import { useDispatch, useSelector } from 'react-redux'
import { setpickupList } from '../store/dataSlice'
const validationSchema = Yup.object().shape({
    location_name: Yup.string().required(' '),
    distance: Yup.number().required(' ')
})


const TransportProfileForm = ({ upd_data, setupd_data }) => {
    const store_data = useSelector((state) => state?.transport?.data);

    const dispatch = useDispatch();

    const get_pickups = () => {
        get_pickups_api()
            .then((res) => {
                dispatch(setpickupList(res?.data));
            })
            .catch((err) => {
                console.log(err);
            });
    };

    const create_pickups = (values) => {
        const old_data = store_data?.pickuplist || []; // Ensure old_data is an array
        create_pickups_api(values).then((res) => {
            OpenNotification('success', 'Pickup location created successfully!!')
            const updated_data = [...old_data, res?.data]; // Wrap res?.data in an array            
            dispatch(setpickupList(updated_data));
        }).catch((err) => {
            console.log(err);
        })
    }

    const update_pickups = (values) => {
        update_pickups_api(values).then((res) => {
            OpenNotification('success', 'Pickup location updated successfully!!')
            get_pickups();
            setupd_data('');
        }).catch((err) => {
            console.log(err);
        })
    }


    return (
        <div>
            <Card>
                <Formik
                    initialValues={(upd_data?.id > 0) ? upd_data : { location_name: '', distance: '' }}
                    validationSchema={validationSchema}
                    onSubmit={(values, { resetForm, setSubmitting }) => {
                        // alert(JSON.stringify(values, null, 2))
                        if (upd_data?.id > 0) {
                            update_pickups(values);
                        }
                        else {
                            create_pickups(values)
                        }
                        setSubmitting(false)
                        resetForm()
                    }}
                >
                    {({ touched, errors, resetForm }) => (
                        <Form style={{ marginTop: "-5px" }}>
                            <FormContainer className='mb-2'>
                                <FormItem
                                    className="whitespace-nowrap"
                                    asterisk
                                    label="Pickup Point"
                                    errorEnd={true}
                                    invalid={errors.location_name && touched.location_name}
                                    errorMessage={errors.location_name}
                                >
                                    <Field size="sm" type="text" autoComplete="off" name="location_name" placeholder="Enter pickup point" component={Input} />
                                </FormItem>
                            </FormContainer>
                            <FormContainer className='mt-3'>
                                <FormItem
                                    className=" m-0 whitespace-nowrap"
                                    style={{ margin: '0px' }}
                                    asterisk
                                    label="Distance (km)"
                                    errorEnd={true}
                                    invalid={errors.distance && touched.distance}
                                    errorMessage={errors.distance}
                                >
                                    <Field name="distance">
                                        {({ field, form }) => (
                                            <Input
                                                size={"sm"}
                                                placeholder="Enter Distance"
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
                            <div className='flex w-full justify-end pt-3 gap-3'>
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
                                <Button type="submit" variant="solid" size={"sm"}>{upd_data?.id > 0 ? 'Update' : 'Save'}</Button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </Card>

        </div>
    )
}
export default TransportProfileForm
