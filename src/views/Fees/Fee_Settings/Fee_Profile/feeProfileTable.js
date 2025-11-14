import { Select, Table, Button, Input, Radio, Checkbox } from 'components/ui'
import { HiCheck, HiOutlineDownload, HiPencilAlt, HiTrash, HiX } from 'react-icons/hi'
import React, { useEffect, useState } from 'react'
import { create_feeprofile, delete_fee_profile_api, get_fee_headers_api, get_fee_profile_api, save_fee_profile_api, update_fee_header_api, update_fee_profile_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { useDispatch, useSelector } from 'react-redux'
import Fee_months_modal from './Fee_months_modal'
import { FaAngleDown } from 'react-icons/fa'
import concat_array from 'utilities/Concat_array'
import { setClasses } from 'store/base/classSlice'
const { Tr, Th, Td, THead, TBody } = Table
const FeeProfileTable = ({ update_data, setupdate_data, profile_arr, setprofile_arr, get_fee_profile, profile_clone_arr }) => {
    const [header_arr, setheader_arr] = useState([])
    const [class_id, setclass_id] = useState('')
    const [class_names, setclass_names] = useState('');
    const [classes, setclasses] = useState([]);
    const class_data = useSelector((state) => state.base.class_data.classes);
    const class_options = [
        // {
        //     label: 'All',
        //     value: null
        // },
        ...class_data.map((item) => {
            return {
                label: item.class,
                value: item.id,

                fee_profile: item.fee_profile
            }
        })
    ];
    const setupdate_profileData = (item) => {
        setupdate_data('');
        setTimeout(() => {
            setupdate_data({
                ...item,
                m_fee_months: item.m_fee_months
            });
        }, 1);
    };

    const dispatch = useDispatch();

    const [checkboxlist, setcheckboxlist] = useState([]);

    const delete_fee_profile = (item) => {
        // alert(id);
        if (item?.m_fees?.[0]?.fee_head) {
            // const fee_header = item.fee_header;
            const class_name = class_data.filter((el) => { return el.id == checkboxlist[0] })[0].class.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
            // const class_name = item.m_fees[0]?.class_table[0]?.class ? item.m_fees[0]?.class_table.class[0]?.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ') : ''
            const updated_classes = (item.classes.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ') == '0')
                ?
                class_data.filter((el) => {
                    return el.id != checkboxlist[0];
                }).map((el) => {
                    return el.id
                }).toString()
                : item.classes.split(',').map((el) => {
                    return el.replace(/\s/g, '');
                }).filter((el) => {
                    return el != checkboxlist[0]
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

            // console.log({ item, class_data, fee_header, checkboxlist[0], updated_classes, class_name, updated_class_names });

            const header_api_data = {
                id: item.id,
                classes: updated_classes,
                fee_header: item.fee_header,
                class_names: updated_class_names,
                deleted: true,
                class_id: checkboxlist[0],
                fee_head: item.m_fees[0].fee_head
            }
            // console.log({ item, class_data: class_data[0], header_api_data });
            update_fee_header_api(header_api_data).then((res) => {
                // console.log(res.data);
                OpenNotification('success', 'Profile deleted successfully');
                get_fee_profile(checkboxlist);
            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occurred')
            })
        }
    };

    // const class_data = useSelector((state) => state.base.class_data.classes)
    const [clone_fee_profile, setclone_fee_profile] = useState([])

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
                            // return (li.class_id && li.class_id == class_id)
                            return (li.class_id && checkboxlist.includes(li.class_id));
                        }) : '';

                        const mf_id = p_m_fee && (p_m_fee.length > 0) ? { id: p_m_fee[0].id } : {};
                        const mf_new_item = p_m_fee && (p_m_fee.length > 0) ? { new_item: false } : { new_item: true };

                        const similar_months = p_m_fee && (p_m_fee.length > 0) ? p_m_fee[0].m_fee_months.map((li) => {
                            return li.month
                        }) : [];

                        // console.log({ arr_elem, p_m_fee, similar_months });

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

    const upd_class_data = () => {
        const new_class_data = class_data.map((el) => {
            if (checkboxlist.includes(el.id)) {
                return {
                    ...el,
                    fee_profile: 1
                }
            }
            else {
                return el;
            }
        });
        dispatch(setClasses(new_class_data));
    }

    // const save_profile = () => {

    //     const class_fee_p_data = class_options.filter((el) => {
    //         return checkboxlist.includes(el.value)
    //     })

    //     const p_arr = concat_array(class_fee_p_data.map((el) => {
    //         return profile_arr.map((li) => {
    //             if ((li.classes == '0') || (li.classes.split(",").includes(JSON.stringify(el.value)))) {
    //                 return {
    //                     li,
    //                     class_id: el.value,
    //                     fee_profile: el.fee_profile,
    //                     class_name: el.label
    //                 }
    //             }
    //             else {
    //                 return;
    //             }
    //         });
    //     }));

    //     const new_items = p_arr.filter((li) => {
    //         const el = li?.li;
    //         return ((el?.m_fees[0]?.m_fee_months?.length > 0 || el?.extra_fee == true) && el?.m_fees[0]?.amount > 0) && (el?.new_item)
    //     });

    //     const old_items = p_arr.filter((li) => {
    //         const el = li?.li;
    //         return ((el?.m_fees[0]?.m_fee_months?.length > 0 || el?.extra_fee == true) && el?.m_fees[0]?.amount > 0) && (!el?.new_item)
    //     });
    //     const prev_data = profile_clone_arr?.map((item) => item?.m_fees[0]?.m_fee_months)
    //     // console.log("prev_data", prev_data);

    //     const defaulter_items = p_arr.filter((li) => {
    //         const el = li?.li;
    //         const condition_1 = (!(el?.m_fees[0]?.m_fee_months?.length > 0) && (el?.extra_fee == false)) && (el?.m_fees[0]?.amount > 0)
    //         const condition_2 = ((el?.m_fees[0]?.m_fee_months?.length > 0) && (el?.extra_fee == false)) && !(el?.m_fees[0]?.amount > 0)

    //         return condition_1 || condition_2;

    //     });

    //     if (defaulter_items.length > 0) {
    //         OpenNotification('danger', 'Enter both fields!!')
    //     }
    //     else {
    //         console.log("old_items",old_items);

    //         // console.log({ new_items, old_items,p_arr });
    //         save_fee_profile_api({ new_items, old_items, classes: checkboxlist }).then((res) => {
    //             // get_fee_profile(class_id);
    //             activate_change_row('all', false, 'all');
    //             OpenNotification('success', 'Fee profile created successfully');
    //             upd_class_data();
    //         }).catch((err) => {
    //             console.error(err);
    //         })
    //     }
    // }

    const updateProfileArray = (inserted) => {
        console.group("🔍 Updating profile_arr");

        // ✅ Create a shallow copy of the array first
        const updatedArray = [...profile_arr];

        // ✅ Iterate only for new items
        updatedArray.forEach((item, index) => {
            if (item.new_item) {
                console.log("➡️ Processing new item:", item.id);

                const match = inserted.find(ins => ins.temp_fee_head === item.id);
                console.log("   🔗 Matched Inserted:", match);

                if (match) {
                    const updatedFees = item.m_fees.map(fee => {
                        console.log("   📌 Old Fee Object:", fee);

                        // ✅ Update months by matching `month` value
                        const updatedMonths = fee.m_fee_months.map(oldMonth => {
                            const newMonth = match.fee_months.find(m => parseInt(m.month) === parseInt(oldMonth.month));
                            console.log(`      🔄 Old Month:`, oldMonth, " New Month:", newMonth);

                            return {
                                ...oldMonth,
                                id: newMonth ? newMonth.id : oldMonth.id,
                                fee_id: match.fee_profile.id
                            };
                        });

                        const newFee = {
                            ...fee,
                            id: match.fee_profile.id, // Assign backend fee ID
                            m_fee_months: updatedMonths
                        };

                        console.log("   ✅ Updated Fee Object:", newFee);
                        return newFee;
                    });

                    const updatedItem = {
                        ...item,
                        new_item: false, // Mark as saved
                        m_fees: updatedFees
                    };

                    console.log("✅ Updated Item:", updatedItem);

                    // ✅ Replace the item in the copied array
                    updatedArray[index] = updatedItem;
                }
            }
        });

        console.groupEnd();
        console.log("✅ Final Updated Array:", JSON.stringify(updatedArray, null, 2));

        // ✅ Update state once
        setprofile_arr(updatedArray);
    };

    const updateProfileArr = (profile_arr, temp_fee_head, updatedData) => {
        // Find the index of the item with matching fee_head_id
        const index = profile_arr.findIndex(item => parseInt(item.fee_head_id) === parseInt(temp_fee_head));

        if (index !== -1) {
            // Get the existing object
            const existingItem = { ...profile_arr[index] };

            // Update the required fields (merge existing data with new data)
            existingItem.m_fees = updatedData.m_fees || existingItem.m_fees;
            existingItem.fee_months = updatedData.fee_months || existingItem.fee_months;

            // Replace the updated object back into the original array
            const newProfileArr = [...profile_arr];
            newProfileArr[index] = existingItem;

            return newProfileArr;
        }

        return profile_arr; // If not found, return original
    };

    const save_profile = () => {
        const class_fee_p_data = class_options.filter(el => checkboxlist.includes(el.value));

        const p_arr = concat_array(
            class_fee_p_data.map(el => {
                return profile_arr.map(li => {
                    if (li.classes == '0' || li.classes.split(",").includes(JSON.stringify(el.value))) {
                        return {
                            li,
                            class_id: el.value,
                            fee_profile: el.fee_profile,
                            class_name: el.label
                        };
                    } else {
                        return;
                    }
                });
            })
        );

        const new_items = p_arr
            .filter(li => {
                const el = li?.li;
                return (
                    ((el?.m_fees[0]?.m_fee_months?.length > 0 || el?.extra_fee === true) &&
                        el?.m_fees[0]?.amount > 0) &&
                    el?.new_item
                );
            })
            .map(item => {
                // ✅ Remove deleted months before saving
                const li = { ...item.li };
                li.m_fees[0].m_fee_months = li.m_fees[0].m_fee_months.filter(m => m.is_deleted === 'false');
                return { ...item, li };
            });

        const old_items = p_arr
            .filter(li => {
                const el = li?.li;
                return (
                    ((el?.m_fees[0]?.m_fee_months?.length > 0 || el?.extra_fee === true) &&
                        el?.m_fees[0]?.amount > 0) &&
                    !el?.new_item
                );
            })
            .map(item => {
                // ✅ Remove deleted months before saving
                const li = { ...item.li };
                li.m_fees[0].m_fee_months = li.m_fees[0].m_fee_months.filter(m => m.is_deleted === 'false');
                return { ...item, li };
            });
        const previousMap = {};
        profile_clone_arr.forEach(item => {
            (item.m_fees || []).forEach(fee => {
                previousMap[fee.id] = fee.m_fee_months
                    .filter(m => m.is_deleted === 'false')
                    .map(m => m.month);
            });
        });

        // 2. Build a map for current old_items: fee_id -> [months]
        const currentMap = {};
        old_items.forEach(item => {
            (item.li?.m_fees || []).forEach(fee => {
                currentMap[fee.id] = fee.m_fee_months
                    .filter(m => m.is_deleted === 'false')
                    .map(m => m.month);
            });
        });

        // 3. Compare and find missing months
        const missingMonthsResult = [];
        for (const feeId in previousMap) {
            const prevMonths = previousMap[feeId] || [];
            const currMonths = currentMap[feeId] || [];
            const missingMonths = prevMonths.filter(month => !currMonths.includes(month));

            if (missingMonths.length > 0) {
                missingMonthsResult.push({
                    fee_id: parseInt(feeId),
                    missing_months: missingMonths
                });
            }
        }


        const defaulter_items = p_arr.filter(li => {
            const el = li?.li;
            const condition_1 =
                !(
                    el?.m_fees[0]?.m_fee_months?.length > 0
                ) &&
                el?.extra_fee === false &&
                el?.m_fees[0]?.amount > 0;
            const condition_2 =
                el?.m_fees[0]?.m_fee_months?.length > 0 &&
                el?.extra_fee === false &&
                !(el?.m_fees[0]?.amount > 0);

            return condition_1 || condition_2;
        });

        if (defaulter_items.length > 0) {
            OpenNotification('danger', 'Enter both fields!!');
        } else {
            const edited_items = old_items?.filter((item) => {
                return item?.li?.activated_change == true
            })
            save_fee_profile_api({ new_items, old_items: edited_items, classes: checkboxlist })
                .then(async res => {
                    if (res?.data?.data?.inserted) {
                        const inserted = res.data.data.inserted;
                        // updateProfileArray(inserted)
                        const tt = await updateProfileArr(profile_arr, inserted[0]?.temp_fee_head, inserted)
                        // console.log("tt", tt);
                        setprofile_arr(prevArr => {
                            console.group("🔍 Updating profile_arr");

                            const updatedArray = [...prevArr]; // Copy array

                            inserted.forEach(ins => {
                                const { temp_fee_head, fee_profile, fee_months } = ins;

                                // Find index of item with matching temp_fee_head
                                const index = updatedArray.findIndex(item => item.id === temp_fee_head);

                                if (index !== -1) {
                                    const existingItem = { ...updatedArray[index] };
                                    console.log(`➡️ Found Item for temp_fee_head ${temp_fee_head}:`, existingItem);

                                    // Update m_fees
                                    const updatedFees = existingItem.m_fees.map(fee => {
                                        // Map months based on matching "month" value
                                        const updatedMonths = fee.m_fee_months.map(oldMonth => {
                                            const newMonthObj = fee_months.find(m => parseInt(m.month) === parseInt(oldMonth.month));
                                            return {
                                                ...oldMonth,
                                                id: newMonthObj ? newMonthObj.id : oldMonth.id,
                                                fee_id: fee_profile.id,
                                                new: false // remove "new" flag
                                            };
                                        });

                                        return {
                                            ...fee,
                                            id: fee_profile.id, // Assign backend fee_profile id
                                            amount: fee_profile.amount, // Ensure amount matches backend
                                            m_fee_months: updatedMonths
                                        };
                                    });

                                    // Replace updated item
                                    updatedArray[index] = {
                                        ...existingItem,
                                        new_item: false, // Mark as saved
                                        m_fees: updatedFees
                                    };

                                    console.log(`✅ Updated Item at index ${index}:`, updatedArray[index]);
                                } else {
                                    console.warn(`⚠️ No match found for temp_fee_head: ${temp_fee_head}`);
                                }
                            });

                            console.groupEnd();
                            console.log("✅ Final Updated Array:", JSON.stringify(updatedArray, null, 2));
                            return updatedArray;
                        });


                        // setprofile_arr(prevArr => {
                        //     console.group("🔍 Updating profile_arr");

                        //     const updatedArray = prevArr.map(item => {
                        //         if (item.new_item) {
                        //             console.log("➡️ Processing new item:", item.id);

                        //             const match = inserted.find(ins => ins.temp_fee_head === item.id);
                        //             console.log("   🔗 Matched Inserted:", match);

                        //             if (match) {
                        //                 const updatedFees = item.m_fees.map(fee => {
                        //                     console.log("   📌 Old Fee Object:", fee);

                        //                     // ✅ Update months by matching `month` value
                        //                     const updatedMonths = fee.m_fee_months.map(oldMonth => {
                        //                         const newMonth = match.fee_months.find(m => parseInt(m.month) === parseInt(oldMonth.month));
                        //                         console.log(`      🔄 Old Month:`, oldMonth, " New Month:", newMonth);

                        //                         return {
                        //                             ...oldMonth,
                        //                             id: newMonth ? newMonth.id : oldMonth.id,
                        //                             fee_id: match.fee_profile.id
                        //                         };
                        //                     });

                        //                     const newFee = {
                        //                         ...fee,
                        //                         id: match.fee_profile.id, // Assign backend fee ID
                        //                         m_fee_months: updatedMonths
                        //                     };

                        //                     console.log("   ✅ Updated Fee Object:", newFee);
                        //                     return newFee;
                        //                 });

                        //                 const updatedItem = {
                        //                     ...item,
                        //                     new_item: false, // Mark as saved
                        //                     m_fees: updatedFees
                        //                 };

                        //                 console.log("✅ Updated Item:", updatedItem);
                        //                 return updatedItem;
                        //             }
                        //         }

                        //         console.log("⏭️ No change for item:", item.id);
                        //         return item;
                        //     });

                        //     console.groupEnd();
                        //     console.log("✅ Final Updated Array:", JSON.stringify(updatedArray, null, 2));
                        //     return updatedArray;
                        // });
                    }

                    // activate_change_row('all', false, 'all');
                    OpenNotification('success', 'Fee profile created successfully');
                    upd_class_data();
                })
                .catch(err => {
                    console.error(err);
                });

        }
    };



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
    ];


    return (
        <div className=''>
            <div className='flex items-center justify-between'>
                <div className='flex items-center xl:w-6/12  mt-2'>
                    <Button
                        onMouseOver={() => {
                            document.getElementById("class_ddl").style.display = "block";
                        }}
                        onMouseOut={() => {
                            document.getElementById("class_ddl").style.display = "none";
                        }}
                        className="w-[200px]"
                        size={"sm"}
                        style={{ color: "inherit", position: "relative", fontWeight: "400", display: "flex", alignItems: "center", justifyContent: "space-between" }}
                    >
                        <span>{class_names.length > 0 ? (class_names.length > 14 ? class_names.slice(0, 14) + "...more" : class_names) : 'Class'}</span>
                        <FaAngleDown />
                        <div id="class_ddl" style={{ position: "absolute", backgroundColor: "#fff", maxHeight: "300px", overflowY: "auto", display: "none", left: "0%", top: "35px", width: "100%" }}>
                            {
                                <Checkbox.Group
                                    vertical
                                    value={checkboxlist}
                                    onChange={(e) => {
                                        if (e.length > 0) {
                                            get_fee_profile(e, () => {
                                                setcheckboxlist(e);
                                                setclass_names(class_options.filter((el) => {
                                                    return e.includes(el.value)
                                                }).map((el) => {
                                                    return el.label
                                                }).toString());
                                            });
                                        }
                                        else {
                                            setclass_names('');
                                            setcheckboxlist([])
                                            get_fee_profile([]);
                                        }
                                    }}
                                    className="border"
                                    style={{ width: "100%" }}
                                >
                                    {
                                        class_options.length > 0 &&
                                        class_options.map((el, index) => {
                                            return (
                                                <div
                                                    className="py-1 pl-2 border-b"

                                                    style={{ zIndex: 51, width: "100%", marginTop: index > 0 ? '-8px' : '', backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "start" }}>
                                                    <Checkbox checked={checkboxlist.includes(el.value)} className="bg-white w-full" value={el.value}>
                                                        {el.label}
                                                    </Checkbox>
                                                </div>
                                            )
                                        })
                                    }
                                </Checkbox.Group>
                            }
                        </div>
                    </Button>

                    <Select className="ml-4 w-[200px]" placeholder="Import profile.." size={"sm"} options={class_options} onChange={(e) => {
                        import_fee_profile(e.value);
                    }} />
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        onClick={() => {
                            get_fee_profile(checkboxlist);
                        }}
                        disabled={checkboxlist.length == 0} style={{ backgroundColor: "red", color: "#fff" }} size='sm'>Reset</Button>
                    <Button
                        onClick={save_profile}
                        disabled={checkboxlist.length == 0} style={{ backgroundColor: "rgb(79 70 229/var(--tw-bg-opacity))", color: "#fff" }} size='sm'>Save</Button>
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
                            (checkboxlist.length > 0 && profile_arr.length > 0) &&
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
                                                {item.fee_header?.replaceAll("Fee", " ")}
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
                                        <Td
                                            //  onClick={() => {
                                            //     setselectelement(item)
                                            // }} 

                                            className="hover:cursor-pointer h-full" style={{ position: "relative", padding: '3px 10px', display: "flex", alignItems: "center", textAlign: "center" }}>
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
                                            {/*{item.activated_change &&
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
                                            }*/}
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
                    !(checkboxlist.length > 0) &&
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