// import React from 'react'

// const Transporttab = () => {
//     return (
//         <div>transporttab</div>
//     )
// }

// export default Transporttab

// import React, { useEffect, useState } from "react";
// import { Input, Tabs } from "components/ui";
// import TransportProfile from "./TransportProfile";
// import TransportRegistration from "./TransportRegistration";
// import TransportRoutes from "./TransportRoutes";
// import NavHeading from "utilities/NavHeading";
// import {
//   get_desg_api,
//   get_drivers_and_conductors_api,
// } from "services/SchoolService";
// import { useDispatch, useSelector } from "react-redux";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import { injectReducer } from "store";
// import reducer from "./store";
// import { setdriver_conductorslist } from "./store/dataSlice";

// const { TabNav, TabList, TabContent } = Tabs;
// injectReducer('transport', reducer)
// const Transporttab = () => {
//   const [currentTab, setCurrentTab] = useState("tab1");
//   const { user } = useSelector((state) => state?.auth);
//   const { session_options } = useSelector((state) => state?.base?.session_list);
//   // console.log("School_data", session_options[0]?.value);
//   const store_data = useSelector(state => state?.transport?.data)
//   // console.log(store_data?.pickuplist);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data?.db_name;
//   const [driver_options, setdriver_options] = useState([{}]);
//   const [conductor_options, setconductor_options] = useState([]);
//   // function filterDesignations(data) {
//   //   const filteredIDs = data
//   //     .filter(
//   //       (item) =>
//   //         item.designation.toLowerCase().includes("driver") ||
//   //         item.designation.toLowerCase().includes("conductor")
//   //     )
//   //     .map((item) => item.id);
//   //   return filteredIDs;
//   // }
//   // function filterDesignationswithname(data) {
//   //   return data
//   //     .filter(
//   //       (item) =>
//   //         item.designation.toLowerCase().includes("driver") ||
//   //         item.designation.toLowerCase().includes("conductor")
//   //     )
//   //     .map((item) => {
//   //       const designation = item.designation.toLowerCase().includes("driver")
//   //         ? "Driver"
//   //         : "Conductor";
//   //       return { id: item.id, name: designation };
//   //     });
//   // }
//   const dispatch = useDispatch()
//   const get_desgination = () => {
//     if (store_data?.driver_conductors?.length == 0)
//       get_drivers_and_conductors_api().then((result) => {
//         dispatch(setdriver_conductorslist(result?.data?.data))
//         const driver_options = result?.data?.data?.filter((item) => {
//           return item?.other_skill == 1
//         })?.map((el) => {
//           return {
//             label: el.name,
//             value: el.id,
//           };
//         })
//         const conductor_options = result?.data?.data?.filter((item) => {
//           return item?.other_skill == 2
//         })?.map((el) => {
//           return {
//             label: el.name,
//             value: el.id,
//           };
//         })
//         setdriver_options(driver_options);
//         setconductor_options(conductor_options);
//       }).catch((err) => {
//         console.log(err);
//       });
//   };


//   const [search_q, seteserch_q] = useState("");
//   const [search_q2, seteserch_q2] = useState("");

//   return (
//     <div>
//       <NavHeading heading="TRANSPORT SETTINGS" />
//       <Tabs value={currentTab} onChange={(val) => {
//         setCurrentTab(val)
//         seteserch_q("")
//         seteserch_q2("")
//       }}>
//         <TabList>
//           <TabNav value="tab1">PickUp point</TabNav>
//           <TabNav value="tab2">Transports</TabNav>
//           <TabNav value="tab3">Routes</TabNav>
//           {currentTab == "tab1" && (
//             <div className="flex flex-1 justify-end">
//               <Input
//                 onChange={(e) => {
//                   seteserch_q(e.target.value);
//                 }}
//                 value={search_q}
//                 placeholder="Search Here..."
//                 className="w-[250px] mx-2"
//                 size="sm"
//               />
//             </div>
//           )}
//           {currentTab == "tab2" && (
//             <div className="flex flex-1 justify-end">
//               <Input
//                 onChange={(e) => {
//                   seteserch_q2(e.target.value);
//                 }}
//                 value={search_q2}

//                 placeholder="Search Here..."
//                 className="w-[250px] mx-2"
//                 size="sm"
//               />
//             </div>
//           )}
//         </TabList>
//         <div className="p-0">
//           <TabContent value="tab1">
//             <TransportProfile seteserch_q={seteserch_q} text={search_q} />
//           </TabContent>
//           <TabContent value="tab2">
//             <TransportRegistration
//               text={search_q2}
//               get_drivers_and_conductors={get_desgination}
//               driver_options={driver_options}
//               conductor_options={conductor_options}
//             />
//           </TabContent>
//           <TabContent value="tab3">
//             <TransportRoutes
//               driver_options={driver_options}
//               conductor_options={conductor_options}
//             />
//           </TabContent>
//         </div>
//       </Tabs>
//     </div>
//   );
// };

