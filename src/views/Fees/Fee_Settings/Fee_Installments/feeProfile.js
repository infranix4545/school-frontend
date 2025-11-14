// import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, Card } from 'components/ui'
// import React, { useEffect, useState } from 'react'
// import { RiArrowDropDownLine } from 'react-icons/ri'
// import { useDispatch, useSelector } from 'react-redux'
// import { get_fee_installments_count_api, insert_fee_installments, update_fee_installments_api } from 'services/SchoolService'
// import OpenNotification from 'utilities/ToastNotification'
// import CryptoJS from 'crypto-js';
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
// import { setClasses } from 'store/base/classSlice'
// import concat_array from 'utilities/Concat_array'

// const FeeProfile = ({ stored_arr, month_arr, setmonth_arr, update_data, deposit_month, setdeposit_month, setupdate_data, get_fee_installments, installment_arr, setinstallment_arr }) => {
//     const { user } = useSelector((state) => state?.auth);
//     const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
//     const current_session = parsed_user_data.session_year;
//     const [ddl_flag, setddl_flag] = useState(false);
//     const dispatch = useDispatch();
//     const { session_list } = useSelector(state => state?.base)
 


//     const month_options = [
//         { value: '1', label: "Jan" },
//         { value: '2', label: "Feb" },
//         { value: '3', label: "Mar" },
//         { value: '4', label: "Apr" },
//         { value: '5', label: "May" },
//         { value: '6', label: "Jun" },
//         { value: '7', label: "Jul" },
//         { value: '8', label: "Aug" },
//         { value: '9', label: "Sept" },
//         { value: '10', label: "Oct" },
//         { value: '11', label: "Nov" },
//         { value: '12', label: "Dec" }
//     ];

//     const months = month_options.map((item) => {
//         return item.value
//     })

//     function getSortedMonths(startMonth) {
//         const startIndex = month_options.findIndex(m => m.value === String(startMonth));
//         return [
//           ...month_options.slice(startIndex),
//           ...month_options.slice(0, startIndex)
//         ];
//       }
      
//       // Example usage
//       const sorted = getSortedMonths(session_list?.session_start); // From April to March
//     //   console.log(sorted);
//     const [class_id, setclass_id] = useState(update_data?.id ? update_data.class_id : '');
//     const [classes, setclasses] = useState(update_data?.id ? [update_data.class_id] : [])
//     const [installment_no, setinstallment_no] = useState('');
//     // const [class_name, setclass_name] = useState('')

//     const changeMonth = (month) => {
//         if (month_arr.includes(month)) {
//             setmonth_arr(month_arr.filter((item, index) => { return index != month_arr.indexOf(month) }));
//         }
//         else {
//             setmonth_arr([...month_arr, month]);
//         }
//     }

//     const class_data = useSelector((state) => state.base.class_data.classes)
//     // console.log(class_data);

//     const class_options = class_data.map((item) => {
//         return {
//             label: item.class,
//             value: item.id,
//             // fee_profile: item.fee_profile,
//             fee_installment: item.fee_installment
//         }
//     })

//     const filled_installment_months =
//         update_data?.id ?
//             installment_arr.filter((el) => {
//                 return (classes.includes(el.class_id) && !update_data.installment_months.includes(el.installment_months))
//             }).map((el) => {
//                 return el.installment_months
//             })?.toString().split(',')
//             :
//             installment_arr.filter((el) => { return classes.includes(el.class_id) }).map((el) => {
//                 return el.installment_months
//             })?.toString().split(',');

//     const filled_deposit_months = installment_arr.filter((el) => { return classes.includes(el.class_id) }).map((el) => {
//         return el.deposit_month
//     });

//     const empty_data = () => {
//         setmonth_arr([]);
//         // setclass_id('');
//         setdeposit_month('');
//         // setinstallment_arr([]);
//     }

//     const upd_class_data = () => {
//         const new_class_data = class_data.map((el) => {
//             if (classes.includes(el.id)) {
//                 return {
//                     ...el,
//                     fee_installment: 1
//                 }
//             }
//             else {
//                 return el;
//             }
//         });
//         dispatch(setClasses(new_class_data));
//     }

//     const all_months_flag = [...month_arr, ...concat_array(stored_arr.filter((el) => {
//         return classes[0] == el.class_id
//     }).map((el) => {
//         return el.installment_months.split(',')
//     }))].length == 12;

//     const create_fee_installments_func = () => {

