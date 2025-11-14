import { Button, Dialog, Checkbox } from 'components/ui'
import React, { useState } from 'react'
import OpenNotification from 'utilities/ToastNotification';

const Fee_months_modal = ({ element, month_options, m_fee_months, profile_arr, setprofile_arr }) => {

    const [dialogIsOpen, setIsOpen] = useState(false);
    const [StoredMonths, setStoredMonths] = useState(element);
    // console.log(StoredMonths);

    const openDialog = () => {
        const m_fee = element.m_fees?.length > 0 ? element.m_fees[0] : [];
        const fee_months = m_fee?.m_fee_months ? m_fee?.m_fee_months : [];
        // if (element.activated_change) {
        const fee_cond = {
            m_fee_months: fee_months.map((list) => {
                return {
                    ...list,
                    is_deleted: 'false'
                }
            })
        }
        setStoredMonths({
            ...element,
            m_fees: [
                fee_cond
            ]
        })
        setIsOpen(true)
        // }
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }

    const updateMonths = () => {
        const m_fee = StoredMonths.m_fees?.length > 0 ? StoredMonths.m_fees[0] : [];
        const fee_months = m_fee?.m_fee_months ? m_fee?.m_fee_months : [];
        if (fee_months && fee_months.filter((el) => { return el.is_deleted == 'false' }).length > 0) {
            const upd_arr = profile_arr.map((el) => {
                if (el.id == element.id) {
                    return {
                        ...el,
                        m_fees: el.m_fees.map((li) => {
                            return {
                                ...li,
                                m_fee_months: fee_months
                            }
                        }),
                        activated_change: true
                    }
                }
                else {
                    return {
                        ...el,
                        activated_change: false
                    };
                }
            })
            console.log({ upd_arr, profile_arr });
            setprofile_arr(upd_arr);
            onDialogClose();
        } else {
            OpenNotification('danger', 'Please select one!')
        }
    }

    // const onCheck = (el) => {

    //     const m_fee = StoredMonths.m_fees?.length > 0 ? StoredMonths.m_fees[0] : [];
    //     const fee_months = m_fee?.m_fee_months ? m_fee?.m_fee_months : [];
    //     // console.log(fee_months);
    //     const fee_cond =
    //         (fee_months && (el != 0) &&
    //             (fee_months.length > 0) &&
    //             m_fee?.m_fee_months?.map((list) => { return parseInt(list.month) }).includes(parseInt(el.value))) ?
    //             {
    //                 m_fee_months: fee_months.map((list) => {
    //                     if ((list.month == el.value) && (list.is_deleted == 'false')) {
    //                         return {
    //                             ...list,
    //                             is_deleted: 'true'
    //                         }
    //                     }
    //                     else if (list.month == el.value) {
    //                         return {
    //                             ...list,
    //                             is_deleted: 'false'
    //                         }
    //                     }
    //                     else {
    //                         return list
    //                     }
    //                 })
    //             } : {
    //                 m_fee_months: [{
    //                     month: el?.value,
    //                     is_deleted: 'false',
    //                     new: 'true'
    //                 }, ...fee_months]
    //             };

    //     // console.log(fee_cond);

    //     const upd_months = el == 0 ? {
    //         m_fee_months: [
    //             ...month_options.filter((li) => {
    //                 return !fee_months.map((el) => { return parseInt(el.month) }).includes(parseInt(li.value))
    //             }).map((list) => {
    //                 return {
    //                     month: list.value,
    //                     is_deleted: 'false',
    //                     new: 'true'
    //                 }
    //             }),
    //             ...fee_months.map((list) => {
    //                 return {
    //                     ...list,
    //                     is_deleted: 'false',
    //                 }
    //             })
    //         ]
    //     } : {
    //         ...m_fee,
    //         ...fee_cond
    //     };

    //     // console.log({ el, fee_months, month_options, upd_months });

    //     // console.log({
    //     //     StoredMonths, new: {

    //     //         ...element,
    //     //         m_fees: [
    //     //             upd_months
    //     //         ],
    //     //         activated_change: true

    //     //     }
    //     // });
    //     setStoredMonths({

    //         ...element,
    //         m_fees: [
    //             upd_months
    //         ],
    //         activated_change: true

    //     });
    // }
    const onCheck = (monthItem) => {
        const m_fee = StoredMonths.m_fees?.length > 0 ? StoredMonths.m_fees[0] : {};
        const fee_months = m_fee?.m_fee_months || [];

        const monthValue = parseInt(monthItem.value);
        let updatedMonths = [...fee_months];

        // Check if this month already exists in fee_months
        const existingIndex = updatedMonths.findIndex(m => parseInt(m.month) === monthValue);

        if (existingIndex >= 0) {
            // Month exists → toggle is_deleted
            updatedMonths[existingIndex] = {
                ...updatedMonths[existingIndex],
                is_deleted: updatedMonths[existingIndex].is_deleted === 'false' ? 'true' : 'false'
            };
        } else {
            // Month does NOT exist → add new month
            updatedMonths.unshift({
                month: monthItem.value,
                is_deleted: 'false',
                new: 'true'
            });
        }

        // ✅ Remove duplicate entries for the same month (keep the latest)
        const uniqueMonths = [];
        const seenMonths = new Set();
        for (const m of updatedMonths) {
            if (!seenMonths.has(m.month)) {
                uniqueMonths.push(m);
                seenMonths.add(m.month);
            }
        }

        // ✅ Mark is_edit as true since a change happened
        const upd_months = {
            ...m_fee,
            m_fee_months: uniqueMonths,
            is_edit: true // ✅ Here
        };

        setStoredMonths({
            ...element,
            m_fees: [upd_months],
            activated_change: true
        });
    };



    const uncheck_all = () => {
        const m_fee = StoredMonths.m_fees?.length > 0 ? StoredMonths.m_fees[0] : [];
        const fee_months = m_fee?.m_fee_months ? m_fee?.m_fee_months : [];        
        const fee_cond = {
            m_fee_months: fee_months.map((list) => {
                return {
                    ...list,
                    is_deleted: 'true'
                }
            })
        }
        setStoredMonths({
            ...element,
            m_fees: [
                fee_cond
            ],
            is_edit: false,
            activated_change: true
        });
    }

    const all_months_selected = (StoredMonths?.m_fees?.length > 0) && (StoredMonths?.m_fees[0]?.m_fee_months.filter((el) => { return el.is_deleted == 'false' })?.length == month_options.length);

    return (
        <>
            {/* <span className={'w-full h-full hover:underline'} style={{ paddingTop: "10px" }} onClick={openDialog}>
                {(m_fee_months && m_fee_months.length > 0) ?
                    month_options.filter((el) => {
                        return m_fee_months.map((li) => { return parseInt(li) }).includes(parseInt(el.value))
                    }).map((el) => {
                        return el.label
                    }).toString() : "Select Months"}
            </span> */}
            <span
                className={
                    "w-full h-full flex flex-wrap justify-center hover:underline"
                }
                style={{ paddingTop: "10px" }}
                onClick={openDialog}
            >
                {m_fee_months && m_fee_months?.length > 0
                    ? month_options
                        ?.filter((el) => {
                            return m_fee_months
                                .map((li) => {
                                    return parseInt(li);
                                })
                                .includes(parseInt(el.value));
                        })
                        .map((el, index, array) => (
                            <span key={index} className="whitespace-normal">
                                {el.label}
                                {index !== array.length - 1 ? "," : ""}
                            </span>
                        ))
                    : "Select Months"}

            </span>






            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={500}
            >
                <div className="flex items-center">
                    <h4>Choose months</h4>
                    &nbsp;&nbsp;
                    <Checkbox
                        checked={all_months_selected}
                        onChange={() => {
                            if (all_months_selected) {
                                uncheck_all();
                            }
                            else {
                                onCheck(0)
                            }
                        }}
                    >
                        All
                    </Checkbox>
                </div>
                <div className="w-full flex flex-wrap items-center mt-4">
                    {
                        month_options.map((item, index) => {
                            return (
                                <div style={{ width: "32%" }} className="border-b p-2 flex items-center">
                                    <Checkbox
                                        checked={(StoredMonths?.m_fees?.length > 0) && (StoredMonths?.m_fees[0]?.m_fee_months?.filter((el) => { return el.month == item.value && el.is_deleted == 'false' }).length > 0)}
                                        onChange={() => onCheck(item)}
                                    >
                                        {item.label}
                                    </Checkbox>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="flex pl-4">
                    <Button
                        variant="solid"
                        size="sm"
                        className="mt-1 w-11/12"
                        onClick={updateMonths}
                    >
                        Submit
                    </Button>
                </div>
            </Dialog>
        </>
    )
}

export default Fee_months_modal