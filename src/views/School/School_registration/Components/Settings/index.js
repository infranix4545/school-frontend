import { FormItem, Input, Select } from 'components/ui'
import React, { useEffect } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import { BiTimeFive } from "react-icons/bi";
import { HiOutlinePlusCircle, HiOutlineXCircle } from 'react-icons/hi';
import { useState } from 'react';
import { Field } from 'formik';
import OpenNotification from 'utilities/ToastNotification';
import { CleanNumText } from 'utilities/remove_special_chars';
import { BsCalendar2Week } from 'react-icons/bs';
import { generateTimePeriods } from 'utilities/get_time_period';

const Settings = (props) => {
    const { touched, values, errors } = props;
    const weekDays = [
        { value: "0", label: "Sunday" },
        { value: "1", label: "Monday" },
        { value: "2", label: "Tuesday" },
        { value: "3", label: "Wednesday" },
        { value: "4", label: "Thursday" },
        { value: "5", label: "Friday" },
        { value: "6", label: "Saturday" }
    ];

    const month_arr = [
        { value: "1", label: "Jan" },
        { value: "2", label: "Feb" },
        { value: "3", label: "Mar" },
        { value: "4", label: "Apr" },
        { value: "5", label: "May" },
        { value: "6", label: "Jun" },
        { value: "7", label: 'July' },
        { value: "8", label: "Aug" },
        { value: "9", label: "Sept" },
        { value: "10", label: "Oct" },
        { value: "11", label: "Nov" },
        { value: "12", label: "Dec" },
    ]

    const matches = useMediaQuery('(min-width:1220px)');

    const shift_object = { shift_from: '', shift_to: "", period: "", interval: "", break_after: "", deleted: false };
    const [shift_settings, setshift_settings] = useState([shift_object]);

    const updateSettings = (shifts) => {
        values.shift_settings = shifts;
        // return;
    }

    const changeData = (key, data, data_item) => {
        const shift_result = shift_settings.filter((item, index) => {
            if (index == shift_settings.indexOf(data_item)) {
                if (key == 'shift_from') {
                    item.shift_from = data
                }
                if (key == 'shift_to') {
                    item.shift_to = data
                }
                if (key == 'period') {
                    item.period = data
                }
                if (key == 'interval') {
                    item.interval = data
                }
                if (key == 'break_after') {
                    item.break_after = data
                }
                return item;
            }
            else {
                return item;
            }
        })
        setshift_settings(shift_result);
        updateSettings(shift_result);
    }

    const deleteData = (data_item) => {
        const shift_result = shift_settings.map((item, index) => {
            if (index == shift_settings.indexOf(data_item)) {
                return {
                    shift_from: item.shift_from,
                    shift_to: item.shift_to,
                    period: item.period,
                    interval: item.interval,
                    break_after: item.break_after,
                    deleted: true
                }
            } else {
                return item;
            }
        })
        setshift_settings(shift_result);
        updateSettings(shift_result);
    }

    useEffect(() => {
        if (values.shift_settings && values.shift_settings.length > 0) {
            setshift_settings(values.shift_settings);
        }
    }, []);

    const settings_array = shift_settings.filter((item) => {
        return item.deleted == false;
    })

    return (
        <div className='mx-4'>
            <div className='grid grid-cols-5 mt-5 gap-4'>
                <fieldset
                    className={(matches ? "col-span-2" : "col-span-5") + ' grid grid-cols-4 gap-4 mb-5'}
                    style={{
                        backgroundColor: "#fff",
                        padding: "20px 0px 0px 20px",
                        borderRadius: "15px",
                        border: "2px dashed #c9c9c9",
                        position: "relative"
                    }}
                >
                    <legend
                        style={{
                            display: "flex",
                            justifyContent: 'center',
                            alignItems: 'center',
                            fontSize: "16px",
                            // position: "absolute",
                            fontWeight: "600",
                            // backgroundColor: "#fff",
                            // top: "-12px",
                            // borderRadius: "10px",
                            // left: "10px",
                            // border:'1px solid #c9c9c9'
                        }}
                        className='px-3'
                    >
                        <BsCalendar2Week size={20} />
                        &nbsp;
                        <span>Week off</span>
                    </legend>
                    <div className={matches ? "col-span-2" : "col-span-4"} style={{ paddingRight: matches ? "20px" : "" }}>
                        <FormItem
                            label="From"
                            style={{ fontSize: "13px", height: "5px" }}
                            invalid={errors.week_off_from && touched.week_off_from}
                            errorMessage={errors.week_off_from}
                        >
                            <Field name="week_off_from">
                                {({ field, form }) => {
                                    return (
                                        <Select
                                            options={weekDays} size="sm"
                                            value={field.value ? weekDays.filter((item) => { return item.value == field.value }) : null}
                                            onChange={(e) => {
                                                form.setFieldValue(field.name, e.value)
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                    </div>
                    <div className={matches ? "col-span-2" : "col-span-4"} style={{ paddingRight: matches ? "20px" : "" }}>
                        <FormItem
                            label="To"
                            style={{ fontSize: "13px", height: "5px" }}
                            invalid={errors.week_off_to && touched.week_off_to}
                            errorMessage={errors.week_off_to}
                        >
                            <Field name="week_off_to">
                                {({ field, form }) => {
                                    return (
                                        <Select
                                            options={weekDays} size="sm"
                                            isDisabled={!values.week_off_from}
                                            value={field.value ? weekDays.filter((item) => { return item.value == field.value }) : null}
                                            onChange={(e) => {
                                                if (e.value < values.week_off_from) {
                                                    OpenNotification('danger', 'Choose a day after ' + (weekDays.filter((item) => { return item.value == e.value })[0].label))
                                                }
                                                else {
                                                    form.setFieldValue(field.name, e.value);
                                                }
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                    </div>
                </fieldset>
                <fieldset
                    className={(matches ? "col-span-2" : "col-span-5") + ' grid grid-cols-4 gap-4 mb-5'}
                    style={{
                        backgroundColor: "#fff",
                        padding: "20px 0px 0px 20px",
                        borderRadius: "15px",
                        border: "2px dashed #c9c9c9",
                        position: "relative"
                    }}
                >
                    <legend
                        style={{
                            display: "flex",
                            justifyContent: 'center',
                            alignItems: 'center',
                            fontSize: "16px",
                            // position: "absolute",
                            fontWeight: "600",
                            // backgroundColor: "#fff",
                            // top: "-12px",
                            // borderRadius: "10px",
                            // left: "10px",
                            // border:'1px solid #c9c9c9'
                        }}
                        className='px-3'
                    >
                        <BsCalendar2Week size={20} />
                        &nbsp;
                        <span>Session</span>
                    </legend>
                    <div className={matches ? "col-span-2" : "col-span-4"} style={{ paddingRight: matches ? "20px" : "" }}>
                        <FormItem
                            label="From"
                            style={{ fontSize: "13px", height: "5px" }}
                            invalid={errors.session_from && touched.session_from}
                            errorMessage={errors.session_from}
                        >
                            <Field name="session_from">
                                {({ field, form }) => {
                                    return (
                                        <Select
                                            options={month_arr} size="sm"
                                            value={field.value ? month_arr.filter((item) => { return item.value == field.value }) : null}
                                            onChange={(e) => {
                                                form.setFieldValue(field.name, e.value);
                                                if (!(values.id > 0)) {
                                                    if (e.value == 1) {
                                                        // values.session_to = 12;
                                                        form.setFieldValue('session_to', 12);
                                                    }
                                                    else {
                                                        form.setFieldValue('session_to', e.value - 1);
                                                    }
                                                }
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                    </div>
                    <div className={matches ? "col-span-2" : "col-span-4"} style={{ paddingRight: matches ? "20px" : "" }}>
                        <FormItem
                            label="To"
                            style={{ fontSize: "13px", height: "5px" }}
                            invalid={errors.session_to && touched.session_to}
                            errorMessage={errors.session_to}
                        >
                            <Field name="session_to">
                                {({ field, form }) => {
                                    return (
                                        <Select
                                            options={month_arr} size="sm"
                                            isDisabled={!values.session_from}
                                            value={field.value ? month_arr.filter((item) => { return item.value == field.value }) : null}
                                            onChange={(e) => {
                                                form.setFieldValue(field.name, e.value);
                                            }}
                                        />
                                    )
                                }}
                            </Field>
                        </FormItem>
                    </div>
                </fieldset>
            </div>
            {
                settings_array.map((item, index) => {
                    const time_period = (item.interval > 0) && (item.period > 0) && generateTimePeriods(item.shift_from, item.shift_to, item.period, item.interval, item.break_after);
                    return (
                        <div key={index} className="mb-5">
                            <fieldset className='relative' style={{ border: "2px dashed #c9c9c9", backgroundColor: "#fff", borderRadius: "10px", padding: "20px 15px 0px 15px", marginTop: "-10px" }}>
                                <legend style={{ display: "flex", justifyContent: 'center', alignItems: 'center', fontSize: "16px" }}>
                                    <BiTimeFive size={35} />&nbsp; <span>Shift Timings</span>
                                </legend>
                                {
                                    settings_array.length > 1 &&
                                    <div className='absolute' style={{ zIndex: "1", top: '-30px', right: '-10px' }}>
                                        <HiOutlineXCircle style={{ width: '25px', height: "25px", cursor: 'pointer', borderRadius: "50%", backgroundColor: "#fff" }} onClick={() => {
                                            deleteData(item);
                                        }} />
                                    </div>
                                }
                                <div className='grid grid-cols-4'>
                                    <div className={matches ? 'col-span-1' : 'col-span-2'}>
                                        <FormItem
                                            label="Shift Time"
                                            style={{ fontSize: "13px", height: "5px" }}
                                        >
                                            <div style={{ display: "flex", alignItems: "center" }}>
                                                <Input placeholder="From" size="sm" type="time" value={item.shift_from} onChange={(e) => {
                                                    changeData('shift_from', e.target.value, item);
                                                }} />&nbsp;&nbsp;To&nbsp;&nbsp;
                                                <Input placeholder="To" size="sm" type="time" value={item.shift_to} onChange={(e) => {
                                                    changeData('shift_to', e.target.value, item);
                                                }} />
                                            </div>
                                        </FormItem>
                                    </div>
                                    <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ paddingLeft: "10px" }}>
                                        <FormItem
                                            label="Period (min)"
                                            style={{ fontSize: "13px", height: "5px" }}
                                        >
                                            <Input type="text" size="sm" value={item.period} onChange={(e) => {
                                                changeData('period', CleanNumText(e.target.value), item);
                                            }} />
                                        </FormItem>
                                    </div>
                                    <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ paddingLeft: matches ? "10px" : "" }}>
                                        <FormItem
                                            label="Interval (min)"
                                            style={{ fontSize: "13px", height: "5px" }}
                                        >
                                            <Input type="text" size="sm" value={item.interval} onChange={(e) => {
                                                changeData('interval', CleanNumText(e.target.value), item);
                                            }} />
                                        </FormItem>
                                    </div>
                                    <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ paddingLeft: "10px" }}>
                                        <FormItem
                                            label="Break After"
                                            style={{ fontSize: "13px", height: "5px" }}
                                        >
                                            <Input type="text" size="sm" value={item.break_after} onChange={(e) => {
                                                changeData('break_after', e.target.value, item);
                                            }} />
                                        </FormItem>
                                    </div>

                                    <div className="col-span-4 flex justify-between items-center px-1 py-2"
                                        style={{ marginTop: "-20px", overflowX: "auto" }}>
                                        {
                                            time_period && (time_period.length > 0) &&
                                            time_period.map((el, ind) => {
                                                const p_no = ind + 1;
                                                return (
                                                    <div className='border' style={{ borderRight: (p_no == (time_period.length)) ? "" : "0px", fontSize: "12px", width: (100 / (time_period.length)) + "%" }}>
                                                        <div className='text-center w-[100%]'><b >{el}</b></div>
                                                        <div className='text-center w-full border-t'>
                                                            <span>{p_no == (parseInt(item.break_after || 0) + 1) ? 'Break' : "P" + p_no}</span>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                </div>
                            </fieldset>
                            {
                                (index == settings_array.length - 1) &&
                                <div className='flex justify-end mt-1'>
                                    <div className='flex items-center' onClick={() => {
                                        setshift_settings([...shift_settings, shift_object]);
                                        updateSettings([...shift_settings, shift_object])
                                    }}>
                                        <HiOutlinePlusCircle size={20} />&nbsp;
                                        <span className="hover:underline cursor-pointer">Add more shifts</span>
                                    </div>
                                </div>
                            }
                        </div>
                    )
                })
            }

        </div>
    )
}

export default Settings