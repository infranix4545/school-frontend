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
        // Get the first matched entry
        const matchedEntry = Object.entries(state_city)?.filter((item) => {
            if (state) {
                return item[0] == state;
            } else {
                return true; // If no state is provided, include all entries
            }
        })[0]; // Get the first matched entry
    
        // Check if the matched entry exists and has the cities array
        if (matchedEntry && matchedEntry[1]) {
            // Map the cities to the desired format
            const cities = matchedEntry[1].map((item) => {
                return { label: item, value: item };
            });
            return cities;
        }
    
        // Return an empty array if no cities were found or state is not matched
        return [];
    }
    

    const [permanent_data, setpermanent_data] = useState({
        address: '',
        city: '',
        state: ''
    });

    const { address, city, state } = permanent_data;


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
                        <FormItem
                            className="mx-1  m-0 whitespace-nowrap "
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
                                        <Input placeholder="local address" value={field.value} textArea
                                            onChange={(e) => {
                                                form.setFieldValue(field.name, e.target.value)
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                        <FormContainer className="grid grid-cols-2 gap-3  mt-3">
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
                                <Checkbox onClick={() => {
                                    values.permanent_address = values.local_address
                                    values.permanent_state = values.local_state
                                    values.permanent_city = values.local_city;
                                    setpermanent_data({
                                        address: values.local_address,
                                        city: values.local_state,
                                        state: values.local_city
                                    })
                                }}>Same as local</Checkbox>
                            </div>
                        </legend>
                        <FormItem
                            className="mx-1  m-0 whitespace-nowrap"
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
                                        <Input placeholder="permanent address" value={address || field.value} textArea
                                            onChange={(e) => {
                                                setpermanent_data({
                                                    address: '',
                                                    city: '',
                                                    state: ''
                                                });
                                                form.setFieldValue(field.name, e.target.value);
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                        <FormContainer className="grid grid-cols-2 gap-3  mt-3">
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
                                                value={field.value ? states.filter((item) => { return item.value == field.value })[0] : ''}
                                                onChange={(e) => {
                                                    setpermanent_data({
                                                        address: '',
                                                        city: '',
                                                        state: ''
                                                    });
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
                                                isDisabled={values.permanent_state ? false : true}
                                                className="mb-2" placeholder="Select" options={get_cities(values.permanent_state)}
                                                value={field.value ? get_cities(values.permanent_state).filter((item) => { return item.value == field.value })[0] : ''}
                                                onChange={(e) => {
                                                    setpermanent_data({
                                                        address: '',
                                                        city: '',
                                                        state: ''
                                                    });
                                                    form.setFieldValue(field.name, e.value)
                                                }} />
                                        )
                                    }}
                                </Field>
                            </FormItem>
                        </FormContainer>
                    </fieldset>
                </FormContainer>
            </FormContainer>
        </div>
    )
}