// export default Transporttab;


import React, { useEffect, useState } from "react";
import { Input, Tabs } from "components/ui";
import TransportProfile from "./TransportProfile";
import TransportRegistration from "./TransportRegistration";
import TransportRoutes from "./TransportRoutes";
import NavHeading from "utilities/NavHeading";
import {
  get_desg_api,
  get_drivers_and_conductors_api,
} from "services/SchoolService";
import { useDispatch, useSelector } from "react-redux";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import { injectReducer } from "store";
import reducer from "./store";
import { setdriver_conductorslist } from "./store/dataSlice";

const { TabNav, TabList, TabContent } = Tabs;
injectReducer('transport', reducer)
const Transporttab = () => {
  const [currentTab, setCurrentTab] = useState("tab1");
  const { user } = useSelector((state) => state?.auth);
  const { session_options } = useSelector((state) => state?.base?.session_list);
  // console.log("School_data", session_options[0]?.value);
  const store_data = useSelector(state => state?.transport?.data)
  // console.log(store_data?.pickuplist);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data?.db_name;
  const [driver_options, setdriver_options] = useState([{}]);
  const [conductor_options, setconductor_options] = useState([]);
  // function filterDesignations(data) {
  //   const filteredIDs = data
  //     .filter(
  //       (item) =>
  //         item.designation.toLowerCase().includes("driver") ||
  //         item.designation.toLowerCase().includes("conductor")
  //     )
  //     .map((item) => item.id);
  //   return filteredIDs;
  // }
  // function filterDesignationswithname(data) {
  //   return data
  //     .filter(
  //       (item) =>
  //         item.designation.toLowerCase().includes("driver") ||
  //         item.designation.toLowerCase().includes("conductor")
  //     )
  //     .map((item) => {
  //       const designation = item.designation.toLowerCase().includes("driver")
  //         ? "Driver"
  //         : "Conductor";
  //       return { id: item.id, name: designation };
  //     });
  // }
  const dispatch = useDispatch()
  const get_desgination = () => {
    if (store_data?.driver_conductors?.length == 0)
      get_drivers_and_conductors_api().then((result) => {
        dispatch(setdriver_conductorslist(result?.data?.data))
        const driver_options = result?.data?.data?.filter((item) => {
          return item?.other_skill == 1
        })?.map((el) => {
          return {
            label: el.name,
            value: el.id,
          };
        })
        const conductor_options = result?.data?.data?.filter((item) => {
          return item?.other_skill == 2
        })?.map((el) => {
          return {
            label: el.name,
            value: el.id,
          };
        })
        setdriver_options(driver_options);
        setconductor_options(conductor_options);
      }).catch((err) => {
        console.log(err);
      });
  };


  const [search_q, seteserch_q] = useState("");
  const [search_q2, seteserch_q2] = useState("");

  return (
    <div>
      <NavHeading heading="TRANSPORT SETTINGS" />
      <Tabs value={currentTab} onChange={(val) => {
        setCurrentTab(val)
        seteserch_q("")
        seteserch_q2("")
      }}>
        <TabList>
          <TabNav value="tab1">PickUp point</TabNav>
          <TabNav value="tab2">Transports</TabNav>
          <TabNav value="tab3">Routes</TabNav>
          {currentTab == "tab1" && (
            <div className="flex flex-1 justify-end">
              <Input
                onChange={(e) => {
                  seteserch_q(e.target.value);
                }}
                value={search_q}
                placeholder="Search Here..."
                className="w-[250px] mx-2"
                size="sm"
              />
            </div>
          )}
          {currentTab == "tab2" && (
            <div className="flex flex-1 justify-end">
              <Input
                onChange={(e) => {
                  seteserch_q2(e.target.value);
                }}
                value={search_q2}

                placeholder="Search Here..."
                className="w-[250px] mx-2"
                size="sm"
              />
            </div>
          )}
        </TabList>
        <div className="p-0">
          <TabContent value="tab1">
            <TransportProfile seteserch_q={seteserch_q} text={search_q} />
          </TabContent>
          <TabContent value="tab2">
            <TransportRegistration
              text={search_q2}
              get_drivers_and_conductors={get_desgination}
              driver_options={driver_options}
              conductor_options={conductor_options}
            />
          </TabContent>
          <TabContent value="tab3">
            <TransportRoutes
              driver_options={driver_options}
              conductor_options={conductor_options}
            />
          </TabContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Transporttab;
