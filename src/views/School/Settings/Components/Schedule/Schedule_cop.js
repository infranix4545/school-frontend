// import { FormContainer, FormItem, Input, Select } from 'components/ui'
// import React, { useEffect } from 'react'
// import useMediaQuery from '@mui/material/useMediaQuery';
// import { BiTimeFive } from "react-icons/bi";
// import { HiOutlinePlusCircle, HiOutlineXCircle } from 'react-icons/hi';
// import { useState } from 'react';
// import { Field } from 'formik';
// import OpenNotification from 'utilities/ToastNotification';
// import { BsCalendar2Week } from 'react-icons/bs';
// import { generateTimePeriods } from 'utilities/get_time_period';
// import { CleanNumText } from 'utilities/remove_special_chars';

// const Schedule_comp = (props) => {
//     const { state_data, upd_state_data, shift_object, shift_settings, setshift_settings } = props;
//     const { school_schedule, week_off_from, week_off_to, btn_flag, session_to, session_from } = state_data;
//     const weekDays = [
//         { value: "0", label: "Sunday" },
//         { value: "1", label: "Monday" },
//         { value: "2", label: "Tuesday" },
//         { value: "3", label: "Wednesday" },
//         { value: "4", label: "Thursday" },
//         { value: "5", label: "Friday" },
//         { value: "6", label: "Saturday" }
//     ];



//     const month_arr = [
//         { value: "1", label: "Jan" },
//         { value: "2", label: "Feb" },
//         { value: "3", label: "Mar" },
//         { value: "4", label: "Apr" },
//         { value: "5", label: "May" },
//         { value: "6", label: "Jun" },
//         { value: "7", label: 'July' },
//         { value: "8", label: "Aug" },
//         { value: "9", label: "Sept" },
//         { value: "10", label: "Oct" },
//         { value: "11", label: "Nov" },
//         { value: "12", label: "Dec" },
//     ]

//     const matches = useMediaQuery('(min-width:1220px)');



//     useEffect(() => {
//         setshift_settings(school_schedule);
//     }, [school_schedule])


//     const changeData = (key, data, data_item) => {
//         const shift_result = shift_settings.filter((item, index) => {
//             if (index == shift_settings.indexOf(data_item)) {
//                 if (key == 'shift_from') {
//                     item.shift_from = data
//                 }
//                 if (key == 'shift_to') {
//                     item.shift_to = data
//                 }
//                 if (key == 'period') {
//                     item.period = data
//                 }
//                 if (key == 'interval') {
//                     item.interval = data
//                 }
//                 if (key == 'break_after') {
//                     item.break_after = data
//                 }
//                 return item;
//             }
//             else {
//                 return item;
//             }
//         })
//         setshift_settings(shift_result);
//         // updateSettings(shift_result);
//     }

//     const deleteData = (data_item) => {
//         const shift_result = shift_settings.map((item, index) => {
//             const id_obj = (item.id > 0) ? { id: item.id } : {};
//             if (index == shift_settings.indexOf(data_item)) {
//                 return {
//                     ...id_obj,
//                     shift_from: item.shift_from,
//                     shift_to: item.shift_to,
//                     period: item.period,
//                     interval: item.interval,
//                     break_after: item.break_after,
//                     deleted: true
//                 }
//             } else {
//                 return item;
//             }
//         })
//         setshift_settings(shift_result);
//         // updateSettings(shift_result);
//     }

//     const settings_array = shift_settings.filter((item) => {
//         return item.deleted == false;
//     });