//         const insert_data = classes.map((el) => {
//             const class_name = class_options.filter((li) => {
//                 return li.value == el;
//             })[0]?.label;


//             return {
//                 class_id: el,
//                 class_name,
//                 deposit_month: deposit_month,
//                 installment_months: month_arr.toString(),
//                 installment_no,
//                 session: current_session
//             }
//         });



//         // console.log({ all_months_flag, month_arr });

//         const installment_upd_data = class_options.filter((el) => {
//             return classes.includes(el.value);
//         });

//         insert_fee_installments({
//             insert_data, installment_upd_data, all_months_flag
//         }).then((res) => {
//             // console.log(res);
//             OpenNotification('success', 'Installment created successfully');
//             const i_arr = classes.map((el) => {
//                 return {
//                     m_class: {
//                         class_name: class_data.filter((li) => { return li.id == el })[0].class
//                     },
//                     installment_months: month_arr.toString(),
//                     deposit_month,
//                     id: res.data.fee_installments_response.id
//                 }
//             })
//             setinstallment_arr([
//                 ...i_arr,
//                 ...installment_arr
//             ]);

//             get_fee_installments(classes, 'add', () => {
//                 get_fee_installments_count(classes, () => { }, 'add');
//             });
//             empty_data();
//             upd_class_data();
//         }).catch((err) => {
//             console.log(err);
//         })
//     }

//     const update_fee_installments = () => {
//         // const installment_upd_data = class_options.filter((el) => {
//         //     return classes.includes(el.value);
//         // });
//         update_fee_installments_api({
//             id: update_data.id,
//             month_arr,
//             class_id,
//             deposit_month,
//             all_months_flag
//         }).then((res) => {
//             console.log(res);
//             OpenNotification('success', 'Installment updated successfully');
//             get_fee_installments([class_id], 'upd');
//             setupdate_data('');
//             empty_data();
//         }).catch((err) => {
//             console.log(err);
//         })
//     }

//     const get_fee_installments_count = (ids, changes, add) => {

//         const installment_count = stored_arr.filter((el) => {
//             return ids[0] == el.class_id
//         }).length;

//         if ((ids.length > 1) && installment_count > 0 && (add != 'add')) {
//             OpenNotification('danger', 'One of these classes has an installment assigned to it, you can update it individually!')
//         }
//         else {
//             console.log({
//                 installment_count, ids, stored_arr: stored_arr.filter((el) => {
//                     return ids.includes(el.class_id)
//                 })
//             });
//             setinstallment_no(parseInt(installment_count) + ((add == 'add') ? 2 : 1));
//             if (changes) {
//                 changes();
//             }
//         }

//         // if (ids.length > 1) {
//         //     get_fee_installments();
//         // }
//         // get_fee_installments_count_api({ classes: [ids[ids.length - 1]] }).then((res) => {
//         //     // console.log(res);
//         //     if (changes) {
//         //         if (res.data.count > 0 && classes.length > 0) {
//         //             OpenNotification('danger', 'One of these classes has an installment assigned to it, you can update it individually!')
//         //         }
//         //         else {
//         //             setinstallment_no(parseInt(res.data.count) + 1);
//         //             changes();
//         //         }
//         //     }
//         //     else {
//         //         setinstallment_no(parseInt(res.data.count) + 1);
//         //     }
//         // }).catch((err) => {
//         //     console.log(err);
//         // });

//     }

//     useEffect(() => {
//         if (update_data?.id) {
//             setmonth_arr(update_data.installment_months.split(','));
//             // setclass_id(update_data.class_id);
//             setclasses([update_data.class_id])
//             setdeposit_month(update_data.deposit_month);
//         }
//     }, [update_data]);


//     // console.log(update_data?.installment_months);

//     const filtered_m_months = months.filter((el) => {
//         return !filled_installment_months.includes(el);
//     })

//     document.onclick = (event) => {
//         // console.log(e.target);
//         const checkboxes_div = class_options.length > 0 &&
//             class_options.map((el, index) => {
//                 return document.querySelector("#myCheckBox" + index)
//             });
//         const checkboxes_span = class_options.length > 0 &&
//             class_options.map((el, index) => {
//                 return document.querySelector("#myCheckBox" + index + 'span')
//             });
//         const checkboxes = class_options.length > 0 &&
//             class_options.map((el, index) => {
//                 return document.querySelector("#myCheckBox" + index + 'checkbox')
//             });
//         // console.log(event.target);
//         // console.log('Button');
//         // console.log(document.querySelector('#myButton'));
//         // console.log({ flag: event.target == document.querySelector('#myButton') });

