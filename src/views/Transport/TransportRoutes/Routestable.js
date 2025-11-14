import { Button, Card, Table, Tooltip } from "components/ui";
import React from "react";
import { HiPencilAlt, HiTrash } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { delete_routes_api } from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { removerouteslist, setrouteslist } from "../store/dataSlice";
import { useMediaQuery } from "@mui/material";
const { Tr, Th, Td, THead, TBody } = Table;
const Routestable = ({
  routes_arr,
  setroutes_arr,
  setupd_data,
  setvehicle_num,
  driver_options,
}) => {
  const store_data = useSelector((state) => state?.transport?.data);
  const dispatch = useDispatch();
  const delete_item = (id) => {
    delete_routes_api({ id })
      .then((res) => {
        // setroutes_arr(
        //   routes_arr.filter((el) => {
        //     return el.id != id;
        //   })
        // );
        const update_data = store_data?.routeslist.filter((el) => {
          return el.id != id;
        });
        dispatch(setrouteslist(update_data));
      })
      .catch((err) => {
        console.log(err);
      });

    // dispatch(removerouteslist(id))
  };

  const matches = useMediaQuery("(min-width:1220px)");

  return (
    <Card bodyClass="p-0 m-0 " className="w-full rounded-none border-1  mt-5">
      <div style={{ height: "450px", overflowY: "auto" }}>
        <table
          className="rounded"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead
            style={{
              position: "sticky",
              backgroundColor: "rgb(203, 213, 225)",
              fontSize: "14px",
              color: "#000",
              top: 0,
              zIndex: 1, // Ensure the header stays above other content
            }}
          >
            <tr className=" h-[35px]">
              <th className="ml-2">#</th>
              <th>Vehicle#</th>
              <th>Driver</th>
              <th>PickUp</th>
              <th style={{ textAlign: "center", paddingRight: "6px" }}>
                {matches ? "OneWay" : "1_Way"}
              </th>
              {/* (₹) */}
              <th style={{ textAlign: "center" }}>
                {matches ? "RoundTrip" : "2_Way"}{" "}
              </th>
              {/* (₹) */}
              <th style={{ textAlign: "center" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {routes_arr.map((item, index) => {
              return (
                <tr
                  key={index}
                  className={index !== routes_arr.length - 1 ? "border-b" : ""}
                >
                  <td
                    className="pl-2"
                    style={{ textAlign: "center", padding: "8px 0" }}
                  >
                    {index + 1}
                  </td>
                  <td style={{ textAlign: "center", padding: "8px 0" }}>
                    {item.transports_table?.vehicle_num}
                  </td>
                  <td style={{ textAlign: "center" }}>
                    {item?.transports_table?.staff?.name}
                  </td>
                  <td style={{ textAlign: "center" }}>
                    {item.pickups_table?.location_name &&
                    item.pickups_table?.location_name.length >= 35 ? (
                      <Tooltip title={item.pickups_table?.location_name}>
                        <span>
                          {item.pickups_table?.location_name.slice(0, 35) +
                            "..."}
                        </span>
                      </Tooltip>
                    ) : (
                      item.pickups_table?.location_name
                    )}
                  </td>
                  <td style={{ textAlign: "center", paddingRight: "6px" }}>
                    {item.one_way_fare}
                  </td>
                  <td style={{ textAlign: "center" }}>{item.two_way_fare}</td>
                  <td style={{ margin: 0, padding: 0, textAlign: "center" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Button
                        className="mb-1 border-0 mx-1"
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
                                pickup_id: item.pickup_id,
                                one_way_fare: item.one_way_fare,
                                two_way_fare: item.two_way_fare,
                                transport_type:
                                  item.transports_table?.transport_type,
                              });
                              setvehicle_num(item.vehicle_id);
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
                                "Do you want to delete this transport?",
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
    </Card>
  );
};

export default Routestable;