//     return (
//         <div className='mx-4' style={{ zIndex: 50 }}>
//             <div className='grid grid-cols-5 mt-3 gap-[40px] mb-2' style={{ zIndex: 50 }}>
//                 <fieldset
//                     className={(matches ? "col-span-2" : "col-span-5") + ' grid grid-cols-4 gap-4 mb-5'}
//                     style={{
//                         backgroundColor: "#fff",
//                         padding: "20px 0px 0px 20px",
//                         borderRadius: "15px",
//                         border: "2px dashed #c9c9c9",
//                         position: "relative"
//                     }}
//                 >
//                     <legend
//                         style={{
//                             display: "flex",
//                             justifyContent: 'center',
//                             alignItems: 'center',
//                             fontSize: "16px",
//                             // position: "absolute",
//                             fontWeight: "600",
//                             // backgroundColor: "#fff",
//                             // top: "-12px",
//                             // borderRadius: "10px",
//                             // left: "10px",
//                             // border:'1px solid #c9c9c9'
//                         }}
//                         className='px-3'
//                     >
//                         <BsCalendar2Week size={20} />
//                         &nbsp;
//                         <span>Week off</span>
//                     </legend>
//                     <div className={matches ? "col-span-2" : "col-span-4"} style={{ zIndex: 51, paddingRight: matches ? "20px" : "" }}>
//                         <FormContainer>
//                             <FormItem
//                                 label="From"
//                                 style={{ fontSize: "13px", height: "5px", zIndex: 51 }}
//                             >
//                                 <Select
//                                     options={weekDays} size="sm"
//                                     style={{ zIndex: 51 }}
//                                     value={week_off_from ? weekDays.filter((item) => { return item.value == week_off_from }) : null}
//                                     onChange={(e) => {
//                                         // form.setFieldValue(field.name, e.value)
//                                         upd_state_data({ week_off_from: e.value, btn_flag: false });
//                                     }}
//                                 />

