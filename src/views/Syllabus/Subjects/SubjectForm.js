import { Card, Checkbox, Button, FormContainer, FormItem, Input, InputGroup, Tooltip, Select } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { Field, Form, Formik } from 'formik'
import { useSelector } from 'react-redux'
import { create_fee_header_api, create_m_subjects_api, create_subject_api, update_fee_header_api, update_m_subjects_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import HeadBox from './HeadBox'
import Addon from 'components/ui/InputGroup/Addon'
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'

const FeeHeadForm = ({ master_subjects, checkboxList, setcheckboxList, board_id, subject_name, setsubject_name, setboard_id, setclass_arr, subject_arr, setsubject_arr, get_subjects, get_classes, header_arr, setheader_arr, update_data, setupdate_data, get_headers, class_arr, board_options }) => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const current_session = parsed_user_data.session_year;
    // const [class_data, setclass_data] = useState(useSelector((state) => state.base.class_data.classes));
    // const [class_data, setclass_data] = useState('');
    const class_data = class_arr;

    // const checklist = update_data?.id && update_data.classes.includes('0') ?
    //     [0, ...class_data.map((item) => { return item.id })] :
    //     update_data?.id ?
    //         [...update_data.classes.split(",").map((item) => {
    //             console.log(item);
    //             return parseInt(item.replace(/\s/g, ''));
    //         })]
    //         :
    //         []


    const [selectBox, setSelectBox] = useState(true);
    const [filter_value, setfilter_value] = useState('');
    const [is_paid_flag, setis_paid_flag] = useState(false);
    // const [board_id, setboard_id] = useState('');

    const create_m_subject = () => {
        // if()
        const subject_arr_names = subject_arr.length > 0 ? subject_arr.map((li) => { return li.subject.toLowerCase() }) : '';
        const s_name = subject_name.toLowerCase();
        if (subject_arr_names.includes(s_name)) {
            const u_sub_id = subject_arr.length > 0 ? subject_arr.filter((el) => {
                return el.subject.toLowerCase() == s_name
            }) : ''
            const insert_data = {
                board_id,
                classes: checkboxList.toString(),
                subject: u_sub_id[0]?.subject,
                id: u_sub_id[0]?.id
            }
            update_fee_header(insert_data);
        }
        else {
            const insert_data = {
                board_id,
                classes: checkboxList.toString(),
                subject: subject_name
            }
            console.log(insert_data);
            create_m_subjects_api(insert_data).then((res) => {
                console.log(res.data);
                OpenNotification('success', 'Subject created successfully');
                setsubject_name('');
                setcheckboxList([]);
                setupdate_data('');
                setsubject_arr([
                    res.data.response,
                    ...subject_arr
                ]);
                document.querySelector("#subject_input").focus();
            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occurred')
            })
        }

    }


    const update_fee_header = (u_data) => {
        const insert_data = u_data || {
            board_id,
            classes: checkboxList.toString(),
            subject: subject_name,
            id: update_data?.id
        }
        update_m_subjects_api(insert_data).then((res) => {
     
            OpenNotification('success', 'Subject updated successfully');
            setsubject_name('');
            setcheckboxList([]);
            // get_headers();
            // setis_paid_flag(false);
            setsubject_arr(subject_arr.map((li) => {
                if (li.id == insert_data?.id) {
                    return {
                        ...li,
                        ...insert_data
                    }
                }
                else {
                    return li
                }
            }))
            setupdate_data('');
            // document.querySelector("#subject_input").focus();
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occurred')
        })
    }



    useEffect(() => {
        if (update_data?.id > 0) {
            setcheckboxList(update_data?.classes.split(',').map((li) => { return parseInt(li) }));
            setsubject_name(update_data.subject);
            // setboard_id(update_data?.board_id);
        }
        // setis_paid_flag(update_data.extra_fee);
    }, [update_data])

    const [header_name, setheader_name] = useState(update_data?.id ? update_data.fee_header : '');
    const [board_name, setboard_name] = useState(update_data?.id ? update_data.board_name : '');

    useEffect(() => {
        if (board_id > 0 && update_data == '') {
            get_subjects(board_id);
            setcheckboxList([]);
        }
    }, [board_id]);
    const options = master_subjects?.map((item) => {
        return { label: item?.subject, value: item?.id }
    })
    return (
        <>
            <Card bodyStyle={{
                padding: "5px 15px 0px 15px"
            }}>
                <FormContainer className="px-auto">
                    {/* <FormItem
                        className="mt-2 whitespace-nowrap "
                        style={{ margin: '0px' }}
                        label="Subject"
                    >
                        <Input size="sm" id="subject_input" value={subject_name}
                            placeholder="Subject Name.."
                            onChange={(e) => {
                                setsubject_name(e.target.value)
                            }}
                        />
                    </FormItem> */}
                    <FormItem
                        asterisk
                        label="Select"

                    >


                        <Select
                            options={options}
                            value={options.filter(
                                (option) =>
                                    option.value ===
                                    subject_name
                            )}
                            onChange={(option) => {
                                console.log("option",option);
                                
                                setsubject_name(option.label)
                            }

                            }
                        />


                    </FormItem>
                    <FormItem
                        className="whitespace-nowrap  "
                        style={{ margin: '0px' }}
                        label="Class "
                    >
                        <HeadBox
                            filter_value={filter_value}
                            setfilter_value={setfilter_value}
                            header_name={header_name}
                            checkboxList={checkboxList}
                            setcheckboxList={setcheckboxList}
                            update_fee_header={update_fee_header}
                            create_m_subject={create_m_subject}
                            update_data={update_data}
                            class_data={class_data}
                            setheader_name={setheader_name}
                            setupdate_data={setupdate_data}
                            board_name={board_name}
                            is_paid_flag={is_paid_flag}
                            board_id={board_id}
                            subject_name={subject_name}
                            setsubject_name={setsubject_name}
                        />
                    </FormItem>
                </FormContainer>
            </Card>
        </>
    )
}

export default FeeHeadForm