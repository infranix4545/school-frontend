import React, { useEffect, useState } from 'react'
import Calender from './Components/Calender'
import Test_Calender from './Components/Test_Calender';
import useMediaQuery from '@mui/material/useMediaQuery';
import NavHeading from 'utilities/NavHeading';
import { get_school_schedule_api, get_subjects_api, get_time_table_api } from 'services/SchoolService';
import { InputGroup, Select } from 'components/ui';
import { useSelector } from 'react-redux';
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';

const TimeTable = () => {
  const matches = useMediaQuery('(min-width:1220px)');
  const [schedule_data, setschedule_data] = useState([])
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
  const current_session = parsed_user_data.session_year;
  const [shift_time, setshift_time] = useState()
  const get_s_schedule = () => {
    get_school_schedule_api().then((res) => {

      if (res.data.status == 1) {
        setschedule_data(res.data.result);
      }
      else {
        setschedule_data([]);
      }
    }).catch((err) => {
      console.log(err);
    })
  }
  function convertToAmPm(time24) {
    if (!time24) return 'Invalid time'; // Handle invalid or missing time input
    const [hours, minutes] = time24.split(':').map(Number);
    if (isNaN(hours) || isNaN(minutes)) return 'Invalid time'; // Handle incorrect format
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12; // Convert 0 or 12/24-hour to 12-hour
    return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
  }

  const shiftFrom = schedule_data?.[0]?.shift_from
    ? convertToAmPm(schedule_data[0].shift_from)
    : '';
  const shiftTo = schedule_data?.[0]?.shift_to
    ? convertToAmPm(schedule_data[0].shift_to)
    : '';

  // console.log('Shift From:', shiftFrom);
  // console.log('Shift To:', shiftTo);

  // console.log("===>",shift_time[0]?.shift_from);
  // console.log("===>",shift_time[0]?.shift_to);


  const [section_list, setsection_list] = useState([]);
  const [section_id, setsection_id] = useState('');
  const [class_id, setclass_id] = useState('')
  const class_data = useSelector((state) => state.base.class_data.classes);
  const [subject_list, setsubject_list] = useState([]);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id
    }
  });

  useEffect(() => {
    setsection_id('');
    if (class_id > 0) {
      // console.log();
      const section_data = class_data.filter((item) => {
        return item.id == class_id;
      }).map((item) => {
        return item.class_sections_tables.map((item) => {
          return {
            label: item.section,
            value: item.id
          }
        });
      })[0]
      setsection_id(section_data[0]?.value)
      setsection_list(section_data)
    }
  }, [class_id])

  const [time_table_data, settime_table_data] = useState([]);


  const weekDays = [
    { value: 0, label: "Sun" },
    { value: 1, label: "Mon" },
    { value: 2, label: "Tue" },
    { value: 3, label: "Wed" },
    { value: 4, label: "Thu" },
    { value: 5, label: "Fri" },
    { value: 6, label: "Sat" }
  ]

  const [time_table_arr, settime_table_arr] = useState([]);

  const get_time_table = () => {
    // console.log({ section_list });

    get_time_table_api({
      class_id,
      section_id,
      session: current_session
    }).then((res) => {
      // console.log();
      if (res.data.status == 1) {
        const res_data = res.data.result.map((el) => {

          const targetDay = weekDays.filter((li) => { return li.label == el.days })[0]?.value;
          const startDate = new Date(new Date(new Date().setDate(new Date().getDate() + (targetDay - new Date().getDay()) % 7)).setHours(...el.time_period.split(" - ")[0].split(':').map(Number)));
          const endDate = new Date(new Date(new Date().setDate(new Date().getDate() + (targetDay - new Date().getDay()) % 7)).setHours(...el.time_period.split(" - ")[1].split(':').map(Number)));

          return {
            id: el.id,
            title: el.subject_id,
            description: el.description,
            startDate,
            endDate
          }
        });

        // console.log({ res_data });
        settime_table_arr(res_data);

      }
      else {
        settime_table_data([]);
      }
    }).catch((err) => {
      console.log(err);
    })

  }

  const get_subject_list = (id) => {
    // alert(id)
    get_subjects_api({
      class_id: JSON.stringify(id)
    }).then((res) => {
      setsubject_list(res.data.rows.map((li) => {
        return {
          value: li.id,
          label: li.subject
        }
      }));
    }).catch((err) => {
      console.log(err);
    })
  };

  useEffect(() => {
    if ((class_id > 0) && (section_id > 0)) {
      get_time_table();
      get_s_schedule();
      get_subject_list(class_id);
    }
  }, [class_id, section_id]);

  function getCurrentWeek() {
    // Get today's date
    var currentDate = new Date();

    // Find the start of the current week (Sunday)
    var startDate = new Date(currentDate);
    startDate.setDate(currentDate.getDate() - currentDate.getDay());

    // Find the end of the current week (Saturday)
    var endDate = new Date(currentDate);
    endDate.setDate(currentDate.getDate() + (6 - currentDate.getDay()));

    // Format the start and end dates
    var formattedStartDate = formatDate(startDate, 'start');
    var formattedEndDate = formatDate(endDate, 'end');

    return formattedStartDate + ' - ' + formattedEndDate;
  }

  function formatDate(date, type) {
    var day = date.getDate();
    var month = date.toLocaleString('default', { month: 'long' }).toUpperCase(); // Get the full month name
    return day + (type == 'end' && (' ' + month));
  }

  var weekDateRange = getCurrentWeek();
  // console.log("current_session", current_session);
  // console.log(shift_time);
  // console.log(shift_time?.session_to);
  // console.log("schedule_data",schedule_data);
  // const [class_id, setclass_id] = useState("");

  // const class_data = useSelector((state) => state.base.class_data.classes);
  // const class_options = class_data.map((item) => {
  //   return {
  //     label: item.class,
  //     value: item.id,
  //   };
  // });

  const [classes, setclasses] = useState(
    class_options?.map((item) => item?.value)
  );

  useEffect(() => {
    if (classes.length > 0) {
      setclass_id((prevClassId) =>
        prevClassId === classes[0] ? prevClassId : classes[0]
      );
    }
  }, [classes]);

  const paging_classes = class_options.filter((el) => {
    return classes?.includes(el.value);
  });
  const uiMatches = useMediaQuery("(min-width:1152px)");
  const [class_name, setclass_name] = useState(class_data[0]?.class);

  return (
    <div className='w-full'>
      <NavHeading heading="TIME-TABLE" />
      <div className="flex w-full justify-between items-center px-4 bg-white border-b">
        <div className="flex gap-2">
          <span style={{ fontSize: "18px" }}>
            {" "}
            {"Records"}{" | "}
          </span>
          <div
            className=" flex justify-between items-center"
          // style={{ color: "#000" }}
          >
            <div className="flex items-center">
              <span className="text-[16px]">
                <span className="text-[12px]"></span> CLASS : {class_name}
              </span>
              {section_list?.length > 1 ? (
                <select
                  value={section_id}
                  onChange={(e) => {
                    setsection_id(e.target.value);
                    // get_data("", e.target.value, class_id);
                  }}
                  className="border ml-2 border-gray-300 rounded px-2 py-1 text-[12px] bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  style={{ minWidth: "70px" }}
                >
                  {section_list
                    ?.slice()
                    .sort((a, b) => a.label.localeCompare(b.label))
                    .map((section) => (
                      <option key={section.value} value={section.value}>
                        {section.label}
                      </option>
                    ))}
                </select>
              ) : (
                <span className="py-1 text-[16px] ">
                  {"/"}{section_list?.[0]?.label || "-"}
                </span>
              )}

            </div>
            {/* <span style={{ fontSize: "16px", fontWeight: "600", color: "#1976d2" }}>
              {weekDateRange}
            </span>
            <div className='flex justify-between items-center'>
              <span style={{ fontSize: "16px", fontWeight: "600", color: "#1976d2", marginRight: "10px" }}>
                {shiftFrom}{shiftFrom && " - "}{shiftTo}
              </span>
            </div> */}
          </div>
        </div>


      </div>
      <div className='bg-green-500 flex-1'>
        {
          ((schedule_data.length > 0)) &&
          <Test_Calender get_time_table={get_time_table} subject_list={subject_list} time_table_arr={time_table_arr} schedule_data={schedule_data} class_id={class_id} section_id={section_id} current_session={current_session} />
        }
      </div>
      <div
        style={{ position: "fixed", bottom: "0px", zIndex: 1000 }}
        className="w-full flex items-center gap-2 bg-white border-t p-2 overflow-x-auto"
      >
        {paging_classes.length > 0 &&
          paging_classes.map((li) => {
            const isSelected = li.value == class_id;

            const baseStyle = {
              padding: "8px",
              cursor: "pointer",
              whiteSpace: "nowrap",
              borderRadius: "6px",
              transition: "all 0.15s ease-in-out",
              fontSize: uiMatches ? "14px" : "12px",
              ...(isSelected
                ? {
                  backgroundColor: "#F3F5FF",
                  color: "#5046E3",
                  fontWeight: "600",
                }
                : {
                  color: "#000000",
                }),
            };

            return (
              <div
                key={li.value}
                style={baseStyle}
                onClick={() => {
                  setclass_id(li.value)
                  setclass_name(li?.label)
                  const section_data = class_data
                    .filter((item) => item?.id == li.value) // Check if item.id is in the classes array
                    .flatMap((item) => {
                      return item.class_sections_tables.map((section) => {
                        return {
                          label: section.section,
                          value: section.id,
                        };
                      });
                    }).sort((a, b) => a.label.localeCompare(b.label))
                  setsection_id(section_data[0]?.value)
                }}
              >
                {li.label}
              </div>
            );
          })}
      </div>
    </div >
  )
}

export default TimeTable