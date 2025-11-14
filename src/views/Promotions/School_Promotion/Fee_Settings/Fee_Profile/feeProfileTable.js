import { Select, Table, Button, Input, Radio } from 'components/ui'
import { HiCheck, HiPencilAlt, HiTrash, HiX } from 'react-icons/hi'
import React, { useEffect, useState } from 'react'
import { create_feeprofile, delete_fee_profile_api, get_fee_headers_api, get_fee_profile_api, save_fee_profile_api, update_fee_header_api, update_fee_profile_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { useSelector } from 'react-redux'
import Fee_months_modal from './Fee_months_modal'
const { Tr, Th, Td, THead, TBody } = Table
const FeeProfileTable = ({ update_data, setupdate_data, profile_arr, setprofile_arr, get_fee_profile }) => {
    const [header_arr, setheader_arr] = useState([])
    const [class_id, setclass_id] = useState('')
    const [class_name, setclass_name] = useState('')
    const class_data = useSelector((state) => state.base.class_data.classes);
    const setupdate_profileData = (item) => {
        setupdate_data('');
        setTimeout(() => {
            setupdate_data({
                ...item,
                m_fee_months: item.m_fee_months
            });
        }, 1);
    };

    const delete_fee_profile = (item) => {
        // alert(id);
        console.log(item);
        const fee_header = item.fee_header;
        const class_name = class_data.filter((el) => { return el.id == class_id })[0].class.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
        // const class_name = item.m_fees[0]?.class_table[0]?.class ? item.m_fees[0]?.class_table.class[0]?.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ') : ''
        const updated_classes = item.classes.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ') == '0'
            ?
            class_data.filter((el) => {
                return el.id != class_id;
            }).map((el) => {
                return el.id
            }).toString()
            : item.classes.split(',').map((el) => {
                return el.replace(/\s/g, '');
            }).filter((el) => {
                return el != class_id
            }).toString();

        const updated_class_names =
            item.classes.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ') == '0'
                ?
                class_data.filter((el) => {
                    return el.class.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ') != class_name;
                }).map((el) => {
                    return el.class.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ')
                }).toString()
                :
                item.class_names.split(',').filter((el) => {
                    return el.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ').toLowerCase() != class_name.toLowerCase()
                }).map((el) => {
                    return el.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
                }).toString();

        // console.log({ item, class_data, fee_header, class_id, updated_classes, class_name, updated_class_names });

        const header_api_data = {
            id: item.id,
            classes: updated_classes,
            fee_header: item.fee_header,
            class_names: updated_class_names,
            deleted: true,
            class_id,
            fee_head: item.m_fees[0].fee_head
        }
        console.log({ item, class_data: class_data[0], header_api_data });
        update_fee_header_api(header_api_data).then((res) => {
            console.log(res.data);
            OpenNotification('success', 'Profile deleted successfully');
            get_fee_profile(class_id);
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occurred')
        })
    }

    // const class_data = useSelector((state) => state.base.class_data.classes)

    const class_options = [
        // {
        //     label: 'All',
        //     value: null
        // },
        ...class_data.map((item) => {
            return {
                label: item.class,
                value: item.id
            }
        })
    ]

    const get_headers = (id) => {
        get_fee_headers_api({
            class_id: id
        }).then((res) => {
            setheader_arr(res.data.map((item) => {
                return {
                    label: item.fee_header,
                    value: item.id
                }
            }));
        }).catch((err) => {
            console.log(err);
        })
    };

    const import_fee_profile = (id) => {
        get_fee_profile_api({
            class_id: id ? id : null
        }).then((res) => {
            console.log(res.data);
            const resp_data = res.data.filter((el) => {
                return el.m_fees.length > 0
            })

            if (resp_data.length > 0) {
                const head_ids = resp_data.map((el) => {
                    return el.id
                });

                const new_arr = profile_arr.map((el) => {
                    if (head_ids.includes(el.id)) {
                        const arr_elem = resp_data.filter((li) => { return li.id == el.id })[0].m_fees[0];


                        const p_m_fee = el.m_fees.length > 0 ? el.m_fees.filter((li) => {
                            return (li.class_id && li.class_id == class_id)
                        }) : '';

                        const mf_id = p_m_fee && (p_m_fee.length > 0) ? { id: p_m_fee[0].id } : {};
                        const mf_new_item = p_m_fee && (p_m_fee.length > 0) ? { new_item: false } : { new_item: true };

                        const similar_months = p_m_fee && (p_m_fee.length > 0) ? p_m_fee[0].m_fee_months.map((li) => {
                            return li.month
                        }) : [];

                        console.log({ arr_elem, p_m_fee, similar_months });

                        const arr_months = similar_months && similar_months.length > 0 ?
                            arr_elem.m_fee_months.map((elem) => {
                                if (similar_months.includes(elem.month)) {
                                    return {
                                        month: elem.month,
                                        is_deleted: 'false',
                                        new: 'false'
                                    }
                                }
                                else {
                                    return {
                                        month: elem.month,
                                        is_deleted: 'false',
                                        new: 'true'
                                    }
                                }
                            })
                            : arr_elem.m_fee_months.map((elem) => {
                                return {
                                    month: elem.month,
                                    is_deleted: 'false',
                                    new: 'true'
                                }
                            })




                        return {
                            ...el,
                            ...mf_new_item,
                            m_fees: [
                                {
                                    ...mf_id,
                                    amount: arr_elem.amount,
                                    student_type: arr_elem.student_type,
                                    m_fee_months: arr_months
                                }
                            ]
                        }
                    }
                    return el
                })

                console.log(new_arr);

                setprofile_arr(new_arr);
            }
            else {
                OpenNotification('danger', 'This class has no fees associated with it!')
            }
        }).catch((err) => {
            OpenNotification('danger', 'Some error occured!')
            console.log(err);
        })
    }

    const month_options = [
        {
            value: '1',
            label: 'Jan'
        },
        {
            value: '2',
            label: 'Feb'
        },
        {
            value: '3',
            label: 'Mar'
        },
        {
            value: '4',
            label: 'Apr'
        },
        {
            value: '5',
            label: 'May'
        },
        {
            value: '6',
            label: 'Jun'
        },
        {
            value: '7',
            label: 'Jul'
        },
        {
            value: '8',
            label: 'Aug'
        },
        {
            value: '9',
            label: 'Sept'
        },
        {
            value: '10',
            label: 'Oct'
        },
        {
            value: '11',
            label: 'Nov'
        },
        {
            value: '12',
            label: 'Dec'
        }
    ]


    const update_fee_profile = (item) => {
        const new_months = item.m_fees[0].m_fee_months.filter((el) => {
            return (el.new == 'true') && (el.is_deleted == 'false')
        }).map((el) => { return el.month });
        const delete_months = item.m_fees[0].m_fee_months.filter((el) => {
            return (el.is_deleted == 'true') && (el.id > 0)
        }).map((el) => { return el.id });
        const rest_data = item.m_fees[0];
        const extra_fee = item.extra_fee;
        console.log({ new_months, delete_months });
        update_fee_profile_api({
            new_months,
            delete_months,
            extra_fee,
            ...rest_data
        }).then((res) => {
            OpenNotification('success', 'Fee profile updated successfully');
            get_fee_profile(class_id);
        }).catch((err) => {
            console.log(err);
        })
    }

    const create_fee_profile = (item) => {
        const month_arr = item.m_fees[0].m_fee_months?.map((el) => { return el.month });
        const student_type = item.m_fees[0].student_type;
        const amount = item.m_fees[0].amount;
        const fee_head = item.id;
        const extra_fee = item.extra_fee;
        create_feeprofile({ extra_fee, month_arr, student_type: parseInt(student_type), amount, fee_head: parseInt(fee_head), class_id: parseInt(class_id) }).then((res) => {
            get_fee_profile(class_id);
            OpenNotification('success', 'Fee profile created successfully');
        }).catch((err) => {
            console.error(err);
        })
    }

    const save_profile = () => {
        const new_items = profile_arr.filter((el) => {
            return ((el.m_fees[0]?.m_fee_months?.length > 0 || el.extra_fee == true) && el.m_fees[0]?.amount > 0) && (el.new_item)
        });

        const old_items = profile_arr.filter((el) => {
            return ((el.m_fees[0]?.m_fee_months?.length > 0 || el.extra_fee == true) && el.m_fees[0]?.amount > 0) && (!el.new_item)
        });

        const defaulter_items = profile_arr.filter((el) => {
            console.log({ months: el.m_fees[0]?.m_fee_months?.length, extra_fee: el.extra_fee, amt: el.m_fees[0]?.amount });

            const condition_1 = (!(el.m_fees[0]?.m_fee_months?.length > 0) && (el.extra_fee == false)) && (el.m_fees[0]?.amount > 0)
            const condition_2 = ((el.m_fees[0]?.m_fee_months?.length > 0) && (el.extra_fee == false)) && !(el.m_fees[0]?.amount > 0)

            console.log({ condition_1, condition_2 });

            return condition_1 || condition_2;
        });

        // console.log(defaulter_items);

        if (defaulter_items.length > 0) {
            OpenNotification('danger', 'Enter both fields!!')
        }
        else {
            save_fee_profile_api({ new_items, old_items, class_id: parseInt(class_id) }).then((res) => {
                // get_fee_profile(class_id);
                activate_change_row('all', false, 'all');
                OpenNotification('success', 'Fee profile created successfully');
            }).catch((err) => {
                console.error(err);
            })
        }
    }



    const activate_change_row = (item, val, rows) => {
        setprofile_arr(profile_arr.map((el) => {
            if (rows == 'all') {
                return {
                    ...el,
                    activated_change: val
                }
            }
            else if (el.id == item.id) {
                return {
                    ...el,
                    activated_change: val
                }
            }
            else {
                return el
            }
        }))
    }

    const s_type_options = [
        {
            value: 1,
            label: 'New'
        },
        {
            value: 2,
            label: 'Old'
        },
        {
            value: 0,
            label: 'Both'
        },
    ]

    const customStyles = {
        control: (provided) => ({
            ...provided,
            backgroundColor: '#fff',
        }),
    };



    return (
        <div className=''>
            <div className='flex items-center justify-between'>
                <div className='flex items-center xl:w-6/12  mt-2'>
                    <Select className="w-[200px]" placeholder="Class" size={"sm"} options={class_options} onChange={(e) => {
                        get_fee_profile(e.value);
                        get_headers(e.value);
                        setclass_id(e.value);
                        setclass_name(e.label)
                    }} />
                    <Select className="ml-4 w-[200px]" placeholder="Import profile.." size={"sm"} options={class_options} onChange={(e) => {
                        import_fee_profile(e.value);
                        // get_fee_profile(e.value);
                        // get_headers(e.value);
                        // setclass_id(e.value);
                        // setclass_name(e.label)
                    }} />
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        onClick={() => {
                            get_fee_profile(class_id);
                        }}
                        disabled={!class_id} style={{ backgroundColor: "red", color: "#fff" }} size='sm'>Reset</Button>
                    <Button
                        onClick={save_profile}
                        disabled={!class_id} style={{ backgroundColor: "rgb(79 70 229/var(--tw-bg-opacity))", color: "#fff" }} size='sm'>Save</Button>
                </div>
            </div>
            <div className=' mt-2 border' style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                <Table className="h-full">
                    <THead>
                        <Tr>
                            <Th style={{ textAlign: "center" }}>#</Th>
                            <Th style={{ textAlign: "center" }}>Head</Th>
                            <Th style={{ textAlign: "center" }} >Amount</Th>
                            <Th style={{ textAlign: "center", width: "300px" }}>Months</Th>
                            <Th style={{ textAlign: "center", width: "220px" }} > S.Type</Th>
                            <Th style={{ textAlign: "center" }} > Action</Th>
                        </Tr>
                    </THead>
                    <TBody style={{ backgroundColor: "#fff", minHeight: "400px" }}>
                        {
                            (class_id && profile_arr.length > 0) &&
                            profile_arr.map((item, index) => {
                                const m_fee = item?.m_fees[0];
                                const m_fee_months = m_fee?.m_fee_months?.filter((item) => { return item.is_deleted == 'false' })?.map((item) => { return item.month });
                                return (
                                    <Tr key={index} style={{ height: "50px" }}>
                                        <Td style={{ margin: '0px', textAlign: "center" }}>
                                            {index + 1}
                                        </Td>
                                        <Td style={{ margin: '0px', padding: '10px 0px 10px 20px', textAlign: "start" }}>
                                        <div style={{ position: "relative" }}>
                                            {item.extra_fee && <div style={{
                                                position: "absolute", backgroundColor: "rgb(99 102 241/var(--tw-bg-opacity))",
                                                height: "6px", width: "6px", borderRadius: "50%", left: "-12px", top: "8px"
                                            }}></div>}
                                            {item.fee_header}
                                        </div>
                                        </Td>
                                        <Td style={{ margin: '0px', padding: '0px', textAlign: "center", maxWidth: "60px" }}>
                                            <Input
                                                id={"fee_" + (index + 1)}
                                                size="sm"
                                                className="w-28"
                                                value={m_fee?.amount}
                                                style={{ backgroundColor: "#fff", textAlign: "center" }}
                                                onChange={(e) => {
                                                    setprofile_arr(profile_arr.map((ele, m) => {
                                                        if (m == index) {
                                                            return {
                                                                ...ele,
                                                                m_fees: [{
                                                                    ...m_fee,
                                                                    amount: e.target.value.replace(/\D/g, "")
                                                                }],
                                                                activated_change: true
                                                            }
                                                        }
                                                        else {
                                                            return {
                                                                ...ele,
                                                                activated_change: false
                                                            };
                                                        }
                                                    }));
                                                    console.log(profile_arr);
                                                }}
                                            />
                                        </Td>
                                        <Td className="hover:cursor-pointer h-full" style={{ position: "relative", padding: '3px 10px', display: "flex", alignItems: "center", textAlign: "center" }}>


                                            {
                                                item.extra_fee &&
                                                <div className={'w-full h-full '} style={{
                                                    display: "flex", justifyContent: "center", alignItems: "center"
                                                }}>
                                                    <span>
                                                        Extra Fee
                                                    </span>
                                                </div>
                                            }
                                            {
                                                item.extra_fee == false &&
                                                <Fee_months_modal
                                                    element={item}
                                                    m_fee_months={m_fee_months}
                                                    month_options={month_options}
                                                    setprofile_arr={setprofile_arr}
                                                    profile_arr={profile_arr}
                                                />
                                            }

                                        </Td>
                                        <Td style={{ margin: '0px', padding: '0px', textAlign: "center", maxWidth: "100px" }}>


                                            <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                                {
                                                    s_type_options.map((li) => {
                                                        return (
                                                            <Radio
                                                                className="mx-1"
                                                                onChange={(e) => {
                                                                    setprofile_arr(profile_arr.map((ele) => {
                                                                        if (ele.id == item.id) {
                                                                            return {
                                                                                ...ele,
                                                                                m_fees: [{
                                                                                    ...m_fee,
                                                                                    student_type: e
                                                                                }],
                                                                                activated_change: true
                                                                            }
                                                                        }
                                                                        else {
                                                                            return {
                                                                                ...ele,
                                                                                activated_change: false
                                                                            };
                                                                        }
                                                                    }))
                                                                }}
                                                                checked={(m_fee?.student_type ? m_fee?.student_type : 0) == li.value}
                                                                value={li.value}>{li.label}</Radio>
                                                        )
                                                    })
                                                }

                                            </div>
                                        </Td>
                                        <Td style={{ margin: '0px', padding: '0px', textAlign: "center" }}>
                                            {item.activated_change &&
                                                <Button
                                                    className="mb-1 border-0 mx-1 "
                                                    style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                                    icon={
                                                        <HiCheck onClick={() => {
                                                            if (item.m_fees[0].m_fee_months?.length > 0
                                                                &&
                                                                item.m_fees[0].amount > 0
                                                            ) {
                                                                if (item.new_item) {
                                                                    create_fee_profile(item)
                                                                }
                                                                else {
                                                                    update_fee_profile(item);
                                                                }
                                                            }
                                                            else if (item.m_fees[0].amount > 0 && item.extra_fee == true) {
                                                                if (item.new_item) {
                                                                    create_fee_profile(item)
                                                                }
                                                                else {
                                                                    update_fee_profile(item);
                                                                }
                                                            }
                                                            else {
                                                                OpenNotification('danger', 'Enter all fields');
                                                            }
                                                        }} />
                                                    }
                                                />
                                            }
                                            {
                                                item.activated_change &&
                                                <Button
                                                    className="mb-1 border-0 mx-1 "
                                                    style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                                    icon={<HiX
                                                        onClick={() => {
                                                            activate_change_row(item, false);
                                                            get_fee_profile(class_id);
                                                        }}
                                                    />}
                                                />
                                            }
                                            <Button
                                                className="mb-1 border-0 mx-1"
                                                style={{ width: '25px', height: '25px', color: '#a2a2a2' }}
                                                onClick={() => {
                                                    Openconfirm_dialog('Delete', 'Do you want to delete this profile?', () => {
                                                        delete_fee_profile(item);
                                                    })
                                                }}
                                                icon={<HiTrash />}
                                            />
                                        </Td>
                                    </Tr>
                                )
                            })
                        }
                    </TBody>
                </Table>
                {
                    !class_id &&
                    <div className="flex justify-center items-center w-full" style={{ height: "200px", backgroundColor: "#fff" }}>
                        <p className="font-bold text-xl ">
                            Please select a class
                        </p>
                    </div>
                }
            </div>
        </div>
    )
}
export default FeeProfileTable