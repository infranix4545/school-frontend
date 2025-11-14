import { Avatar, Card } from "components/ui";
import React, { useRef, useState } from "react";
import {
  HiOutlineUser,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineGlobeAlt,
} from "react-icons/hi";
import { FiMapPin } from "react-icons/fi";

import { useJsApiLoader, GoogleMap, MarkerF } from "@react-google-maps/api";
import { useReactToPrint } from "react-to-print";

import SchoolSlider from "./SchoolSlider";
import { BASE_URL } from "constants/api.constant";
import {
  get_m_boards_api,
  get_school_contacts_api,
  get_school_db_api,
} from "services/SchoolService";
import { useLocation, useNavigate } from "react-router-dom";
import { Loading } from "components/shared";
import { AiFillEdit, AiFillPrinter } from "react-icons/ai";
import { IoMdArrowRoundBack } from "react-icons/io";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useSelector } from "react-redux";
import Content from "views/PDF/Content";
import axios from "axios";
const School_profile = () => {
  const { user } = useSelector((state) => state?.auth);

  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data?.db_name;

  const { state } = useLocation();

  const navigate = useNavigate();
  const ref_p = useRef(null);
  const [print_flag, setprint_flag] = useState(false);
  const generatepdf = useReactToPrint({
    content: () => ref_p.current,
    documentTitle: "",
    onBeforePrint: () => {
      setprint_flag(true);
    },
    onAfterPrint: () => {
      setprint_flag(false);
    },
  });
  // console.log(values);
  // const st_data = state;

  const [st_data, setst_data] = useState({});

  const [isDataFetched, setIsDataFetched] = useState(false); // Tracks if data is fetched

  // console.log("isDataFetched", isDataFetched);

  const getSchoolDetails = async (data) => {
    try {
      const response = await axios.post(BASE_URL + "/get-school-details", data);
      console.log("Response:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching school details:", error);
      throw error;
    }
  };
  const get_school_json = () => {
    // If data is already fetched, do nothing

    if (isDataFetched) return;

    let param = {};

    if (state != null) {
      // Handle case where state is not null

      if (!(st_data?.id > 0)) {

        const data = localStorage.getItem("school_details");
        const parseData = JSON.parse(data)
        if (parseData?.id) {
          return
        }
        setst_data(state); // Use state directly
        param = {
          m_id: state?.id,
          reg_db_name: state?.db_name,
          contact: true,
        };
        console.log("param", param);

        get_school_db_api(param)
          .then((res) => {
            // const schoolData = res?.data?.result[0];
            // const contact_info = res?.data?.contacts;
            // setst_data(schoolData); // Update data
            // const resp_data = {
            //   ...schoolData,
            //   db_name: db_name === "admin" ? state?.db_name : db_name,
            //   contact_info: contact_info,
            // };

            // setvalues(resp_data);
            // setIsDataFetched(true); // Mark as fetched
            setIsDataFetched(true); // Mark as fetched
            const schoolData = res?.data?.result?.[0];
            const contact_info = res?.data?.contacts;

            setst_data(schoolData); // Update data
            const resp_data = {
              ...schoolData,
              db_name: db_name === "admin" ? state?.db_name : db_name,
              contact_info: contact_info,
            };

            setvalues(resp_data);

            const board_data = res.data.m_boards?.map((el) => {
              return {
                label: el.board_name,
                value: el.id,
              };
            });
            setboard_options(board_data);
            // localStorage.setItem("school_details", resp_data)
            localStorage.setItem("school_details", JSON.stringify(resp_data))

          })
          .catch((err) => {
            console.log(err);
          });
      }
    } else {
      // Handle case where state is null


      const data = localStorage.getItem("school_details");
      const parseData = JSON.parse(data)

      if (parseData?.id) {
        setIsDataFetched(true); // Mark as fetched
        return
      }

      param = {
        m_id: parsed_user_data?.id,
        contact: true,
        session_data: parsed_user_data
      };

      setIsDataFetched(true); // Mark as fetched

      getSchoolDetails(param)
        .then((res) => {
          setIsDataFetched(true); // Mark as fetched
          const schoolData = res?.data?.result?.[0];
          const contact_info = res?.data?.contacts;

          setst_data(schoolData); // Update data
          const resp_data = {
            ...schoolData,
            db_name: db_name === "admin" ? state?.db_name : db_name,
            contact_info: contact_info,
          };
          setvalues(resp_data);
          const board_data = res.data.m_boards?.map((el) => {
            return {
              label: el.board_name,
              value: el.id,
            };
          });
          setboard_options(board_data);
          localStorage.setItem("school_details", JSON.stringify(resp_data))
          // // Get existing data from localStorage
          const existingData = JSON.parse(localStorage.getItem("keys")) || [];
          const store_data = {
            ...existingData,
            sd: schoolData,
            sc: contact_info
          }
          console.log(st);
          
          // Save back to localStorage
        //   localStorage.setItem("keys", JSON.stringify(store_data));


          // get_school_contacts(schoolData); // Fetch contacts
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  // Fetc
  const [isFetched, setisFetched] = useState(false);
  const data = localStorage.getItem("school_details");
  const parseData = JSON.parse(data)
  const [values, setvalues] = useState(parseData?.id ? parseData : "");
  const [board_options, setboard_options] = useState([]);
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

  const board_name =
    board_options?.length > 0 &&
    board_options?.filter((el) => {
      return el.value === values.board;
    })[0];
  get_school_json();

  // get_boards();
  // get_school_contacts();

  const create_pdf = () => {
    setprint_flag(true);
    setTimeout(() => {
      generatepdf();
    }, 50);
  };
  const cover_url = `${BASE_URL}files/Schools/${db_name === "admin" ? state?.db_name : db_name
    }/${values.cover_name}`;

  const logo_url = `${BASE_URL}files/Schools/${db_name === "admin" ? state?.db_name : db_name
    }/${values.logo_name}?=${Date.now()}`;
  // Extract the primary phone number
  const primaryPhone =
    values.contact_info &&
    values.contact_info.length > 0 &&
    values.contact_info.find((item) => item.primary)?.phone;
  const tt = db_name === "admin" ? state?.db_name : db_name



  return (
    <>
      {!(values?.id > 0) && <Loading loading={true} />}
      {values?.id > 0 && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",

              padding: "4px 8px 0px 8px",
              fontWeight: "600",
            }}
          >
            <div className="ml-1">
              {db_name === "admin" && (
                <IoMdArrowRoundBack
                  style={{ cursor: "pointer" }}
                  size={24}
                  onClick={() => {
                    navigate("/school-list");
                  }}
                />
              )}
            </div>
            <div className="flex items-center">
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: "600",
                  width: "60px",
                }}
                className="cursor-pointer hover:underline"
                onClick={() => {
                  navigate("/school-registration", {
                    state: {
                      db_name:
                        parsed_user_data?.db_name === "admin"
                          ? state?.db_name
                          : values?.db_name,
                      m_id:
                        parsed_user_data?.db_name === "admin"
                          ? state?.id
                          : values?.m_school_id,
                      board: board_name,
                    },
                  });
                }}
              >
                Edit &nbsp;
                <AiFillEdit />
              </p>

              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontWeight: "600",
                  width: "60px",
                }}
                className="cursor-pointer hover:underline"
                onClick={() => {
                  // setedit_flag(true)
                  setTimeout(() => {
                    create_pdf();
                  }, 200);
                }}
              >
                Print &nbsp;
                <AiFillPrinter />
              </p>
            </div>
          </div>
          <div className="px-4" ref={ref_p}>
            <Content>
              <Card
                bodyClass="m-0 p-0 pt-14 lg:pt-5 "
                className=" flex flex-col-reverse mb-0 mt-1"
                style={{
                  backgroundImage: `url(${cover_url})`,
                  backgroundPosition: "center",
                  backgroundRepeat: "no - repeat",
                  backgroundSize: "cover",
                  minHeight: "20vw",
                }}
              >
                <div
                  style={{ position: "relative", backgroundColor: "#00000069" }}
                >
                  <div
                    style={{ top: "-20px", position: "absolute", left: "20px" }}
                  >
                    <Avatar
                      size={100}
                      className="bg-white"
                      src={logo_url}
                      icon={<HiOutlineUser />}
                    />
                  </div>
                  <div className="py-2 " style={{ marginLeft: "140px" }}>
                    <div className="">
                      <h2 style={{ color: "#fff" }}>{values.name}</h2>
                      <p
                        style={{
                          color: "#fff",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <span>
                          <FiMapPin fontSize={"12px"} />
                        </span>{" "}
                        &nbsp;{values.address}
                      </p>
                    </div>
                    <div className="flex justify-between flex-wrap pr-3">
                      <div
                        className="flex"
                        style={{ color: "#fff", fontSize: "12px" }}
                      >
                        <span className="flex" style={{ alignItems: "center" }}>
                          <HiOutlinePhone />
                          &nbsp;
                          <a href={primaryPhone ? `tel:+${primaryPhone}` : "#"}>
                            {primaryPhone
                              ? primaryPhone
                              : "No primary contact available"}
                          </a>
                        </span>
                        <span
                          className=" flex mx-2"
                          style={{ alignItems: "center" }}
                        >
                          <HiOutlineMail />
                          &nbsp;
                          <a
                            href={`mailto:${values.contact_info &&
                              values.contact_info.length > 0 &&
                              values.contact_info.filter((item) => {
                                return item.primary === true;
                              })[0].email
                              }`}
                          >
                            {values.contact_info &&
                              values.contact_info.length > 0 &&
                              values.contact_info.filter((item) => {
                                return item.primary === true;
                              })[0].email}
                          </a>
                        </span>

                        <span className="flex" style={{ alignItems: "center" }}>
                          <HiOutlineGlobeAlt />
                          &nbsp;
                          <a
                            href={`https://${values.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {values.website}
                          </a>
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
                <p style={{ fontSize: "20px", fontWeight: "bold" }}>
                  {" "}
                  ABOUT SCHOOL
                </p>
                <p dangerouslySetInnerHTML={{ __html: values.desc }}></p>
              </Card>
              <hr />
              <Card className="border-0">
                <SchoolSlider
                  img_width={"170px"}
                  img_height={"170px"}
                  box_width={"250px"}
                  values={values}
                  reg_db_name={tt}
                />
              </Card>
              <hr />
              <Card bodyClass="" className=" border-0">
                <p style={{ fontSize: "20px", fontWeight: "bold" }}>
                  {" "}
                  GET DIRECTION
                </p>
                <div className="mt-3">
                  <GoogleMap
                    center={markercenter}
                    zoom={15}
                    mapContainerStyle={{ width: "100%", height: "25vw" }}
                  >
                    <MarkerF position={markercenter} />
                  </GoogleMap>
                </div>
              </Card>
            </Content>
          </div>
          {print_flag && (
            <div style={{ visibility: "hidden" }} className="w-full">
              <div className="px-4" ref={ref_p}>
                <Content>
                  <Card
                    bodyClass="m-0 p-0 pt-14 lg:pt-5 "
                    className=" flex flex-col-reverse mb-0 mt-1"
                    style={{
                      backgroundImage: `url(` + cover_url + `)`,
                      backgroundPosition: "center",
                      backgroundRepeat: "no - repeat",
                      backgroundSize: "cover",
                      minHeight: "18vw",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        backgroundColor: "#00000069",
                      }}
                    >
                      <div
                        style={{
                          top: "-20px",
                          position: "absolute",
                          left: "20px",
                        }}
                      >
                        <Avatar
                          size={70}
                          className="bg-white"
                          src={logo_url}
                          icon={<HiOutlineUser />}
                        />
                      </div>

                      <div
                        style={{
                          marginLeft: "140px",
                          padding: "0px 0px 3px 0px",
                        }}
                      >
                        <div style={{ lineHeight: "6px" }}>
                          {<h4 style={{ color: "#fff" }}>{values.name}</h4>}
                          <p
                            style={{
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            <span>
                              <FiMapPin fontSize={"12px"} />
                            </span>{" "}
                            &nbsp;{values.address}
                          </p>
                        </div>
                        <div className="flex justify-between flex-wrap pr-3">
                          <div
                            className="flex"
                            style={{ color: "#fff", fontSize: "12px" }}
                          >
                            <span
                              className="flex"
                              style={{ alignItems: "center" }}
                            >
                              <HiOutlinePhone />
                              &nbsp;
                              {values.contact_info &&
                                values.contact_info.length > 0 &&
                                values.contact_info.filter((item) => {
                                  return item.primary === true;
                                })[0].name}
                            </span>
                            <span
                              className=" flex mx-2"
                              style={{ alignItems: "center" }}
                            >
                              <HiOutlineMail />
                              &nbsp;
                              {values.contact_info &&
                                values.contact_info.length > 0 &&
                                values.contact_info.filter((item) => {
                                  return item.primary === true;
                                })[0].email}
                            </span>
                            <span
                              className="flex"
                              style={{ alignItems: "center" }}
                            >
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
                    <p style={{ fontSize: "16px", fontWeight: "bold" }}>
                      {" "}
                      ABOUT SCHOOL
                    </p>
                    <p
                      style={{ fontSize: "13px" }}
                      dangerouslySetInnerHTML={{ __html: values.desc }}
                    ></p>
                  </Card>
                  <hr />
                  <Card className=" border-0 w-full">
                    <SchoolSlider
                      img_width={"130px"}
                      img_height={"130px"}
                      box_width={"200px"}
                      values={values}
                      reg_db_name={tt}
                    />
                  </Card>
                  <hr />
                  {!print_flag && (
                    <Card bodyClass="" className=" border-0">
                      <p style={{ fontSize: "20px", fontWeight: "bold" }}>
                        {" "}
                        GET DIRECTION
                      </p>
                      <div className="mt-3">
                        <GoogleMap
                          center={markercenter}
                          zoom={15}
                          mapContainerStyle={{ width: "100%", height: "25vw" }}
                        >
                          <MarkerF position={markercenter} />
                        </GoogleMap>
                      </div>
                    </Card>
                  )}
                </Content>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default School_profile;
