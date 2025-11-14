import React, { useEffect, useState } from "react";
import { Select, Radio, Input } from "components/ui";
import { get_transports_api } from "services/SchoolService";
import { useMediaQuery } from "@mui/material";

const Profile = ({
  vehicle_num,
  setvehicle_num,
  driver_options,
  conductor_options,
  upd_data,
  settext,
  text,
}) => {
  const matches = useMediaQuery("(min-width:1220px)");
  const [transport_type, settransport_type] = useState("");
  const [vehicle_list, setvehicle_list] = useState([]);
  const [transport_staff_data, settransport_staff_data] = useState({
    driver: "",
    conductor: "",
  });
  const get_transports = (type) => {
    get_transports_api({
      transport_type: type,
    })
      .then((res) => {
        if (res.data.length > 0) {
          setvehicle_list(
            res.data.map((item) => {
              return {
                label: item.vehicle_num + " (" + item?.staff?.name + ")",
                value: item.id,
                driver:
                  driver_options.length > 0 &&
                  driver_options?.filter((el) => {
                    return el.value == item?.driver;
                  })[0]?.label,
                conductor:
                  conductor_options.length > 0 &&
                  conductor_options?.filter((el) => {
                    return el.value == item?.conductor;
                  })[0]?.label,
              };
            })
          );
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  useEffect(() => {
    if (upd_data?.id > 0) {
      get_transports(upd_data?.transport_type);
      settransport_type(parseInt(upd_data?.transport_type));
    }
  }, [upd_data.id]);
  useEffect(() => {
    if (vehicle_num > 0) {
      settransport_staff_data({
        driver: vehicle_list?.filter((el) => {
          return el.value == vehicle_num;
        })[0]?.driver,
        conductor: vehicle_list?.filter((el) => {
          return el.value == vehicle_num;
        })[0]?.conductor,
      });
    }
  }, [vehicle_num, vehicle_list]);
  return (
    <div
      style={{ backgroundColor: "#fff" }}
      className="flex items-center justify-start w-full rounded-none border-b px-4 py-1"
    >
      <div className="flex p-1 gap-2">
        {upd_data?.transport_type > 0 && (
          <Radio.Group
            className="font-semibold"
            value={upd_data?.transport_type}
          >
            <Radio value={2} disabled>
              Bus
            </Radio>
            <Radio value={1} disabled>
              Rickshaw
            </Radio>
            <Radio value={3} disabled>
              Van
            </Radio>
          </Radio.Group>
        )}
        {!(upd_data?.transport_type > 0) && (
          <Radio.Group
            className="font-semibold"
            value={upd_data?.transport_type}
            onChange={(e) => {
              settransport_type(e);
              get_transports(e);
              setvehicle_list([]);
              setvehicle_num("");
            }}
          >
            <Radio value={2}>Bus</Radio>
            <Radio value={1}>Rickshaw</Radio>
            <Radio value={3}>Van</Radio>
          </Radio.Group>
        )}
        <div>
          <Select
            size="sm"
            className=" mx-2 sm:w-full md:w-[220px] lg:w-[210px] xl:w-[240px]"
            placeholder={matches ? "Select vehicle no." : "Select"}
            options={vehicle_list}
            value={vehicle_list.filter((item) => {
              return item.value == vehicle_num;
            })}
            onChange={(e) => {
              setvehicle_num(e.value);
            }}
            isDisabled={
              upd_data?.id > 0 ? true : vehicle_list.length > 0 ? false : true
            }
          ></Select>
          {/* <div className="flex flex-1 justify-end"> */}
          {/* </div> */}
        </div>
      </div>
      <div></div>
      <div className="flex flex-1 justify-end items-end">
        <Input
          onChange={(e) => {
            // seteserch_q2(e.target.value);
            settext(e.target.value);
          }}
          placeholder="Search Here..."
          className="w-[250px] mx-2"
          size="sm"
        />
      </div>
    </div>
  );
};

export default Profile;
