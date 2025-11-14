


import React from 'react'
import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, Card } from 'components/ui'
import * as Yup from 'yup'
import { Field, Form, Formik } from 'formik'

const validationSchema = Yup.object().shape({

    transportType: Yup.string().required(' Required'),
    location_Area: Yup.string().required(' Required'),
    vehicleRegistrationNo: Yup.string().min(3, 'Too Short!').required(' Required'),
    driver: Yup.string(),
    conductor: Yup.string(),
    gpsId: Yup.string()
})

const options = [
    { value: 'Khurram nagar Lucknow 226010', label: 'Khurram nagar Lucknow 226010' },
    { value: 'Integral University Lucknow 226026 ', label: 'Integral University Lucknow 226026' },
]
const TransportRoutForm = () => {
    return (
        <Card bodyClass="p-2 m-0 " className="  w-full rounded-none border-0   mt-5">
            <Formik
                initialValues={{ transportType: '', location_Area: '', vehicleRegistrationNo: '', driver: '', conductor: '', gpsId: '' }}
                validationSchema={validationSchema}
                onSubmit={(values, { resetForm, setSubmitting }) => {
                    setTimeout(() => {
                        alert(JSON.stringify(values, null, 2))
                        setSubmitting(false)
                        resetForm()
                    }, 400)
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
                                        invalid={errors.transportType && touched.transportType}
                                        errorMessage={errors.transportType}

                                    >
                                        {/* <Field size="sm" autoComplete="off" name="transportType" component={Select} /> */}

                                        <Field size={"sm"} name="transportType">
                                            {({ field, form }) => (
                                                <Select
                                                    size={"sm"}
                                                    field={field}
                                                    form={form}
                                                    options={options}
                                                // value={options.filter(option => option.value === values.select)}
                                                // onChange={option => form.setFieldValue(field.name, option.value)}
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
                                        label="RoundTrip Charge  "
                                        invalid={errors.gpsId && touched.gpsId}
                                        errorMessage={errors.gpsId}
                                        errorEnd={true}


                                    >
                                        <Field size="sm" type="text" autoComplete="off" name="gpsId" placeholder="Enter charge" component={Input} />

                                    </FormItem>
                                    <FormItem
                                        className=" m-0 whitespace-nowrap w-full"
                                        style={{ margin: '0px' }}
                                        asterisk
                                        label="OneWay Charge "
                                        invalid={errors.gpsId && touched.gpsId}
                                        errorMessage={errors.gpsId}
                                        errorEnd={true}


                                    >
                                        <Field size="sm" type="text" autoComplete="off" name="gpsId" placeholder="enter charge" component={Input} />

                                    </FormItem>
                                </FormContainer>
                            </div>
                        </div>

                        <div className='my-2 flex justify-end  '>
                            <Button size="sm" variant="solid">Add</Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </Card>
    )
}
export default TransportRoutForm