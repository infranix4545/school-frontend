import React, { forwardRef, useEffect, useState } from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Alert, DatePicker, TimeInput, Select, InputGroup, Tooltip } from 'components/ui'
import { PasswordInput, ActionLink, AdaptableCard } from 'components/shared'
import useTimeOutMessage from 'utils/hooks/useTimeOutMessage'
import { Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import useAuth from 'utils/hooks/useAuth'
import DateTimepicker from 'components/ui/DatePicker/DateTimepicker'
import { HiXCircle } from 'react-icons/hi'
import { useSelector } from 'react-redux'
import { create_assignments_api, get_subjects_api, update_assigments_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { BsFillCloudUploadFill } from 'react-icons/bs'
import { BASE_URL } from 'constants/api.constant'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import CryptoJS from 'crypto-js';
import pdfIcon from 'assets/images/pdf.png'
import { AiOutlineFilePdf } from 'react-icons/ai'
import { HandleFileInput } from 'utilities/Rename_file'

const validationSchema = Yup.object().shape({
    title: Yup.string().required(' '),
    class_id: Yup.number().required(' '),
    section_id: Yup.number().required(' '),
    subject_id: Yup.number().required(' '),
    assigned_date: Yup.string().required('Required'),
    submission_date: Yup.string().required('Required'),
    assigned_by: Yup.number().required(' ')
})

const Upd_assignment = (props, ref) => {
    const [assignment_date_changed, setassignment_date_changed] = useState(false);
    const [submission_date_changed, setsubmission_date_changed] = useState(false);
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const db_name = parsed_user_data?.db_name;
    const { onDialogClose, initialData, setupd_data, get_assignments, staff_options } = props;

    const [selectedDocuments, setSelectedDocuments] = useState(initialData.documents.split(',').length > 0 ? initialData.documents.split(',')
        .filter((el) => {
            return el != ''
        })
        .map((li) => {
            return {
                name: li
            }
        }) : []);
    const [section_list, setsection_list] = useState([]);
    const [subject_list, setsubject_list] = useState([]);
    const [class_id, setclass_id] = useState(initialData.class_id)
    const handleDocumentClick = () => {
        document.querySelector('#documentInput').click();
    };

    const handleDocumentUpload = (e) => {
        const files = Array.from(e.target.files);
        const new_array = files.map((el) => {
            return HandleFileInput(el);
        });
        const uniqueFiles = new_array.filter((file) => {
            return !selectedDocuments.some((selectedDoc) => selectedDoc.name === file.name);
        });

        setSelectedDocuments((prevSelectedDocs) => [...prevSelectedDocs, ...uniqueFiles]);
    };

    const handleDeleteVideo = (index) => {
        const updatedVidDate = [...selectedDocuments];
        updatedVidDate.splice(index, 1);
        setSelectedDocuments(updatedVidDate);
    };

    // const handleDatePickerChange = (date, field, form) => {
    //     form.setFieldValue(field.name, date);
    // }


    const handleDatePickerChange = (date, field, form, diff_date) => {
        const d_date = new Date(diff_date).setHours(0, 0, 0, 0);
        const selected_date = new Date(date).setHours(0, 0, 0, 0);
        console.log({ d_date, selected_date, diff_date });
        setassignment_date_changed(true);
        if (diff_date) {
            if ((selected_date > d_date)) {
                OpenNotification('danger', 'Please select correct assignment date!')
            }
            else {
                form.setFieldValue(field.name, date)
            }
        }
        else {
            form.setFieldValue(field.name, date)
        }
        // form.setFieldValue(field.name, date);
    }

    const handleSubDatePickerChange = (date, field, form, diff_date) => {
        const d_date = new Date(diff_date).setHours(0, 0, 0, 0);
        const selected_date = new Date(date).setHours(0, 0, 0, 0);
        if (selected_date > d_date) {

            form.setFieldValue(field.name, date);
            // console.log(date);
        }
        else {
            OpenNotification('danger', 'Please select correct submission date!')
        }
        // form.setFieldValue(field.name, date);
    }

    useEffect(() => {
        if (class_id > 0) {
            // console.log();
            const section_data = class_data.filter((item) => {
                return item.id == class_id;
            }).map((item) => {
                return item.class_sections_tables.map((item) => {
                    return {
                        label: item.section,
                        value: item.id
                    }
                });
            })[0]
            console.log(section_data);
            setsection_list(section_data)
            get_subjects(class_id)
        }
    }, [class_id])

    const class_data = useSelector((state) => state.base.class_data.classes)
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: item.id
        }
    });

    // const create_assignment = (values, setSubmitting) => {
    //     console.log({ ...values, documents: selectedDocuments });
    //     if (selectedDocuments.length > 0) {
    //         create_assignments_api({ ...values, documents: selectedDocuments }).then((result) => {
    //             if (result.data.status == 1) {
    //                 OpenNotification('success', 'Successfully added assignment!');
    //                 upload_assignment_files(result.data.response.id)
    //             }
    //         }).catch((err) => {
    //             console.log(err);
    //             OpenNotification('danger', 'Some error occurred!')
    //         })
    //     }
    //     else {
    //         OpenNotification('danger', 'Select atleast one document!')
    //     }
    // }

    const get_subjects = (id) => {
        // alert(id)
        get_subjects_api({
            class_id: id,
            assignments_call: true
        }).then((res) => {
            // dispatch(setSubjects(res.data.rows));
            setsubject_list(res.data.rows.map((el) => {
                return {
                    label: el.subject,
                    value: el.id,
                    teacher_name: el.teacher_subjects[0]?.staff?.name,
                    teacher_id: el.teacher_subjects[0]?.staff?.id
                }
            }))
            console.log(res.data.rows);
        }).catch((err) => {
            console.log(err);
        })
    }

    const initial_documents = initialData.documents.split(',')
    const selected_document_names = selectedDocuments.map((li) => {
        return li.name
    })

    const update_assignments = (values, setSubmitting) => {
        const new_documents = selectedDocuments.filter((li) => {
            return !initial_documents.includes(li.name);
        });

        const deleted_documents = initial_documents.filter((li) => {
            return (!selected_document_names.includes(li)) && (li != '')
        });

        const left_documents = initial_documents.filter((li) => {
            return selected_document_names.includes(li)
        })

        const new_document_names = new_documents.map((li) => {
            return li.name.replace(' ', '').split(".")[0] + "_" + initialData.id + "_" + initialData.suffix + ".pdf";
        })

        const total_documents = [...new_document_names, ...left_documents].toString();

        update_assigments_api({
            ...values,
            assigned_date: assignment_date_changed ? new Date(new Date(values.assigned_date).getTime() + 24 * 60 * 60 * 1000) : values.assigned_date,
            submission_date: submission_date_changed ? new Date(new Date(values.submission_date).getTime() + 24 * 60 * 60 * 1000) : values.submission_date,
            deleted_documents, total_documents
        }).then((result) => {
            if (result.data.status == 1) {
                onDialogClose();
                OpenNotification('success', 'Asssignment updated successfully!');
                if (new_documents.length > 0) {
                    upload_assignment_files(new_documents, initialData.id, initialData.suffix, setSubmitting);
                }
                else {
                    setupd_data([]);
                    get_assignments();
                    setSubmitting(false)
                }
            }
        }).catch((err) => {
            console.log(err);
        })
        // console.log({ new_documents, delete_documents });
    }

    const upload_assignment_files = async (new_documents, id, suffix, setSubmitting) => {
        const formData = new FormData();
        for (let i = 0; i < new_documents.length; i++) {
            const mimeType = new_documents[i].type;
            const type = mimeType.startsWith('image/') ? 1 : 2;
            const newFileName = id + '~' + db_name + '~' + suffix + '~' + new_documents[i].name.replace(' ', '');
            formData.append('files', new File([new_documents[i]], newFileName));
            // formData.append('new_documents', new_documents[i]);
        };

        try {
            const response = await fetch(BASE_URL + `/upload-assignment-documents?maxFiles=${new_documents.length}`, {
                method: 'POST',
                body: formData
            });
            get_assignments();
            setupd_data([]);
            setSubmitting(false)
            console.log(response);
        } catch (error) {
            console.error('Error:', error);
            // document.getElementById('message').innerText = 'An error occurred during the upload.';
        }
    }



    // useEffect(() => {
    // console.log(initialData);
    // console.log({ l: selectedDocuments.length, d: selectedDocuments });
    // }, [])


    return (
        <>

            <div className='col-span-1 border   p-4 rounded-lg bg-white py-6 my-2 mx-2'>


                <div className={""}>
                    <Formik
                        // Remove this initial value
                        initialValues={initialData}
                        validationSchema={validationSchema}
                        onSubmit={(values, { setSubmitting }) => {
                            console.log(values);
                            update_assignments(values, setSubmitting);
                            // if (!disableSubmit) {
                            //   onSignIn(values, setSubmitting)
                            // } else {
                            //   setSubmitting(false)
                            // }
                        }}
                    >
                        {({ values, touched, errors, isSubmitting }) => (
                            <Form style={{ position: "relative" }}>
                                <div className="px-2" style={{ width: "100%", height: "260px", overflowY: "auto" }}>
                                    <Input
                                        id="documentInput"
                                        type="file"
                                        multiple
                                        accept=".pdf,.doc,.docx"
                                        style={{ display: 'none' }}
                                        onChange={(e) => handleDocumentUpload(e)}
                                    />
                                    <div className='w-full gap-5 '>
                                        <FormContainer className="w-full flex justify-between items-center">


                                            <InputGroup className="w-[49%]">
                                                <FormItem
                                                    className="mb-4 w-full"
                                                    label="Class"
                                                    style={{ margin: 0 }}
                                                    invalid={errors.class_id && touched.class_id}
                                                    errorMessage={errors.class_id}
                                                >
                                                    <Field name="class_id">
                                                        {({ field, form }) => (
                                                            <Select className="w-full"
                                                                size="sm"
                                                                placeholder="class"
                                                                field={field}
                                                                form={form}
                                                                options={class_options}
                                                                value={class_options.length > 0 ? class_options.filter((li) => { return li.value == field.value })[0] : ""}
                                                                onChange={(option) => {
                                                                    form.setFieldValue(
                                                                        field.name,
                                                                        option.value
                                                                    );
                                                                    setclass_id(option.value);
                                                                    values.class_name = option.label;
                                                                    values.class_name = option.label;
                                                                    // setsection_list([]);
                                                                    values.section_id = '';
                                                                    values.section_name = '';
                                                                    values.subject_id = '';
                                                                }}
                                                            />
                                                        )}
                                                    </Field>
                                                </FormItem>
                                                <FormItem
                                                    className="mb-4 w-[100px]"
                                                    label=<span>&nbsp;</span>
                                                    style={{ margin: 0 }}
                                                    invalid={errors.section_id && touched.section_id}
                                                    errorMessage={errors.section_id}
                                                >
                                                    <Field name="section_id">
                                                        {({ field, form }) => (
                                                            <Select
                                                                size="sm"
                                                                placeholder="sec"
                                                                field={field}
                                                                form={form}
                                                                options={section_list}
                                                                value={section_list.length > 0 ? section_list.filter((li) => { return li.value == field.value })[0] : ""}
                                                                onChange={(option) => {
                                                                    form.setFieldValue(
                                                                        field.name,
                                                                        option.value
                                                                    )
                                                                    values.section_name = option.label;
                                                                    values.subject_id = '';
                                                                }}
                                                            />
                                                        )}
                                                    </Field>
                                                </FormItem>
                                            </InputGroup>

                                            <FormContainer className="w-[49%]">
                                                <FormItem className="mb-4"
                                                    label={"Subject " +
                                                        (
                                                            ((subject_list.length > 0) && (values.assigned_by > 0)) &&
                                                                subject_list.filter((el) => {
                                                                    return el.value == values.subject_id
                                                                })[0]?.teacher_name ? ' - (' + subject_list.filter((el) => {
                                                                    return el.value == values.subject_id
                                                                })[0]?.teacher_name + ')' : ''
                                                        )
                                                    }
                                                    style={{ margin: 0 }}
                                                    invalid={errors.subject_id && touched.subject_id}
                                                    errorMessage={errors.subject_id}
                                                >
                                                    <Field name="subject_id">
                                                        {({ field, form }) => (
                                                            <Select className="w-[100%]"
                                                                isDisabled={!(values.class_id && values.section_id)}
                                                                size="sm"
                                                                placeholder="Subject"
                                                                field={field}
                                                                form={form}
                                                                options={subject_list}
                                                                value={(subject_list.length > 0) && (field.value > 0) ? subject_list.filter((li) => {
                                                                    return li.value == field.value
                                                                })[0] : ""}
                                                                onChange={(option) => {
                                                                    // console.log({ t: option });
                                                                    if (option.teacher_id > 0) {
                                                                        form.setFieldValue(
                                                                            field.name,
                                                                            option.value
                                                                        );
                                                                        values.assigned_by = option.teacher_id || 0;
                                                                    }
                                                                    else {
                                                                        OpenNotification('danger', 'This subject has no teacher assigned to it!')
                                                                    }
                                                                }}
                                                            />
                                                        )}
                                                    </Field>
                                                </FormItem>
                                            </FormContainer>
                                        </FormContainer>
                                    </div>
                                    <hr className='w-full  mt-2 mb-4'
                                        style={{
                                            borderTop: "2px dotted #696969"
                                        }}
                                    />

                                    <FormContainer className="">
                                        <div className='flex gap-5'>


                                            <FormItem
                                                className="w-full mb-4"
                                                label="Assignment Title"

                                                style={{ margin: 0 }}
                                                invalid={errors.title && touched.title}
                                                errorMessage={errors.title}
                                            >
                                                <Field name="title"
                                                    size={"sm"}
                                                    placeholder="Title"
                                                    component={Input}

                                                >

                                                </Field>


                                            </FormItem>

                                            <FormItem
                                                className="w-full mb-4"
                                                label="Assigned By"

                                                style={{ margin: 0 }}
                                                invalid={errors.assigned_by && touched.assigned_by}
                                                errorMessage={errors.assigned_by}
                                            >
                                                <Field name="assigned_by">
                                                    {({ field, form }) => (

                                                        <Select className="w-full"
                                                            size="sm"
                                                            placeholder="assigned by"
                                                            field={field}
                                                            form={form}
                                                            options={staff_options}
                                                            value={staff_options.length > 0 ? staff_options.filter((li) => {
                                                                return parseInt(li.value) == parseInt(field.value)
                                                            })[0] : ""}
                                                            onChange={(option) => {
                                                                form.setFieldValue(
                                                                    field.name,
                                                                    parseInt(option.value)
                                                                )
                                                            }}
                                                        />


                                                    )}
                                                </Field>


                                            </FormItem>






                                        </div>
                                    </FormContainer>

                                    <FormContainer>

                                        <div className='flex gap-5'>

                                            <FormItem
                                                label="Assigned date"
                                                className="w-full "
                                                style={{ margin: 0 }}
                                                invalid={errors.assigned_date && touched.assigned_date}
                                                errorMessage={errors.assigned_date}
                                            >

                                                <Field name="assigned_date" >
                                                    {({ field, form }) => (
                                                        <DatePicker
                                                            size={"sm"}
                                                            placeholder="assigned date"
                                                            value={field.value}
                                                            clearable={false}
                                                            menuPlacement='middle-right'
                                                            // menuPlacement="top"
                                                            onChange={(e) => {
                                                                setassignment_date_changed(true);
                                                                handleDatePickerChange(e || '', field, form, values.submission_date)
                                                            }} />
                                                    )}
                                                </Field>
                                            </FormItem>

                                            <FormItem
                                                label="Submission date"
                                                className="w-full mb-5"
                                                style={{ margin: 0 }}
                                                invalid={errors.submission_date && touched.submission_date}
                                                errorMessage={errors.submission_date}
                                            >
                                                <Field name="submission_date"  >
                                                    {({ field, form }) => (
                                                        <DatePicker
                                                            size={"sm"}
                                                            placeholder="Submission date"
                                                            value={field.value}
                                                            clearable={false}
                                                            menuPlacement='middle-left'
                                                            // menuPlacement="top"
                                                            onChange={(e) => {
                                                                setsubmission_date_changed(true);
                                                                handleSubDatePickerChange(e, field, form, values.assigned_date)
                                                            }} />
                                                    )}
                                                </Field>


                                            </FormItem>


                                        </div>

                                    </FormContainer>
                                </div>

                                <Button className="w-24"
                                    loading={isSubmitting}
                                    variant="solid" type="submit" size={"sm"}
                                    style={{ position: "absolute", bottom: "-82px", right: "0px" }}
                                >
                                    {"Update"}
                                </Button>

                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </>
    )
}


export default Upd_assignment