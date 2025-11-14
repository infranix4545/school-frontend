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
import { create_assignments_api, get_subject_teacher_api, get_subjects_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { BsFillCloudUploadFill } from 'react-icons/bs'
import { BASE_URL } from 'constants/api.constant'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import CryptoJS from 'crypto-js';
import { AiOutlineFilePdf } from 'react-icons/ai'
import pdfIcon from 'assets/images/pdf.png'
import { HandleFileInput } from 'utilities/Rename_file'

const validationSchema = Yup.object().shape({
  title: Yup.string().required(' '),
  class_id: Yup.number().required(' '),
  section_id: Yup.number().required(' '),
  assigned_date: Yup.string().required('Required'),
  submission_date: Yup.string().required('Required'),
  subject_id: Yup.number().required(' '),
  // assigned_by: Yup.number().required(' ')
})

const AssignmentPage_1 = forwardRef((props, ref) => {

  const customStyles = {
    menuPortal: base => ({
      ...base,
      zIndex: 9999, // Adjust the z-index as needed
      cursor: "pointer"
    }),
  };

  const [assignment_date_changed, setassignment_date_changed] = useState(false);

  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
  const db_name = parsed_user_data?.db_name;

  const { onDialogClose, initialData, get_assignments, setupd_data, setrender_flag, render_flag, staff_options } = props;

  const [selectedDocuments, setSelectedDocuments] = useState([]);
  const [section_list, setsection_list] = useState([]);
  const [subject_list, setsubject_list] = useState([])
  const [class_id, setclass_id] = useState(0)
  const handleDocumentClick = () => {
    document.querySelector('#documentInput').click();
  };

  const handleDocumentUpload = (e) => {
    const files = Array.from(e.target.files);
    const new_array = files.map((el) => {
      return HandleFileInput(el);
    });
    // console.log({ new_array });
    // HandleFileInput()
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
    if (selected_date > d_date || selected_date === d_date) {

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
      setsection_list(section_data);
      get_subjects(class_id);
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

  const get_subjects = (id) => {
    // alert(id)
    get_subjects_api({
      class_id: JSON.stringify(id),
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

  const create_assignment = (values, setSubmitting, resetForm) => {
    // console.log({
    //   ...values, documents: selectedDocuments.map((el) => {
    //     return el.name.split('.')[0]
    //   })
    // });
    // if (selectedDocuments.length > 0) {
    setSubmitting(true);
    create_assignments_api({
      ...values,
      assigned_date: assignment_date_changed ? new Date(new Date(values.assigned_date).getTime() + 24 * 60 * 60 * 1000) : values.assigned_date,
      submission_date: new Date(new Date(values.submission_date).getTime() + 24 * 60 * 60 * 1000),
      documents: selectedDocuments.map((el) => {
        return el.name.split('.')[0]
      })
    }).then((result) => {
      if (result.data.status == 1) {
        if (selectedDocuments.length > 0) {
          upload_assignment_files(result.data.response.id, result.data.suffix, setSubmitting);
        }
        else {
          onDialogClose();
          OpenNotification('success', 'Successfully added assignment!');
          setSubmitting(false)
          // window.location.reload();
          setSelectedDocuments([]);
          setrender_flag(!render_flag);
          get_assignments();
        }
      }
    }).catch((err) => {
      console.log(err);
      OpenNotification('danger', 'Some error occurred!')
    })
    // }
    // else {
    //   OpenNotification('danger', 'Select atleast one document!');
    //   setSubmitting(false)
    // }
  }

  const upload_assignment_files = async (id, suffix, setSubmitting) => {
    const formData = new FormData();
    for (let i = 0; i < selectedDocuments.length; i++) {
      const mimeType = selectedDocuments[i].type;
      const type = mimeType.startsWith('image/') ? 1 : 2;
      const newFileName = id + '~' + db_name + '~' + suffix + '~' + selectedDocuments[i].name.replace(' ', '');
      formData.append('files', new File([selectedDocuments[i]], newFileName));
      // formData.append('selectedDocuments', selectedDocuments[i]);
    };

    try {
      const response = await fetch(BASE_URL + `/upload-assignment-documents?maxFiles=${selectedDocuments.length}`, {
        method: 'POST',
        body: formData
      });
      onDialogClose();
      OpenNotification('success', 'Successfully added assignment!');
      console.log(response);
      setSubmitting(false)
      // window.location.reload();
      setSelectedDocuments([]);
      setrender_flag(!render_flag);
      get_assignments();
    } catch (error) {
      console.error('Error:', error);
      // document.getElementById('message').innerText = 'An error occurred during the upload.';
    }
  };




  return (
    <>

      <div className='col-span-1 border   p-4 rounded-lg bg-white py-6 my-2 mx-2'>


        <div className={""}>
          <Formik
            // Remove this initial value
            initialValues={initialData}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting, resetForm }) => {
              // console.log(values);
              create_assignment(values, setSubmitting, resetForm);
            }}
          >
            {({ values, touched, errors, isSubmitting }) => (
              <Form style={{ position: "relative" }}>
                <div className="px-2">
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
                                value={class_options.length > 0 ? class_data.filter((li) => { return li.value == field.value })[0] : ""}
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
                                  );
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
                                    // values.assigned_by = option.teacher_id || 0;
                                    // form.setFieldValue(
                                    //   'assigned_by',
                                    //   option.teacher_id
                                    // );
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
                    }} />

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
                    </div>
                  </FormContainer>

                  <FormContainer>

                    <div className='flex gap-5' style={{ zIndex: "1000" }}>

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
                              menuPlacement='middle-right'
                              clearable={false}
                              value={field.value}
                              onChange={(e) => { handleDatePickerChange(e || '', field, form, values.submission_date) }} />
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
                              clearable={false}
                              // className="z-[2000]"
                              value={field.value}
                              menuPlacement="middle-left"
                              onChange={(e) => { handleSubDatePickerChange(e, field, form, values.assigned_date) }}
                            // popperPlacement="top"
                            />
                          )}
                        </Field>


                      </FormItem>


                    </div>

                  </FormContainer>

                  <FormContainer >
                    <div className='flex justify-end items-center' >


                      <FormItem className="float-right mb-2" style={{ margin: '0' }}>
                        <Field name="document_logo">
                          {({ field, form }) => (
                            <div
                              onClick={() => handleDocumentClick('documentInput')}
                              variant="outlined"
                              className="my-0 py-[6px] px-5 border cursor-pointer rounded-md bg-white font-semibold flex items-center items-center gap-1"
                            >
                              <BsFillCloudUploadFill size={17} className='mt-1' />
                              <span>Upload documents..</span>
                            </div>
                          )}
                        </Field>
                      </FormItem>
                      <div></div>


                    </div>
                    <div className="selected-videos flex flex-wrap ">
                      {selectedDocuments.length > 0 &&
                        selectedDocuments.map((files_1, index) => (
                          <div key={index} className="flex px-2">
                            <div className="flex my-0 py-[6px] relative cursor-pointer rounded-md bg-white font-semibold" style={{ fontSize: "14px" }}>
                              <Tooltip title={files_1.name}>
                                <img src={pdfIcon}
                                  style={{
                                    height: "70px"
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
                  variant="solid"
                  type="submit"
                  size={"sm"}
                  style={{ position: "absolute", bottom: "-82px", right: "0px" }}
                >
                  {"Save"}
                </Button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </>
  )
})

AssignmentPage_1.defaultProps = {
  initialData: {
    class_id: '',
    section_id: '',
    subject_id: '',
    title: '',
    assigned_by: '1',
    assigned_date: new Date(),
    submission_date: '',
    class_name: '',
    section_name: ''
  }
}

export default AssignmentPage_1