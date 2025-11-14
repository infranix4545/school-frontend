//Amit

import React, { useEffect, useState } from "react";
import TransportProfileForm from "./transportProfileForm";
import TransportTable from "./transportTable";
import useMediaQuery from "@mui/material/useMediaQuery";
import NavHeading from "utilities/NavHeading";
import { Button } from "components/ui";
import { get_pickups_api } from "services/SchoolService";
import { useDispatch, useSelector } from "react-redux";
import { setpickupList } from "../store/dataSlice";

const TransportProfile = ({ text }) => {
  const matches = useMediaQuery("(max-width:1023px)");
  const [pickup_list, setpickup_list] = useState([]);

  const [upd_data, setupd_data] = useState("");
  const dispatch = useDispatch()
  const store_data = useSelector(state => state?.transport?.data)
  // console.log(store_data?.pickuplist);

  const get_pickups = () => {
    if (store_data?.pickuplist?.length == 0)
      get_pickups_api()
        .then((res) => {
          dispatch(setpickupList(res?.data))
        })
        .catch((err) => {
          console.log(err);
        });
  };
  useEffect(get_pickups, []);
  const handleSearchChange = (data) => {
    if (text) {
      return data.filter((item) =>
        item?.location_name?.toLowerCase().includes(text.toLowerCase())
      );
    } else {
      return data;
    }
  };


  return (
    <>
      <div
        className="grid grid-cols-2 lg:grid-cols-5 xl:grid-cols-10 mb-5  !m-4"
        style={{ marginTop: "-2px" }}
      >
        {!(upd_data?.id > 0) && (
          <div
            className="lg:col-span-2 xl:col-span-4 col-span-2  lg:pr-5 xl:pr-14 pr-0"
            style={!matches ? { borderRight: "2px dashed  #e5e7eb" } : {}}
          >
            <TransportProfileForm
              get_pickups={get_pickups}
              upd_data={upd_data}
              setupd_data={setupd_data}
            />
          </div>
        )}
        {upd_data?.id > 0 && (
          <div
            className="lg:col-span-2 xl:col-span-4 col-span-2  lg:pr-5 xl:pr-14 pr-0"
            style={!matches ? { borderRight: "2px dashed  #e5e7eb" } : {}}
          >
            <TransportProfileForm
              key={upd_data?.id}
              get_pickups={get_pickups}
              upd_data={upd_data}
              setupd_data={setupd_data}
            />
          </div>
        )}

        <div
          className="xl:col-span-6 lg:col-span-3 col-span-2 lg:pl-5 xl:pl-14 pl-0"
          style={!matches ? {} : {}}
        >
          <div>
            <TransportTable
              pickup_list={handleSearchChange(store_data?.pickuplist || [])}
              setupd_data={setupd_data}
              setpickup_list={setpickup_list}
              get_pickups={get_pickups}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default TransportProfile;