//                             </FormItem>
//                         </FormContainer>
//                     </div>
//                     <div className={matches ? "col-span-2" : "col-span-4"} style={{ zIndex: 51, paddingRight: matches ? "20px" : "" }}>
//                         <FormContainer>
//                             <FormItem
//                                 label="To"
//                                 style={{ fontSize: "13px", height: "5px" }}
//                             >
//                                 <Select
//                                     options={weekDays} size="sm"
//                                     isDisabled={!week_off_from}
//                                     value={week_off_to ? weekDays.filter((item) => { return item.value == week_off_to }) : null}
//                                     onChange={(e) => {
//                                         if (e.value < week_off_from) {
//                                             OpenNotification('danger', 'Choose a day after ' + (weekDays.filter((item) => { return item.value == e.value })[0].label))
//                                         }
//                                         else {
//                                             upd_state_data({ week_off_to: e.value, btn_flag: false })
//                                         }
//                                     }}
//                                 />
//                             </FormItem>
//                         </FormContainer>
//                     </div>
//                 </fieldset>
//                 <fieldset
//                     className={(matches ? "col-span-2" : "col-span-5") + ' grid grid-cols-4 gap-4 mb-5'}
//                     style={{
//                         backgroundColor: "#fff",
//                         padding: "20px 0px 0px 20px",
//                         borderRadius: "15px",
//                         border: "2px dashed #c9c9c9",
//                         position: "relative",
//                         zIndex: 51
//                     }}
//                 >
//                     <legend
//                         style={{
//                             display: "flex",
//                             justifyContent: 'center',
//                             alignItems: 'center',
//                             fontSize: "16px",
//                             // position: "absolute",
//                             fontWeight: "600",
//                             // backgroundColor: "#fff",
//                             // top: "-12px",
//                             // borderRadius: "10px",
//                             // left: "10px",
//                             // border:'1px solid #c9c9c9'
//                         }}
//                         className='px-3'
//                     >
//                         <BsCalendar2Week size={20} />
//                         &nbsp;
//                         <span>Session</span>
//                     </legend>
//                     <div className={matches ? "col-span-2" : "col-span-4"} style={{ paddingRight: matches ? "20px" : "" }}>
//                         <FormContainer>
//                             <FormItem
//                                 label="Session from"
//                                 style={{ fontSize: "13px", height: "5px" }}
//                             // invalid={errors.session_from && touched.session_from}
//                             // errorMessage={errors.session_from}
//                             >
//                                 <Select
//                                     options={month_arr} size="sm"
//                                     value={session_from ? month_arr.filter((item) => { return item.value == session_from }) : null}
//                                     onChange={(e) => {
//                                         // form.setFieldValue(field.name, e.value);
//                                         upd_state_data({ session_from: e.value, btn_flag: false });
//                                     }}
//                                 />
//                             </FormItem>
//                         </FormContainer>
//                     </div>
//                     <div className={matches ? "col-span-2" : "col-span-4"} style={{ paddingRight: matches ? "20px" : "" }}>
//                         <FormContainer>
//                             <FormItem
//                                 label="Session to"
//                                 style={{ fontSize: "13px", height: "5px" }}
//                             // invalid={errors.session_to && touched.session_to}
//                             // errorMessage={errors.session_to}
//                             >
//                                 <Select
//                                     options={month_arr} size="sm"
//                                     isDisabled={!session_from}
//                                     value={session_to ? month_arr.filter((item) => { return item.value == session_to }) : null}
//                                     onChange={(e) => {
//                                         upd_state_data({ session_to: e.value, btn_flag: false });
//                                         // form.setFieldValue(field.name, e.value);
//                                     }}
//                                 />
//                             </FormItem>
//                         </FormContainer>
//                     </div>
//                 </fieldset>
//             </div>
//             {
//                 settings_array.map((item, index) => {
//                     const time_period = (item.interval > 0) && (item.period > 0) && generateTimePeriods(item.shift_from, item.shift_to, item.period, item.interval, item.break_after);
//                     return (
//                         <div key={index} className="mb-5" style={{ zIndex: 50 }}>
//                             <fieldset className='relative' style={{ zIndex: 50, border: "2px dashed #c9c9c9", backgroundColor: "#fff", borderRadius: "10px", padding: "20px 15px 0px 15px", marginTop: "-10px" }}>
//                                 <legend style={{ display: "flex", justifyContent: 'center', alignItems: 'center', fontSize: "16px" }}>
//                                     <BiTimeFive size={35} />&nbsp; <span>Shift Timings</span>
//                                 </legend>
//                                 {
//                                     settings_array.length > 1 &&
//                                     <div className='absolute' style={{ zIndex: "50", top: '-30px', right: '-10px' }}>
//                                         <HiOutlineXCircle style={{ width: '25px', height: "25px", cursor: 'pointer', backgroundColor: "#fff", borderRadius: "50%" }} onClick={() => {
//                                             deleteData(item);
//                                         }} />
//                                     </div>
//                                 }
//                                 <div className='grid grid-cols-4'>
//                                     <div className={matches ? 'col-span-1' : 'col-span-2'}>
//                                         <FormContainer>
//                                             <FormItem
//                                                 label="Shift Time"
//                                                 style={{ fontSize: "13px", height: "5px" }}
//                                             >
//                                                 <div style={{ display: "flex", alignItems: "center" }}>
//                                                     <Input placeholder="From" size="sm" type="time" value={item.shift_from} onChange={(e) => {
//                                                         changeData('shift_from', e.target.value, item);
//                                                     }} />&nbsp;&nbsp;To&nbsp;&nbsp;
//                                                     <Input placeholder="To" size="sm" type="time" value={item.shift_to} onChange={(e) => {
//                                                         changeData('shift_to', e.target.value, item);
//                                                     }} />
//                                                 </div>
//                                             </FormItem>
//                                         </FormContainer>
//                                     </div>
//                                     <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ paddingLeft: "10px" }}>
//                                         <FormContainer>
//                                             <FormItem
//                                                 label="Period (min)"
//                                                 style={{ fontSize: "13px", height: "5px" }}
//                                             >
//                                                 <Input type="text" size="sm"
//                                                     id="period_input"
//                                                     value={item.period} onChange={(e) => {
//                                                         // if ((e.target.value < 10) && (item.period.toString().length == 2)) {
//                                                         //     document.getElementById('period_input').select();
//                                                         // }
//                                                         // if (e.target.value > 0) {
//                                                         changeData('period', CleanNumText(e.target.value), item);
//                                                         // }
//                                                         // else {
//                                                         //     changeData('period', 0, item);
//                                                         // }
//                                                     }} />
//                                             </FormItem>
//                                         </FormContainer>
//                                     </div>
//                                     <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ paddingLeft: matches ? "10px" : "" }}>
//                                         <FormContainer>
//                                             <FormItem
//                                                 label="Interval (min)"
//                                                 style={{ fontSize: "13px", height: "5px" }}
//                                             >
//                                                 <Input type="text" size="sm" value={item.interval} onChange={(e) => {
//                                                     changeData('interval', CleanNumText(e.target.value), item);
//                                                 }} />
//                                             </FormItem>
//                                         </FormContainer>
//                                     </div>
//                                     <div className={matches ? 'col-span-1' : 'col-span-2'} style={{ paddingLeft: "10px" }}>
//                                         <FormContainer>
//                                             <FormItem
//                                                 label="Break After"
//                                                 style={{ fontSize: "13px", height: "5px" }}
//                                             >
//                                                 <Input type="text" size="sm" value={item.break_after} onChange={(e) => {
//                                                     changeData('break_after', CleanNumText(e.target.value), item);
//                                                 }} />
//                                             </FormItem>
//                                         </FormContainer>
//                                     </div>
//                                     <div className="col-span-4 flex justify-between items-center px-1 py-2"
//                                         style={{ marginTop: "-20px", overflowX: "auto" }}>
//                                         {
//                                             time_period && (time_period.length > 0) &&
//                                             time_period.map((el, ind) => {
//                                                 const p_no = ind + 1;
//                                                 return (
//                                                     <div className='border' style={{ borderRight: (p_no == (time_period.length)) ? "" : "0px", fontSize: "12px", width: (100 / (time_period.length)) + "%" }}>
//                                                         <div className='text-center w-[100%]'><b >{el}</b></div>
//                                                         <div className='text-center w-full border-t'>
//                                                             <span>{p_no == (parseInt(item.break_after || 0) + 1) ? 'Break' : "P" + p_no}</span>
//                                                         </div>
//                                                     </div>
//                                                 )
//                                             })
//                                         }
//                                     </div>
//                                 </div>
//                             </fieldset>
//                             {
//                                 (index == settings_array.length - 1) &&
//                                 <div className='flex justify-end mt-1' style={{ zIndex: 50 }}>
//                                     <div className='flex items-center' style={{ zIndex: 50 }} onClick={() => {
//                                         setshift_settings([...shift_settings, shift_object]);
//                                     }}>
//                                         <HiOutlinePlusCircle size={20} />&nbsp;<span className="hover:underline cursor-pointer">Add more shifts</span>
//                                     </div>
//                                 </div>
//                             }
//                         </div>
//                     )
//                 })
//             }

