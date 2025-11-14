// import React, { useEffect, useState } from "react";
// import { Select, Table, Button, Dialog } from "components/ui";
// import { HiOutlinePlusCircle, HiPencilAlt, HiTrash } from "react-icons/hi";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import TransportProfileForm from "./transportProfileForm";
// import {
//   delete_pickups_api,
//   delete_transports_api,
//   get_pickups_api,
// } from "services/SchoolService";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import { sort_az } from "constants/app.constant";
// const { Tr, Th, Td, THead, TBody } = Table;
// const TransportTable = ({ pickup_list, setpickup_list, setupd_data }) => {
//   const matches = useMediaQuery("(max-width:1023px)");

//   const [dialogIsOpen, setIsOpen] = useState(false);

//   const openDialog = () => {
//     setIsOpen(true);
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     setIsOpen(false);
//   };

//   const delete_item = (id) => {
//     // console.log("ijdkljasdkljasdkl");

//     delete_pickups_api({ id })
//       .then((res) => {
//         setpickup_list(
//           pickup_list.filter((el) => {
//             return el.id != id;
//           })
//         );
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };


//   return (
//     <div>
//       <div className="border" style={{ maxHeight: "500px", overflow: "auto" }}>
//         <table
//           className="rounded"
//           style={{ width: "100%", borderCollapse: "collapse" }}
//         >
//           <thead
//             style={{
//               position: "sticky",
//               backgroundColor: "rgb(203 213 225/var(--tw-bg-opacity))",
//               fontSize: "14px",
//               color: "#000",
//               top: "0",
//               width: "100%",
//               height: "40px",
//             }}
//           >
//             <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
//               <th
//                 style={{
//                   padding: "10px 0px",
//                   textAlign: "center",
//                   width: "50px",
//                 }}
//               >
//                 #
//               </th>
//               <th style={{ minWidth: "350px", textAlign: "start" }}>
//                 Location
//               </th>
//               <th style={{ textAlign: "center", width: "100px" }}>Distance</th>
//               <th style={{ textAlign: "center", width: "100px" }}> Action</th>
//             </tr>
//           </thead>
//           <tbody style={{ backgroundColor: "#fff" }}>
//             {pickup_list?.length > 0 &&
//               pickup_list?.map((item, index) => {
//                 return (
//                   <tr
//                     key={index}
//                     className={
//                       index == pickup_list.length - 1 ? "" : "border-b"
//                     }
//                   >
//                     <td
//                       style={{
//                         margin: "0px",
//                         padding: "10px 0px",
//                         textAlign: "center",
//                       }}
//                     >
//                       {index + 1}
//                     </td>
//                     <td
//                       style={{
//                         margin: "0px",
//                         padding: "0px",
//                         textAlign: "start",
//                       }}
//                     >
//                       {item.location_name}
//                     </td>
//                     <td
//                       style={{
//                         margin: "0px",
//                         padding: "0px",
//                         textAlign: "center",
//                       }}
//                     >
//                       {item.distance}
//                     </td>
//                     <td
//                       style={{
//                         margin: "0px",
//                         padding: "0px",
//                         textAlign: "center",
//                       }}
//                     >
//                       <Button
//                         className="mb-1 border-0 mx-1 "
//                         style={{
//                           width: "25px",
//                           height: "25px",
//                           color: "#a2a2a2",
//                         }}
//                         icon={
//                           <HiPencilAlt
//                             onClick={() => {
//                               setupd_data({
//                                 id: item.id,
//                                 location_name: item.location_name,
//                                 distance: item.distance,
//                               });
//                             }}
//                           />
//                         }
//                       />
//                       <Button
//                         className="mb-1 border-0 mx-1"
//                         style={{
//                           width: "25px",
//                           height: "25px",
//                           color: "#a2a2a2",
//                         }}
//                         icon={
//                           <HiTrash
//                             onClick={() => {
//                               Openconfirm_dialog(
//                                 "Delete",
//                                 "Do you want to delete this transport ?",
//                                 () => {
//                                   delete_item(item.id);
//                                 }
//                               );
//                             }}
//                           />
//                         }
//                       />
//                     </td>
//                   </tr>
//                 );
//               })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default TransportTable;



