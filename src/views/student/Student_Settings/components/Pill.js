import React, { useState } from "react";
import {
  FormContainer,
  FormItem,
  Tabs,
  Select,
  Card,
  Button,
} from "components/ui";
import { Radio } from "components/ui";
import { Form, Formik, Field } from "formik";
import { HiChevronRight, HiX } from "react-icons/hi";
import Subject from "./Subject";

import FeeExemption from "./FeeExemption";
import StudentInfo from "./studentInfo";
import TransportIndex from "./TransportIndex";
import { student_settings_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { useMediaQuery } from "@mui/material";

const { TabNav, TabList, TabContent } = Tabs;

// const Pill = ({
//   class_id,
//   get_paid_exemptions,
//   subject_arr,
//   org_sub_arr,
//   org_head_arr,
//   setsubject_arr,
//   reg_no,
//   student_details,
//   setstudent_details,
//   st_transport_data,
//   setst_transport_data,
//   st_vehicle_data,
//   setst_vehicle_data,
//   st_pickup_arr,
//   setst_pickup_arr,
//   get_transports,
//   paid_subjects,
//   setpaid_subjects,
//   get_pickups,
//   head_arr,
//   sethead_arr,
//   paid_exemptions,
//   setpaid_exemptions,
//   promotion_id,
//   get_headers,
//   setCurrentTab,
//   currentTab,
//   selected_transport,
//   setselected_transport,
//   set_all_transport_data,
//   all_transport_data,
//   get_subjects

// }) => {
//   // const [value, setValue] = useState('Banana')

//   // const onChange = (val) => {
//   // 	setValue(val)
//   // }

//   const student_settings = (values) => {
//     if (reg_no > 0) {
//       student_settings_api({
//         reg_no,
//         promotion_id,
//         tab: currentTab,
//         ...values,
//       })
//         .then((res) => {
//           console.log(res.data);
//           if (currentTab == "tab1") {
//             OpenNotification("success", "Student subjects added successfully!");
//           } else if (currentTab == "tab2") {
//             OpenNotification(
//               "success",
//               "Student transport added successfully!"
//             );
//           } else {
//             OpenNotification(
//               "success",
//               "Student fee exemption added successfully!"
//             );
//           }
//         })
//         .catch((err) => {
//           console.log(err);
//           OpenNotification("danger", "Some error occured");
//         });
//     } else {
//       OpenNotification("danger", "Enter registration number first!");
//     }
//   };


//   return (
//     <div>
//       <Tabs value={currentTab} onChange={(val) => setCurrentTab(val)}>
//         <TabList>
//           <TabNav value="tab1">Subject</TabNav>
//           <TabNav value="tab2">Transport</TabNav>
//           <TabNav value="tab3">Fee exemption</TabNav>
//         </TabList>
//         <div className="p-4">
//           <TabContent value="tab1">
//             <Subject
//               setsubject_arr={setsubject_arr}
//               org_sub_arr={org_sub_arr}
//               student_details={student_details}
//               paid_subjects={paid_subjects}
//               setpaid_subjects={setpaid_subjects}
//               subject_arr={subject_arr}
//               reg_no={reg_no}
//               student_settings={student_settings}
//               promotion_id={promotion_id}
//               get_subjects={get_subjects}
//               class_id={class_id}

//             />
//           </TabContent>
//           <TabContent value="tab2">
//             <TransportIndex
//               st_transport_data={st_transport_data}
//               setst_transport_data={setst_transport_data}
//               get_pickups={get_pickups}
//               st_pickup_arr={st_pickup_arr}
//               setst_pickup_arr={setst_pickup_arr}
//               st_vehicle_data={st_vehicle_data}
//               setst_vehicle_data={setst_vehicle_data}
//               get_transports={get_transports}
//               reg_no={reg_no}
//               student_details={student_details}
//               promotion_id={promotion_id}
//               selected_transport={selected_transport}
//               set_all_transport_data={set_all_transport_data}
//               all_transport_data={all_transport_data}
//               setselected_transport={setselected_transport}
//             />
//           </TabContent>
//           <TabContent value="tab3">
//             <FeeExemption
//               get_headers={get_headers}
//               org_head_arr={org_head_arr}
//               reg_no={reg_no}
//               class_id={class_id}
//               head_arr={head_arr}
//               sethead_arr={sethead_arr}
//               get_paid_exemptions={get_paid_exemptions}
//               paid_exemptions={paid_exemptions}
//               setpaid_exemptions={setpaid_exemptions}
//               student_settings={student_settings}
//               promotion_id={promotion_id}
//             />
//           </TabContent>
//         </div>
//       </Tabs>
//     </div>
//   );
// };
const Pill = ({
  class_id,
  get_paid_exemptions,
  subject_arr,
  org_sub_arr,
  org_head_arr,
  setsubject_arr,
  reg_no,
  student_details,
  setstudent_details,
  st_transport_data,
  setst_transport_data,
  st_vehicle_data,
  setst_vehicle_data,
  st_pickup_arr,
  setst_pickup_arr,
  get_transports,
  paid_subjects,
  setpaid_subjects,
  get_pickups,
  head_arr,
  sethead_arr,
  paid_exemptions,
  setpaid_exemptions,
  promotion_id,
  get_headers,
  setCurrentTab,
  currentTab,
  selected_transport,
  setselected_transport,
  set_all_transport_data,
  all_transport_data,
  get_subjects

}) => {
  // const [value, setValue] = useState('Banana')

  // const onChange = (val) => {
  // 	setValue(val)
  // }
  const matches = useMediaQuery("(min-width:1380px)");

  const student_settings = (values) => {
    if (reg_no > 0) {
      student_settings_api({
        reg_no,
        promotion_id,
        tab: currentTab,
        ...values,
      })
        .then((res) => {
          if (currentTab == "tab1") {
            OpenNotification("success", "Student subjects added successfully!");
          } else if (currentTab == "tab2") {
            OpenNotification(
              "success",
              "Student transport added successfully!"
            );
          } else {
            OpenNotification(
              "success",
              "Student fee exemption added successfully!"
            );
          }
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occured");
        });
    } else {
      OpenNotification("danger", "Enter registration number first!");
    }
  };


  return (
    <div>
      <Tabs value={currentTab} onChange={(val) => setCurrentTab(val)}>
        <TabList>
          <TabNav value="tab1">Subject</TabNav>
          <TabNav value="tab2">Transport</TabNav>
          <TabNav value="tab3">Fee exemption</TabNav>
        </TabList>
        <div className="p-4">
          <TabContent value="tab1">
            <Subject
              setsubject_arr={setsubject_arr}
              org_sub_arr={org_sub_arr}
              student_details={student_details}
              paid_subjects={paid_subjects}
              setpaid_subjects={setpaid_subjects}
              subject_arr={subject_arr}
              reg_no={reg_no}
              student_settings={student_settings}
              promotion_id={promotion_id}
              get_subjects={get_subjects}
              class_id={class_id}
              matches={matches}
            />
          </TabContent>
          <TabContent value="tab2">
            <TransportIndex
              st_transport_data={st_transport_data}
              setst_transport_data={setst_transport_data}
              get_pickups={get_pickups}
              st_pickup_arr={st_pickup_arr}
              setst_pickup_arr={setst_pickup_arr}
              st_vehicle_data={st_vehicle_data}
              setst_vehicle_data={setst_vehicle_data}
              get_transports={get_transports}
              reg_no={reg_no}
              student_details={student_details}
              promotion_id={promotion_id}
              selected_transport={selected_transport}
              set_all_transport_data={set_all_transport_data}
              all_transport_data={all_transport_data}
              setselected_transport={setselected_transport}
              matches={matches}
            />
          </TabContent>
          <TabContent value="tab3">
            <FeeExemption
              get_headers={get_headers}
              org_head_arr={org_head_arr}
              reg_no={reg_no}
              class_id={class_id}
              head_arr={head_arr}
              sethead_arr={sethead_arr}
              get_paid_exemptions={get_paid_exemptions}
              paid_exemptions={paid_exemptions}
              setpaid_exemptions={setpaid_exemptions}
              student_settings={student_settings}
              promotion_id={promotion_id}
              matches={matches}
              student_details={student_details}

            />
          </TabContent>
        </div>
      </Tabs>
    </div>
  );
};


export default Pill;




// import React, { useState } from "react";
// import {
//   FormContainer,
//   FormItem,
//   Tabs,
//   Select,
//   Card,
//   Button,
// } from "components/ui";
// import { Radio } from "components/ui";
// import { Form, Formik, Field } from "formik";
// import { HiChevronRight, HiX } from "react-icons/hi";
// import Subject from "./Subject";

// import FeeExemption from "./FeeExemption";
// import StudentInfo from "./studentInfo";
// import TransportIndex from "./TransportIndex";
// import { student_settings_api } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import useMediaQuery from "@mui/material/useMediaQuery";

// const { TabNav, TabList, TabContent } = Tabs;

// const Pill = ({
//   class_id,
//   get_paid_exemptions,
//   subject_arr,
//   org_sub_arr,
//   org_head_arr,
//   setsubject_arr,
//   reg_no,
//   student_details,
//   setstudent_details,
//   st_transport_data,
//   setst_transport_data,
//   st_vehicle_data,
//   setst_vehicle_data,
//   st_pickup_arr,
//   setst_pickup_arr,
//   get_transports,
//   paid_subjects,
//   setpaid_subjects,
//   get_pickups,
//   head_arr,
//   sethead_arr,
//   paid_exemptions,
//   setpaid_exemptions,
//   promotion_id,
//   get_headers,
//   setCurrentTab,
//   currentTab,
//   selected_transport,
//   setselected_transport,
//   set_all_transport_data,
//   all_transport_data,
//   get_subjects,
// }) => {
//   // const [value, setValue] = useState('Banana')

//   // const onChange = (val) => {
//   // 	setValue(val)
//   // }
//   const matches = useMediaQuery("(min-width:1280px)");

//   const student_settings = (values) => {
//     if (reg_no > 0) {
//       student_settings_api({
//         reg_no,
//         promotion_id,
//         tab: currentTab,
//         ...values,
//       })
//         .then((res) => {
//           console.log(res.data);
//           if (currentTab == "tab1") {
//             OpenNotification("success", "Student subjects added successfully!");
//           } else if (currentTab == "tab2") {
//             OpenNotification(
//               "success",
//               "Student transport added successfully!"
//             );
//           } else {
//             OpenNotification(
//               "success",
//               "Student fee exemption added successfully!"
//             );
//           }
//         })
//         .catch((err) => {
//           console.log(err);
//           OpenNotification("danger", "Some error occured");
//         });
//     } else {
//       OpenNotification("danger", "Enter registration number first!");
//     }
//   };

//   return (
//     <div>
//       <Tabs value={currentTab} onChange={(val) => setCurrentTab(val)}>
//         <TabList>
//           <TabNav value="tab1">Subject</TabNav>
//           <TabNav value="tab2">Transport</TabNav>
//           <TabNav value="tab3">Fee exemption</TabNav>
//         </TabList>
//         <div className="p-4">
//           <TabContent value="tab1">
//             <Subject
//               setsubject_arr={setsubject_arr}
//               org_sub_arr={org_sub_arr}
//               student_details={student_details}
//               paid_subjects={paid_subjects}
//               setpaid_subjects={setpaid_subjects}
//               subject_arr={subject_arr}
//               reg_no={reg_no}
//               student_settings={student_settings}
//               promotion_id={promotion_id}
//               get_subjects={get_subjects}
//               class_id={class_id}
//               matches={matches}
//             />
//           </TabContent>
//           <TabContent value="tab2">
//             <TransportIndex
//               st_transport_data={st_transport_data}
//               setst_transport_data={setst_transport_data}
//               get_pickups={get_pickups}
//               st_pickup_arr={st_pickup_arr}
//               setst_pickup_arr={setst_pickup_arr}
//               st_vehicle_data={st_vehicle_data}
//               setst_vehicle_data={setst_vehicle_data}
//               get_transports={get_transports}
//               reg_no={reg_no}
//               student_details={student_details}
//               promotion_id={promotion_id}
//               selected_transport={selected_transport}
//               set_all_transport_data={set_all_transport_data}
//               all_transport_data={all_transport_data}
//               setselected_transport={setselected_transport}
//               matches={matches}
//             />
//           </TabContent>
//           <TabContent value="tab3">
//             <FeeExemption
//               get_headers={get_headers}
//               org_head_arr={org_head_arr}
//               reg_no={reg_no}
//               class_id={class_id}
//               head_arr={head_arr}
//               sethead_arr={sethead_arr}
//               get_paid_exemptions={get_paid_exemptions}
//               paid_exemptions={paid_exemptions}
//               setpaid_exemptions={setpaid_exemptions}
//               student_settings={student_settings}
//               promotion_id={promotion_id}
//               matches={matches}
//             />
//           </TabContent>
//         </div>
//       </Tabs>
//     </div>
//   );
// };

// export default Pill;
