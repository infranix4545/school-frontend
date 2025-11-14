
import React, { useEffect, useState } from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Select, Avatar, Upload, Radio, Table } from 'components/ui'
import { HiOutlinePlus, HiMinus } from 'react-icons/hi'
import useMediaQuery from '@mui/material/useMediaQuery';
import { Field, Form, Formik } from 'formik'
import { formLabelStyle } from './style';
const Parents_Information = ({
    values,
    errors,
    touched
}) => {

    const matches = useMediaQuery('(max-width:1023px)');
    const [checked_parent, setchecked_parent] = useState(0)
    useEffect(() => {
        setchecked_parent(values.primary_contact)
    }, [])

    return (
        <FormContainer className="grid grid-cols-2 lg:grid-cols-10 xl:grid-cols-10 mb-0">
            <FormContainer className=" w-full box-border col-span-1 lg:col-span-4 xl:lg:col-span-5 "  >
                <fieldset className='mb-4' style={{
                    border: "1px solid #D8D8D8", position: "relative",
                    backgroundColor: "#fff", padding: "10px 20px 25px 20px",
                    borderRadius: "7px"
                }}>
                    <legend
                        style={{
                            backgroundColor: "#fff",
                            paddingLeft: "10px", paddingTop: "5px",
                            borderRadius: "4px", border: "1px solid #D8D8D8"
                        }}
                    >
                        <Checkbox
                            color="green-500"
                            onClick={() => {
                                values.primary_contact = 1;
                                setchecked_parent(1);
                            }} checked={checked_parent == 1}>
                            <span>Primary contact</span>
                        </Checkbox>
                    </legend>
                    <FormItem
                        className="mx-1  m-0 mt-1 whitespace-nowrap "
                        invalid={errors.father_name && touched.father_name}
                        errorMessage={errors.father_name}
                        layout={matches ? "vertical" : "horizontal"}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : ''}
                        errorFontSize="13px"
                        asterisk
                        label="Father Name"
                    >
                        <Field type="text" autoComplete="off" name="father_name" placeholder="Name" component={Input} />
                    </FormItem>
                    <FormItem
                        className="mx-1  m-0  mt-3 whitespace-nowrap"
                        layout={matches ? "vertical" : "horizontal"}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        label="Proff./Qual."
                    >
                        <div style={{ display: "flex" }}>
                            <Field type="text" autoComplete="off" name="father_proff" className="mr-1" placeholder="Profession" component={Input} />
                            <Field type="text" autoComplete="off" name="father_qual" className="ml-1" placeholder="Qualification" component={Input} />
                        </div>
                    </FormItem>
                    <FormItem
                        className="mx-1  m-0 mt-3 whitespace-nowrap"
                        layout={matches ? "vertical" : "horizontal"}
                        invalid={errors.father_phone && touched.father_phone}
                        errorMessage={errors.father_phone}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        asterisk
                        label="Phone/Email"
                    >
                        <div style={{ display: "flex" }}>
                            <Field
                                type="number"
                                autoComplete="off"
                                name="father_phone"
                                className="mr-1">
                                {({ field, form }) => (
                                    <Input
                                        field={field}
                                        form={form}
                                        type="text"
                                        autoComplete="off"
                                        placeholder="Father Phone"
                                        maxLength="10"
                                        value={field.value}
                                        onChange={(e) => {
                                            form.setFieldValue(field.name, e.target.value.replace(/\D/g, ''))
                                        }}
                                    />
                                )}
                            </Field>
                            <Field type="email" autoComplete="off" name="father_email" className="ml-1" placeholder="Email" component={Input} />
                        </div>
                    </FormItem>
                </fieldset>
            </FormContainer>
            <FormContainer className=" w-full box-border col-span-1 lg:col-span-4 xl:lg:col-span-5 xl:pl-5 lg:pl-5 pl-0" >
                <fieldset className='mb-4' style={{
                    border: "1px solid #D8D8D8", position: "relative",
                    backgroundColor: "#fff", padding: "10px 20px 25px 20px",
                    borderRadius: "5px"
                }}>
                    <legend style={{ backgroundColor: "#fff", paddingLeft: "10px", paddingTop: "5px", borderRadius: "4px", border: "1px solid #D8D8D8" }}>
                        <Checkbox
                            color="green-500" onClick={() => {
                                values.primary_contact = 2;
                                setchecked_parent(2);
                            }} checked={checked_parent == 2}>Primary contact</Checkbox>
                    </legend>
                    <FormItem
                        className="mx-1  m-0 mt-1 whitespace-nowrap"
                        layout={matches ? "vertical" : "horizontal"}
                        invalid={errors.mother_name && touched.mother_name}
                        errorMessage={errors.mother_name}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        asterisk
                        label="Mother Name"
                    >
                        <Field type="text" autoComplete="off" name="mother_name" placeholder="Name" component={Input} />
                    </FormItem>

                    <FormItem
                        className="mx-1  m-0  mt-3 whitespace-nowrap"
                        layout={matches ? "vertical" : "horizontal"}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        label="Proff./Qual."
                    >
                        <div style={{ display: "flex" }}>
                            <Field type="text" autoComplete="off" name="mother_proff" className="mr-1" placeholder="Profession" component={Input} />
                            <Field
                                type="text"
                                autoComplete="off"
                                name="mother_qual"
                                className="ml-1"
                                placeholder="Qualification"
                                component={Input}
                            />
                        </div>
                    </FormItem>
                    <FormItem
                        className="mx-1  m-0 mt-3 whitespace-nowrap"
                        layout={matches ? "vertical" : "horizontal"}
                        invalid={errors.mother_phone && touched.mother_phone}
                        errorMessage={errors.mother_phone}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        asterisk
                        label="Phone/Email"
                    >
                        <div style={{ display: "flex" }}>
                            <Field
                                type="number"
                                autoComplete="off"
                                name="mother_phone"
                                className="mr-1"
                            >
                                {({ field, form }) => (
                                    <Input
                                        field={field}
                                        form={form}
                                        type="text"
                                        autoComplete="off"
                                        placeholder="Mother Phone"
                                        maxLength="10"
                                        value={field.value}
                                        onChange={(e) => {
                                            console.log(values);
                                            form.setFieldValue(field.name, e.target.value.replace(/\D/g, ''))
                                        }}
                                    />
                                )}
                            </Field>
                            <Field type="email" autoComplete="off" name="mother_email" className="m1-1" placeholder="Email" component={Input} />
                        </div>
                    </FormItem>
                </fieldset>
            </FormContainer>
            <FormContainer className="mt-1 w-full box-border col-span-1 lg:col-span-4 xl:lg:col-span-5">
                <fieldset className='mb-4' style={{
                    border: "1px solid #D8D8D8", position: "relative",
                    backgroundColor: "#fff", padding: "10px 20px 25px 20px",
                    borderRadius: "5px"
                }}>
                    <legend style={{ backgroundColor: "#fff", paddingLeft: "10px", paddingTop: "5px", borderRadius: "4px", border: "1px solid #D8D8D8" }}>
                        <Checkbox
                            color="green-500" onClick={() => {
                                values.primary_contact = 3;
                                setchecked_parent(3);
                            }} checked={checked_parent == 3} >
                            Primary contact
                        </Checkbox>
                    </legend>
                    <FormItem
                        className="mx-1  m-0 mt-1 whitespace-nowrap "
                        layout={matches ? "vertical" : "horizontal"}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        label="Guardian"
                    >
                        <Field type="text" autoComplete="off" name="guardian_name" placeholder="Name" component={Input} />
                    </FormItem>
                    <FormItem
                        className="mx-1  m-0 mt-3 whitespace-nowrap"
                        layout={matches ? "vertical" : "horizontal"}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        label="Email/Phone"
                    >
                        <div style={{ display: "flex" }}>
                            <Field type="email" autoComplete="off" name="guardian_email" className="mr-1" placeholder="Email" component={Input} />
                            <Field autoComplete="off" name="guardian_phone" className="ml-1" >
                                {({ field, form }) => (
                                    <Input
                                        field={field}
                                        form={form}
                                        type="text"
                                        autoComplete="off"
                                        placeholder="Guardian Phone"
                                        maxLength="10"
                                        value={field.value}
                                        onChange={(e) => {
                                            form.setFieldValue(field.name, e.target.value.replace(/\D/g, ''))
                                        }}
                                    />
                                )}
                            </Field>
                        </div>
                    </FormItem>
                    <FormItem
                        className="mx-1  m-0 mt-3 whitespace-nowrap "
                        layout={matches ? "vertical" : "horizontal"}
                        style={!matches ? { ...formLabelStyle, alignItems: 'normal' } : formLabelStyle}
                        errorFontSize="13px"
                        label="Relation"
                    >
                        <Field type="text" autoComplete="off" name="guardian_relation" placeholder="Relation with student" component={Input} />
                    </FormItem>
                </fieldset>
            </FormContainer>
        </FormContainer>
    )
}
export default Parents_Information;