//         </div >
//     )
// }

// export default Schedule_comp


import { FormContainer, FormItem, Input, Select } from "components/ui";
import React, { useEffect } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { BiTimeFive } from "react-icons/bi";
import { HiOutlinePlusCircle, HiOutlineXCircle } from "react-icons/hi";
import { useState } from "react";
import { Field } from "formik";
import OpenNotification from "utilities/ToastNotification";
import { BsCalendar2Week } from "react-icons/bs";
import { generateTimePeriods } from "utilities/get_time_period";
import { CleanNumText } from "utilities/remove_special_chars";

const Schedule_comp = (props) => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const {
    state_data,
    upd_state_data,
    shift_object,
    shift_settings,
    setshift_settings,
  } = props;
  const {
    school_schedule,
    week_off_from,
    week_off_to,
    btn_flag,
    session_to,
    session_from,
  } = state_data;

  // const [isSmallScreen, setIsSmallScreen] = useState(false);
  // const displayData = isSmallScreen
  //   ? [
  //       time_period.slice(0, Math.ceil(time_period.length / 2)),
  //       time_period.slice(Math.ceil(time_period.length / 2)),
  //     ]
  //   : [time_period]; // keep as single array

  const weekDays = [
    { value: "0", label: "Sunday" },
    { value: "1", label: "Monday" },
    { value: "2", label: "Tuesday" },
    { value: "3", label: "Wednesday" },
    { value: "4", label: "Thursday" },
    { value: "5", label: "Friday" },
    { value: "6", label: "Saturday" },
  ];

  const month_arr = [
    { value: "1", label: "Jan" },
    { value: "2", label: "Feb" },
    { value: "3", label: "Mar" },
    { value: "4", label: "Apr" },
    { value: "5", label: "May" },
    { value: "6", label: "Jun" },
    { value: "7", label: "July" },
    { value: "8", label: "Aug" },
    { value: "9", label: "Sept" },
    { value: "10", label: "Oct" },
    { value: "11", label: "Nov" },
    { value: "12", label: "Dec" },
  ];

  const matches = useMediaQuery("(min-width:1220px)");

  useEffect(() => {
    setshift_settings(school_schedule);
  }, [school_schedule]);

  const changeData = (key, data, data_item) => {
    const shift_result = shift_settings.filter((item, index) => {
      if (index == shift_settings.indexOf(data_item)) {
        if (key == "shift_from") {
          item.shift_from = data;
        }
        if (key == "shift_to") {
          item.shift_to = data;
        }
        if (key == "period") {
          item.period = data;
        }
        if (key == "interval") {
          item.interval = data;
        }
        if (key == "break_after") {
          item.break_after = data;
        }
        return item;
      } else {
        return item;
      }
    });
    setshift_settings(shift_result);
    // updateSettings(shift_result);
  };

  const deleteData = (data_item) => {
    const shift_result = shift_settings.map((item, index) => {
      const id_obj = item.id > 0 ? { id: item.id } : {};
      if (index == shift_settings.indexOf(data_item)) {
        return {
          ...id_obj,
          shift_from: item.shift_from,
          shift_to: item.shift_to,
          period: item.period,
          interval: item.interval,
          break_after: item.break_after,
          deleted: true,
        };
      } else {
        return item;
      }
    });
    setshift_settings(shift_result);
    // updateSettings(shift_result);
  };

  const settings_array = shift_settings.filter((item) => {
    return item.deleted == false;
  });

  // useEffect(() => {
  //   const handleResize = () => {
  //     setIsSmallScreen(window.innerWidth < 1120); // xlg breakpoint
  //   };

  //   // Set initially
  //   handleResize();

  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, []);

  useEffect(() => {
    console.log("window.innerWidth", window.innerWidth);
    const checkSize = () => {
      setIsSmallScreen(window.innerWidth < 1120); // xlg breakpoint
    };

    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  console.log("isSmallScreen", isSmallScreen);
  return (
    <div className="mx-4" style={{ zIndex: 50 }}>
      <div
        className="grid grid-cols-5 mt-3 gap-[40px] mb-2"
        style={{ zIndex: 50 }}
      >
        <fieldset
          className={
            (matches ? "col-span-2" : "col-span-5") +
            " grid grid-cols-4 gap-4 mb-5"
          }
          style={{
            backgroundColor: "#fff",
            padding: "20px 0px 0px 20px",
            borderRadius: "15px",
            border: "2px dashed #c9c9c9",
            position: "relative",
          }}
        >
          <legend
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "16px",
              // position: "absolute",
              fontWeight: "600",
              // backgroundColor: "#fff",
              // top: "-12px",
              // borderRadius: "10px",
              // left: "10px",
              // border:'1px solid #c9c9c9'
            }}
            className="px-3"
          >
            <BsCalendar2Week size={20} />
            &nbsp;
            <span>Week off</span>
          </legend>
          <div
            className={matches ? "col-span-2" : "col-span-4"}
            style={{ paddingRight: matches ? "20px" : "" }} //zIndex: 51,
          >
            <FormContainer>
              <FormItem
                label="From"
                style={{ fontSize: "13px", height: "5px" }} //, zIndex: 51
              >
                <Select
                  options={weekDays}
                  size="sm"
                  // style={{ zIndex: 51 }}
                  value={
                    week_off_from
                      ? weekDays.filter((item) => {
                          return item.value == week_off_from;
                        })
                      : null
                  }
                  onChange={(e) => {
                    // form.setFieldValue(field.name, e.value)
                    upd_state_data({ week_off_from: e.value, btn_flag: false });
                  }}
                />
              </FormItem>
            </FormContainer>
          </div>
          <div
            className={matches ? "col-span-2" : "col-span-4"}
            style={{ paddingRight: matches ? "20px" : "" }} //zIndex: 51,
          >
            <FormContainer>
              <FormItem label="To" style={{ fontSize: "13px", height: "5px" }}>
                <Select
                  options={weekDays}
                  size="sm"
                  isDisabled={!week_off_from}
                  value={
                    week_off_to
                      ? weekDays.filter((item) => {
                          return item.value == week_off_to;
                        })
                      : null
                  }
                  onChange={(e) => {
                    if (e.value < week_off_from) {
                      OpenNotification(
                        "danger",
                        "Choose a day after " +
                          weekDays.filter((item) => {
                            return item.value == e.value;
                          })[0].label
                      );
                    } else {
                      upd_state_data({ week_off_to: e.value, btn_flag: false });
                    }
                  }}
                />
              </FormItem>
            </FormContainer>
          </div>
        </fieldset>
        <fieldset
          className={
            (matches ? "col-span-2" : "col-span-5") +
            " grid grid-cols-4 gap-4 mb-5"
          }
          style={{
            backgroundColor: "#fff",
            padding: "20px 0px 0px 20px",
            borderRadius: "15px",
            border: "2px dashed #c9c9c9",
            position: "relative",
            // zIndex: 51,
          }}
        >
          <legend
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "16px",
              // position: "absolute",
              fontWeight: "600",
              // backgroundColor: "#fff",
              // top: "-12px",
              // borderRadius: "10px",
              // left: "10px",
              // border:'1px solid #c9c9c9'
            }}
            className="px-3"
          >
            <BsCalendar2Week size={20} />
            &nbsp;
            <span>Session</span>
          </legend>
          <div
            className={matches ? "col-span-2" : "col-span-4"}
            style={{ paddingRight: matches ? "20px" : "" }}
          >
            <FormContainer>
              <FormItem
                label="Session from"
                style={{ fontSize: "13px", height: "5px" }}
                // invalid={errors.session_from && touched.session_from}
                // errorMessage={errors.session_from}
              >
                <Select
                  options={month_arr}
                  size="sm"
                  value={
                    session_from
                      ? month_arr.filter((item) => {
                          return item.value == session_from;
                        })
                      : null
                  }
                  onChange={(e) => {
                    // form.setFieldValue(field.name, e.value);
                    upd_state_data({ session_from: e.value, btn_flag: false });
                  }}
                />
              </FormItem>
            </FormContainer>
          </div>
          <div
            className={matches ? "col-span-2" : "col-span-4"}
            style={{ paddingRight: matches ? "20px" : "" }}
          >
            <FormContainer>
              <FormItem
                label="Session to"
                style={{ fontSize: "13px", height: "5px" }}
                // invalid={errors.session_to && touched.session_to}
                // errorMessage={errors.session_to}
              >
                <Select
                  options={month_arr}
                  size="sm"
                  isDisabled={!session_from}
                  value={
                    session_to
                      ? month_arr.filter((item) => {
                          return item.value == session_to;
                        })
                      : null
                  }
                  onChange={(e) => {
                    upd_state_data({ session_to: e.value, btn_flag: false });
                    // form.setFieldValue(field.name, e.value);
                  }}
                />
              </FormItem>
            </FormContainer>
          </div>
        </fieldset>
      </div>
      {settings_array?.map((item, index) => {
        const time_period =
          item?.interval > 0 &&
          item?.period > 0 &&
          generateTimePeriods(
            item?.shift_from,
            item?.shift_to,
            item?.period,
            item?.interval,
            item?.break_after
          );

        // Split time_period into two halves
        const midpoint = Math.ceil(time_period?.length / 2);
        const firstRow = isSmallScreen
          ? time_period?.slice(0, midpoint)
          : time_period;

        const secondRow = isSmallScreen ? time_period?.slice(midpoint) : [];
        const renderRow = (row = []) => {
          return Array.isArray(row)
            ? row.map((el, ind) => {
                const p_no = time_period?.indexOf(el) + 1;

                return (
                  <div
                    key={p_no}
                    className="border text-center"
                    style={{
                      width: `${
                        100 / (isSmallScreen ? midpoint : time_period.length)
                      }%`,
                      fontSize: "12px",
                    }}
                  >
                    <div className="w-full">
                      <b>{el}</b>
                    </div>
                    <div className="border-t">
                      <span>
                        {p_no == parseInt(item.break_after || 0) + 1
                          ? "Break"
                          : "P" + p_no}
                      </span>
                    </div>
                  </div>
                );
              })
            : null;
        };

        return (
          //style={{ zIndex: 50 }}
          <div key={index} className="mb-5">
            <fieldset
              className="relative"
              style={{
                // zIndex: 50,
                border: "2px dashed #c9c9c9",
                backgroundColor: "#fff",
                borderRadius: "10px",
                padding: "20px 15px 0px 15px",
                marginTop: "-10px",
              }}
            >
              <legend
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "16px",
                }}
              >
                <BiTimeFive size={35} />
                &nbsp; <span>Shift Timings</span>
              </legend>
              {settings_array.length > 1 && (
                <div
                  className="absolute"
                  style={{ top: "-30px", right: "-10px" }} //zIndex: "50",
                >
                  <HiOutlineXCircle
                    style={{
                      width: "25px",
                      height: "25px",
                      cursor: "pointer",
                      backgroundColor: "#fff",
                      borderRadius: "50%",
                    }}
                    onClick={() => {
                      deleteData(item);
                    }}
                  />
                </div>
              )}
              <div className="grid grid-cols-4">
                <div className={matches ? "col-span-1" : "col-span-2"}>
                  <FormContainer>
                    <FormItem
                      label="Shift Time"
                      style={{ fontSize: "13px", height: "5px" }}
                    >
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <Input
                          placeholder="From"
                          size="sm"
                          type="time"
                          value={item.shift_from}
                          onChange={(e) => {
                            changeData("shift_from", e.target.value, item);
                          }}
                        />
                        &nbsp;&nbsp;To&nbsp;&nbsp;
                        <Input
                          placeholder="To"
                          size="sm"
                          type="time"
                          value={item.shift_to}
                          onChange={(e) => {
                            changeData("shift_to", e.target.value, item);
                          }}
                        />
                      </div>
                    </FormItem>
                  </FormContainer>
                </div>
                <div
                  className={matches ? "col-span-1" : "col-span-2"}
                  style={{ paddingLeft: "10px" }}
                >
                  <FormContainer>
                    <FormItem
                      label="Period (min)"
                      style={{ fontSize: "13px", height: "5px" }}
                    >
                      <Input
                        type="text"
                        size="sm"
                        id="period_input"
                        value={item.period}
                        onChange={(e) => {
                          // if ((e.target.value < 10) && (item.period.toString().length == 2)) {
                          //     document.getElementById('period_input').select();
                          // }
                          // if (e.target.value > 0) {
                          changeData(
                            "period",
                            CleanNumText(e.target.value),
                            item
                          );
                          // }
                          // else {
                          //     changeData('period', 0, item);
                          // }
                        }}
                      />
                    </FormItem>
                  </FormContainer>
                </div>
                <div
                  className={matches ? "col-span-1" : "col-span-2"}
                  style={{ paddingLeft: matches ? "10px" : "" }}
                >
                  <FormContainer>
                    <FormItem
                      label="Interval (min)"
                      style={{ fontSize: "13px", height: "5px" }}
                    >
                      <Input
                        type="text"
                        size="sm"
                        value={item.interval}
                        onChange={(e) => {
                          changeData(
                            "interval",
                            CleanNumText(e.target.value),
                            item
                          );
                        }}
                      />
                    </FormItem>
                  </FormContainer>
                </div>
                <div
                  className={matches ? "col-span-1" : "col-span-2"}
                  style={{ paddingLeft: "10px" }}
                >
                  <FormContainer>
                    <FormItem
                      label="Break After"
                      style={{ fontSize: "13px", height: "5px" }}
                    >
                      <Input
                        type="text"
                        size="sm"
                        value={item.break_after}
                        onChange={(e) => {
                          changeData(
                            "break_after",
                            CleanNumText(e.target.value),
                            item
                          );
                        }}
                      />
                    </FormItem>
                  </FormContainer>
                </div>
                {/* <div
                  className="col-span-4 flex justify-between items-center py-2"
                  style={{ marginTop: "-20px", overflowX: "auto" }}
                >
                  {time_period &&
                    time_period.length > 0 &&
                    time_period.map((el, ind) => {
                      const p_no = ind + 1;
                      return (
                        <div
                          className="border"
                          style={{
                            borderRight:
                              p_no == time_period.length ? "" : "0px",
                            fontSize: "12px",
                            width: 100 / time_period.length + "%",
                          }}
                        >
                          <div className="text-center w-[100%]">
                            <b>{el}</b>
                          </div>
                          <div className="text-center w-full border-t">
                            <span>
                              {p_no == parseInt(item.break_after || 0) + 1
                                ? "Break"
                                : "P" + p_no}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div> */}
                <div
                  className={`col-span-4 py-2`}
                  style={{ marginTop: "-20px", overflowX: "auto" }}
                >
                  <div
                    className={`flex justify-between items-center flex-wrap`}
                  >
                    <div className="flex w-full">{renderRow(firstRow)}</div>
                    {isSmallScreen && (
                      <div className="flex w-full mt-1">
                        {renderRow(secondRow)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </fieldset>
            {index == settings_array.length - 1 && (
              <div className="flex justify-end mt-1" style={{ zIndex: 50 }}>
                <div
                  className="flex items-center"
                  style={{ zIndex: 50 }}
                  onClick={() => {
                    setshift_settings([...shift_settings, shift_object]);
                  }}
                >
                  <HiOutlinePlusCircle size={20} />
                  &nbsp;
                  <span className="hover:underline cursor-pointer">
                    Add more shifts
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Schedule_comp;
