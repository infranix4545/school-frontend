import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Select,
  Input,
  InputGroup,
  Checkbox,
  Tooltip,
} from "components/ui";
import useMediaQuery from "@mui/material/useMediaQuery";
import OpenNotification from "utilities/ToastNotification";
import { update_time_table_api } from "services/SchoolService";
const EditEvent = (props) => {
  const { formProps } = props;
  const {
    get_time_table,
    subject_list,
    current_session,
    excluded_days,
    schedule_data,
    visibility,
    set_visibility,
    textEditorProps,
    scheduler_Edit_Data,
    setscheduler_Edit_Data,
    schedularData,
    setschedularData,
    new_Event,
    setnew_Event,
    time_table_arr,
    class_id,
    section_id,
  } = formProps;
  const [dialogIsOpen, setIsOpen] = useState(false);
  const matches = useMediaQuery("(max-width:1023px)");
  const [title, settitle] = useState("");
  const [startDate, setstartDate] = useState("");
  const [endDate, setendDate] = useState("");
  const [description, setdescription] = useState("");
  const weekDays = [
    { value: 0, label: "Sun" },
    { value: 1, label: "Mon" },
    { value: 2, label: "Tue" },
    { value: 3, label: "Wed" },
    { value: 4, label: "Thu" },
    { value: 5, label: "Fri" },
    { value: 6, label: "Sat" },
  ];

  const get_format_time = (time) => {
    const tt = new Date(time).getHours().toString().padStart(2, "0");
    const t = new Date(time).getMinutes().toString().padStart(2, "0");
    return tt + ":" + t;
  };

  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setnew_Event(false);
    set_visibility(false);
  };

  const get_formated_time = (date) => {
    return new Date(date).toLocaleTimeString().slice(0, 5);
  };

  const create_time_table = (data) => {
    const already_exists = schedularData.filter((li) => {
      return (
        get_formated_time(li.startDate) == get_formated_time(data.startDate) &&
        get_formated_time(li.endDate) == get_formated_time(data.endDate) &&
        selected_weekdays.includes(new Date(data.startDate).getDay())
      );
    });

    const formatted_Start = get_formated_time(data.startDate);
    const formatted_End = get_formated_time(data.endDate);
    // console.log(get_formated_time(data.startDate));
    if (already_exists.length == 0) {
      let insert_arr = [];
      let schedule_arr = [];
      for (let index = 0; index < selected_weekdays.length; index++) {
        // const element = array[index];
        const week_day_name = weekDays[selected_weekdays[index]].label;
        insert_arr.push({
          [week_day_name]: formatted_Start + " - " + formatted_End,
        });
        schedule_arr.push({
          ...data,
          id: data.id + index,
          startDate: new Date(
            new Date(
              new Date().setDate(
                new Date().getDate() +
                  ((selected_weekdays[index] - new Date().getDay()) % 7)
              )
            ).setHours(...formatted_Start.split(":").map(Number))
          ),
          endDate: new Date(
            new Date(
              new Date().setDate(
                new Date().getDate() +
                  ((selected_weekdays[index] - new Date().getDay()) % 7)
              )
            ).setHours(...formatted_End.split(":").map(Number))
          ),
        });
      }
      setschedularData([...schedularData, ...schedule_arr]);
      setnew_Event(false);
    } else {
      const defaulter_Week =
        weekDays[new Date(already_exists[0].startDate).getDay()].label;
      OpenNotification(
        "danger",
        "This period already exits for " + defaulter_Week
      );
    }
  };

  const onDialogOk = (e) => {
    // if (selected_weekdays.length > 0) {
    if (startDate >= endDate) {
      OpenNotification("danger", "Incorrect date & time");
    } else {
      const new_obj = new_Event ? { new: true } : {};
      let data = {
        id: scheduler_Edit_Data?.id,
        title: title,
        endDate: endDate,
        startDate: startDate,
        ...new_obj,
      };
      // const week_day_name = weekDays[(new Date(data.startDate).getDay())].label;
      const formatted_Start = data.startDate;
      const formatted_End = data.endDate;
      const schedulesWithDayNumber = result
        ?.map((schedule) => ({
          ...schedule,
          dayNumber: getDayNumber(schedule.startDate),
        }))
        .filter((item) => selected_weekdays.includes(item.dayNumber))
        .map((item) => item.id);

      const update_data = {
        time_period: formatted_Start + " - " + formatted_End,
        subject_id: title,
        description,
      };
      const schedulesWithDay = result
        ?.map((schedule) => ({
          ...schedule,
          dayNumber: getDayNumber(schedule.startDate),
        }))
        .filter((item) => selected_weekdays.includes(item.dayNumber));

      // Find new weekdays selected by the user that are not present in the existing schedules
      const selectedNewDays = selected_weekdays.filter(
        (day) =>
          !schedulesWithDay.some((schedule) => schedule.dayNumber === day)
      );

      // Logic to handle new weekdays (e.g., add to database)
      if (selectedNewDays.length > 0) {
        console.log("New weekdays selected:", selectedNewDays);
        // Add these new days to the database or take another appropriate action
        selectedNewDays.forEach((newDay) => {
          const newSchedule = {
            dayNumber: newDay,
            // Add any other required fields here
          };
          // Call a function or API to save `newSchedule` to the database
          console.log("Adding to DB:", newSchedule);
        });
      }
      const tt = {
        class_id,
        section_id,
        shift_id: schedule_data[0].id,
        description,
        session: current_session,
        time_period: formatted_Start + " - " + formatted_End,
        subject_id: title,
        // days: week_day_name
      };
      let insert_arr = [];
      let schedule_arr = [];
      for (let index = 0; index < selectedNewDays.length; index++) {
        // const element = array[index];
        const week_day_name = weekDays[selectedNewDays[index]].label;
        insert_arr.push({
          class_id,
          section_id,
          shift_id: schedule_data[0].id,
          description,
          session: current_session,
          time_period: formatted_Start + " - " + formatted_End,
          subject_id: title,
          days: week_day_name,
        });
        schedule_arr.push({
          ...data,
          title,
          description,
          startDate: new Date(
            new Date(
              new Date().setDate(
                new Date().getDate() +
                  ((selected_weekdays[index] - new Date().getDay()) % 7)
              )
            ).setHours(...formatted_Start.split(":").map(Number))
          ),
          endDate: new Date(
            new Date(
              new Date().setDate(
                new Date().getDate() +
                  ((selected_weekdays[index] - new Date().getDay()) % 7)
              )
            ).setHours(...formatted_End.split(":").map(Number))
          ),
        });
      }
      const insert_data = insert_arr;

      update_time_table_api({
        update_data,
        id: schedulesWithDayNumber,
        new_update_week: selectedNewDays,
        insert_data,
      })
        .then((res) => {
          console.log(res.data);
          get_time_table();
          set_visibility(false);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const [selected_weekdays, setselected_weekdays] = useState([]);

  useEffect(() => {
    setselected_weekdays([]);
  }, [visibility]);
  const handleChange = (e) => {
    const additionalMinutes = parseInt(schedule_data[0]?.period);
    // Extract hours and minutes from e.target.value
    const [hours, minutes] = e.target.value.split(":").map(Number);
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
  const filtred_weekDays = weekDays.filter((li) => {
    return !excluded_days.includes(li.value);
  });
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
  const getDayNumber = (startDate) => {
    const date = new Date(startDate);
    const day = date.getUTCDay();
    return day === 0 ? 7 : day;
  };
  // Assuming filterSchedules returns the filtered schedule data
  const result = filterSchedules(scheduler_Edit_Data, time_table_arr);
  const dayNumbers = result?.map((schedule) =>
    getDayNumber(schedule.startDate)
  );
  useEffect(() => {
    settitle(scheduler_Edit_Data.title);
    setstartDate(get_format_time(scheduler_Edit_Data.startDate));
    setendDate(get_format_time(scheduler_Edit_Data.endDate));
    setdescription(scheduler_Edit_Data.description);
    setselected_weekdays((prevSelected) => {
      if (JSON.stringify(prevSelected) !== JSON.stringify(dayNumbers)) {
        return dayNumbers;
      }
      return prevSelected; 
    });
  }, [scheduler_Edit_Data]);

  return (
    <>
      {scheduler_Edit_Data?.title && (
        <div style={{ zIndex: "20" }}>
          <Dialog
            isOpen={visibility}
            onClose={onDialogClose}
            onRequestClose={onDialogClose}
          >
            <h5 className="mb-4">Edit Event </h5>
            <div>
              <FormContainer className="grid mb-0">
                <FormItem
                  className="mx-1 m-0 mt-3 whitespace-nowrap  "
                  asterisk
                  label="Subject"
                >
                  <InputGroup className="w-full">
                    <Select
                      className="w-full"
                      isDisabled={title == -1}
                      options={subject_list}
                      value={
                        subject_list && title
                          ? subject_list.filter((el) => {
                              return el.value == title;
                            })
                          : ""
                      }
                      onChange={(e) => {
                        settitle(e.value);
                      }}
                    />
                    <Button>
                      <Tooltip title="Interval">
                        <Checkbox
                          checked={title == -1}
                          onClick={() => {
                            if (title == -1) {
                              settitle(0);
                            } else {
                              settitle(-1);
                            }
                          }}
                        />
                      </Tooltip>
                    </Button>
                  </InputGroup>
                </FormItem>
              </FormContainer>
              <FormContainer className="grid mb-0">
                <FormItem
                  className="mx-1 m-0 mt-3 whitespace-nowrap  "
                  asterisk
                  label="Weekdays"
                >
                  <div className="flex justify-start items-center flex-wrap gap-x-[10px]">
                    {filtred_weekDays
                      ?.map((li) => {
                        const checked = selected_weekdays?.includes(li.value);
                        return (
                          <div
                            onClick={() => {
                              if (checked) {
                                setselected_weekdays(
                                  selected_weekdays.filter((el) => {
                                    return el != li.value;
                                  })
                                );
                              } else {
                                setselected_weekdays([
                                  li.value,
                                  ...selected_weekdays,
                                ]);
                              }
                            }}
                            className="hover:underline"
                            style={{
                              padding: "2px 8px",
                              border:
                                "2px solid " +
                                (checked ? "#8fd400" : "#e5e7eb"),
                              backgroundColor: checked ? "#8fd400" : "",
                              borderRadius: "5px",
                              cursor: "pointer",
                              color: checked ? "#fff" : "",
                              fontWeight: checked ? "600" : "300",
                            }}
                          >
                            <span>{li.label}</span>
                          </div>
                        );
                      })}
                  </div>
                </FormItem>
              </FormContainer>
              <FormContainer className="grid grid-cols-2">
                <FormItem
                  className="mx-1 col-span-1 m-0 mt-3 whitespace-nowrap "
                  asterisk
                  label="Start Date"
                >
                  <input
                    style={{
                      height: "45px",
                      borderRadius: "8px",
                      border: "1px solid lightgray",
                      width: "100%",
                      padding: "3px",
                    }}
                    type="time"
                    value={startDate}
                    onChange={handleChange}
                  />
                </FormItem>
                <FormItem
                  className="mx-1 col-span-1 m-0 mt-3 whitespace-nowrap "
                  asterisk
                  label="End Date"
                >
                  <input
                    style={{
                      height: "45px",
                      borderRadius: "8px",
                      border: "1px solid lightgray",
                      width: "100%",
                      padding: "3px",
                    }}
                    type="time"
                    value={endDate}
                    onChange={(e) => {
                      setendDate(e.target.value);
                    }}
                  />
                </FormItem>
                <FormItem
                  className="mx-1  m-0 mt-3 whitespace-nowrap col-span-2"
                  label="Description"
                >
                  <Input
                    placeholder="Enter Description"
                    value={description}
                    onChange={(e) => {
                      setdescription(e.target.value.replace(/~/g, ""));
                    }}
                    textArea
                  />
                </FormItem>
              </FormContainer>
            </div>
            <div className="text-right mt-6">
              <Button
                className="ltr:mr-2 rtl:ml-2"
                variant="plain"
                onClick={onDialogClose}
              >
                Cancel
              </Button>
              <Button variant="solid" onClick={onDialogOk}>
                Save
              </Button>
            </div>
          </Dialog>
        </div>
      )}
    </>
  );
};

export default EditEvent;
