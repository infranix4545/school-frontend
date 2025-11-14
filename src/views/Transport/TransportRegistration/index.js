//Amit

import React, { useEffect, useState } from "react";
import TransportRegistrationForm from "./transportRegistrationForm";
import TransportRegistrationTable from "./transportRegistrationTable";
import useMediaQuery from "@mui/material/useMediaQuery";
import { get_transports_api } from "services/SchoolService";
import { useDispatch, useSelector } from "react-redux";
import { settransportlist } from "../store/dataSlice";
const TransportRegistration = ({
  driver_options,
  conductor_options,
  get_drivers_and_conductors,
  text,
}) => {
  const matches = useMediaQuery("(max-width:1023px)");
  const [transport_list, settransport_list] = useState("");
  const [upd_data, setupd_data] = useState("");
  const [transport_type, settransport_type] = useState();
  const handleSearchChange = (data) => {
    if (text) {
      return data.filter(
        (item) =>
          item?.vehicle_num?.toLowerCase().includes(text.toLowerCase()) ||
          item?.staff?.name?.toLowerCase().includes(text.toLowerCase())
      );
    } else {
      return data;
    }
  };
  const dispatch = useDispatch()
  const store_data = useSelector(state => state?.transport?.data)

// console.log("store_data",store_data?.transportlist);

  const get_transports = () => {
    if(store_data?.transportlist?.length == 0)
    get_transports_api()
      .then((res) => {
        settransport_list(res?.data);
        dispatch(settransportlist(res?.data))
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(get_transports, []);
  useEffect(() => {
    get_drivers_and_conductors()
  }, [])
  useEffect(() => {
    settransport_type(upd_data?.transport_type);
  }, [upd_data]);

  return (
    <>
      <div
        className="grid grid-cols-2 lg:grid-cols-5 xl:grid-cols-10 mb-5 !m-4"
        style={{ marginTop: "-10px" }}
      >
        <div
          className="lg:col-span-2 xl:col-span-4 col-span-2  lg:pr-5 xl:pr-14 pr-0"
          style={!matches ? { borderRight: "2px dashed  #e5e7eb" } : {}}
        >
          {upd_data?.id > 0 && (
            <TransportRegistrationForm
              transport_type={transport_type}
              settransport_type={settransport_type}
              upd_data={upd_data}
              setupd_data={setupd_data}
              get_transports={get_transports}
              key={upd_data?.id}
              driver_options={driver_options}
              conductor_options={conductor_options}
              get_drivers_and_conductors={get_drivers_and_conductors}
            />
          )}
          {!(upd_data?.id > 0) && (
            <TransportRegistrationForm
              transport_type={transport_type}
             
              settransport_type={settransport_type}
              upd_data={upd_data}
              setupd_data={setupd_data}
              get_transports={get_transports}
              driver_options={driver_options}
              conductor_options={conductor_options}
              get_drivers_and_conductors={get_drivers_and_conductors}
            />
          )}
        </div>

        <div
          className="xl:col-span-6 lg:col-span-3 col-span-2 xl:pl-14 lg:pl-5  pl-0 mt-4 lg:mt-0"
          style={!matches ? {} : {}}
        >
          <div>
            <TransportRegistrationTable
              driver_options={driver_options}
              conductor_options={conductor_options}
              transport_list={handleSearchChange(store_data?.transportlist)}
              settransport_list={settransport_list}
              setupd_data={setupd_data}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default TransportRegistration;
