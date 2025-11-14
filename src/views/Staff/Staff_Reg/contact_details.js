import React, { useState } from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Select, Avatar, Upload, Radio, Table } from 'components/ui'
import { HiOutlinePlus, HiMinus } from 'react-icons/hi'
import useMediaQuery from '@mui/material/useMediaQuery';
import { Field, Form, Formik } from 'formik'
import { formLabelStyle } from './style';
import { board_data, state_city } from './Select_data';

export default function Contact_details(props) {
    const { errors, touched, values } = props;
    const matches = useMediaQuery('(max-width:1023px)');

    const states = Object.keys(state_city).map((item) => {
        return { label: item, value: item }
    });

    const get_cities = (state) => {
        const cities = Object.entries(state_city)?.filter((item) => {
            if (state) {
                return item[0] == state
            }
            else {
                return item;
            }
        })[0][1]?.map((item) => {
            return { label: item, value: item }
        })
        return cities;
    }


    const [permanent_data, setpermanent_data] = useState({
        address: '',
        city: '',
        state: '',
        phone: '',
        email: ''
    });

    const {
        address, city, state, phone, email
    } = permanent_data;

    const erase_temp_data = () => {
        setpermanent_data({
            address: '',
            city: '',
            state: '',
            phone: '',
            email: ''
        })
    }

    return (
        <div className=''>
            <FormContainer className="grid grid-cols-2 gap-5   mb-0">
                <FormContainer className=" w-full box-border col-span-2 xl:lg:col-span-1"  >
                    <fieldset className='mb-4' style={{
                        border: "1px solid #D8D8D8", position: "relative",
                        backgroundColor: "#fff", padding: "10px 20px 0px 20px",
                        borderRadius: "5px"
                    }}>
                        <legend style={{ backgroundColor: "#fff", padding: "2px 6px", borderRadius: "4px", border: "1px solid #D8D8D8" }}>
                            <span>Local Address</span>
                        </legend>
                        <FormContainer className="grid grid-cols-2 gap-3 ">
                            <FormItem
                                className="mx-1"
                                asterisk
                                layout={"vertical"}
                                label="Local phone"
                                invalid={errors.local_phone && touched.local_phone}
                                errorMessage={errors.local_phone}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="local_phone" >
                                    {({ field, form }) => (
                                        <Input
                                            type="text"
                                            autoComplete="off"
                                            placeholder="Local phone"
                                            maxLength="10"
                                            value={field.value}
                                            field={field}
                                            form={form}
                                            onChange={(e) => {
                                                form.setFieldValue(field.name,
                                                    parseInt(e.target.value.replace(/\D/g, "")) || '')
                                            }}
                                        />
                                    )}
                                </Field>
                            </FormItem>
                            <FormItem
                                layout={"vertical"}
                                label="Local email"
                                invalid={errors.local_email && touched.local_email}
                                errorMessage={errors.local_email}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="local_email" type={'text'} placeholder="local email" component={Input} />
                            </FormItem>
                        </FormContainer>
                        <div style={{ width: "100%", marginTop: "-15px" }}></div>
                        <FormItem
                            className="mx-1 whitespace-nowrap "
                            layout={"vertical"}
                            invalid={errors.local_address && touched.local_address}
                            errorMessage={errors.local_address}
                            style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                            errorFontSize="13px"
                            asterisk
                            label="Address"
                        >
                            <Field name="local_address">
                                {({ field, form }) => {
                                    return (
                                        <Input placeholder="local address" form={form} field={field} value={field.value} textArea
                                            onChange={(e) => {
                                                form.setFieldValue(field.name, e.target.value)
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                        <div style={{ width: "100%", marginTop: "-15px" }}></div>
                        <FormContainer className="grid grid-cols-2 gap-3">
                            <FormItem
                                className="mx-1"
                                asterisk
                                layout={"vertical"}
                                label="State"
                                invalid={errors.state && touched.state}
                                errorMessage={errors.state}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field
                                    name="local_state" >
                                    {({ field, form }) => {
                                        return (
                                            <Select
                                                field={field}
                                                form={form}
                                                menuPlacement="top"
                                                className="mb-2" placeholder="Select" options={states}
                                                value={field.value ? states.filter((item) => { return item.value == field.value })[0] : ''}
                                                onChange={(e) => {
                                                    form.setFieldValue(field.name, e.value)
                                                }} />
                                        )
                                    }}
                                </Field>
                            </FormItem>
                            <FormItem
                                layout={"vertical"}
                                asterisk
                                label="City"
                                invalid={errors.city && touched.city}
                                errorMessage={errors.city}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field
                                    name="local_city" >
                                    {({ field, form }) => {
                                        return (
                                            <Select
                                                field={field}
                                                form={form}
                                                menuPlacement="top"
                                                isDisabled={values.local_state ? false : true} className="mb-2" placeholder="Select" options={get_cities(values.local_state)}
                                                value={field.value ? get_cities(values.local_state).filter((item) => { return item.value == field.value })[0] : ''}
                                                onChange={(e) => {
                                                    form.setFieldValue(field.name, e.value)
                                                }} />
                                        )
                                    }}
                                </Field>
                            </FormItem>
                            {/*<FormItem
                                layout={"vertical"}
                                asterisk
                                label="Local phone"
                                invalid={errors.city && touched.city}
                                errorMessage={errors.city}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="local_phone" type={'text'} placeholder="local phone" component={Input} />
                            </FormItem>*/}
                        </FormContainer>
                    </fieldset>
                </FormContainer>
                <FormContainer className=" w-full box-border col-span-2 xl:lg:col-span-1 pl-2" >
                    <fieldset className='mb-4' style={{
                        border: "1px solid #D8D8D8", position: "relative",
                        backgroundColor: "#fff", padding: "10px 20px 0px 20px",
                        borderRadius: "5px"
                    }}>
                        <legend style={{ backgroundColor: "#fff", padding: "2px 6px", borderRadius: "4px", border: "1px solid #D8D8D8" }}>
                            <div className='flex items-center justify-center'>
                                <span>Permanent Address</span>&nbsp;&nbsp;
                                <Checkbox onChange={() => {
                                    values.permanent_address = values.local_address
                                    values.permanent_state = values.local_state
                                    values.permanent_city = values.local_city
                                    values.permanent_phone = values.local_phone
                                    values.permanent_email = values.local_email

                                    setpermanent_data({
                                        address: values.local_address,
                                        city: values.local_city,
                                        state: values.local_state,
                                        phone: values.local_phone,
                                        email: values.local_email
                                    });
                                }}>Same as local</Checkbox>
                            </div>
                        </legend>
                        <FormContainer className="grid grid-cols-2 gap-3  ">
                            <FormItem
                                className="mx-1"
                                asterisk
                                layout={"vertical"}
                                label="Permanent phone"
                                invalid={errors.permanent_phone && touched.permanent_phone}
                                errorMessage={errors.permanent_phone}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="permanent_phone"  >
                                    {({ field, form }) => (
                                        <Input
                                            type="text"
                                            autoComplete="off"
                                            placeholder="Permanent phone"
                                            maxLength="10"
                                            field={field}
                                            form={form}
                                            value={phone || field.value}
                                            onChange={(e) => {
                                                erase_temp_data();
                                                form.setFieldValue(field.name,
                                                    parseInt(e.target.value.replace(/\D/g, "")) || '')
                                            }}
                                        />
                                    )}
                                </Field>
                            </FormItem>
                            <FormItem
                                layout={"vertical"}
                                label="Permanent email"
                                invalid={errors.permanent_email && touched.permanent_email}
                                errorMessage={errors.permanent_email}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="permanent_email"  >
                                    {({ field, form }) => (
                                        <Input
                                            type="text"
                                            autoComplete="off"
                                            placeholder="Permanent email"
                                            field={field}
                                            form={form}
                                            value={email || field.value}
                                            onChange={(e) => {
                                                erase_temp_data();
                                                form.setFieldValue(field.name, e.target.value)
                                            }}
                                        />
                                    )}
                                </Field>
                            </FormItem>
                        </FormContainer>
                        <div style={{ width: "100%", marginTop: "-15px" }}></div>
                        <FormItem
                            className="mx-1 whitespace-nowrap"
                            layout={"vertical"}
                            style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                            invalid={errors.permanent_address && touched.permanent_address}
                            errorMessage={errors.permanent_address}
                            errorFontSize="13px"
                            asterisk
                            label="Address"
                        >
                            <Field name="permanent_address">
                                {({ field, form }) => {
                                    return (
                                        <Input placeholder="permanent address" form={form} field={field} value={address || field.value} textArea
                                            onChange={(e) => {
                                                erase_temp_data();
                                                form.setFieldValue(field.name, e.target.value);
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                        <div style={{ width: "100%", marginTop: "-15px" }}></div>
                        <FormContainer className="grid grid-cols-2 gap-3">
                            <FormItem
                                className="mx-1"
                                asterisk
                                layout={"vertical"}
                                label="State"
                                invalid={errors.state && touched.state}
                                errorMessage={errors.state}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="permanent_state" >
                                    {({ field, form }) => {
                                        return (
                                            <Select
                                                field={field}
                                                form={form}
                                                menuPlacement="top"
                                                className="mb-2" placeholder="Select" options={states}
                                                value={(state || field.value) ? states.filter((item) => { return item.value == (state || field.value) })[0] : ''}
                                                onChange={(e) => {
                                                erase_temp_data();
                                                form.setFieldValue(field.name, e.value)
                                                }} />
                                        )
                                    }}
                                </Field>
                            </FormItem>
                            <FormItem
                                layout={"vertical"}
                                asterisk
                                label="City"
                                invalid={errors.city && touched.city}
                                errorMessage={errors.city}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="permanent_city" >
                                    {({ field, form }) => {
                                        return (
                                            <Select
                                                field={field}
                                                form={form}
                                                menuPlacement="top"
                                                isDisabled={(state || values.permanent_state) ? false : true}
                                                className="mb-2" placeholder="Select" options={get_cities(state || values.permanent_state)}
                                                value={(city || field.value) ? get_cities(state || values.permanent_state).filter((item) => { return item.value == (city || field.value) })[0] : ''}
                                                onChange={(e) => {
                                                erase_temp_data();
                                                form.setFieldValue(field.name, e.value)
                                                }} />
                                        )
                                    }}
                                </Field>
                            </FormItem>
                            {/*<FormItem
                                layout={"vertical"}
                                asterisk
                                label="Permanent phone"
                                invalid={errors.city && touched.city}
                                errorMessage={errors.city}
                                style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                                errorFontSize="13px"
                            >
                                <Field name="permanent_phone" type={'text'} placeholder="local phone" component={Input} />
                            </FormItem>*/}
                        </FormContainer>
                    </fieldset>
                </FormContainer>
            </FormContainer>
        </div>
    )
}
