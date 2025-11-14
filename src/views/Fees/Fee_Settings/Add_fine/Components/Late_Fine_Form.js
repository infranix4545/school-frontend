import { Button, Checkbox, DatePicker, Input, Select } from 'components/ui'
import React, { useEffect, useState } from 'react'
import { add_late_fee_fine_api, get_late_fee_fine_api, update_late_fee_fine_api } from 'services/SchoolService';
import OpenNotification from 'utilities/ToastNotification';

// const Late_Fine_Form = () => {

//     const [submit_flag, setsubmit_flag] = useState(true)

//     const [fine_values, setfine_values] = useState({
//         deposite_date: 0,
//         fine_per_day: 0,
//         max_limit: 0,
//         fine_status: true,
//         id: 0
//     })

//     const onCheck = (e) => {
//         if (fine_values.fine_status) {
//             setfine_values({
//                 ...fine_values,
//                 fine_status: false
//             });
//             update_fine('false');
//         }
//         else {
//             setfine_values({
//                 ...fine_values,
//                 fine_status: true
//             });
//             update_fine('true');
//         }
//         // setsubmit_flag(false);
//     }

//     const update_fine = (status_flag) => {

//         const fine_data = status_flag == 'true' ? {
//             ...fine_values,
//             fine_status: true
//         } : status_flag == 'false' ? {
//             ...fine_values,
//             fine_status: false
//         } : fine_values;

//         update_late_fee_fine_api(fine_data).then((result) => {
//             const resp_data = result.data;
//             if (resp_data.status == 1) {
//                 if(status_flag){
//                     OpenNotification('success', `Successfully ${status_flag=='true'?'activated':'deactivated'} fine!`);
//                 }
//                 else{
//                     OpenNotification('success', 'Successfully updated fine!');
//                 }
//                 setsubmit_flag(true);
//             }
//             else {
//                 OpenNotification('danger', 'Some error occured!');
//             }
//         }).catch((err) => {
//             OpenNotification('danger', 'Some error occured!');
//         })
//     }

//     const add_fine = () => {
//         add_late_fee_fine_api(fine_values).then((result) => {
//             const resp_data = result.data;
//             if (resp_data.status == 1) {
//                 OpenNotification('success', 'Successfully added fine!')
//                 setsubmit_flag(true);
//             }
//             else {
//                 OpenNotification('danger', 'Some error occured!');
//             }
//         }).catch((err) => {
//             OpenNotification('danger', 'Some error occured!');
//         })
//     }

//     const submit_fine = () => {
//         const { deposite_date, fine_per_day, max_limit } = fine_values;
//         if (deposite_date > 0 && fine_per_day > 0 && max_limit > 0) {
//             if (fine_values?.id > 0) {
//                 update_fine();
//             }
//             else {
//                 add_fine();
//             }
//         }
//         else {
//             OpenNotification('danger', 'Enter all fields!')
//         }
//     }

//     const get_late_fine = () => {
//         get_late_fee_fine_api().then((result) => {
//             if (result.data.response.length > 0) {
//                 setfine_values(result.data.response[0]);
//             }
//         }).catch((err) => {
//             console.log(err);
//             OpenNotification('danger', 'Some error occured!');
//         })
//     }

//     useEffect(() => {
//         get_late_fine();
//     }, [])

