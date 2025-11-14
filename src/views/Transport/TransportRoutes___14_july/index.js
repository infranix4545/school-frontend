import React, { useEffect, useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import Profile from "./Profile";
import Routestable from "./Routestable";
import TransportRoutForm from "./TransportRoutForm";
import { get_routes_api } from "services/SchoolService";
import { useDispatch, useSelector } from "react-redux";
import { setrouteslist } from "../store/dataSlice";
const TransportRoutes = ({ driver_options, conductor_options }) => {
  const matches = useMediaQuery("(max-width:1023px)");
  const [vehicle_num, setvehicle_num] = useState("");
  const [routes_arr, setroutes_arr] = useState([]);
  const [upd_data, setupd_data] = useState("");
  const dispatch = useDispatch()
  const store_data = useSelector(state => state?.transport?.data)
  // console.log(store_data?.routeslist);
  const get_routes = () => {
    if (store_data?.routeslist?.length == 0)
      get_routes_api()
        .then((res) => {
          dispatch(setrouteslist(res?.data))
          setroutes_arr(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
  };

  useEffect(get_routes, []);

  useEffect(() => {
    if (!(upd_data?.id > 0)) {
      setvehicle_num(0);
    }
  }, [upd_data]);
  const [text, settext] = useState("");
  const handleSearchChange = (data) => {
    if (text) {
      return data.filter(
        (item) =>
          item?.transports_table?.vehicle_num
            ?.toLowerCase()
            .includes(text.toLowerCase()) ||
          item?.pickups_table?.location_name
            ?.toLowerCase()
            .includes(text.toLowerCase()) ||
          item?.transports_table?.staff?.name
            ?.toLowerCase()
            .includes(text.toLowerCase())
      );
    } else {
      return data;
    }
  };
  // console.log("upd_data", vehicle_num);
  // console.log(
  //   "store_data?.routeslist",
  //   store_data?.routeslist?.filter((item) => {
  //     return item?.vehicle_id == vehicle_num;
  //   })
  // );
  const assign_pickup = store_data?.routeslist?.filter((item) => {
    return item?.vehicle_id == vehicle_num;
  })

  return (
    <>
      <div>
        {upd_data?.id > 0 && (
          <Profile
            settext={settext}
            text={text}
            vehicle_num={vehicle_num}
            upd_data={upd_data}
            setvehicle_num={setvehicle_num}
            driver_options={driver_options}
            conductor_options={conductor_options}
          />
        )}
        {!(upd_data?.id > 0) && (
          <Profile
            vehicle_num={vehicle_num}
            settext={settext}
            text={text}
            upd_data={upd_data}
            setvehicle_num={setvehicle_num}
            driver_options={driver_options}
            conductor_options={conductor_options}
          />
        )}
      </div>
      <div
        className="grid grid-cols-2 lg:grid-cols-6   mb-5  "
        style={{ marginTop: "-2px" }}
      >
        <div
          className="col-span-2 lg:col-span-2  pr-0 lg:pr-5 xl:px-5 "
          style={!matches ? { borderRight: "2px dashed  #e5e7eb" } : {}}
        >
          {upd_data?.id > 0 && (
            <TransportRoutForm
              assign_pickup={assign_pickup}
              upd_data={upd_data}
              setupd_data={setupd_data}
              get_routes={get_routes}
              vehicle_num={vehicle_num}
              setvehicle_num={setvehicle_num}
            />
          )}
          {!(upd_data?.id > 0) && (
            <TransportRoutForm
              assign_pickup={assign_pickup}
              upd_data={upd_data}
              setupd_data={setupd_data}
              get_routes={get_routes}
              vehicle_num={vehicle_num}
              setvehicle_num={setvehicle_num}
            />
          )}
        </div>

        <div
          className="col-span-2 h-[300px] lg:col-span-4 pl-0 lg:pl-5 xl:px-5 "
          style={!matches ? {} : {}}
        >
          <div >
            <Routestable
              routes_arr={handleSearchChange(store_data?.routeslist)}
              setroutes_arr={setroutes_arr}
              setupd_data={setupd_data}
              setvehicle_num={setvehicle_num}
              driver_options={driver_options}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default TransportRoutes;
