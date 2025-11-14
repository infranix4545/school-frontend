import { Avatar, Card } from "components/ui";
import React from "react";
import {
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineGlobeAlt,
} from "react-icons/hi";
import { FiMapPin } from "react-icons/fi";

import { useJsApiLoader, GoogleMap, MarkerF } from "@react-google-maps/api";

import School_slider from "./school_slider";
import { BASE_URL } from "constants/api.constant";
import Content from "views/PDF/Content";

const School_profile = (props) => {
  const { touched, errors, values, board_options } = props;
  const markercenter = {
    lat: values.lat,
    lng: values.long,
  };

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyAbwv5P-iff_vVB7TpstiQ1RI1kvktza48",
  });

  if (!isLoaded) {
    return (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        Loading
      </div>
    );
  }

  const board_name = board_options?.filter((el) => {
    return el?.value == values?.board;
  })[0];
  const cover_url = `${BASE_URL}files/Schools/${values?.reg_db_name}/${values.cover_name}`;
  const logo_url = `${BASE_URL}files/Schools/${values?.reg_db_name}/${values.logo_name}?=${Date.now()}`;
 

  return (
    <div className="px-4">
      <Card
        bodyClass="m-0 p-0 pt-14 lg:pt-5 "
        className=" flex flex-col-reverse mb-0 mt-5"
        style={{
          backgroundImage: `url(${cover_url})`,
          backgroundPosition: "center",
          backgroundRepeat: "no - repeat",
          backgroundSize: "cover",
          minHeight: "20vw",

        }}
      >
        <div
          className="flex flex-col-reverse"
          style={{ position: "relative", backgroundColor: "#00000069" }}
        >
          <div style={{ top: "-20px", position: "absolute", left: "20px" }}>
            <Avatar
              size={100}
              // src={
              //   BASE_URL +
              //   "files/Schools/" +
              //   values?.reg_db_name?.replaceAll(" ", "") +
              //   "/" +
              //   values?.logo_name +
              //   "?=" +
              //   new Date()
              // }
              src={logo_url}
              icon={<HiOutlineUser />}
            />
          </div>

          <div className="py-2 " style={{ marginLeft: "140px" }}>
            <div className="">
              <h2 style={{ color: "#fff" }}>{values.name}</h2>
              <p
                style={{ color: "#fff", display: "flex", alignItems: "center" }}
              >
                <span>
                  <FiMapPin fontSize={"12px"} />
                </span>{" "}
                &nbsp;{values.address}
              </p>
            </div>
            <div className="flex justify-between flex-wrap pr-3">
              <div className="flex" style={{ color: "#fff", fontSize: "12px" }}>
                <span className="flex" style={{ alignItems: "center" }}>
                  <HiOutlinePhone />
                  &nbsp;
                  {
                    values.contact_info.filter((item) => {
                      return item.primary == true;
                    })[0].name
                  }
                </span>
                <span className=" flex mx-2" style={{ alignItems: "center" }}>
                  <HiOutlineMail />
                  &nbsp;
                  {
                    values.contact_info.filter((item) => {
                      return item.primary == true;
                    })[0].email
                  }
                </span>
                <span className="flex" style={{ alignItems: "center" }}>
                  <HiOutlineGlobeAlt />
                  &nbsp;{values.website}
                </span>
              </div>
              <div style={{ color: "#fff", fontSize: "14px" }}>
                <b>Affiliated to {board_name?.label}</b>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card bodyClass="" className=" border-0">
        <p style={{ fontSize: "20px", fontWeight: "bold" }}> ABOUT SCHOOL</p>
        <p dangerouslySetInnerHTML={{ __html: values.desc }}></p>
      </Card>
      <hr />
      <Card className=" border-0">
        <School_slider values={values} />
      </Card>
      <hr />
      <Card bodyClass="" className=" border-0">
        <p style={{ fontSize: "20px", fontWeight: "bold" }}> GET DIRECTION</p>
        <div className="mt-3">
          <GoogleMap
            center={markercenter}
            zoom={15}
            mapContainerStyle={{ width: "100%", height: "25vw" }}

          // onLoad={map => setMap(map)}
          >
            <MarkerF position={markercenter} />
          </GoogleMap>
        </div>
      </Card>
    </div>
  );
};

export default School_profile;
