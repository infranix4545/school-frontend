import { Card, Checkbox, Button, FormContainer, FormItem, Input, InputGroup, Tooltip, Select, Upload } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { Field, Form, Formik } from 'formik'
import { useSelector } from 'react-redux'
import { create_fee_header_api, get_m_subjects_api, update_fee_header_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import HeadBox from './HeadBox'
import Addon from 'components/ui/InputGroup/Addon'
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import ResizeFile from 'utilities/ResizeImage'

const ChapterForm = ({ insert_data, insert_values, setinsert_values, subject_arr, setsubject_arr, setclass_id, setsubject_id, chapters_arr, update_chapter, get_m_chapters, class_options, update_data, setupdate_data, board_id, get_headers, create_chapters }) => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const current_session = parsed_user_data.session_year;
    // const [class_data, setclass_data] = useState(useSelector((state) => state.base.class_data.classes));
    const class_data = useSelector((state) => state.base.class_data.classes);


    // const [checkboxList, setcheckboxList] = useState(checklist)
    const [selectBox, setSelectBox] = useState(true);
    const [filter_value, setfilter_value] = useState('');
    const [is_paid_flag, setis_paid_flag] = useState(false);
    const [chapter_img, setchapter_img] = useState('');
    const [img_file, setimg_file] = useState('');
    // const [class_id, setclass_id] = useState('');
    // const [subject_id, setsubject_id] = useState('');



    const onFileUpload = (file) => {
        ResizeFile(file[0]).then((result) => {
            setinsert_values({
                ...insert_values,
                chapter_img: file[0].name.replace(' ', ''),
                img_file: result
            })
        })
    }

    const beforeUpload = (file) => {
        let valid = true

        const allowedFileType = ['image/jpeg', 'image/png']
        if (!allowedFileType.includes(file[0].type)) {
            valid = 'Please upload a .jpeg or .png file!'
        }

        return valid
    }



    const update_fee_header = () => {

    }



    useEffect(() => {
        if (update_data?.id > 0) {
            setinsert_values(update_data);
            get_subjects(update_data.class_id)
        }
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



    return (
        <>
            <Card bodyStyle={{
                padding: "5px 15px 0px 15px"
            }}>
                <FormContainer className="px-auto w-full">
                    <div className='mt-2 flex items-center justify-between w-full flex-wrap'>
                        <FormItem
                            className="whitespace-nowrap "
                            style={{ margin: '0px' }}
                            label="Class"
                        >
                            <Select size="sm"
                                options={class_options}
                                value={class_options.length > 0 && class_options.filter((li) => { return li.value == insert_values.class_id })[0]}
                                className="w-[180px]"
                                placeholder="Select class"
                                onChange={(e) => {
                                    setinsert_values({
                                        ...insert_values,
                                        class_id: e.value,
                                        subject_id: ''
                                    })
                                    get_subjects(e.value);
                                    setsubject_id('');
                                    setclass_id(e.value)
                                    // get_m_chapters({ board_id, class_id: e.value })
                                }}
                            />
                        </FormItem>
                        <FormItem
                            className="whitespace-nowrap "
                            style={{ margin: '0px' }}
                            label="Subject"
                        >
                            <Select size="sm" className="w-[180px]"
                                options={subject_arr}
                                isDisabled={!insert_values.class_id}
                                value={subject_arr.length > 0 && subject_arr.filter((li) => { return li.value == insert_values.subject_id })[0]}
                                placeholder="Select subject"
                                onChange={(e) => {
                                    setinsert_values({
                                        ...insert_values,
                                        subject_id: e.value
                                    });
                                    setsubject_id(e.value)
                                    // get_m_chapters({ board_id, class_id, subject_id: e.value })
                                }}
                            />
                        </FormItem>
                    </div>
                    <FormItem
                        className="whitespace-nowrap "
                        style={{ margin: '0px' }}
                        label="Chapter"
                    >
                        <Input size="sm"
                            id="chapter_input"
                            placeholder="Chapter Name.."
                            value={insert_values.chapter_name}
                            onChange={(e) => {
                                setinsert_values({
                                    ...insert_values,
                                    chapter_name: e.target.value
                                })
                            }}
                        />
                    </FormItem>
                    <FormItem
                        className="whitespace-nowrap"
                        style={{ marginTop: '-30px' }}
                        label=<span>&nbsp;</span>
                    >
                        <Upload
                            className="cursor-pointer w-full"
                            onChange={onFileUpload}
                            showList={false}
                            uploadLimit={1}
                            // beforeUpload={beforeUpload}
                            accept="image/*"
                        >
                            <Button variant="twoTone" color="blue-600" type="button" block>
                                {insert_values.chapter_img ?
                                    (insert_values.chapter_img.length > 38 ? insert_values.chapter_img.slice(0, 38) + "..." : insert_values.chapter_img)
                                    : 'Choose chapter image'}
                            </Button>
                        </Upload>
                    </FormItem>

                    <div className='pb-3  flex items-center gap-3' style={{ marginTop: "-15px" }}>
                        <Button size="sm" shape="none" style={{ width: update_data?.id ? "60%" : '100%' }} variant="solid"
                            onClick={() => {
                                if (update_data?.id > 0) {
                                    update_chapter(insert_values, () => {
                                        setinsert_values(insert_data);
                                        document.querySelector("#chapter_input").focus();
                                    })
                                }
                                else {
                                    create_chapters(insert_values, () => {
                                        setinsert_values({
                                            ...insert_values,
                                            chapter_name: '',
                                            chapter_img: '',
                                            img_file: ''
                                        })
                                        document.querySelector("#chapter_input").focus();
                                    })
                                }
                            }}>
                            {update_data?.id ? 'Update chapter' : 'Add chapter'}
                        </Button>
                        {update_data?.id &&
                            <Button size="sm" shape="none" style={{ width: "37%", color: "#fff", backgroundColor: "red" }} onClick={() => {
                                setupdate_data('');
                                setinsert_values({
                                    chapter_name: '',
                                    chapter_img: '',
                                    img_file: '',
                                    subject_id: ''
                                });
                                setsubject_id('');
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