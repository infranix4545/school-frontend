import { Card, Checkbox, Button, FormContainer, FormItem, Input, InputGroup, Tooltip, Select, Upload } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { Field, Form, Formik } from 'formik'
import { useSelector } from 'react-redux'
import { create_fee_header_api, create_m_topics_api, get_m_chapters_api, get_m_subjects_api, update_fee_header_api, update_m_topics_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import HeadBox from './HeadBox'
import Addon from 'components/ui/InputGroup/Addon'
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import ResizeFile from 'utilities/ResizeImage'

const ChapterForm = ({ insert_values, setinsert_values, insert_data, topics_check_arr, setclass_id, setsubject_id, setchapter_id, topics_arr, settopics_arr, board_id, update_data, setupdate_data, class_options }) => {
    const { user } = useSelector((state) => state?.auth);
    // const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    // const current_session = parsed_user_data.session_year;
    // const [class_data, setclass_data] = useState(useSelector((state) => state.base.class_data.classes));


    // const [chapter_img, setchapter_img] = useState('');
    // const [img_file, setimg_file] = useState('');
    // const [class_id, setclass_id] = useState('');
    const [subject_arr, setsubject_arr] = useState([]);
    const [chapter_arr, setchapter_arr] = useState([]);




    useEffect(() => {

    }, [update_data])

    const [header_name, setheader_name] = useState(update_data?.id ? update_data.fee_header : '');
    const [board_name, setboard_name] = useState(update_data?.id ? update_data.board_name : '');


    const get_subjects = (class_id) => {
        get_m_subjects_api({ board_id, class_id }).then((res) => {
            setsubject_arr(res.data.map((el) => {
                return {
                    label: el.subject,
                    value: el.id
                }
            }));
        }).catch((err) => {
            console.log(err);
        })
    }

    const get_chapters = (subject_id) => {
        get_m_chapters_api({ board_id, class_id: insert_values.class_id, subject_id }).then((res) => {
            setchapter_arr(res.data.map((el) => {
                return {
                    label: el.chapter_name,
                    value: el.id
                }
            }));
        }).catch((err) => {
            console.log(err);
        })
    }

    useEffect(() => {
        if (update_data?.id > 0) {
            const u_data = {
                ...update_data,
                subject_id: update_data?.m_chapters_table?.m_subject_table?.id,
                class_id: update_data?.m_chapters_table?.m_class?.id
            }
            console.log(u_data);
            setinsert_values(u_data);
            get_subjects(u_data?.class_id);
            get_chapters(u_data?.subject_id);
        }
    }, [update_data]);

    const create_m_topics = () => {

        const t_name = insert_values.topic.toLowerCase();
        const topic_names = topics_check_arr.filter((li) => {
            return (li.topic.toLowerCase() == t_name) && (li.chapter_id == insert_values.chapter_id)
        });
        if (topic_names.length > 0) {
            const i_data = {
                id: topic_names[0].id,
                ...insert_values
            }
            update_m_topics(i_data);
        }
        else {
            create_m_topics_api({ insert_values }).then((res) => {
                setinsert_values({
                    ...insert_values,
                    topic: '',
                    description: ''
                });
                settopics_arr([
                    {
                        ...res.data.response,
                        m_chapters_table: {
                            id: insert_values.chapter_id,
                            chapter_name: chapter_arr.filter((elem) => { return elem.value == insert_values.chapter_id })[0].label,
                            m_class: {
                                id: insert_values.class_id,
                                class_name: class_options.filter((elem) => { return elem.value == insert_values.class_id })[0].label
                            },
                            m_subject_table: {
                                id: insert_values.subject_id,
                                subject: subject_arr.filter((elem) => { return elem.value == insert_values.subject_id })[0].label
                            }
                        }
                    },
                    ...topics_arr
                ]);
                OpenNotification('success', 'Topic created successfully!');
                document.querySelector("#topic_input").focus();
            }).catch((err) => {
                console.log(err);
            })

        }
    }

    const update_m_topics = (i_values) => {
        const values = i_values || insert_values;
        update_m_topics_api(values).then((res) => {
            settopics_arr(topics_arr.map((li) => {
                if (li.id == values.id) {
                    return {
                        ...li,
                        ...values,
                        m_chapters_table: {
                            id: values.chapter_id,
                            chapter_name: chapter_arr.filter((elem) => { return elem.value == values.chapter_id })[0].label,
                            m_class: {
                                id: values.class_id,
                                class_name: class_options.filter((elem) => { return elem.value == values.class_id })[0].label
                            },
                            m_subject_table: {
                                id: values.subject_id,
                                subject: subject_arr.filter((elem) => { return elem.value == values.subject_id })[0].label
                            }
                        }
                    }
                }
                else {
                    return li
                }
            }));
            OpenNotification('success', 'Topic updated successfully!');
            setinsert_values(insert_data);
            setupdate_data('')
            document.querySelector("#topic_input").focus();
        }).catch((err) => {
            console.log(err);
        })
    }


    return (
        <>
            <Card bodyStyle={{
                padding: "5px 15px 0px 15px"
            }}>
                <FormContainer className="px-auto w-full">
                    <FormItem
                        className="mt-2 whitespace-nowrap "
                        style={{ margin: '0px' }}
                        label="Class"
                    >
                        <Select size="sm"
                            placeholder="Select class"
                            options={class_options}
                            value={class_options.length > 0 ? class_options.filter((li) => { return li.value == insert_values.class_id })[0] : ''}
                            onChange={(e) => {
                                setinsert_values({
                                    ...insert_values,
                                    class_id: e.value,
                                    subject_id: '',
                                    chapter_id: '',
                                    description: '',
                                    topic: ''
                                })
                                get_subjects(e.value);
                                setsubject_id('');
                                setchapter_id('');
                                setclass_id(e.value);
                            }}
                        />
                    </FormItem>
                    <div className='flex items-center justify-between w-full flex-wrap'>
                        <FormItem
                            className="whitespace-nowrap "
                            style={{ margin: '0px' }}
                            label="Subject"
                        >
                            <Select size="sm"
                                className="w-[180px]"
                                placeholder="Select subject"
                                isDisabled={!insert_values.class_id}
                                options={subject_arr}
                                value={subject_arr.length > 0 ? subject_arr.filter((li) => { return li.value == insert_values.subject_id })[0] : ''}
                                onChange={(e) => {
                                    setinsert_values({
                                        ...insert_values,
                                        subject_id: e.value
                                    });
                                    get_chapters(e.value);
                                    setchapter_id('');
                                    setsubject_id(e.value);
                                }}
                            />
                        </FormItem>
                        <FormItem
                            className="whitespace-nowrap "
                            style={{ margin: '0px' }}
                            label="Chapter"
                        >
                            <Select size="sm" className="w-[180px]"
                                placeholder="Select chapter"
                                isDisabled={!insert_values.subject_id}
                                options={chapter_arr}
                                value={chapter_arr.length > 0 ? chapter_arr.filter((li) => { return li.value == insert_values.chapter_id })[0] : ''}
                                onChange={(e) => {
                                    setinsert_values({
                                        ...insert_values,
                                        chapter_id: e.value
                                    });
                                    setchapter_id(e.value);
                                }}
                            />
                        </FormItem>
                    </div>
                    <FormItem
                        className="whitespace-nowrap "
                        style={{ margin: '0px' }}
                        label="Topic"
                    >
                        <Input size="sm"
                            id="topic_input"
                            value={insert_values.topic}
                            placeholder="Topic Name.."
                            onChange={(e) => {
                                setinsert_values({
                                    ...insert_values,
                                    topic: e.target.value
                                })
                            }}
                        />
                    </FormItem>

                    <FormItem
                        className="whitespace-nowrap "
                        style={{ margin: '0px' }}
                        label="Topic Description"
                    >
                        <Input size="sm"
                            textArea
                            placeholder="Description.."
                            value={insert_values.description}
                            onChange={(e) => {
                                setinsert_values({
                                    ...insert_values,
                                    description: e.target.value
                                })
                            }}
                        />
                    </FormItem>

                    <div className='pb-3  flex items-center gap-3' style={{ marginTop: "-15px" }}>
                        <Button size="sm" shape="none" style={{ width: update_data?.id ? "60%" : '100%' }} variant="solid" onClick={() => {
                            if (insert_values.chapter_id && insert_values.topic) {
                                if (update_data?.id) {
                                    update_m_topics();
                                }
                                else {
                                    create_m_topics();
                                }
                            }
                            else {
                                OpenNotification('danger', 'Chapter & Topic name are required');
                            }
                        }}>
                            {update_data?.id ? 'Update Topic' : 'Add Topic'}
                        </Button>
                        {update_data?.id &&
                            <Button size="sm" shape="none" style={{ width: "37%", color: "#fff", backgroundColor: "red" }} onClick={() => {
                                setupdate_data('');
                                setinsert_values({
                                    topic: '',
                                    description: '',
                                    chapter_id: '',
                                    subject_id: '',
                                    class_id: ''
                                });
                                setchapter_id('');
                                setsubject_id('');
                                setclass_id('');
                            }}>
                                Reset
                            </Button>
                        }
                    </div>
                </FormContainer>
            </Card>
        </>
    )
}

export default ChapterForm