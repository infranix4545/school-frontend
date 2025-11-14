import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, Card } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { RiArrowDropDownLine } from 'react-icons/ri'
import { useDispatch, useSelector } from 'react-redux'
import { create_m_prospectus_api, insert_fee_installments, update_fee_installments_api, update_m_prospectus_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { setClasses } from 'store/base/classSlice'
import concat_array from 'utilities/Concat_array'
import { CleanNumText } from 'utilities/remove_special_chars'
import { isArrayIncluded } from 'utilities/Arrayincluded'

const FeeProfile = ({ stored_arr, classes, setclasses, update_data, deposit_month, setdeposit_month, setupdate_data, get_m_prospectus, p_arr, setprospectus_arr }) => {
    const { user } = useSelector((state) => state?.auth);
    const prospectus_arr = (p_arr && p_arr.length > 0) ? p_arr : [];
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const current_session = parsed_user_data.session_year;
    const [ddl_flag, setddl_flag] = useState(false);
    const [price, setprice] = useState(null);
    const dispatch = useDispatch();

    const month_options = [
        { value: '1', label: "Jan" },
        { value: '2', label: "Feb" },
        { value: '3', label: "Mar" },
        { value: '4', label: "Apr" },
        { value: '5', label: "May" },
        { value: '6', label: "Jun" },
        { value: '7', label: "Jul" },
        { value: '8', label: "Aug" },
        { value: '9', label: "Sept" },
        { value: '10', label: "Oct" },
        { value: '11', label: "Nov" },
        { value: '12', label: "Dec" }
    ];

    const months = month_options.map((item) => {
        return item.value
    })


    const [class_id, setclass_id] = useState(update_data?.id ? update_data.class_id : '');
    // const [classes, setclasses] = useState(update_data?.id ? [update_data.class_id] : [])
    const [installment_no, setinstallment_no] = useState('');
    // const [class_name, setclass_name] = useState('')

    const changeMonth = (month) => {
        if (classes.includes(month)) {
            setclasses(classes.filter((item, index) => { return index != classes.indexOf(month) }));
        }
        else {
            setclasses([...classes, month]);
        }
    }

    const class_data = useSelector((state) => state.base.class_data.classes)
    // console.log(class_data);

    const class_options = class_data.map((item) => {
        return {
            label: item.class,
            value: JSON.stringify(item.id),
            // fee_profile: item.fee_profile,
            // fee_installment: item.fee_installment
        }
    });

    const class_ids = class_options.map((item) => {
        return item.value
    });

    const filled_classes =
        update_data?.id ?
            prospectus_arr?.filter((el) => {
                return ((el.id != update_data?.id) && (isArrayIncluded(class_ids, el.classes.split(","))))
            }).map((el) => {
                return el.classes
            })?.toString().split(',')
            :
            prospectus_arr?.filter((el) => { return isArrayIncluded(class_ids, el.classes.split(",")) }).map((el) => {
                return el.classes
            })?.toString().split(',');

    // const filled_deposit_months = prospectus_arr?.filter((el) => { return classes.includes(el.class_id) }).map((el) => {
    //     return el.deposit_month
    // });

    const empty_data = () => {
        setclasses([]);
        setprice(null);
        setupdate_data('');
        // setclass_id('');
        // setdeposit_month('');
        // setprospectus_arr([]);
    }

    const upd_class_data = () => {
        const new_class_data = class_data.map((el) => {
            if (classes.includes(el.id)) {
                return {
                    ...el,
                    fee_installment: 1
                }
            }
            else {
                return el;
            }
        });
        dispatch(setClasses(new_class_data));
    }

    // const all_months_flag = [...classes, ...concat_array(stored_arr?.filter((el) => {
    //     return classes[0] == el.class_id
    // }).map((el) => {
    //     return el.installment_months.split(',')
    // }))].length == 12;

    const create_fee_installments_func = () => {

        const class_names = class_options.filter((li) => {
            return classes.includes(li.value)
        }).map((li) => {
            return li.label
        }).toString();

        create_m_prospectus_api({
            // insert_data, installment_upd_data, all_months_flag,
            classes: classes.toString(), class_names, price
        }).then((res) => {
            OpenNotification('success', 'Prospectus price created successfully');
            get_m_prospectus();
            empty_data();
        }).catch((err) => {
            console.log(err);
        })
    }

    const update_fee_installments = () => {
        // const installment_upd_data = class_options.filter((el) => {
        //     return classes.includes(el.value);
        // });
        const class_names = class_options.filter((li) => {
            return classes.includes(li.value)
        }).map((li) => {
            return li.label
        }).toString();

        update_m_prospectus_api({
            id: update_data.id,
            classes: classes.toString(),
            class_names,
            price
            // class_id,
            // deposit_month,
            // all_months_flag
        }).then((res) => {
            console.log(res);
            OpenNotification('success', 'Prospectus price updated successfully');
            get_m_prospectus();
            // setupdate_data('');
            empty_data();
        }).catch((err) => {
            console.log(err);
        })
    }



    useEffect(() => {
        if (update_data?.id) {
            setclasses(update_data.classes.split(','));
            setprice(update_data.price);
            // setclass_names(update_data.class_names.split(','));
            // setclass_id(update_data.class_id);
            // setclasses([update_data.class_id])
            // setdeposit_month(update_data.deposit_month);
        }
    }, [update_data]);


    // console.log(update_data?.installment_months);

    const filtered_m_classes = class_ids.filter((el) => {
        return !filled_classes.includes(el);
    });

    console.log({ filled_classes, prospectus_arr, class_ids });



    return (
        <Card id='myDiv' bodyStyle={{
            padding: "5px 15px"
        }}>
            <div className='w-full'>
                <div className='flex justify-between gap-5'>
                    <div className='flex-auto  '>
                        <FormContainer className='my-2 '>
                            <FormItem
                                className="whitespace-nowrap "
                                label="Price"
                            >
                                <Input
                                    size="sm"
                                    placeholder="Price"
                                    value={price}
                                    onChange={(e) => {
                                        setprice(CleanNumText(e.target.value));
                                    }}
                                />
                            </FormItem>
                        </FormContainer>
                    </div>
                    <div className=''>
                        <div className=' flex  items-center pl-[9px]  mt-2 ' >
                            <Checkbox value="Month" className="m-0 p-0 "
                                // style={{ width: '17px', height: '17px', }}
                                checked={classes.length == filtered_m_classes.length}
                                onClick={() => {
                                    if (classes.length == filtered_m_classes.length) {
                                        setclasses([]);
                                    } else {
                                        setclasses(filtered_m_classes);
                                    }
                                }}> </Checkbox>
                            <p className='m-0 p-0' style={{ fontWeight: '600', fontSize: '15px' }}>Classes</p>
                        </div>
                        <div style={{ width: "200px", height: "450px", overflowY: "auto", overflowX: "hidden" }} className="gap-y-0 border px-2">

                            {
                                class_options.map((item) => {
                                    return (
                                        <Checkbox
                                            className="items-center w-full border-b py-1 "

                                            value={item.value}
                                            style={{ fontSize: "18px" }}
                                            disabled={filled_classes.includes(item.value)}
                                            onChange={() => changeMonth(item.value)}
                                            checked={classes.includes(item.value)}
                                        >
                                            <div style={{ fontSize: "13px", whiteSpace: "wrap" }}>
                                                {item.label}
                                            </div>
                                        </Checkbox>
                                    )
                                })
                            }

                        </div>
                    </div>
                </div>
                <div className='w-full flex justify-end py-3 gap-4 pr-1'>
                    <Button variant="solid" size={"sm"} onClick={() => {
                        if ((classes.length > 0) && (price > 0)) {
                            if (update_data?.id) {
                                update_fee_installments()
                            }
                            else {
                                create_fee_installments_func()
                            }
                        }
                        else {
                            OpenNotification('danger', 'Enter all the details!')
                        }
                    }}>
                        {update_data?.id ? 'Update' : 'Save'}
                    </Button>
                    {
                        update_data?.id &&
                        <Button variant="solid" style={{
                            backgroundColor: "red", color: "#fff "
                        }} size={"sm"} onClick={() => {
                            empty_data();
                            setupdate_data();
                        }}>
                            Reset
                        </Button>
                    }
                </div>
            </div>
        </Card >
    )
}

export default FeeProfile