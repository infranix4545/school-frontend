import React, { useEffect, useState } from 'react'
import { Button, Dialog, FormContainer, FormItem, Select, Input, TimeInput, InputGroup, Checkbox, Tooltip } from 'components/ui'
import { Field, Formik, Form } from 'formik'
import useMediaQuery from '@mui/material/useMediaQuery';
import DateTimepicker from 'components/ui/DatePicker/DateTimepicker';
import moment, { weekdays } from 'moment';
import OpenNotification from 'utilities/ToastNotification';
import { create_time_table_api, update_time_table_api } from 'services/SchoolService';
import { useSelector } from 'react-redux';

const AddEvent = (props) => {
    const { formProps } = props;

    const { get_time_table, subject_list, current_session, section_id, class_id, excluded_days, schedule_data, visibility, set_visibility, textEditorProps, scheduler_Edit_Data, setscheduler_Edit_Data, schedularData, setschedularData, new_Event, setnew_Event } = formProps;
    const [dialogIsOpen, setIsOpen] = useState(false)
    const matches = useMediaQuery('(max-width:1023px)');
    const [title, settitle] = useState('');
    const [startDate, setstartDate] = useState('');
    const [endDate, setendDate] = useState('');
    const [description, setdescription] = useState('');
    const weekDays = [
        { value: 0, label: "Sun" },
        { value: 1, label: "Mon" },
        { value: 2, label: "Tue" },
        { value: 3, label: "Wed" },
        { value: 4, label: "Thu" },
        { value: 5, label: "Fri" },
        { value: 6, label: "Sat" }
    ]

    const filtred_weekDays = weekDays.filter((li) => {
        return !excluded_days.includes(li.value);
    });

    useEffect(() => {
        settitle(scheduler_Edit_Data.title);
        setstartDate(new Date(scheduler_Edit_Data.startDate));
        setendDate(new Date(scheduler_Edit_Data.endDate));
    }, [scheduler_Edit_Data])
    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = e => {
        console.log('onDialogClose', e);
        setnew_Event(false);
        set_visibility(false)
    }

    const get_formated_time = (date) => {
        return new Date(date).toLocaleTimeString().slice(0, 5);
    }

    const create_time_table = (data) => {
        const day_num = new Date(data.startDate).getDay();
        const already_exists = schedularData.filter((li) => {
            return (get_formated_time(li.startDate) == get_formated_time(data.startDate)) && (get_formated_time(li.endDate) == get_formated_time(data.endDate)) && (selected_weekdays.includes(day_num));
        });

        // console.log({ already_exists });

        const formatted_Start = data.startDate;
        const formatted_End = data.endDate;

        // console.log(get_formated_time(data.startDate));
        if (already_exists.length == 0) {
            let insert_arr = [];
            let schedule_arr = [];
            for (let index = 0; index < selected_weekdays.length; index++) {
                // const element = array[index];
                const week_day_name = weekDays[selected_weekdays[index]].label;
                insert_arr.push({
                    class_id,
                    section_id,
                    shift_id: schedule_data[0].id,
                    description,
                    session: current_session,
                    time_period: formatted_Start + " - " + formatted_End,
                    subject_id: title,
                    days: week_day_name
                });
                schedule_arr.push({
                    ...data,
                    title,
                    description,
                    startDate: new Date(new Date(new Date().setDate(new Date().getDate() + (selected_weekdays[index] - new Date().getDay()) % 7)).setHours(...formatted_Start.split(':').map(Number))),
                    endDate: new Date(new Date(new Date().setDate(new Date().getDate() + (selected_weekdays[index] - new Date().getDay()) % 7)).setHours(...formatted_End.split(':').map(Number)))
                });
            }


            const insert_data = insert_arr;
            // console.log("insert_data", insert_data);

            create_time_table_api({ insert_data }).then((res) => {
                // setschedularData([...schedularData, ...schedule_arr]);
                setdescription('')
                get_time_table();
                setnew_Event(false);
                set_visibility(false);
            }).catch((err) => {
                console.log(err);
            })
        }
        else {
            const defaulter_Week = weekDays[(new Date(already_exists[0].startDate).getDay())].label;
            OpenNotification('danger', 'This period already exits for ' + defaulter_Week);
        }
    }

    const onDialogOk = e => {
        if (selected_weekdays.length > 0) {
            if (startDate >= endDate) {
                OpenNotification('danger', 'Incorrect date & time')
            } else {
                if ((title == -1) || (title > 0)) {
                    const new_obj = new_Event ? { new: true } : {};
                    let data = {
                        // id: parseInt(schedularData.length) + 1000,
                        title: title,
                        endDate: endDate,
                        startDate: startDate,
                        ...new_obj
                    };
                    // if (new_Event) {
                    create_time_table(data);
                }
                else {
                    OpenNotification('danger', 'Select a subject!');
                }
                // } else {
                //     setschedularData(schedularData.map((item, index) => {
                //         if (index == schedularData.indexOf(scheduler_Edit_Data)) {
                //             return data;
                //         } else {
                //             return item;
                //         }
                //     }));
                // }
                //
            }
        }
        else {
            OpenNotification('danger', 'Select weekdays!')
        }
    }



    const [selected_weekdays, setselected_weekdays] = useState([]);

    useEffect(() => {
        setselected_weekdays(filtred_weekDays.length > 0 ?
            filtred_weekDays.map((el) => {
                return el.value
            })
            : []);
    }, [visibility])

    const handleChange = (e) => {
        const additionalMinutes = parseInt(schedule_data[0]?.period);

        // Extract hours and minutes from e.target.value
        const [hours, minutes] = e.target.value.split(':').map(Number);

        // Create a new Date object with the current date and extracted time
        let date = new Date();
        date.setHours(hours, minutes, 0, 0);

        // Add the additional minutes
        date.setMinutes(date.getMinutes() + additionalMinutes);

        // Format the new end time as "HH:MM"
        const added_endDate = date.toTimeString().substring(0, 5);

        // Update the state
        setstartDate(e.target.value);
        setendDate(added_endDate);
    };

    //   var d = new Date(e.target.value); 

    //   var added_endDate = new Date(d.getTime() + additionalMinutes * 60 * 1000);
    //   console.log(added_endDate);

    return (
        <div style={{ zIndex: "20" }}>
            <Dialog
                isOpen={visibility}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            >
                <h5 className="mb-4">Add Event </h5>
                <div>
                    <FormContainer className="grid mb-0">
                        <FormItem
                            className="mx-1 m-0 mt-3 whitespace-nowrap  "
                            // layout={matches ? "vertical" : "horizontal"}
                            // style={!matches ? { alignItems: 'normal' } : {}}
                            asterisk
                            label="Subject"
                        >
                            {/*<Input value={title} onChange={(e) => {
                                settitle(e.target.value);
                            }} />*/}
                            <InputGroup className="w-full">
                                <Select
                                    className="w-full"
                                    isDisabled={title == -1}
                                    options={subject_list}
                                    value={(subject_list && title) ? subject_list.filter((el) => { return el.value == title }) : ""}
                                    onChange={(e) => {
                                        console.log(title);
                                        settitle(e.value);
                                    }}
                                />
                                <Button>
                                    <Tooltip title="Interval">
                                        <Checkbox checked={title == -1} onClick={() => {
                                            if (title == -1) {
                                                settitle(0)
                                            } else {
                                                settitle(-1)
                                            }
                                        }} />
                                    </Tooltip>
                                </Button>
                            </InputGroup>
                        </FormItem>
                    </FormContainer>
                    <FormContainer className="grid mb-0">
                        <FormItem
                            className="mx-1 m-0 mt-3 whitespace-nowrap  "
                            // layout={matches ? "vertical" : "horizontal"}
                            // style={!matches ? { alignItems: 'normal' } : {}}
                            asterisk
                            label="Weekdays"
                        >
                            <div className='flex justify-start items-center flex-wrap gap-x-[10px]'>
                                {
                                    filtred_weekDays.map((li) => {
                                        const checked = selected_weekdays.includes(li.value);
                                        return (
                                            <div
                                                onClick={() => {
                                                    if (checked) {
                                                        setselected_weekdays(selected_weekdays.filter((el) => {
                                                            return el != li.value
                                                        }));
                                                    }
                                                    else {
                                                        setselected_weekdays([li.value, ...selected_weekdays]);
                                                    }
                                                }}
                                                className="hover:underline"
                                                style={{
                                                    padding: "2px 8px",
                                                    border: "2px solid " + (checked ? '#8fd400' : '#e5e7eb'),
                                                    backgroundColor: (checked ? '#8fd400' : ''),
                                                    borderRadius: "5px", cursor: "pointer", color: (checked ? '#fff' : ''),
                                                    fontWeight: (checked ? '600' : '300')
                                                }}>
                                                <span>{li.label}</span>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </FormItem>
                    </FormContainer>
                    <FormContainer className="grid grid-cols-2" >
                        <FormItem
                            className="mx-1 col-span-1 m-0 mt-3 whitespace-nowrap "
                            asterisk
                            label="Start Date"
                        >
                            {/* <TimeInput format="24" clearable={false} value={startDate} onChange={(e) => {
                                const additionalMinutes = parseInt(schedule_data[0]?.period);
                                setstartDate(e);
                                var d = new Date(e); 
                                var added_endDate = new Date(d.getTime() + additionalMinutes * 60 * 1000);
                                setendDate(added_endDate);
                            }} /> */}
                            <input style={{ height: "45px", borderRadius: "8px", border: "1px solid lightgray", width: "100%", padding: "3px" }} type="time" value={startDate} onChange={handleChange} />
                        </FormItem>
                        <FormItem
                            className="mx-1 col-span-1 m-0 mt-3 whitespace-nowrap "
                            asterisk
                            label="End Date"
                        >
                            {/* <TimeInput format="24" clearable={false} value={endDate} onChange={(e) => {
                                console.log(e);
                                setendDate(e);
                            }} /> */}
                            <input style={{ height: "45px", borderRadius: "8px", border: "1px solid lightgray", width: "100%", padding: "3px" }} type="time" value={endDate} onChange={(e) => {
                                setendDate(e.target.value);
                            }} />

                        </FormItem>
                        <FormItem
                            className="mx-1  m-0 mt-3 whitespace-nowrap col-span-2"
                            label="Description"


                        >
                            <Input placeholder="Enter Description"
                                value={description}
                                onChange={(e) => {
                                    setdescription(e.target.value.replace(/~/g, ''));
                                }}
                                textArea />
                        </FormItem>
                    </FormContainer>



                </div>

                <div className="text-right mt-6">
                    <Button className="ltr:mr-2 rtl:ml-2" variant="plain" onClick={onDialogClose}>Cancel</Button>
                    <Button variant="solid" onClick={onDialogOk}>Save</Button>
                </div>
            </Dialog>
        </div>
    )
}

export default AddEvent