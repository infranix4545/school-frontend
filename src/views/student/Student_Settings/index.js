import React, { useEffect, useState } from "react";
import Pill from "./components/Pill";
import StudentInfo from "./components/studentInfo";
import {
  get_fee_headers_api,
  get_paid_exemptions_api,
  get_st_paid_subjects,
  get_st_pickups_api,
  get_st_tranport_data,
  get_st_vehicles_api,
  get_subjects_api,
} from "services/SchoolService";
import NavHeading from "utilities/NavHeading";
import { injectReducer } from "store";
import reducer from "./store";
import { useSelector } from "react-redux";
injectReducer('student_settings', reducer)

const Student_Settings = () => {
  const [student_details, setstudent_details] = useState([]);
  const [subject_arr, setsubject_arr] = useState([]);
  const [reg_no, setreg_no] = useState("");
  const [class_id, setclass_id] = useState(0);
  const [st_transport_data, setst_transport_data] = useState([]);
  const [st_pickup_arr, setst_pickup_arr] = useState([]);
  const [st_vehicle_data, setst_vehicle_data] = useState([]);
  const [paid_subjects, setpaid_subjects] = useState([]);
  const [paid_exemptions, setpaid_exemptions] = useState([]);
  const [head_arr, sethead_arr] = useState([]);
  const [org_sub_arr, setorg_sub_arr] = useState([]);
  const [org_head_arr, setorg_head_arr] = useState([]);
  const [currentTab, setCurrentTab] = useState("tab1");
  // const store_data = useSelector()
  const promotion_id =
    student_details ? student_details?.promotion_table?.id : 0;
  const get_subjects = (c_id) => {
    const id = c_id ? c_id : class_id;
    if (id) {
      get_subjects_api({
        only_subjects: true,
        reg_no: reg_no,
        // paid: true,
        class_id: JSON.stringify(id),
        promotion_id,
      })
        .then((res) => {
          const res_data = res.data.rows
            .map((item) => {
              return {
                ...item,
                checked: false,
                exemption: 0,
              };
            })
            .sort((a, b) => {
              // subjects with price > 0 first
              if (a.price > 0 && b.price <= 0) return -1;
              if (a.price <= 0 && b.price > 0) return 1;

              // ✅ If both are in the same group, sort by subject text ASC
              return a.subject.localeCompare(b.subject);
            });


          setsubject_arr(res_data);
          setorg_sub_arr(res_data);

        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      setsubject_arr([]);
      setorg_sub_arr([]);
    }
  };
  const [all_transport_data, set_all_transport_data] = useState([])
  const get_pickups = (transport_type) => {
    get_st_pickups_api({
      transport_type,
    })
      .then((res) => {

        const res_data = res.data
          .map((el) => {
            return {
              label: el.location_name + " (" + el.distance + " kms)",
              value: el.id,
              flag: el?.routes_tables[0]?.transports_table?.transport_type
            };
          })
          ?.sort((a, b) => {
            if (a.label < b.label) {
              return -1;
            }
            if (a.label > b.label) {
              return 1;
            }
            return 0;
          });
        // setst_transport_data(res.data);
        setst_pickup_arr(res_data);
        set_all_transport_data(res?.data)
        // setst_vehicle_data(res.data.transports)
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const get_transports = (transport_type, pickup) => {
    get_st_vehicles_api({
      transport_type,
      pickup_id: pickup,
    })
      .then((res) => {
        const res_data = res.data.transports.map((el) => {
          const seats_label =
            el.seats_taken >= el.capacity
              ? " Full (" + el.seats_taken + "/" + el.capacity + ")"
              : " (" + el.seats_taken + "/" + el.capacity + ")";
          return {
            label: el.vehicle_num + seats_label,
            value: el.id,
            one_way_fare: el.routes_tables[0].one_way_fare,
            two_way_fare: el.routes_tables[0].two_way_fare,
            route_id: el.routes_tables[0].id,
          };
        });
        setst_vehicle_data(res_data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const get_paid_subjects = (c_id, p_id) => {
    // const id = c_id ? c_id : class_id;
    // if (id) {
    //   get_st_paid_subjects({
    //     class_id: JSON.stringify(id),
    //     promotion_id: p_id || promotion_id,
    //   })
    //     .then((res) => {
    //       setpaid_subjects(
    //         res.data.rows.map((el) => {
    //           return {
    //             ...el,
    //             exemption: el.student_subjects[0]?.exemption,
    //           };
    //         })
    //       );
    //       // setst_vehicle_data(res.data.transports)
    //     })
    //     .catch((err) => {
    //       console.log(err);
    //     });
    // } else {
    //   setpaid_subjects([]);
    // }
  };

  const get_headers = (c_id) => {
    const id = student_details?.promotion_table?.class_id
      ? student_details?.promotion_table?.class_id
      : class_id;

    const finalId = c_id || id;

    // ✅ if class_id is 0 → return immediately
    if (!finalId || finalId === 0) {
      sethead_arr([]);
      setorg_head_arr([]);
      return;
    }

    get_fee_headers_api({
      class_id: finalId,
    })
      .then((res) => {
        const res_data = res.data.map((el) => {
          return {
            ...el,
            exemp: 0,
            checked: false,
          };
        });
        sethead_arr(res_data);
        setorg_head_arr(res_data);
      })
      .catch((err) => {
        console.log(err);
      });
  };


  const get_paid_exemptions = (c_id, p_id) => {
    // const id = c_id ? c_id : class_id;
    // if (id) {
    //   get_paid_exemptions_api({
    //     class_id: id,
    //     promotion_id: p_id || promotion_id,
    //   })
    //     .then((res) => {
    //       setpaid_exemptions(
    //         res.data.map((el) => {
    //           return {
    //             ...el,
    //             fee_header: el.fee_header.fee_header,
    //             exemp: el.exemption,
    //             checked: false,
    //           };
    //         })
    //       );
    //     })
    //     .catch((err) => {
    //       console.log(err);
    //     });
    // } else {
    //   setpaid_exemptions([]);
    // }
  };

  // useEffect(get_subjects, []);

  const [settings_data, setsettings_data] = useState([])
  const store_data = useSelector((state) => state?.student_settings)
  const [selected_transport, setselected_transport] = useState({
    location_name: "",
    charge: 0,
    exemption: 0,
  });

  useEffect(() => {
    const selectedRow = store_data?.state?.selectedRow;
    // Handle paid_subjects
    if (selectedRow?.res_subject?.rows?.length > 0 && promotion_id) {
      const paidSubjects = selectedRow.res_subject.rows.map((el) => ({
        ...el,
        exemption: el.student_subjects[0]?.exemption,
      }));

      setpaid_subjects(paidSubjects);
    } else {
      setpaid_subjects([]); // Set empty if no data
    }

    // Handle paid_exemptions
    if (selectedRow?.res_stpaidexemp?.length > 0 && promotion_id) {
      const paid_exempt = selectedRow.res_stpaidexemp.map((el) => ({
        ...el,
        fee_header: el.fee_header.fee_header,
        exemp: el.exemption,
        checked: false,
      }));
      setpaid_exemptions(paid_exempt);
    } else {
      setpaid_exemptions([]); // Set empty if no data
    }

    if (selectedRow?.res_transport?.length > 0 && promotion_id) {
      setselected_transport({
        charge: selectedRow?.res_transport[0]?.charge == undefined ? 0 : selectedRow?.res_transport[0]?.trip_type == 2 ? selectedRow?.res_transport[0]?.routes_table?.two_way_fare
          : selectedRow?.res_transport[0]?.routes_table?.one_way_fare || 0,
        location_name: selectedRow?.res_transport[0]?.pickup_point,
        exemption: selectedRow?.res_transport[0]?.exemption,
        ...selectedRow?.res_transport[0],
      });
    } else {
      setselected_transport()
    }
  }, [settings_data]);


  return (
    <div>
      <NavHeading heading="STUDENT SETTINGS" />
      <div>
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
            sethead_arr={sethead_arr}
            get_paid_subjects={get_paid_subjects}
            get_headers={get_headers}
            get_paid_exemptions={get_paid_exemptions}
            setpaid_subjects={setpaid_subjects}
            setpaid_exemptions={setpaid_exemptions}
            currentTab={currentTab}
            setsettings_data={setsettings_data}
          />
        </div>
        <div>
          <Pill
            settings_data={settings_data}
            get_headers={get_headers}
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
            setselected_transport={setselected_transport}
            selected_transport={selected_transport}
            head_arr={head_arr}
            sethead_arr={sethead_arr}
            set_all_transport_data={set_all_transport_data}
            all_transport_data={all_transport_data}
            paid_exemptions={paid_exemptions}
            setpaid_exemptions={setpaid_exemptions}
            org_sub_arr={org_sub_arr}
            org_head_arr={org_head_arr}
            subject_arr={subject_arr}
            reg_no={reg_no}
            promotion_id={promotion_id}
            class_id={class_id}
            setCurrentTab={setCurrentTab}
            currentTab={currentTab}
            get_subjects={get_subjects}

          />
        </div>
      </div>
    </div>
  );
};

export default Student_Settings;
