import React, { useEffect, useState } from 'react';
import { Field, Form, Formik } from 'formik';
import { Select, FormItem, FormContainer, Button, Input, DatePicker, Radio, Checkbox, Dialog, Tooltip, InputGroup } from 'components/ui';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import { create_teacher_subject_api, update_teacher_subject_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';

const validationSchema = Yup.object().shape({
    teacher_id: Yup.string().required(' '),
    class_id: Yup.string().required(' '),
    subject_id: Yup.string().required(' '),
    section_id: Yup.string().required(' ')
});

const colourOptions_name = [
    { value: 'Kavita Bajpaiye', label: 'Kavita Bajpaiye', color: '#00B8D9' },
    { value: 'Menu', label: 'Menu', color: '#0052CC' },
    { value: 'purple', label: 'Purple', color: '#5243AA' },
    { value: 'red', label: 'Red', color: '#FF5630' },

]

const colourOptions_class = [
    { value: '12th', label: '12th', color: '#00B8D9' },
    { value: '11th', label: '11th', color: '#0052CC' },
    { value: 'purple', label: 'Purple', color: '#5243AA' },
    { value: 'red', label: 'Red', color: '#FF5630' },

]

const colourOptions_sec = [
    { value: 'A', label: 'A', color: '#00B8D9' },
    { value: 'B', label: 'B', color: '#0052CC' },
    { value: 'purple', label: 'Purple', color: '#5243AA' },
    { value: 'red', label: 'Red', color: '#FF5630' },

]

const colourOptions_sub = [
    { value: 'Physics', label: 'Physics', color: '#00B8D9' },
    { value: 'Math', label: 'Math', color: '#0052CC' },
    { value: 'purple', label: 'Purple', color: '#5243AA' },
    { value: 'red', label: 'Red', color: '#FF5630' },

]



const TeacherPage = ({ setstateData, selectedData, section_list, get_Sections, stateData, teacher_list, get_subject_list, subject_list, get_staff_list, get_teacher_subjects }) => {
    console.log(stateData);
    const update_flag = (stateData?.id > 0);


    const class_data = useSelector((state) => state.base.class_data.classes)
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    const create_teacher_subject = (values, setSubmitting) => {
        create_teacher_subject_api(values).then((res) => {
            OpenNotification('success', 'Sucessfully assigned subject to the teacher!');
            setSubmitting(false);
            get_teacher_subjects();
            setstateData({
                id: '',
                teacher_id: '',
                subject_id: '',
                class_id: '',
                section_id: ''
            })
        }).catch((err) => {
            console.log(err);
        })
    }

    const update_teacher_subject = (values, setSubmitting) => {
        update_teacher_subject_api(values).then((res) => {
            OpenNotification('success', 'Sucessfully upadated assignment of the subject to the teacher!');
            setSubmitting(false);
            get_teacher_subjects();
            setstateData({
                id: '',
                teacher_id: '',
                subject_id: '',
                class_id: '',
                section_id: ''
            })
        }).catch((err) => {
            console.log(err);
        })
    }

    return (
        <>
            <div className=" bg-white pb-1 border rounded-md m-2">
                <div className="m-4 p-2">
                    <Formik
                        initialValues={stateData}
                        validationSchema={validationSchema}
                        onSubmit={(values, { setSubmitting }) => {
                            console.log(values);
                            if (update_flag) {
                                update_teacher_subject(values, setSubmitting);
                            }
                            else {
                                create_teacher_subject(values, setSubmitting);
                            }
                        }}
                    >
                        {({ values, touched, errors, isSubmitting }) => (
                            <Form>
                                <FormContainer >
                                    <FormItem
                                        label="Class"
                                        className="w-full mb-5"
                                        invalid={errors.class_id && touched.class_id}
                                        errorMessage={errors.class_id}
                                        style={{ margin: '0' }}
                                    >
                                        <InputGroup>
                                            <Field name="class_id">
                                                {({ field, form }) => (
                                                    <Select className="w-full"
                                                        size="sm"
                                                        placeholder={<span style={{ fontStyle: 'italic', fontSize: "12px" }}>Class</span>}
                                                        field={field}
                                                        form={form}
                                                        options={class_options}
                                                        value={(class_options && field.value) ? class_options.filter(item => item.value == field.value) : ''}
                                                        onChange={(option) => {
                                                            form.setFieldValue(
                                                                field.name,
                                                                option.value
                                                            );
                                                            get_subject_list(option.value);
                                                            get_Sections(option.value);
                                                            values.section_id = '';
                                                            values.subject_id = '';
                                                        }}
                                                    />
                                                )}
                                            </Field>

                                            <Field name="section_id">
                                                {({ field, form }) => (
                                                    <Select className="w-44"
                                                        size="sm"
                                                        placeholder={<span style={{ fontStyle: 'italic', fontSize: "12px" }}>Sec</span>}
                                                        field={field}
                                                        form={form}
                                                        options={section_list}
                                                        value={(section_list && field.value) ? section_list.filter(item => item.value == field.value) : ''}
                                                        onChange={(option) => {
                                                            form.setFieldValue(
                                                                field.name,
                                                                option.value
                                                            )
                                                        }}
                                                    />
                                                )}
                                            </Field>
                                        </InputGroup>
                                    </FormItem>
                                    <div className="flex gap-3">
                                        <FormItem
                                            label="Teacher"
                                            className="w-full mb-5"
                                            invalid={errors.teacher_id && touched.teacher_id}
                                            errorMessage={errors.teacher_id}
                                            style={{ margin: '0' }}
                                        >
                                            <Field name="teacher_id">
                                                {({ field, form }) => (
                                                    <Select className="w-full"
                                                        size="sm"
                                                        placeholder={<span style={{ fontStyle: 'italic', fontSize: "12px" }}>Select Teacher</span>}
                                                        field={field}
                                                        form={form}
                                                        options={teacher_list}
                                                        value={(teacher_list && field.value) ? teacher_list.filter(item => item.value == field.value)[0] : ''}
                                                        onChange={(option) => {
                                                            form.setFieldValue(
                                                                field.name,
                                                                option.value
                                                            )
                                                        }}
                                                    />
                                                )}
                                            </Field>
                                        </FormItem>

                                        <FormItem
                                            label="Subject"
                                            className="w-full mb-5"
                                            style={{ margin: '0' }}
                                            invalid={errors.subject_id && touched.subject_id}
                                            errorMessage={errors.subject_id}
                                        >
                                            <Field name="subject_id">
                                                {({ field, form }) => (
                                                    <Select className="w-full"
                                                        size="sm"
                                                        placeholder={<span style={{ fontStyle: 'italic', fontSize: "12px" }}>Select Subject</span>}
                                                        field={field}
                                                        form={form}
                                                        options={subject_list}
                                                        value={(subject_list && field.value) ? subject_list.filter(item => item.value == values.subject_id) : ''}
                                                        onChange={(option) => {
                                                            form.setFieldValue(
                                                                field.name,
                                                                option.value
                                                            )
                                                        }}
                                                    />
                                                )}
                                            </Field>
                                        </FormItem>


                                    </div>

                                    <div className="mb-0 text-right flex items-center w-full" >
                                        {
                                            update_flag &&
                                            <div
                                                className='w-[28%] mr-2 py-[7.5px]'
                                                style={{
                                                    backgroundColor: "red",
                                                    textAlign: "center",
                                                    color: "#fff"
                                                }}
                                                onClick={() => {
                                                    setstateData({
                                                        id: '',
                                                        teacher_id: '',
                                                        subject_id: '',
                                                        class_id: '',
                                                        section_id: ''
                                                    })
                                                }}
                                            >
                                                <span>Reset</span>
                                            </div>
                                        }
                                        <Button
                                            className={update_flag ? 'w-[68%] ml-2' : 'w-full'}
                                            shape="none"
                                            variant="solid"
                                            size="sm"
                                            type="submit"
                                            loading={isSubmitting}
                                        >
                                            {!update_flag ? 'Save' : 'Update'}
                                        </Button>

                                    </div>
                                </FormContainer>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div >
        </>
    );
};

export default TeacherPage;