import React, { useEffect, useState } from "react";
import { Select, Table, Button, Dialog } from "components/ui";
import { HiOutlinePlusCircle, HiPencilAlt, HiTrash } from "react-icons/hi";
import useMediaQuery from "@mui/material/useMediaQuery";
import TransportProfileForm from "./transportProfileForm";
import {
  delete_pickups_api,
} from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";

import { setpickupList } from "../store/dataSlice";
import { useDispatch } from "react-redux";
const { Tr, Th, Td, THead, TBody } = Table;
const TransportTable = ({ pickup_list, setpickup_list, setupd_data }) => {
  const matches = useMediaQuery("(max-width:1023px)");
  const matches_1120 = useMediaQuery("(min-width:1120px)");

  const [dialogIsOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch()
  const openDialog = () => {
    setIsOpen(true);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };
  // console.log("pickup_list", pickup_list);

  const delete_item = (id) => {
    delete_pickups_api({ id })
      .then((res) => {
        setpickup_list(
          pickup_list.filter((el) => {
            return el.id != id;
          })
        );
        const test = pickup_list.filter((el) => {
          return el.id != id;
        })
        dispatch(setpickupList(test))

      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <div
        className={`border ${matches ? "mt-4" : ""}`}
        style={{ maxHeight: "500px", overflow: "auto" }}
      >
        <table
          className="rounded"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead
            style={{
              position: "sticky",
              backgroundColor: "rgb(203 213 225/var(--tw-bg-opacity))",
              fontSize: "14px",
              color: "#000",
              top: "0",
              width: "100%",
              height: "40px",
            }}
          >
            <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
              <th
                style={{
                  padding: "10px 3px",
                  textAlign: "center",
                  width: "50px",
                }}
              >
                #
              </th>
              <th
                style={{
                  minWidth: matches_1120 ? "260px" : "220px",
                  textAlign: "start",
                }}
              >
                Location
              </th>
              <th
                style={{
                  textAlign: "center",
                  width: "90px",
                  paddingRight: "6px",
                }}
              >
                Distance
              </th>
              <th style={{ textAlign: "center", width: "100px" }}> Action</th>
            </tr>
          </thead>
          <tbody style={{ backgroundColor: "#fff" }}>
            {pickup_list?.length > 0 &&
              pickup_list?.map((item, index) => {
                return (
                  <tr
                    key={index}
                    className={
                      index == pickup_list.length - 1 ? "" : "border-b"
                    }
                  >
                    <td
                      style={{
                        margin: "0px",
                        padding: "10px 3px",
                        textAlign: "center",
                      }}
                    >
                      {index + 1}
                    </td>
                    <td
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "start",
                      }}
                    >
                      {item.location_name}
                    </td>
                    <td
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "center",
                      }}
                    >
                      {item.distance}
                    </td>
                    <td
                      style={{
                        margin: "0px",
                        paddingRight: "0px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          // margin: "0px",
                          // textAlign: "center",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Button
                          className="mb-1 border-0 mx-1 "
                          style={{
                            width: "25px",
                            height: "25px",
                            color: "#a2a2a2",
                          }}
                          icon={
                            <HiPencilAlt
                              onClick={() => {
                                setupd_data({
                                  id: item.id,
                                  location_name: item.location_name,
                                  distance: item.distance,
                                });
                              }}
                            />
                          }
                        />
                        <Button
                          className="mb-1 border-0 mx-1"
                          style={{
                            width: "25px",
                            height: "25px",
                            color: "#a2a2a2",
                          }}
                          icon={
                            <HiTrash
                              onClick={() => {
                                Openconfirm_dialog(
                                  "Delete",
                                  "Do you want to delete this transport ?",
                                  () => {
                                    delete_item(item.id);
                                  }
                                );
                              }}
                            />
                          }
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransportTable;