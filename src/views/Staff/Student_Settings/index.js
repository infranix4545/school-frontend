import React, { useEffect, useState } from 'react'
import Pill from './components/Pill'
import StudentInfo from './components/studentInfo'
import { get_fee_headers_api, get_paid_exemptions_api, get_st_paid_subjects, get_st_pickups_api, get_st_tranport_data, get_st_vehicles_api, get_subjects_api } from 'services/SchoolService';
import NavHeading from 'utilities/NavHeading';
import TeacherScheduleTable from './TeacherScheduleTable';

const Student_Settings = () => {

    const [student_details, setstudent_details] = useState([]);
    const [subject_arr, setsubject_arr] = useState([]);
    const [reg_no, setreg_no] = useState('');
    const [class_id, setclass_id] = useState(0);
    const [st_transport_data, setst_transport_data] = useState([]);
    const [st_pickup_arr, setst_pickup_arr] = useState([]);
    const [st_vehicle_data, setst_vehicle_data] = useState([]);
    const [paid_subjects, setpaid_subjects] = useState([]);
    const [paid_exemptions, setpaid_exemptions] = useState([]);
    const [head_arr, sethead_arr] = useState([]);
    const [org_sub_arr, setorg_sub_arr] = useState([])
    const [org_head_arr, setorg_head_arr] = useState([])
    const promotion_id = student_details.length > 0 ? student_details[0]?.promotion_table?.id : "";

    const get_subjects = (c_id) => {
        get_subjects_api({
            only_subjects: true,
            reg_no: reg_no,
            paid: true,
            class_id: JSON.stringify(c_id ? c_id : class_id),
            promotion_id
        }).then((res) => {
            const res_data = res.data.rows.map((item) => {
                return {
                    ...item,
                    checked: false,
                    exemption: 0
                }
            })
            setsubject_arr(res_data);
            setorg_sub_arr(res_data);
        }).catch((err) => {
            console.log(err);
        })
    }

    const get_pickups = (transport_type) => {
        get_st_pickups_api({
            transport_type
        }).then((res) => {
            const res_data = res.data.pickups?.sort((a, b) => a.name.localeCompare(b.name))?.map((el) => {
                return {
                    label: el.location_name + ' (' + el.distance + ' kms)',
                    value: el.id
                }
            });
            // setst_transport_data(res.data);
            setst_pickup_arr(res_data);
            // setst_vehicle_data(res.data.transports)
        }).catch((err) => {
            console.log(err);
        });
    }

    const get_transports = (transport_type, pickup) => {
        get_st_vehicles_api({
            transport_type,
            pickup_id: pickup
        }).then((res) => {
            console.log(res.data);
            const res_data = res.data.transports.map((el) => {
                const seats_label = (el.seats_taken >= el.capacity) ? " Full (" + el.seats_taken + "/" + el.capacity + ")" : " (" + el.seats_taken + "/" + el.capacity + ")";
                return {
                    label: el.vehicle_num + seats_label,
                    value: el.id,
                    one_way_fare: el.routes_tables[0].one_way_fare,
                    two_way_fare: el.routes_tables[0].two_way_fare,
                    route_id: el.routes_tables[0].id
                }
            });
            console.log(res_data);
            setst_vehicle_data(res_data);
        }).catch((err) => {
            console.log(err);
        });
    }

    const get_paid_subjects = (c_id, p_id) => {
        get_st_paid_subjects({
            class_id: JSON.stringify(c_id ? c_id : class_id),
            promotion_id: p_id || promotion_id
        }).then((res) => {
            console.log(res.data);
            setpaid_subjects(res.data.rows.map((el) => {
                return {
                    ...el,
                    exemption: el.student_subjects[0]?.exemption
                }
            }))
            // setst_vehicle_data(res.data.transports)
        }).catch((err) => {
            console.log(err);
        });
    }

    const get_headers = (c_id) => {
        get_fee_headers_api({
            class_id: c_id ? c_id : class_id
        }).then((res) => {
            console.log(res.data);
            const res_data = res.data.map((el) => {
                return {
                    ...el,
                    exemp: 0,
                    checked: false
                }
            })
            sethead_arr(res_data);
            setorg_head_arr(res_data)
            // setheader_arr(res.data)
        }).catch((err) => {
            console.log(err);
        })
    };

    const get_paid_exemptions = (c_id, p_id) => {
        get_paid_exemptions_api({
            class_id: c_id ? c_id : class_id,
            promotion_id: p_id || promotion_id
        }).then((res) => {
            setpaid_exemptions(res.data.map((el) => {
                return {
                    ...el,
                    fee_header: el.fee_header.fee_header,
                    exemp: el.exemption,
                    checked: false
                }
            }));
        }).catch((err) => {
            console.log(err);
        })
    };

    // useEffect(get_subjects, []);

    return (
        <div>
            <NavHeading heading="STUDENT SETTINGS" />
            {/* <div>
                <div>
                    <StudentInfo
                        student_details={student_details}
                        setstudent_details={setstudent_details}
                        subject_arr={subject_arr}
                        reg_no={reg_no}
                        class_id={class_id}
                        setclass_id={setclass_id}
                        setreg_no={setreg_no}
                        get_subjects={get_subjects}
                        get_pickups={get_pickups}
                        get_paid_subjects={get_paid_subjects}
                        get_headers={get_headers}
                        get_paid_exemptions={get_paid_exemptions}
                    />
                </div>
                <div>
                    <Pill
                        setsubject_arr={setsubject_arr}
                        student_details={student_details}
                        setstudent_details={setstudent_details}
                        st_transport_data={st_transport_data}
                        setst_transport_data={setst_transport_data}
                        get_pickups={get_pickups}
                        st_pickup_arr={st_pickup_arr}
                        setst_pickup_arr={setst_pickup_arr}
                        st_vehicle_data={st_vehicle_data}
                        setst_vehicle_data={setst_vehicle_data}
                        get_transports={get_transports}
                        paid_subjects={paid_subjects}
                        setpaid_subjects={setpaid_subjects}
                        head_arr={head_arr}
                        sethead_arr={sethead_arr}
                        class_id={class_id}
                        promotion_id={promotion_id}
                        paid_exemptions={paid_exemptions}
                        setpaid_exemptions={setpaid_exemptions}
                        get_paid_exemptions={get_paid_exemptions}
                        org_sub_arr={org_sub_arr}
                        org_head_arr={org_head_arr}
                        subject_arr={subject_arr} reg_no={reg_no}
                    />
                    </div>
            </div> */}
            <TeacherScheduleTable />
        </div>
    )
}

export default Student_Settings