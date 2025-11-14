import { Button, Card, Checkbox, Input } from 'components/ui'
import React, { useEffect, useRef, useState } from 'react'
import { CiPercent } from 'react-icons/ci'
import { IoMdArrowDropright } from 'react-icons/io'
import FeeexemTable from './FeeexemTable'
import OpenNotification from 'utilities/ToastNotification'
import { HiX } from 'react-icons/hi'
import exemption_pic from "assets/ui/fee_exemption.png"
import { insert_st_exemptions_api } from 'services/SchoolService'

const FeeExemption = ({ promotion_id,reg_no, student_settings, org_head_arr, head_arr, sethead_arr, paid_exemptions, setpaid_exemptions }) => {
    const inputRef = useRef([]);
    // const [head_arr, sethead_arr] = useState([
    //     {
    //         checked: false,
    //         header: 'Tution fee',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Uniform',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Books,Stationary',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Commute costs',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Infrastructure fund',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Admission',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Readmission',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Lab',
    //         exemp: ''
    //     },
    //     {
    //         checked: false,
    //         header: 'Activity',
    //         exemp: ''
    //     }
    // ]);

    const [selected_fee_arr, setselected_fee_arr] = useState([]);
    const [selected_exemptions, setselected_exemptions] = useState([]);

    const [head_label, sethead_label] = useState(head_arr[0]);
    const [head_value, sethead_value] = useState('');
    // const [org_head_arr, setorg_head_arr] = useState(head_arr);

    const add_fee_exemption = () => {
        const fault_arr = h_arr.filter((ele) => {
            return (ele.checked && !(ele.exemp && ele.exemp > 0))
        });
        const new_arr = [...h_arr.filter((ele) => {
            return (ele.checked && (ele.exemp && ele.exemp > 0))
        }), ...paid_exemptions];

        const new_exemp = h_arr.filter((ele) => {
            return (ele.checked && (ele.exemp && ele.exemp > 0))
        });

        if (fault_arr?.length == 0) {
            insert_st_exemptions_api({
                promotion_id,
                exemptions: new_exemp.map((el) => {
                    return {
                        fee_header_id: el.id,
                        exemption: el.exemp,
                        exempted_by: 1,
                        promotion_id
                    }
                })
            }).then((res) => {
                console.log(res.data);
                OpenNotification('success', 'Exemption added successfully');
                setpaid_exemptions(new_arr);
                sethead_arr(h_arr.filter((item, ind) => {
                    return !new_arr.map((el) => { return el.id }).includes(item.id)
                }).map((li) => {
                    return {
                        ...li,
                        exemp: '',
                        checked: false
                    }
                }));
                setselected_fee_arr([])
            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occurred')
            })
        }
        else {
            OpenNotification('danger', 'Enter exemption first!')
        }
    }

    const h_arr = head_arr.filter((el) => {
        return !paid_exemptions.map((item) => { return item?.fee_header_id }).includes(el.id)
    })

    const [filt_value, setfilt_value] = useState('');

    useEffect(() => {
        console.log(org_head_arr);
        if (filt_value == '') {
            sethead_arr(org_head_arr);
        }
        else {
            sethead_arr(head_arr.filter((el) => {
                return JSON.stringify(el.fee_header).toLowerCase().includes(filt_value.toLowerCase());
            }));
        }
    }, [filt_value])


    return (
        <>
            <div className='flex flex-wrap gap-8'>
                <div style={{ flex: 1 }} className="w-full md:max-w-[400px] ">
                    <div
                        className="w-full p-0 m-0 flex flex-col justify-between"
                        style={{ border: "1px solid #E8E8E8", borderRadius: "10px" }}
                    >
                        <div className='relative' ><input
                            className="bg-white-500 ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm text-gray-500 dark:text-gray-100"
                            placeholder="Subject here.."
                            style={{ borderRadius: "10px 10px 0px 0px" }}
                            value={filt_value}
                            onChange={(e) => {
                                setfilt_value(e.target.value);
                            }}
                        />
                            <div className='absolute  top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2   '>
                                <HiX className='cursor-pointer text-lg'
                                    onClick={() => {
                                        setfilt_value('');
                                    }}
                                /></div>
                        </div>
                        <p
                            style={{ backgroundColor: "#F9FAFC", borderRadius: "10px 10px 0px 0px" }}
                            className="relative flex items-center justify-between border-b p-2 font-semibold cursor-pointer"
                        >
                            <span>Fee head</span>
                            <span style={{ position: "absolute", right: 120 }}>Price</span>
                            <span>Exempt in %</span>
                        </p>
                        <div
                            style={{ backgroundColor: "#fff", borderRadius: "0px 0px 10px 10px" }}
                            className='h-[335px] overflow-auto'>
                            {
                                h_arr.length > 0 &&
                                h_arr.map((item, index) => {
                                   
                                    return (
                                        <div
                                            key={index}
                                            className={
                                                "relative flex items-center justify-between rounded-none py-1 px-2 hover:bg-slate-100 cursor-pointer user-select border-b"
                                            }>
                                            <div
                                                onClick={(e) => {
                                                    const check_val = item.checked == false ? true : false;
                                                    sethead_arr(h_arr.map((ele, el_id) => {
                                                        if (el_id == index) {
                                                            return {
                                                                ...ele,
                                                                checked: check_val
                                                            }
                                                        }
                                                        else {
                                                            return ele;
                                                        }
                                                    }))
                                                }}
                                                style={{
                                                    width: "78%"
                                                }}>
                                                <Checkbox
                                                    // checked={selected_fee_arr.length > 0 ? (selected_fee_arr.filter((elem) => { return JSON.stringify(elem) == JSON.stringify(item) }).length ? true : false) : false}
                                                    checked={item.checked}
                                                    color="green-500"
                                                >
                                                    <span
                                                    >
                                                        {item.fee_header}
                                                    </span>
                                                </Checkbox>
                                            </div>
                                            <span style={{ position: "absolute", right: 120 }}>
                                                {"₹ " + (item.m_fees?.amount ? item.m_fees?.amount : item?.m_fees[0]?.amount)}
                                            </span>
                                            <input
                                                // ref={(ref) => (inputRef.current[index] = ref)}
                                                // id={'fee_input' + index}
                                                size="sm"
                                                className={"w-20 h-7 border rounded text-center"}
                                                placeholder="%"
                                                value={item.exemp}
                                                onChange={(e) => {
                                                    sethead_arr(h_arr.map((ele, id) => {
                                                        console.log({ id, index, ele, item });
                                                        if (id == index) {
                                                            return {
                                                                ...ele,
                                                                exemp: e.target.value,
                                                                m_fee: {
                                                                    amount: item.m_fees?.amount ? item.m_fees?.amount : item.m_fees[0]?.amount
                                                                }
                                                            }
                                                        }
                                                        else {
                                                            return ele;
                                                        }
                                                    }));
                                                }}
                                                disabled={!item.checked}
                                            // disabled={selected_fee_arr.length > 0 ? (selected_fee_arr.filter((elem) => { return JSON.stringify(elem) == JSON.stringify(item) }).length ? false : true) : true}
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div
                            onClick={() => {
                                add_fee_exemption()
                            }}
                            className={
                                "flex items-center justify-between rounded-none py-1 px-2 hover:bg-slate-100 cursor-pointer user-select"
                            }>
                            <Button
                                size="sm"
                                variant="solid"
                                className="w-full"
                            >Add</Button>
                        </div>
                    </div>
                </div>
                {
                    paid_exemptions.length > 0 &&
                    <div style={{ flex: 2 }} className='w-full md:max-w-[400px]'>
                        <Card bodyClass="p-0 m-0" className="w-full border-1">
                            <FeeexemTable
                                paid_exemptions={paid_exemptions}
                                setpaid_exemptions={setpaid_exemptions}
                                selected_exemptions={selected_exemptions}
                                setselected_exemptions={setselected_exemptions}
                                sethead_arr={sethead_arr} head_arr={h_arr}
                                selected_fee_arr={selected_fee_arr}
                            />
                        </Card>
                    </div>
                }

                <img
                    src={exemption_pic}
                    className="hidden lg:block"
                    style={{
                        height: '300px',
                        position: "fixed",
                        bottom: 15,
                        right: 15
                    }}
                />
            </div >

        </>
    )
}

export default FeeExemption