import React, { useEffect, useState } from "react";
import Transport from "./Transport";
import TransportTable from "./transportTable";
import { Button, Card } from "components/ui";
import transport_pic from "assets/ui/bus.png";
import {
  delete_st_transport_api,
  get_st_transport_details_api,
} from "services/SchoolService";
import { GiCancel } from "react-icons/gi";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";

const TransportIndex = ({
  st_transport_data,
  setst_transport_data,
  get_pickups,
  st_vehicle_data,
  setst_vehicle_data,
  get_transports,
  reg_no,
  student_details,
  st_pickup_arr,
  setst_pickup_arr,
  promotion_id,
  selected_transport,
  setselected_transport,
  set_all_transport_data,
  all_transport_data,
  matches
}) => {



  const get_st_transport_details = () => {
    get_st_transport_details_api({ reg_no, promotion_id })
      .then((res) => {
        if (res?.data) {
          setselected_transport({
            charge: res.data[0]?.charge == undefined ? 0 : res.data[0]?.trip_type == 2 ? res.data[0]?.routes_table?.two_way_fare
              : res.data[0]?.routes_table?.one_way_fare || 0,
            location_name: res.data[0]?.pickup_point,
            exemption: res.data[0]?.exemption,
            ...res.data[0],
          });
        }
        const vehicle_type = res.data[0]?.id
          ? res.data[0]?.routes_table?.transports_table.transport_type
          : 1;
        const pickup_point = res.data[0]?.id
          ? res.data[0]?.routes_table?.pickup_id
          : 0;

        get_pickups(vehicle_type);
        get_transports(vehicle_type, pickup_point);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const remove_st_transport = () => {
    const exempt_amount = (parseFloat(selected_transport?.charge) * parseFloat(selected_transport?.exemption)) / 100;
    delete_st_transport_api({ id: selected_transport.id, st_id: promotion_id, exempt_amount })
      .then((res) => {
        OpenNotification("success", "Deleted transport successfully!");
        setselected_transport({
          location_name: "",
          charge: 0,
          exemption: 0,
        });
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // useEffect(() => {
  //   // get_st_transport_details()
  //     const vehicle_type = selected_transport?.id
  //         ? selected_transport?.routes_table?.transports_table.transport_type
  //         : 1;
  //       const pickup_point = selected_transport?.id
  //         ? selected_transport?.routes_table?.pickup_id
  //         : 0;
  //       get_pickups(vehicle_type);
  //       // get_transports(vehicle_type, pickup_point);
  // }, [selected_transport]);
  useEffect(() => {
    if (all_transport_data?.length == 0) {
      if (student_details?.id) {
        get_pickups()
      }
    }
  }, [])
  const fare =
    selected_transport?.trip_type == 2
      ? selected_transport?.routes_table?.two_way_fare || selected_transport?.charge || 0
      : selected_transport?.routes_table?.one_way_fare || selected_transport?.charge || 0;

  // console.log("student_details",student_details?.promotion_table?.student_type_2);

  return (
    <div className="flex xl:gap-14  lg:gap-10 md:gap-5 gap-5">
      <div className="w-full">
        <Card
          bodyClass="p-1 m-0 flex flex-col justify-between w-full h-full"
          className=" w-full border-0 p-1"
        >
          <div>
            {selected_transport?.id && (
              <Transport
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
                selected_transport={selected_transport}
                setselected_transport={setselected_transport}
                promotion_id={promotion_id}
                all_transport_data={all_transport_data}
                matches={matches}

              />
            )}

            {!selected_transport?.id && (
              <Transport
                st_transport_data={st_transport_data}
                setst_transport_data={setst_transport_data}
                get_pickups={get_pickups}
                st_pickup_arr={st_pickup_arr}
                setst_pickup_arr={setst_pickup_arr}
                st_vehicle_data={st_vehicle_data}
                setst_vehicle_data={setst_vehicle_data}
                get_transports={get_transports}
                reg_no={reg_no}
                set_all_transport_data={set_all_transport_data}
                all_transport_data={all_transport_data}
                student_details={student_details}
                selected_transport={selected_transport}
                setselected_transport={setselected_transport}
                promotion_id={promotion_id}
                matches={matches}

              />
            )}
          </div>
        </Card>
      </div>
      <div className="w-full">
        <fieldset
          className="mb-4"
          style={{
            border: "1px solid #D8D8D8",
            position: "relative",
            backgroundColor: "#fff",
            padding: "5px 20px",
            borderRadius: "5px",
          }}
        >
          <legend
            style={{
              backgroundColor: "#fff",
              padding: "2px 6px",
              borderRadius: "4px",
              border: "1px solid #D8D8D8",
            }}
          >
            <span>Selected Transport</span>
          </legend>
          {selected_transport?.id && (
            <div
              onClick={() => {
                Openconfirm_dialog(
                  "Remove transport",
                  "Do you want to remove this transport?",
                  () => {
                    remove_st_transport();
                  }
                );
              }}
              style={{
                position: "absolute",
                cursor: "pointer",
                top: -20,
                right: -7,
              }}
            >
              <GiCancel size={18} />
            </div>
          )}
          <Card
            bodyClass="p-0 m-0 flex flex-col justify-between w-full h-full relative"
            className=" w-full rounded-none border-0 "
          >
            <div>
              <p className="flex items-center">
                <span className="w-24 m-1 font-semibold inline-block flex justify-between items-center">
                  <span>Pickup Point</span>
                  <span>:</span>
                </span>
                <span> {selected_transport?.location_name}</span>
              </p>
              <p className="flex items-center">
                <span className="w-24 m-1 font-semibold inline-block flex justify-between items-center">
                  <span>Charge</span>
                  <span>:</span>
                </span>
                <span>
                  {"₹" +
                    fare +
                    (selected_transport?.exemption > 0
                      ? " (" + selected_transport?.exemption + "% exempted)"
                      : "")}
                </span>
              </p>
            </div>
          </Card>
        </fieldset>
      </div>
      <img
        src={transport_pic}
        // className="hidden lg:block"
        className={`${matches ? "block" : "hidden"}`}
        style={{
          height: "400px",
          position: "fixed",
          bottom: 15,
          right: 15,
        }}
      />
    </div>
  );
};

export default TransportIndex;



// import React, { useEffect, useState } from "react";
// import Transport from "./Transport";
// import TransportTable from "./transportTable";
// import { Button, Card } from "components/ui";
// import transport_pic from "assets/ui/bus.png";
// import {
//   delete_st_transport_api,
//   get_st_transport_details_api,
// } from "services/SchoolService";
// import { GiCancel } from "react-icons/gi";
// import OpenNotification from "utilities/ToastNotification";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";

// const TransportIndex = ({
//   st_transport_data,
//   setst_transport_data,
//   get_pickups,
//   st_vehicle_data,
//   setst_vehicle_data,
//   get_transports,
//   reg_no,
//   student_details,
//   st_pickup_arr,
//   setst_pickup_arr,
//   promotion_id,
//   selected_transport,
//   setselected_transport,
//   set_all_transport_data,
//   all_transport_data,
//   matches,
// }) => {
//   const get_st_transport_details = () => {
//     get_st_transport_details_api({ reg_no, promotion_id })
//       .then((res) => {
//         if (res?.data) {
//           setselected_transport({
//             charge:
//               res.data[0]?.charge == undefined
//                 ? 0
//                 : res.data[0]?.trip_type == 2
//                 ? res.data[0]?.routes_table?.two_way_fare
//                 : res.data[0]?.routes_table?.one_way_fare || 0,
//             location_name: res.data[0]?.pickup_point,
//             exemption: res.data[0]?.exemption,
//             ...res.data[0],
//           });
//         }
//         const vehicle_type = res.data[0]?.id
//           ? res.data[0]?.routes_table?.transports_table.transport_type
//           : 1;
//         const pickup_point = res.data[0]?.id
//           ? res.data[0]?.routes_table?.pickup_id
//           : 0;

//         get_pickups(vehicle_type);
//         get_transports(vehicle_type, pickup_point);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const remove_st_transport = () => {
//     delete_st_transport_api({ id: selected_transport.id, st_id: promotion_id })
//       .then((res) => {
//         console.log(res.data);
//         OpenNotification("success", "Deleted transport successfully!");
//         setselected_transport({
//           location_name: "",
//           charge: 0,
//           exemption: 0,
//         });
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   // useEffect(() => {
//   //   // get_st_transport_details()
//   //     const vehicle_type = selected_transport?.id
//   //         ? selected_transport?.routes_table?.transports_table.transport_type
//   //         : 1;
//   //       const pickup_point = selected_transport?.id
//   //         ? selected_transport?.routes_table?.pickup_id
//   //         : 0;
//   //       get_pickups(vehicle_type);
//   //       // get_transports(vehicle_type, pickup_point);
//   // }, [selected_transport]);
//   useEffect(() => {
//     if (all_transport_data?.length == 0) {
//       get_pickups();
//     }
//   }, []);
//   const fare =
//     selected_transport?.trip_type == 2
//       ? selected_transport?.routes_table?.two_way_fare ||
//         selected_transport?.charge ||
//         0
//       : selected_transport?.routes_table?.one_way_fare ||
//         selected_transport?.charge ||
//         0;

//   return (
//     <div className="flex xl:gap-14  lg:gap-10 md:gap-5 gap-5">
//       <div className="w-full">
//         <Card
//           bodyClass="p-1 m-0 flex flex-col justify-between w-full h-full"
//           className=" w-full border-0 p-1"
//         >
//           <div>
//             {selected_transport?.id && (
//               <Transport
//                 st_transport_data={st_transport_data}
//                 setst_transport_data={setst_transport_data}
//                 get_pickups={get_pickups}
//                 st_pickup_arr={st_pickup_arr}
//                 setst_pickup_arr={setst_pickup_arr}
//                 st_vehicle_data={st_vehicle_data}
//                 setst_vehicle_data={setst_vehicle_data}
//                 get_transports={get_transports}
//                 reg_no={reg_no}
//                 student_details={student_details}
//                 selected_transport={selected_transport}
//                 setselected_transport={setselected_transport}
//                 promotion_id={promotion_id}
//                 all_transport_data={all_transport_data}
//                 matches={matches}
//               />
//             )}

//             {!selected_transport?.id && (
//               <Transport
//                 st_transport_data={st_transport_data}
//                 setst_transport_data={setst_transport_data}
//                 get_pickups={get_pickups}
//                 st_pickup_arr={st_pickup_arr}
//                 setst_pickup_arr={setst_pickup_arr}
//                 st_vehicle_data={st_vehicle_data}
//                 setst_vehicle_data={setst_vehicle_data}
//                 get_transports={get_transports}
//                 reg_no={reg_no}
//                 set_all_transport_data={set_all_transport_data}
//                 all_transport_data={all_transport_data}
//                 student_details={student_details}
//                 selected_transport={selected_transport}
//                 setselected_transport={setselected_transport}
//                 promotion_id={promotion_id}
//                 matches={matches}
//               />
//             )}
//           </div>
//         </Card>
//       </div>
//       <div className="w-full">
//         <fieldset
//           className="mb-4"
//           style={{
//             border: "1px solid #D8D8D8",
//             position: "relative",
//             backgroundColor: "#fff",
//             padding: "5px 20px",
//             borderRadius: "5px",
//           }}
//         >
//           <legend
//             style={{
//               backgroundColor: "#fff",
//               padding: "2px 6px",
//               borderRadius: "4px",
//               border: "1px solid #D8D8D8",
//             }}
//           >
//             <span>Selected Transport</span>
//           </legend>
//           {selected_transport?.id && (
//             <div
//               onClick={() => {
//                 Openconfirm_dialog(
//                   "Remove transport",
//                   "Do you want to remove this transport?",
//                   () => {
//                     remove_st_transport();
//                   }
//                 );
//               }}
//               style={{
//                 position: "absolute",
//                 cursor: "pointer",
//                 top: -20,
//                 right: -7,
//               }}
//             >
//               <GiCancel size={18} />
//             </div>
//           )}
//           <Card
//             bodyClass="p-0 m-0 flex flex-col justify-between w-full h-full relative"
//             className=" w-full rounded-none border-0 "
//           >
//             <div>
//               <p className="flex items-center">
//                 <span className="w-24 m-1 font-semibold inline-block flex justify-between items-center">
//                   <span>Pickup Point</span>
//                   <span>:</span>
//                 </span>
//                 <span> {selected_transport?.location_name}</span>
//               </p>
//               <p className="flex items-center">
//                 <span className="w-24 m-1 font-semibold inline-block flex justify-between items-center">
//                   <span>Charge</span>
//                   <span>:</span>
//                 </span>
//                 <span>
//                   {"₹" +
//                     fare +
//                     (selected_transport?.exemption > 0
//                       ? " (" + selected_transport?.exemption + "% exempted)"
//                       : "")}
//                 </span>
//               </p>
//             </div>
//           </Card>
//         </fieldset>
//       </div>
//       <img
//         src={transport_pic}
//         className={`${matches ? "block" : "hidden"}`}
//         style={{
//           height: "350px",
//           position: "fixed",
//           bottom: 15,
//           right: 15,
//         }}
//       />
//     </div>
//   );
// };

// export default TransportIndex;