//     return (
//         <div className='w-full p-4 pt-5'>
//             <div className='border px-4 pb-3  relative'
//                 style={{ backgroundColor: "#fff", borderRadius: "5px", width: "550px", paddingTop: "30px" }}>
//                 <div className='border flex items-center w-[150px] absolute'
//                     style={{ right: "10px", top: "-15px", padding: "4px 5px", backgroundColor: "#fff" }}>
//                     <Checkbox checked={fine_values.fine_status} onChange={onCheck}>
//                         {`Fine is ` + `${fine_values.fine_status ? 'active' : 'inactive'}`}
//                     </Checkbox>
//                 </div>
//                 <div className='flex justify-between items-center'>
//                     <div className='flex justify-between items-center' style={{ width: "150px" }}>
//                         <span style={{ fontWeight: "600" }} >Deposite Date</span>
//                         <span style={{ fontWeight: "600" }} >:</span>
//                     </div>
//                     <div style={{ width: "314px" }} className='flex items-center'>
//                         <Input type="number" size="sm" className="w-[200px]"
//                             value={fine_values.deposite_date}
//                             disabled={!fine_values.fine_status}
//                             onChange={(e) => {
//                                 setfine_values({
//                                     ...fine_values,
//                                     deposite_date: e.target.value
//                                 });
//                                 setsubmit_flag(false);
//                             }}
//                         />
//                         <span className='ml-3' >of every month</span>
//                     </div>
//                 </div>
//                 <div className='flex justify-between items-center my-2'>
//                     <div className='flex justify-between items-center' style={{ width: "150px" }}>
//                         <span style={{ fontWeight: "600" }} >Fine per day</span>
//                         <span style={{ fontWeight: "600" }} >:</span>
//                     </div>
//                     <div style={{ width: "314px" }} className='flex items-center'>
//                         <Input type="number" size="sm" className="w-[200px]"
//                             value={fine_values.fine_per_day}
//                             disabled={!fine_values.fine_status}
//                             onChange={(e) => {
//                                 setfine_values({
//                                     ...fine_values,
//                                     fine_per_day: e.target.value
//                                 });
//                                 setsubmit_flag(false);
//                             }}
//                         />
//                         <span className='ml-3'>₹</span>
//                     </div>
//                 </div>
//                 <div className='flex justify-between items-center'>
//                     <div className='flex justify-between items-center' style={{ width: "150px" }}>
//                         <span style={{ fontWeight: "600" }} >Max Limit</span>
//                         <span style={{ fontWeight: "600" }} >:</span>
//                     </div>
//                     <div style={{ width: "314px" }} className='flex items-center'>
//                         <Input type="number" size="sm" className="w-[200px]"
//                             value={fine_values.max_limit}
//                             disabled={!fine_values.fine_status}
//                             onChange={(e) => {
//                                 setfine_values({
//                                     ...fine_values,
//                                     max_limit: e.target.value
//                                 });
//                                 setsubmit_flag(false);
//                             }}
//                         />
//                         <span className='ml-3'>₹</span>
//                     </div>
//                 </div>
//                 <div className='flex justify-end mt-2'>
//                     <Button disabled={submit_flag} variant="solid" size="sm" onClick={submit_fine} >
//                         {fine_values.id > 0 ? `Update` : `Save`}
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     )
// }
const Late_Fine_Form = ({ initialFine, setFine }) => {
    const [submit_flag, setsubmit_flag] = useState(true);

    const [fine_values, setfine_values] = useState({
        deposite_date: 0,
        fine_per_day: 0,
        max_limit: 0,
        fine_status: true,
        id: 0,
        ...initialFine,
    });

    // ✅ Sync if parent sends new fine
    useEffect(() => {
        if (initialFine) {
            setfine_values(initialFine);
        }
    }, [initialFine]);

    const onCheck = (e) => {
        const newStatus = !fine_values.fine_status;
        const updatedFine = { ...fine_values, fine_status: newStatus };

        setfine_values(updatedFine);
        update_fine(newStatus ? "true" : "false", updatedFine);
        // setsubmit_flag(false);
    };

    const update_fine = (status_flag, updatedFine = fine_values) => {
        update_late_fee_fine_api(updatedFine)
            .then((result) => {
                const resp_data = result.data;
                if (resp_data.status == 1) {
                    if (status_flag) {
                        OpenNotification(
                            "success",
                            `Successfully ${status_flag == "true" ? "activated" : "deactivated"
                            } fine!`
                        );
                    } else {
                        OpenNotification("success", "Successfully updated fine!");
                    }
                    setsubmit_flag(true);
                    setFine?.(updatedFine);
                } else {
                    OpenNotification("danger", "Some error occured!");
                }
            })
            .catch((err) => {
                OpenNotification("danger", "Some error occured!");
            });
    };

    const add_fine = () => {
        add_late_fee_fine_api(fine_values)
            .then((result) => {
                const resp_data = result.data;
                if (resp_data.status == 1) {
                    OpenNotification("success", "Successfully added fine!");
                    setsubmit_flag(true);
                    setFine?.(fine_values);
                } else {
                    OpenNotification("danger", "Some error occured!");
                }
            })
            .catch((err) => {
                OpenNotification("danger", "Some error occured!");
            });
    };

    const submit_fine = () => {
        const { deposite_date, fine_per_day, max_limit } = fine_values;
        if (deposite_date > 0 && fine_per_day > 0 && max_limit > 0) {
            if (fine_values?.id > 0) {
                update_fine();
            } else {
                add_fine();
            }
        } else {
            OpenNotification("danger", "Enter all fields!");
        }
    };

    //   const get_late_fine = () => {
    //     get_late_fee_fine_api()
    //       .then((result) => {
    //         if (result.data.response.length > 0) {
    //           setfine_values(result.data.response[0]);
    //         }
    //       })
    //       .catch((err) => {
    //         console.log(err);
    //         OpenNotification("danger", "Some error occured!");
    //       });
    //   };

    //   useEffect(() => {
    //     get_late_fine();
    //   }, []);

    //    useEffect(() => {
    //     if (initialFine) {
    //       setfine_values(initialFine); // ✅ sync when parent sends new fine
    //     }
    //   }, [initialFine]);

    return (
        <div className="w-full p-4 pt-5">
            <div
                className="border px-4 pb-3  relative"
                style={{
                    backgroundColor: "#fff",
                    borderRadius: "5px",
                    width: "550px",
                    paddingTop: "30px",
                }}
            >
                <div
                    className="border flex items-center w-[150px] absolute"
                    style={{
                        right: "10px",
                        top: "-15px",
                        padding: "4px 5px",
                        backgroundColor: "#fff",
                    }}
                >
                    <Checkbox checked={fine_values.fine_status} onChange={onCheck}>
                        {`Fine is ` + `${fine_values.fine_status ? "active" : "inactive"}`}
                    </Checkbox>
                </div>
                <div className="flex justify-between items-center">
                    <div
                        className="flex justify-between items-center"
                        style={{ width: "150px" }}
                    >
                        <span style={{ fontWeight: "600" }}>Deposite Date</span>
                        <span style={{ fontWeight: "600" }}>:</span>
                    </div>
                    <div style={{ width: "314px" }} className="flex items-center">
                        <Input
                            type="number"
                            size="sm"
                            className="w-[200px]"
                            value={fine_values.deposite_date}
                            disabled={!fine_values.fine_status}
                            onChange={(e) => {
                                setfine_values({
                                    ...fine_values,
                                    deposite_date: e.target.value,
                                });
                                setsubmit_flag(false);
                            }}
                        />
                        <span className="ml-3">of every month</span>
                    </div>
                </div>
                <div className="flex justify-between items-center my-2">
                    <div
                        className="flex justify-between items-center"
                        style={{ width: "150px" }}
                    >
                        <span style={{ fontWeight: "600" }}>Fine per day</span>
                        <span style={{ fontWeight: "600" }}>:</span>
                    </div>
                    <div style={{ width: "314px" }} className="flex items-center">
                        <Input
                            type="number"
                            size="sm"
                            className="w-[200px]"
                            value={fine_values.fine_per_day}
                            disabled={!fine_values.fine_status}
                            onChange={(e) => {
                                setfine_values({
                                    ...fine_values,
                                    fine_per_day: e.target.value,
                                });
                                setsubmit_flag(false);
                            }}
                        />
                        <span className="ml-3">₹</span>
                    </div>
                </div>
                <div className="flex justify-between items-center">
                    <div
                        className="flex justify-between items-center"
                        style={{ width: "150px" }}
                    >
                        <span style={{ fontWeight: "600" }}>Max Limit</span>
                        <span style={{ fontWeight: "600" }}>:</span>
                    </div>
                    <div style={{ width: "314px" }} className="flex items-center">
                        <Input
                            type="number"
                            size="sm"
                            className="w-[200px]"
                            value={fine_values.max_limit}
                            disabled={!fine_values.fine_status}
                            onChange={(e) => {
                                setfine_values({
                                    ...fine_values,
                                    max_limit: e.target.value,
                                });
                                setsubmit_flag(false);
                            }}
                        />
                        <span className="ml-3">₹</span>
                    </div>
                </div>
                <div className="flex justify-end mt-2">
                    <Button
                        disabled={submit_flag}
                        variant="solid"
                        size="sm"
                        onClick={submit_fine}
                    >
                        {fine_values.id > 0 ? `Update` : `Save`}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Late_Fine_Form