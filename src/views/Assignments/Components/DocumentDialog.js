import React, { forwardRef, useEffect, useState } from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Alert, DatePicker, TimeInput, Select, InputGroup, Tooltip } from 'components/ui'
import { PasswordInput, ActionLink, AdaptableCard } from 'components/shared'
import useTimeOutMessage from 'utils/hooks/useTimeOutMessage'
import { Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import useAuth from 'utils/hooks/useAuth'
import DateTimepicker from 'components/ui/DatePicker/DateTimepicker'
import { HiOutlinePlus, HiXCircle } from 'react-icons/hi'
import { useSelector } from 'react-redux'
import { create_assignments_api, get_subjects_api, update_assigments_api, update_assignment_docs_api } from 'services/SchoolService'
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

const DocumentDialog = (props, ref) => {
    const [assignment_date_changed, setassignment_date_changed] = useState(false);
    const [submission_date_changed, setsubmission_date_changed] = useState(false);
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const db_name = parsed_user_data?.db_name;
    const { onDialogClose, initialData, setupd_data, get_assignments, setdocs_dialog, staff_options } = props;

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

        update_assignment_docs_api({
            id: values.id,
            deleted_documents,
            total_documents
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
                    setSubmitting(false);
                    setdocs_dialog(false);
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
            setSubmitting(false);
            setdocs_dialog(false);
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
                            // console.log(values);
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
                                <div className="px-2" style={{ width: "100%", maxHeight: "350px", overflowY: "auto" }}>
                                    <Input
                                        id="documentInput"
                                        type="file"
                                        multiple
                                        accept=".pdf,.doc,.docx"
                                        style={{ display: 'none' }}
                                        onChange={(e) => handleDocumentUpload(e)}
                                    />

                                    <FormContainer >
                                        <div className="selected-videos flex items-center flex-wrap ">
                                            <div className="flex px-2"
                                                style={{ border: "1px dashed black" }}
                                            >
                                                <div className="flex my-0 py-[6px] relative cursor-pointer rounded-md bg-white font-semibold" style={{ fontSize: "14px" }}>
                                                    <Tooltip title={'New'}>
                                                        <HiOutlinePlus src={pdfIcon}
                                                            onClick={() => handleDocumentClick('documentInput')}

                                                            size={40}
                                                        />
                                                    </Tooltip>
                                                </div>
                                            </div>
                                            {selectedDocuments.length > 0 &&
                                                selectedDocuments.map((files_1, index) => (
                                                    <div key={index} className="flex px-2">
                                                        <div className="flex my-0 py-[6px] relative cursor-pointer rounded-md bg-white font-semibold" style={{ fontSize: "14px" }}>
                                                            <Tooltip title={files_1.name}>
                                                                <img src={pdfIcon}
                                                                    style={{
                                                                        height: "60px"
                                                                    }}
                                                                />
                                                            </Tooltip>
                                                            <HiXCircle
                                                                onClick={() => handleDeleteVideo(index)}
                                                                size={20}
                                                                style={{
                                                                    position: "absolute", top: "-1px", left: "-1px",
                                                                    backgroundColor: "#fff",
                                                                    borderRadius: "50%"
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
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


export default DocumentDialog