//         if ((event.target == document.querySelector('#myButton')) || (event.target == document.querySelector('#selectSpan'))) {
//             if (ddl_flag) {
//                 setddl_flag(false);
//             }
//             else {
//                 setddl_flag(true);
//             }
//         }
//         else if ((event.target != document.querySelector('#myDDL')) && (!checkboxes.includes(event.target)) && (!checkboxes_div.includes(event.target)) && (!checkboxes_span.includes(event.target))) {
//             // The click occurred inside the div but not on the button
//             // Place your function call here
//             console.log('Clicked inside the div but not on the button');
//             setddl_flag(false);
//         }
//     };


//     return (
//         <Card id='myDiv' bodyStyle={{
//             padding: "5px 15px"
//         }}>
//             <div className='w-full'>
//                 <div className='flex justify-between gap-5'>
//                     <div className='flex-auto  '>
//                         <FormContainer className='my-2 '>
//                             <FormItem
//                                 className="whitespace-nowrap "
//                                 label="Class"
//                                 style={{ position: "relative" }}
//                             >
//                                 <Button
//                                     size="sm" style={{ zIndex: 50, height: classes.length > 4 ? "100%" : "" }} className="z-50 w-full flex justify-between items-center rounded-none">
//                                     <div
//                                         id="myButton"
//                                         style={{ width: "220px", textAlign: "start", wordWrap: "break-word", whiteSpace: "normal" }}>
//                                         <span id="selectSpan" style={classes.length > 0 ? {} : { fontWeight: "100", opacity: "0.7" }}>
//                                             {classes.length > 0 ?
//                                                 class_options.filter((item) => { return classes.includes(item.value) }).map((el) => { return el.label }).toString() :
//                                                 'Select..'}
//                                         </span>
//                                     </div>
//                                     <RiArrowDropDownLine size={30} style={{ marginRight: "-10px", fontWeight: "100" }} />
//                                 </Button>
//                                 {
//                                     ddl_flag &&
//                                     <div id="myDDL" className='w-full z-50' style={{
//                                         position: "absolute", maxHeight: "220px", overflowY: "auto", top: "65px", zIndex: 50, border: "1px solid rgb(209 213 219/var(--tw-border-opacity))", backgroundColor: "#fff"
//                                     }}>
//                                         <div className="w-full" style={{ gap: 0, display: "flex", flexWrap: "wrap" }} value={classes} vertical onChange={(e) => {
//                                             console.log({ classes });
//                                             // if (e.length > 0) {
//                                             //     const class_arr = e;
//                                             //     // const changes = () => {
//                                             //     //     setclasses(class_arr);
//                                             //     //     get_fee_installments(class_arr);
//                                             //     //     setmonth_arr([]);
//                                             //     // }
//                                             //     // get_fee_installments_count(class_arr, changes);
//                                             //     get_fee_installments_count_api({ classes: [e[e.length - 1]] }).then((res) => {
//                                             //         // console.log(res);
//                                             //         // if (changes) {
//                                             //         if ((res.data.count > 0) && (classes.length > 0)) {
//                                             //             OpenNotification('danger', 'One of these classes has an installment assigned to it, you can update it individually!')
//                                             //         }
//                                             //         else {
//                                             //             setinstallment_no(parseInt(res.data.count) + 1);
//                                             //             setclasses(class_arr);
//                                             //             get_fee_installments(class_arr);
//                                             //             setmonth_arr([]);
//                                             //         }
//                                             //         // }
//                                             //         // else {
//                                             //         //     setinstallment_no(parseInt(res.data.count) + 1);
//                                             //         // }
//                                             //     }).catch((err) => {
//                                             //         console.log(err);
//                                             //     })
//                                             // }
//                                             // else {
//                                             //     setclasses([]);
//                                             //     get_fee_installments([]);
//                                             //     setmonth_arr([]);
//                                             //     // get_fee_installments_count([])
//                                             //     get_fee_installments_count_api({ classes: [e[e.length - 1]] }).then((res) => {
//                                             //         setinstallment_no(parseInt(res.data.count) + 1);
//                                             //     }).catch((err) => {
//                                             //         console.log(err);
//                                             //     })
//                                             // }
//                                         }}>
//                                             {
//                                                 class_options.length > 0 &&
//                                                 class_options.map((el, index) => {
//                                                     return (
//                                                         <div id={"myCheckBox" + index}
//                                                             onClick={() => {
//                                                                 if (classes.includes(el.value)) {
//                                                                     const class_arr = classes.filter((li) => {
//                                                                         return li != el.value
//                                                                     });
//                                                                     if (class_arr.length > 0) {
//                                                                         const changes = () => {
//                                                                             setclasses(class_arr);
//                                                                             get_fee_installments(class_arr);
//                                                                             setmonth_arr([]);
//                                                                         }
//                                                                         get_fee_installments_count(class_arr, changes);
//                                                                     }
//                                                                     else {
//                                                                         setclasses([]);
//                                                                         get_fee_installments([]);
//                                                                         setmonth_arr([]);
//                                                                         get_fee_installments_count([])
//                                                                     }
//                                                                 }
//                                                                 else {
//                                                                     const class_arr = [...classes, el.value];
//                                                                     const changes = () => {
//                                                                         setclasses(class_arr);
//                                                                         get_fee_installments(class_arr);
//                                                                         setmonth_arr([]);
//                                                                     }
//                                                                     get_fee_installments_count(class_arr, changes);
//                                                                 }
//                                                             }}
//                                                             className='px-2 pt-1 pb-0 cursor-pointer' style={{ borderBottom: "1px solid rgb(209 213 219/var(--tw-border-opacity))", width: "100%" }}>
//                                                             <Checkbox

