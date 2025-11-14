import { Card, Checkbox, Button, FormContainer, FormItem, Input, InputGroup, Tooltip } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { Field, Form, Formik } from 'formik'
import { useSelector } from 'react-redux'
import { create_fee_header_api, update_fee_header_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import HeadBox from './HeadBox'
import Addon from 'components/ui/InputGroup/Addon'
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'

const Class_Form = ({ header_arr, setheader_arr, update_data, setupdate_data, get_headers }) => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const current_session = parsed_user_data.session_year;
    const [class_data, setclass_data] = useState(useSelector((state) => state.base.class_data.classes));

    const checklist = update_data?.id && update_data.classes.includes('0') ?
        [0, ...class_data.map((item) => { return item.id })] :
        update_data?.id ?
            [...update_data.classes.split(",").map((item) => {
                console.log(item);
                return parseInt(item.replace(/\s/g, ''));
            })]
            :
            []

    const [checkboxList, setcheckboxList] = useState(checklist)
    const [selectBox, setSelectBox] = useState(true);
    const [filter_value, setfilter_value] = useState('');
    const [is_paid_flag, setis_paid_flag] = useState(false);

    const create_header = () => {
        console.log({
            header_name,
            board_name,
            checkboxList: checkboxList.map((li) => {
                return {
                    id: li,
                    amount: document.querySelector("#input_" + li).value
                }
            }),
            is_paid_flag
        });

        const insert_data = checkboxList.map((li) => {
            return {
                board_name,
                class_id: li,
                price: document.querySelector("#input_" + li).value,
                // subject ,
                // subject_code,
                is_paid: is_paid_flag,
            }
        })

    }


    const update_fee_header = () => {
        const class_names = class_data.filter((item) => {
            return checkboxList.toString().includes(item.id)
        }).map((item) => {
            return item.class
        });

        const delete_class_headers = class_data.filter((item) => {
            return !checkboxList.toString().includes(item.id)
        }).map((item) => {
            return item.id
        });

        const all_classes = class_data.map((el) => {
            return el.id
        })

        console.log(delete_class_headers);

        const clean_checklist = checkboxList.filter((el) => {
            return el > 0
        })

        const header_api_data = {
            id: update_data.id,
            classes: checkboxList.includes(0) ? '0' : clean_checklist.toString(),
            fee_header: header_name,
            class_names: checkboxList.includes(0) ? "All Classes" : class_names.toString(),
            extra_fee: is_paid_flag,
            enable_classes: checkboxList.includes(0) ? all_classes : clean_checklist,
            delete_class_headers,
            deleted: (delete_class_headers && delete_class_headers.length > 0) ? true : false
        }
        console.log(header_api_data);
        update_fee_header_api(header_api_data).then((res) => {
            console.log(res.data);
            OpenNotification('success', 'Header updated successfully');
            setheader_name('');
            setcheckboxList([]);
            get_headers();
            setis_paid_flag(false);
            setupdate_data('')
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occurred')
        })
    }



    useEffect(() => {
        setcheckboxList(checklist);
        setheader_name(update_data.fee_header);
        setis_paid_flag(update_data.extra_fee);
    }, [update_data])

    const [header_name, setheader_name] = useState(update_data?.id ? update_data.fee_header : '');
    const [board_name, setboard_name] = useState(update_data?.id ? update_data.board_name : '');

    return (
        <>
            <Card bodyStyle={{
                padding: "5px 15px 0px 15px"
            }}>
                <FormContainer className="px-auto">
                    <FormItem
                        className=" mt-2  whitespace-nowrap "
                        style={{ margin: '0px' }}
                        label="Subject"
                    >
                        <InputGroup size="sm" >
                            <Input size="sm" value={header_name}
                                placeholder="Subject Name.."
                                onChange={(e) => {
                                    document.querySelector("#selectInput").autoFocus = "";
                                    setheader_name(e.target.value)
                                }}
                            />
                            <Addon>
                                <Tooltip title="Paid">
                                    <Checkbox checked={is_paid_flag} onChange={() => {
                                        setis_paid_flag(!is_paid_flag);
                                    }} />
                                </Tooltip>
                            </Addon>
                        </InputGroup>
                    </FormItem>
                    <FormItem
                        className="whitespace-nowrap "
                        style={{ margin: '0px' }}
                        label="Board"
                    >
                        <Input size="sm" value={board_name}
                            placeholder="Board Name.."
                            onChange={(e) => {
                                document.querySelector("#selectInput").autoFocus = "";
                                setboard_name(e.target.value)
                            }}
                        />
                    </FormItem>
                </FormContainer>
            </Card>
        </>
    )
}

export default Class_Form