import React, { useState } from "react";
import { Select, Table, Button, Dialog } from "components/ui";
import { HiOutlinePlusCircle, HiPencilAlt, HiTrash } from "react-icons/hi";
import useMediaQuery from "@mui/material/useMediaQuery";
import TransportRegistrationForm from "./transportRegistrationForm";
import { vehicleArray } from "./dummyData";
import VehicalDetailModal from "./VehicalDetailModal";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { delete_transports_api } from "services/SchoolService";
import { settransportlist } from "../store/dataSlice";
import { useDispatch, useSelector } from "react-redux";
const { Tr, Th, Td, THead, TBody } = Table;
const TransportRegistrationTable = ({
  transport_list,
  settransport_list,
  driver_options,
  conductor_options,
  setupd_data,
}) => {
  const matches = useMediaQuery("(max-width:1023px)");
  const [dialogIsOpen, setIsOpen] = useState(false);
  const [vehicaldialogIsOpen, setvehicalIsOpen] = useState(false);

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

  const openvehicalDialog = () => {
    setvehicalIsOpen(true);
  };

  const onvehicalDialogClose = (e) => {
    console.log("onDialogClose", e);
    setvehicalIsOpen(false);
  };

  const onvehicalDialogOk = (e) => {
    console.log("onDialogOk", e);
    setvehicalIsOpen(false);
  };
  const store_data = useSelector((state) => state?.transport?.data);
  const dispatch = useDispatch();
  const delete_item = (id) => {
    delete_transports_api({ id })
      .then((res) => {
        // settransport_list(
        //   transport_list.filter((el) => {
        //     return el.id != id;
        //   })
        // );
        const update_data = store_data?.transportlist?.filter((el) => {
          return el.id != id;
        });
        dispatch(settransportlist(update_data));
      })
      .catch((err) => {
        console.log(err);
      });
    // const update_data = store_data?.transportlist?.filter((el) => {
    //   return el.id != id;
    // })
    // dispatch(settransportlist(update_data))
  };
  // console.log(transport_list);

  return (
    <div>
      {/*<div className={"flex justify-end " + (matches ? "" : "")}>
                {
                    matches &&
                    <div>
                        <HiOutlinePlusCircle size={35} className="mr-2" onClick={() => openDialog()} />
                        <Dialog
                            isOpen={dialogIsOpen}
                            onClose={onDialogClose}
                            onRequestClose={onDialogClose}
                        >
                            <h5 className="mb-4">Dialog Title</h5>
                            <p>
                                <TransportRegistrationForm onDialogClose={onDialogClose} driver_options={driver_options} conductor_options={conductor_options} />
                            </p>
                            <div className="text-right mt-6">
                                <Button
                                    className="ltr:mr-2 rtl:ml-2"
                                    variant="plain"
                                    onClick={onDialogClose}
                                >
                                    Cancel
                                </Button>
                                <Button variant="solid" onClick={onDialogOk}>
                                    Save
                                </Button>
                            </div>
                        </Dialog>
                    </div>
                }
            </div>*/}
      <div className="border" style={{ maxHeight: "500px", overflow: "auto" }}>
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
            <tr>
              <th
                style={{
                  textAlign: "center",
                  width: "50px",
                  paddingRight: "4px",
                  paddingLeft: "4px",
                }}
              >
                #
              </th>
              <th
                className="text-left whitespace-nowrap"
                style={{ width: "150px" }}
              >
                <span>Vehicle</span>
              </th>
              {/* <th className="text-center whitespace-nowrap" style={{ minWidth: "150px" }} ><span  >Location</span></th> */}
              <th
                style={{
                  textAlign: "left",
                  // paddingLeft: "8px",
                  width: "265px",
                }}
              >
                Driver
              </th>
              <th style={{ textAlign: "center", width: "120px" }}> Type</th>
              <th style={{ textAlign: "center" }}>Seats</th>
              {/* <th style={{ textAlign: "center" }} >GPS Id</th> */}
              <th style={{ textAlign: "center", width: "100px" }}> Action</th>
            </tr>
          </thead>
          <tbody style={{ backgroundColor: "#fff" }}>
            {transport_list.length > 0 &&
              transport_list.map((item, index) => {
                // const driver_name = driver_options.length > 0 && driver_options.filter((li) => {
                //     return li.value == item.driver
                // })[0];
                return (
                  <tr className="border-b" style={{ cursor: "pointer" }}>
                    <td
                      onClick={openvehicalDialog}
                      style={{
                        margin: "0px",
                        padding: "10px 4px",
                        textAlign: "center",
                      }}
                    >
                      {index + 1}
                    </td>
                    <td
                      onClick={openvehicalDialog}
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "left",
                      }}
                    >
                      {item.vehicle_num}
                    </td>
                    {/* <td onClick={openvehicalDialog} style={{ margin: '0px', padding: '0px', textAlign: "start", paddingLeft: "8px" }}>{item.location}</td> */}
                    <td
                      onClick={openvehicalDialog}
                      style={{
                        margin: "0px",
                        // padding: "0px",
                        // paddingLeft: "8px",
                        textAlign: "left",
                      }}
                    >
                      {item?.staff?.name}
                    </td>

                    <td
                      onClick={openvehicalDialog}
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "center",
                      }}
                    >
                      {item.transport_type == 1
                        ? "Rickshaw"
                        : item.transport_type == 2
                        ? "Bus"
                        : "Van"}
                    </td>
                    <td
                      onClick={openvehicalDialog}
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "center",
                      }}
                    >
                      {item?.capacity}
                    </td>
                    <td
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "center",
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
                                vehicle_num: item.vehicle_num,
                                driver: item.driver,
                                conductor: item.conductor,
                                transport_type: item.transport_type,
                                capacity: item.capacity,
                                gps_id: item.gps_id,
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
                                "Do you want to delete thsi transport ?",
                                () => {
                                  delete_item(item.id);
                                }
                              );
                            }}
                          />
                        }
                      />
                    </td>
                  </tr>
                );
              })}
            {/*<Dialog
                            isOpen={vehicaldialogIsOpen}
                            onClose={onvehicalDialogClose}
                            onRequestClose={onvehicalDialogClose}>
                            <VehicalDetailModal />
                        </Dialog>*/}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransportRegistrationTable;