//                                                                 checked={classes.includes(el.value)} id={"myCheckBox" + index + 'checkbox'} value={el.value}>
//                                                                 <span id={"myCheckBox" + index + 'span'}>{el.label}</span>
//                                                             </Checkbox>
//                                                         </div>
//                                                     )
//                                                 })
//                                             }
//                                         </div>
//                                     </div>
//                                 }
//                             </FormItem>
//                         </FormContainer>
//                         <FormContainer className='my-2 '>
//                             <FormItem
//                                 className="whitespace-nowrap "
//                                 label="Deposit month"
//                             >
//                                 <Select
//                                     size={"sm"}
//                                     options={sorted?.filter((el) => {
//                                         if (deposit_month) {
//                                             return !(filled_deposit_months.includes(parseInt(el.value))) || el.value == deposit_month;
//                                         }
//                                         else {
//                                             return !(filled_deposit_months.includes(parseInt(el.value)));
//                                         }
//                                     })}
//                                     // disabled={filled_deposit_months.includes(item.value)}
//                                     value={deposit_month ? sorted?.filter((item) => { return item.value == deposit_month }) : ""}
//                                     onChange={(e) => {
//                                         setdeposit_month(e.value);
//                                     }}
//                                 />
//                             </FormItem>
//                         </FormContainer>
//                     </div>
//                     <div className=''>
//                         <div className=' flex  items-center pl-4  mt-2 ' >
//                             <Checkbox value="Month" className="m-0 p-0 "
//                                 // style={{ width: '17px', height: '17px', }}
//                                 checked={month_arr.length == filtered_m_months.length}
//                                 onClick={() => {
//                                     if (month_arr.length == filtered_m_months.length) {
//                                         setmonth_arr([]);
//                                     } else {
//                                         setmonth_arr(filtered_m_months);
//                                     }
//                                 }}> </Checkbox>
//                             <p className='m-0 p-0' style={{ fontWeight: '600', fontSize: '15px' }}>Month</p>
//                         </div>
//                         <div style={{ width: "150px" }} className="gap-y-0 border px-2">
//                             <div className="pt-1 px-2" style={{ fontSize: '15px' }} >
//                                 {
//                                     sorted?.map((item) => {



//                                         return (
//                                             <Checkbox
//                                                 className="items-center w-full"
//                                                 value={item.value}
//                                                 // style={{ width: '17px', height: '17px', }}
//                                                 disabled={filled_installment_months.includes(item.value)}
//                                                 onChange={() => changeMonth(item.value)}
//                                                 checked={month_arr.includes(item.value)}
//                                             >
//                                                 <span style={{ fontSize: "13px" }}>
//                                                     {item.label}
//                                                 </span>
//                                             </Checkbox>
//                                         )
//                                     })
//                                 }
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className='w-full flex justify-end py-3 gap-4 pr-1'>
//                     <Button variant="solid" size={"sm"} onClick={() => {
//                         if (classes.length > 0 && deposit_month && month_arr.length > 0) {
//                             if (update_data?.id) {
//                                 update_fee_installments()
//                             }
//                             else {
//                                 create_fee_installments_func()
//                             }
//                         }
//                         else {
//                             OpenNotification('danger', 'Enter all the details!')
//                         }
//                     }}>
//                         {update_data?.id ? 'Update' : 'Save'}
//                     </Button>
//                     {
//                         update_data?.id &&
//                         <Button variant="solid" style={{
//                             backgroundColor: "red", color: "#fff "
//                         }} size={"sm"} onClick={() => {
//                             empty_data();
//                             setupdate_data();
//                         }}>
//                             Reset
//                         </Button>
//                     }
//                 </div>
//             </div>
//         </Card >
//     )
// }

// export default FeeProfile


import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer, Card } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { RiArrowDropDownLine } from 'react-icons/ri'
import { useDispatch, useSelector } from 'react-redux'
import { get_fee_installments_count_api, insert_fee_installments, update_fee_installments_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import CryptoJS from 'crypto-js';
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { setClasses } from 'store/base/classSlice'
import concat_array from 'utilities/Concat_array'

const FeeProfile = ({ stored_arr, month_arr, setmonth_arr, update_data, deposit_month, setdeposit_month, setupdate_data, get_fee_installments, installment_arr, setinstallment_arr }) => {
    const { user } = useSelector((state) => state?.auth);
    const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
    const current_session = parsed_user_data.session_year;
    const [ddl_flag, setddl_flag] = useState(false);
    const dispatch = useDispatch();
    const { session_list } = useSelector(state => state?.base)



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

    function getSortedMonths(startMonth) {
        const startIndex = month_options.findIndex(m => m.value === String(startMonth));
        return [
            ...month_options.slice(startIndex),
            ...month_options.slice(0, startIndex)
        ];
    }

    // Example usage
    const sorted = getSortedMonths(session_list?.session_start); // From April to March
    //   console.log(sorted);
    const [class_id, setclass_id] = useState(update_data?.id ? update_data.class_id : '');
    const [classes, setclasses] = useState(update_data?.id ? [update_data.class_id] : [])
    const [installment_no, setinstallment_no] = useState('');
    // const [class_name, setclass_name] = useState('')

    const changeMonth = (month) => {
        if (month_arr.includes(month)) {
            setmonth_arr(month_arr.filter((item, index) => { return index != month_arr.indexOf(month) }));
        }
        else {
            setmonth_arr([...month_arr, month]);
        }
    }

    const class_data = useSelector((state) => state.base.class_data.classes)
    // console.log("class_data", class_data);

    // const class_options = class_data.map((item) => {

    //     return {
    //         label: item.class,
    //         value: item.id,
    //         // fee_profile: item.fee_profile,
    //         fee_installment: item.fee_installment
    //     }
    // })
    const class_options = [
        {
            label: "All",
            value: "all",
        },
        ...class_data.map((item) => ({
            label: item.class,
            value: item.id,
            fee_installment: item.fee_installment,
        })),
    ];

    // console.log("class_options", class_options);


    const filled_installment_months =
        update_data?.id ?
            installment_arr.filter((el) => {
                return (classes.includes(el.class_id) && !update_data.installment_months.includes(el.installment_months))
            }).map((el) => {
                return el.installment_months
            })?.toString().split(',')
            :
            installment_arr.filter((el) => { return classes.includes(el.class_id) }).map((el) => {
                return el.installment_months
            })?.toString().split(',');

    const filled_deposit_months = installment_arr.filter((el) => { return classes.includes(el.class_id) }).map((el) => {
        return el.deposit_month
    });

    const empty_data = () => {
        setmonth_arr([]);
        // setclass_id('');
        setdeposit_month('');
        // setinstallment_arr([]);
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

    const all_months_flag = [...month_arr, ...concat_array(stored_arr.filter((el) => {
        return classes[0] == el.class_id
    }).map((el) => {
        return el.installment_months.split(',')
    }))].length == 12;

    const create_fee_installments_func = () => {

        const insert_data = classes.map((el) => {
            const class_name = class_options.filter((li) => {
                return li.value == el;
            })[0]?.label;


            return {
                class_id: el,
                class_name,
                deposit_month: deposit_month,
                installment_months: month_arr.toString(),
                installment_no,
                session: current_session
            }
        });



        // console.log({ all_months_flag, month_arr });

        const installment_upd_data = class_options.filter((el) => {
            return classes.includes(el.value);
        });

        insert_fee_installments({
            insert_data, installment_upd_data, all_months_flag
        }).then((res) => {
            // console.log(res);
            OpenNotification('success', 'Installment created successfully');
            const i_arr = classes.map((el) => {
                return {
                    m_class: {
                        class_name: class_data.filter((li) => { return li.id == el })[0].class
                    },
                    installment_months: month_arr.toString(),
                    deposit_month,
                    id: res.data.fee_installments_response.id
                }
            })
            setinstallment_arr([
                ...i_arr,
                ...installment_arr
            ]);

            get_fee_installments(classes, 'add', () => {
                get_fee_installments_count(classes, () => { }, 'add');
            });
            empty_data();
            upd_class_data();
        }).catch((err) => {
            console.log(err);
        })
    }

    const update_fee_installments = () => {
        // const installment_upd_data = class_options.filter((el) => {
        //     return classes.includes(el.value);
        // });
        update_fee_installments_api({
            id: update_data.id,
            month_arr,
            class_id,
            deposit_month,
            all_months_flag
        }).then((res) => {
            // console.log(res);
            OpenNotification('success', 'Installment updated successfully');
            get_fee_installments([class_id], 'upd');
            setupdate_data('');
            empty_data();
        }).catch((err) => {
            console.log(err);
        })
    }

    const get_fee_installments_count = (ids, changes, add) => {

        const installment_count = stored_arr.filter((el) => {
            return ids[0] == el.class_id
        }).length;

        if ((ids.length > 1) && installment_count > 0 && (add != 'add')) {
            OpenNotification('danger', 'One of these classes has an installment assigned to it, you can update it individually!')
        }
        else {
            console.log({
                installment_count, ids, stored_arr: stored_arr.filter((el) => {
                    return ids.includes(el.class_id)
                })
            });
            setinstallment_no(parseInt(installment_count) + ((add == 'add') ? 2 : 1));
            if (changes) {
                changes();
            }
        }

        // if (ids.length > 1) {
        //     get_fee_installments();
        // }
        // get_fee_installments_count_api({ classes: [ids[ids.length - 1]] }).then((res) => {
        //     // console.log(res);
        //     if (changes) {
        //         if (res.data.count > 0 && classes.length > 0) {
        //             OpenNotification('danger', 'One of these classes has an installment assigned to it, you can update it individually!')
        //         }
        //         else {
        //             setinstallment_no(parseInt(res.data.count) + 1);
        //             changes();
        //         }
        //     }
        //     else {
        //         setinstallment_no(parseInt(res.data.count) + 1);
        //     }
        // }).catch((err) => {
        //     console.log(err);
        // });

    }

    useEffect(() => {
        if (update_data?.id) {
            setmonth_arr(update_data.installment_months.split(','));
            // setclass_id(update_data.class_id);
            setclasses([update_data.class_id])
            setdeposit_month(update_data.deposit_month);
        }
    }, [update_data]);


    // console.log(update_data?.installment_months);

    const filtered_m_months = months.filter((el) => {
        return !filled_installment_months.includes(el);
    })

    document.onclick = (event) => {
        // console.log(e.target);
        const checkboxes_div = class_options.length > 0 &&
            class_options.map((el, index) => {
                return document.querySelector("#myCheckBox" + index)
            });
        const checkboxes_span = class_options.length > 0 &&
            class_options.map((el, index) => {
                return document.querySelector("#myCheckBox" + index + 'span')
            });
        const checkboxes = class_options.length > 0 &&
            class_options.map((el, index) => {
                return document.querySelector("#myCheckBox" + index + 'checkbox')
            });
        // console.log(event.target);
        // console.log('Button');
        // console.log(document.querySelector('#myButton'));
        // console.log({ flag: event.target == document.querySelector('#myButton') });

        if ((event.target == document.querySelector('#myButton')) || (event.target == document.querySelector('#selectSpan'))) {
            if (ddl_flag) {
                setddl_flag(false);
            }
            else {
                setddl_flag(true);
            }
        }
        else if ((event.target != document.querySelector('#myDDL')) && (!checkboxes.includes(event.target)) && (!checkboxes_div.includes(event.target)) && (!checkboxes_span.includes(event.target))) {
            // The click occurred inside the div but not on the button
            // Place your function call here
            console.log('Clicked inside the div but not on the button');
            setddl_flag(false);
        }
    };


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
                                label="Class"
                                style={{ position: "relative" }}
                            >
                                <Button
                                    size="sm" style={{ zIndex: 50, height: classes.length > 4 ? "100%" : "" }} className="z-50 w-full flex justify-between items-center rounded-none">
                                    <div
                                        id="myButton"
                                        style={{ width: "220px", textAlign: "start", wordWrap: "break-word", whiteSpace: "normal" }}>
                                        <span id="selectSpan" style={classes.length > 0 ? {} : { fontWeight: "100", opacity: "0.7" }}>
                                            {classes.length > 0 ?
                                                class_options.filter((item) => { return classes.includes(item.value) }).map((el) => { return el.label }).toString() :
                                                'Select..'}
                                        </span>
                                    </div>
                                    <RiArrowDropDownLine size={30} style={{ marginRight: "-10px", fontWeight: "100" }} />
                                </Button>
                                {
                                    ddl_flag &&
                                    <div id="myDDL" className='w-full z-50' style={{
                                        position: "absolute", maxHeight: "220px", overflowY: "auto", top: "65px", zIndex: 50, border: "1px solid rgb(209 213 219/var(--tw-border-opacity))", backgroundColor: "#fff"
                                    }}>
                                        <div className="w-full" style={{ gap: 0, display: "flex", flexWrap: "wrap" }} value={classes} vertical onChange={(e) => {
                                            // console.log({ classes });
                                            // if (e.length > 0) {
                                            //     const class_arr = e;
                                            //     // const changes = () => {
                                            //     //     setclasses(class_arr);
                                            //     //     get_fee_installments(class_arr);
                                            //     //     setmonth_arr([]);
                                            //     // }
                                            //     // get_fee_installments_count(class_arr, changes);
                                            //     get_fee_installments_count_api({ classes: [e[e.length - 1]] }).then((res) => {
                                            //         // console.log(res);
                                            //         // if (changes) {
                                            //         if ((res.data.count > 0) && (classes.length > 0)) {
                                            //             OpenNotification('danger', 'One of these classes has an installment assigned to it, you can update it individually!')
                                            //         }
                                            //         else {
                                            //             setinstallment_no(parseInt(res.data.count) + 1);
                                            //             setclasses(class_arr);
                                            //             get_fee_installments(class_arr);
                                            //             setmonth_arr([]);
                                            //         }
                                            //         // }
                                            //         // else {
                                            //         //     setinstallment_no(parseInt(res.data.count) + 1);
                                            //         // }
                                            //     }).catch((err) => {
                                            //         console.log(err);
                                            //     })
                                            // }
                                            // else {
                                            //     setclasses([]);
                                            //     get_fee_installments([]);
                                            //     setmonth_arr([]);
                                            //     // get_fee_installments_count([])
                                            //     get_fee_installments_count_api({ classes: [e[e.length - 1]] }).then((res) => {
                                            //         setinstallment_no(parseInt(res.data.count) + 1);
                                            //     }).catch((err) => {
                                            //         console.log(err);
                                            //     })
                                            // }
                                        }}>
                                            {
                                                class_options.length > 0 &&
                                                class_options.map((el, index) => {
                                                    return (
                                                        <div id={"myCheckBox" + index}
                                                            onClick={() => {
                                                                // if (classes.includes(el.value)) {
                                                                //     const class_arr = classes.filter((li) => {
                                                                //         return li != el.value
                                                                //     });
                                                                //     if (class_arr.length > 0) {
                                                                //         const changes = () => {
                                                                //             setclasses(class_arr);
                                                                //             get_fee_installments(class_arr);
                                                                //             setmonth_arr([]);
                                                                //         }
                                                                //         get_fee_installments_count(class_arr, changes);
                                                                //     }
                                                                //     else {
                                                                //         setclasses([]);
                                                                //         get_fee_installments([]);
                                                                //         setmonth_arr([]);
                                                                //         get_fee_installments_count([])
                                                                //     }
                                                                // }
                                                                // else {
                                                                //     const class_arr = [...classes, el.value];
                                                                //     const changes = () => {
                                                                //         setclasses(class_arr);
                                                                //         get_fee_installments(class_arr);
                                                                //         setmonth_arr([]);
                                                                //     }
                                                                //     get_fee_installments_count(class_arr, changes);
                                                                // }


                                                                if (el.value === "all") {
                                                                    if (classes.length === class_data.length) {
                                                                        // Deselect all
                                                                        setclasses([]);
                                                                        setmonth_arr([]);
                                                                        get_fee_installments([]);
                                                                        get_fee_installments_count([]);
                                                                    } else {
                                                                        // Select all
                                                                        const allClassIds = class_data.map((cls) => cls.id);
                                                                        const changes = () => {
                                                                            setclasses(allClassIds);
                                                                            get_fee_installments(allClassIds);
                                                                            setmonth_arr([]);
                                                                        };
                                                                        get_fee_installments_count(allClassIds, changes, 'add'); // <-- FIX HERE
                                                                    }
                                                                }
                                                                 else {
                                                                    // Handle individual class selection toggle
                                                                    if (classes.includes(el.value)) {
                                                                        const class_arr = classes.filter((li) => li !== el.value);
                                                                        if (class_arr.length > 0) {
                                                                            const changes = () => {
                                                                                setclasses(class_arr);
                                                                                get_fee_installments(class_arr);
                                                                                setmonth_arr([]);
                                                                            };
                                                                            get_fee_installments_count(class_arr, changes);
                                                                        } else {
                                                                            setclasses([]);
                                                                            get_fee_installments([]);
                                                                            setmonth_arr([]);
                                                                            get_fee_installments_count([]);
                                                                        }
                                                                    } else {
                                                                        const class_arr = [...classes, el.value];
                                                                        const changes = () => {
                                                                            setclasses(class_arr);
                                                                            get_fee_installments(class_arr);
                                                                            setmonth_arr([]);
                                                                        };
                                                                        get_fee_installments_count(class_arr, changes);
                                                                    }
                                                                }
                                                            }}
                                                            className='px-2 pt-1 pb-0 cursor-pointer' style={{ borderBottom: "1px solid rgb(209 213 219/var(--tw-border-opacity))", width: "100%" }}>
                                                            {/* <Checkbox

                                                                checked={classes.includes(el.value)} id={"myCheckBox" + index + 'checkbox'} value={el.value}> */}
                                                            <Checkbox
                                                                checked={
                                                                    el.value === "all"
                                                                        ? classes.length === class_data.length
                                                                        : classes.includes(el.value)
                                                                }
                                                                id={"myCheckBox" + index + 'checkbox'}
                                                                value={el.value}
                                                            >

                                                                <span id={"myCheckBox" + index + 'span'}>{el.label}</span>
                                                            </Checkbox>
                                                        </div>
                                                    )
                                                })
                                            }
                                        </div>
                                    </div>
                                }
                            </FormItem>
                        </FormContainer>
                        <FormContainer className='my-2 '>
                            <FormItem
                                className="whitespace-nowrap "
                                label="Deposit month"
                            >
                                <Select
                                    size={"sm"}
                                    options={sorted?.filter((el) => {
                                        if (deposit_month) {
                                            return !(filled_deposit_months.includes(parseInt(el.value))) || el.value == deposit_month;
                                        }
                                        else {
                                            return !(filled_deposit_months.includes(parseInt(el.value)));
                                        }
                                    })}
                                    // disabled={filled_deposit_months.includes(item.value)}
                                    value={deposit_month ? sorted?.filter((item) => { return item.value == deposit_month }) : ""}
                                    onChange={(e) => {
                                        setdeposit_month(e.value);
                                    }}
                                />
                            </FormItem>
                        </FormContainer>
                    </div>
                    <div className=''>
                        <div className=' flex  items-center pl-4  mt-2 ' >
                            <Checkbox value="Month" className="m-0 p-0 "
                                // style={{ width: '17px', height: '17px', }}
                                checked={month_arr.length == filtered_m_months.length}
                                onClick={() => {
                                    if (month_arr.length == filtered_m_months.length) {
                                        setmonth_arr([]);
                                    } else {
                                        setmonth_arr(filtered_m_months);
                                    }
                                }}> </Checkbox>
                            <p className='m-0 p-0' style={{ fontWeight: '600', fontSize: '15px' }}>Month</p>
                        </div>
                        <div style={{ width: "150px" }} className="gap-y-0 border px-2">
                            <div className="pt-1 px-2" style={{ fontSize: '15px' }} >
                                {
                                    sorted?.map((item) => {



                                        return (
                                            <Checkbox
                                                className="items-center w-full"
                                                value={item.value}
                                                // style={{ width: '17px', height: '17px', }}
                                                disabled={filled_installment_months.includes(item.value)}
                                                onChange={() => changeMonth(item.value)}
                                                checked={month_arr.includes(item.value)}
                                            >
                                                <span style={{ fontSize: "13px" }}>
                                                    {item.label}
                                                </span>
                                            </Checkbox>
                                        )
                                    })
                                }
                            </div>
                        </div>
                    </div>
                </div>
                <div className='w-full flex justify-end py-3 gap-4 pr-1'>
                    <Button variant="solid" size={"sm"} onClick={() => {
                        if (classes.length > 0 && deposit_month && month_arr.length > 0) {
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