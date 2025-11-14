import * as React from 'react';
import Paper from '@mui/material/Paper';
import { EditingState, ViewState } from '@devexpress/dx-react-scheduler';
import {
    Scheduler,
    Appointments,
    DragDropProvider,
    WeekView,
    AppointmentTooltip,
    AllDayPanel,
    AppointmentForm,
    EditRecurrenceMenu,
    ConfirmationDialog,
    Toolbar,
} from '@devexpress/dx-react-scheduler-material-ui';
import { Tooltip } from 'components/ui';
import { useState } from 'react';
import EditEvent from './Modals/EditEvent';
import { HiOutlinePlus } from "react-icons/hi";
import { useEffect } from 'react';
import AddEvent from './Modals/AddEvent';
import OpenNotification from 'utilities/ToastNotification';
import { delete_time_table_api, update_time_table_api } from 'services/SchoolService';

const Test_Calender = ({ get_time_table, subject_list, schedule_data, class_id, section_id, current_session, time_table_arr }) => {


    const [schedularData, setschedularData] = React.useState([]);
    const [form_visibility, setform_visibility] = useState(false);
    const [scheduler_Edit_Data, setscheduler_Edit_Data] = useState({});
    const [currentDate, setcurrentDate] = useState(new Date());
    const [new_Event, setnew_Event] = useState(false);
    const [editing_visibility, setediting_visibility] = useState(false);
    // console.log("scheduler_Edit_Data", scheduler_Edit_Data);


    useEffect(() => {
        // if (subject_list.length > 0) {
        setschedularData(
            time_table_arr
                .map((li) => {
                    const isLunch = !(li.title > 0);

                    return {
                        ...li,
                        title: isLunch
                            ? "Lunch"
                            : subject_list?.find((el) => el?.value == li?.title)?.label +
                            (li?.description ? " ~ " + li?.description : ""),
                        startDate: new Date(li.startDate),
                        endDate: new Date(li.endDate),
                        ...(isLunch
                            ? {
                                // allDay: true, // moves it to AllDayPanel
                                startDate: new Date(li.startDate),
                                endDate: new Date(new Date(li.startDate).getTime() + 15 * 60 * 1000)
                            }
                            : {})
                    };
                })
                .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
        );


        // console.log(time_table_arr);
        // }
    }, [time_table_arr, subject_list]);

    const weekDays = [
        { value: 0, label: "Sun" },
        { value: 1, label: "Mon" },
        { value: 2, label: "Tue" },
        { value: 3, label: "Wed" },
        { value: 4, label: "Thu" },
        { value: 5, label: "Fri" },
        { value: 6, label: "Sat" }
    ]

    const create_time_table = () => {
        // new Date().toLocaleDateString('en-US', { weekday: 'long' });
        // schedularData
        const t_t_data = schedularData;

    }

    const get_formated_time = (date) => {
        return new Date(date).toLocaleTimeString().slice(0, 5);
    }

    const commitChanges = ({ added, changed, deleted }) => {
        // console.log({ added, changed, deleted });
        if (added) {
            // create_time_table();
        }
        if (changed) {
            // console.log(form_visibility);
            const selected_data = schedularData.filter((el) => {
                return changed[el.id]
            })[0];

            const sub_id = time_table_arr.filter((el) => {
                return el.id == selected_data.id
            })[0];

            // console.log({ sub_id });

            const changed_data = changed[selected_data.id];
            const week_day_name = weekDays[(new Date(changed_data?.startDate).getDay())].label;
            const swapped_week_day_name = weekDays[(new Date(sub_id?.startDate).getDay())].label;
            const update_data = {
                days: week_day_name,
                time_period: get_formated_time(changed_data?.startDate) + " - " + get_formated_time(changed_data?.endDate)
            }
            const swapped_update_data = {
                days: swapped_week_day_name
            }
            // console.log({ selected_data, changed_data });
            update_time_table_api({ update_data, id: [selected_data?.id] }).then((res) => {
                get_time_table();
            }).catch((err) => {
                console.log(err);
            })

        }
        if (deleted != undefined) {

            const deleted_item = schedularData.filter((item) => {
                return item.id == deleted
            });
            const id = deleted_item[0].id;
            const deleted_day = weekDays[new Date(deleted_item[0].startDate).getDay()].label;
            delete_time_table_api({ id: id, day: deleted_day }).then((res) => {
                if (res.data.status == 1) {
                    // setschedularData(schedularData.filter((item) => {
                    //     return item != deleted_item
                    // }))
                    get_time_table();
                }
            }).catch((err) => {
                console.log(err);
            });

            // console.log(deleted);
        }
    }

    const textEditorProps = field => ({
        onChange: ({ target: change }) => {
            // console.log(change.value);
            let data = scheduler_Edit_Data;
            setscheduler_Edit_Data({
                id: data.id,
                title: change.value,
                startDate: data.startDate,
                endDate: data.endDate,
            })
        },
        size: "sm"
    });
    const excluded_days = numbersBetween(parseInt(schedule_data[0].week_off_from), parseInt(schedule_data[0].week_off_to));

    const EditFormProps = {
        visibility: editing_visibility,
        set_visibility: setediting_visibility,
        textEditorProps: textEditorProps,
        scheduler_Edit_Data: scheduler_Edit_Data,
        setscheduler_Edit_Data: setscheduler_Edit_Data,
        schedularData: schedularData,
        setschedularData: setschedularData,
        new_Event: new_Event,
        setnew_Event: setnew_Event,
        create_time_table,
        schedule_data,
        excluded_days,
        class_id,
        section_id,
        current_session,
        subject_list,
        get_time_table,
        time_table_arr
    }

    const AddFormProps = {
        visibility: form_visibility,
        set_visibility: setform_visibility,
        textEditorProps: textEditorProps,
        scheduler_Edit_Data: scheduler_Edit_Data,
        setscheduler_Edit_Data: setscheduler_Edit_Data,
        schedularData: schedularData,
        setschedularData: setschedularData,
        new_Event: new_Event,
        setnew_Event: setnew_Event,
        create_time_table,
        schedule_data,
        excluded_days,
        class_id,
        section_id,
        current_session,
        subject_list,
        get_time_table,
        time_table_arr

    }

    const EditForm = (props) => {
        const { target, onHide, visible } = props;
        return (
            <AppointmentForm.Overlay
                visible={false}
                target={target}
                fullSize
                onHide={onHide}
                style={{ marginBottom: "100px", overflow: "hidden", width: "0px" }}
            >
                <div></div>
            </AppointmentForm.Overlay>
        )
    }

    const onEditingAppointmentChange = (editingAppointment) => {
        // console.log(editingAppointment);
        if (editingAppointment) {

            // console.log(form_visibility);
            // setform_visibility(true)
            // console.log(editingAppointment);
            setscheduler_Edit_Data(time_table_arr.filter((li) => {
                return li.id == editingAppointment.id
            })[0]);
            if ((editingAppointment?.type != 'vertical') && (editingAppointment?.type != 'resize-end') && (editingAppointment?.type != 'resize-start')) {
                setediting_visibility(!editing_visibility);
            }
            // console.log('hsdgh');
        } else {
            setscheduler_Edit_Data({});
        }
    }

    const onAddedAppointmentChange = (addedAppointment) => {
        // console.log(addedAppointment);
        if (addedAppointment) {
            // setform_visibility(true)
            setnew_Event(true);
            setscheduler_Edit_Data(addedAppointment)
        } else {
            setscheduler_Edit_Data({});
        }
    }

    const Appointment = ({
        children, style, ...restProps
    }) => (
        <Appointments.Appointment
            {...restProps}
            style={{
                ...style,
                backgroundColor: '#007fff',
                borderRadius: '8px',
            }}
        >
            {children}
        </Appointments.Appointment>
    );

    const currentDateChange = (date) => {
        setcurrentDate(date);
    }

    function convertTimeToDecimal(hours, minutes) {
        // const h = hours >= 12 ? hours : (parseInt(hours) + 12);
        // const m = minutes >= 12 ? minutes : (parseInt(minutes) + 12);
        var decimalTime = parseInt(hours) + (minutes / 60);
        return decimalTime.toFixed(2);  // Round to two decimal places
    }

    const day_start = schedule_data.length > 0 ? schedule_data[0].shift_from.split(":") : 0;
    const day_end = schedule_data.length > 0 ? schedule_data[0].shift_to.split(":") : 0;

    // const day_end_time = day_end >= 12 ? day_end : (day_end + 12);

    const day_start_time = (day_start?.length > 0) ? convertTimeToDecimal(day_start[0], day_start[1]) : "";
    const day_end_time = (day_end?.length > 0) ? convertTimeToDecimal(day_end[0] >= 12 ? day_end[0] : (parseInt(day_end[0]) + 12), day_end[1]) : "";


    function numbersBetween(start, end) {
        const result = [];

        if (start < end) {
            for (let i = start; i <= end; i++) {
                result.push(i);
            }
        } else if (start > end) {
            for (let i = end; i <= start; i++) {
                result.push(i);
            }
        }
        else {
            result.push(start)
        }

        return result;
    }


    const CustomAppointment = ({ style, ...restProps }) => {
        const { data } = restProps;

        // Define a function to determine the color based on some criteria.
        const getColorForAppointment = (appointmentData) => {
            // Implement your logic here to determine the color.
            // For example, you can use a switch statement to assign colors based on appointment properties.
            switch (appointmentData.title) {
                case 'Lunch':
                    return 'yellow';
                case 'interview':
                    return 'green';
                case 'appointment':
                    return 'red';
                default:
                    return 'gray';
            }
        };

        // Get the color for this appointment.
        const appointmentColor = getColorForAppointment(data);
        const bg_color_obj = data.title == 'Lunch' ? { backgroundColor: '#ffd800' } : {};

        return (
            <Appointments.Appointment
                {...restProps}
                style={{ ...style, ...bg_color_obj }}
            />
        );
    };
    // console.log("schedularData", schedularData);

    const filterSchedules = (targetSchedule, schedules) => {
        const targetStart = new Date(targetSchedule.startDate);
        const targetEnd = new Date(targetSchedule.endDate);
        const targetTitle = targetSchedule.title;

        // Get the time part only (hour and minute) for comparison
        const getTimePart = (date) => ({
            hours: date.getUTCHours(),
            minutes: date.getUTCMinutes(),
        });

        const targetTimeRange = {
            start: getTimePart(targetStart),
            end: getTimePart(targetEnd),
        };

        return schedules.filter((schedule) => {
            const scheduleStart = new Date(schedule.startDate);
            const scheduleEnd = new Date(schedule.endDate);

            // Ensure the title matches
            if (schedule.title !== targetTitle) return false;

            const scheduleTimeRange = {
                start: getTimePart(scheduleStart),
                end: getTimePart(scheduleEnd),
            };

            // Check for time range overlap
            const isOverlapping =
                (scheduleTimeRange.start.hours < targetTimeRange.end.hours ||
                    (scheduleTimeRange.start.hours === targetTimeRange.end.hours &&
                        scheduleTimeRange.start.minutes <= targetTimeRange.end.minutes)) &&
                (scheduleTimeRange.end.hours > targetTimeRange.start.hours ||
                    (scheduleTimeRange.end.hours === targetTimeRange.start.hours &&
                        scheduleTimeRange.end.minutes >= targetTimeRange.start.minutes));

            return isOverlapping;
        });
    };





    // Run the filter
    const result = filterSchedules(scheduler_Edit_Data, time_table_arr);


    function toDecimalHour(timeStr) {
        const [hour, minute] = timeStr.split(":").map(Number);
        return hour + minute / 60;
    }

    return (
        <>
            <Paper className='bg-red-500 flex-1'>
                <Scheduler
                    data={schedularData}
                    height="auto"
                    style={{ overflowY: 'auto' }}
                >
                    <ViewState
                        currentDate={currentDate}
                        onCurrentDateChange={currentDateChange}
                    />
                    <EditingState
                        onCommitChanges={commitChanges}
                        onEditingAppointmentChange={onEditingAppointmentChange}
                        onAddedAppointmentChange={onAddedAppointmentChange}
                    />
                    <WeekView
                        // startDayHour={day_start_time}
                        // endDayHour={day_end_time}
                        startDayHour={toDecimalHour("7:50")}
                        endDayHour={toDecimalHour("13:20")}
                        excludedDays={excluded_days}
                    // cellDuration={schedule_data[0]?.period ? parseInt(schedule_data[0]?.period) : 30}

                    />
                    <EditRecurrenceMenu />
                    <ConfirmationDialog />
                    <Toolbar />
                    <Appointments appointmentComponent={CustomAppointment} />
                    <AppointmentTooltip
                        showOpenButton
                        showCloseButton
                        showDeleteButton />
                    <AppointmentForm
                        overlayComponent={EditForm}
                        visible={editing_visibility}
                        onVisibilityChange={() => {
                            setediting_visibility(!editing_visibility)
                        }}
                    />
                    {/* <AllDayPanel /> */}

                    <DragDropProvider />
                </Scheduler>
            </Paper>
            <AddEvent formProps={AddFormProps} />
            <EditEvent formProps={EditFormProps} />
            {/* <div
                style={{ position: "absolute", cursor: "pointer", bottom: "55px", right: "30px", height: "50px", width: "50px", borderRadius: "50%", backgroundColor: "#663399", padding: "0px 1px 1px 0px", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}
                onClick={() => {
                    if ((class_id > 0) && (section_id > 0)) {
                        const item = schedularData[schedularData.length - 1];
                        const arr_exists = schedularData.length > 0;

                        setform_visibility(true);
                        onEditingAppointmentChange(undefined);
                        onAddedAppointmentChange({
                            id: schedularData.length,
                            startDate: arr_exists ? new Date(item?.startDate) : new Date(),
                            endDate: arr_exists ? new Date(item?.endDate) : new Date(),
                            title: ''
                        })
                    }
                    else {
                        OpenNotification('danger', 'Select class & section!');
                    }
                }}
            >
                <Tooltip title={'Create Event'} placement='left-start'>
                    <HiOutlinePlus size={35} color="#fff" />
                </Tooltip>
            </div> */}
        </>
    )
};

export default Test_Calender;