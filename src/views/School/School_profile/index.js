// import { Avatar, Card } from "components/ui";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   HiOutlineUser,
//   HiOutlinePhone,
//   HiOutlineMail,
//   HiOutlineGlobeAlt,
// } from "react-icons/hi";
// import { FiMapPin } from "react-icons/fi";
// import { useJsApiLoader, GoogleMap, MarkerF } from "@react-google-maps/api";
// import { useReactToPrint } from "react-to-print";
// import SchoolSlider from "./SchoolSlider";
// import { BASE_URL } from "constants/api.constant";

// import { useLocation, useNavigate } from "react-router-dom";
// import { Loading } from "components/shared";
// import { AiFillEdit, AiFillPrinter } from "react-icons/ai";
// import { IoMdArrowRoundBack } from "react-icons/io";
// import CryptoJS from "crypto-js";
// import { EDIT, PDF, SCHOOL_DATA_ENCRYPTION_KEY, check_permission, getKeyData, getPermissionsByPath } from "constants/app.constant";
// import { useSelector } from "react-redux";
// import Content from "views/PDF/Content";
// const School_profile = () => {
//   const { user, profile_data } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const db_name = parsed_user_data?.db_name;
//   const { state } = useLocation();
//   const navigate = useNavigate();
//   const ref_p = useRef(null);
//   const [print_flag, setprint_flag] = useState(false);
//   const generatepdf = useReactToPrint({
//     content: () => ref_p.current,
//     documentTitle: "",
//     onBeforePrint: () => {
//       setprint_flag(true);
//     },
//     onAfterPrint: () => {
//       setprint_flag(false);
//     },
//   });
//   const [st_data, setst_data] = useState({});
//   const [isDataFetched, setIsDataFetched] = useState(false); // Tracks if data is fetched
//   const { pathname } = useLocation();


//   const permissions = getPermissionsByPath(pathname) || {};



//   const [isFetched, setisFetched] = useState(false);
//   // const data = localStorage.getItem("keys");
//   // const decryptedData = data
//   //   ? CryptoJS.AES.decrypt(data, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//   //       CryptoJS.enc.Utf8
//   //     )
//   //   : {};
//   // const parsedData = !decryptedData ? {} : JSON.parse(decryptedData);
//   const [values, setvalues] = useState("");
//   const [board_options, setboard_options] = useState([]);
//   const markercenter = {
//     lat: values?.sd?.lat,
//     lng: values?.sd?.long,
//   };



//   useEffect(() => {
//     const data = localStorage.getItem("keys");
//     if (!data) {
//       // get_school_json();
//     } else {
//       const values_data = getKeyData();
//       setvalues(values_data);

//     }
//   }, [localStorage.getItem("keys")]);
//   const board_name =
//     board_options?.length > 0 &&
//     board_options?.filter((el) => {
//       return el.value === values?.sd?.board;
//     })[0];
//   const cover_url = `${BASE_URL}files/Schools/${db_name === "admin" ? values?.sd?.db_name : db_name
//     }/${values?.sd?.cover_name}`;


//   const logo_url = `${BASE_URL}files/Schools/${db_name === "admin" ? values?.sd?.db_name : db_name
//     }/${values?.sd?.logo_name}`;
//   // Extract the primary phone number
//   const primaryPhone =
//     values?.sc &&
//     values?.sc.length > 0 &&
//     values?.sc.find((item) => item.primary)?.phone;

//   const tt = db_name === "admin" ? values?.sd?.db_name : db_name;
//   const create_pdf = () => {
//     setprint_flag(true);
//     setTimeout(() => {
//       generatepdf();
//     }, 50);
//   };
//   const { isLoaded } = useJsApiLoader({
//     googleMapsApiKey: "AIzaSyAbwv5P-iff_vVB7TpstiQ1RI1kvktza48",
//   });

//   if (!isLoaded) {
//     return (
//       <div
//         style={{
//           height: "100%",
//           width: "100%",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           fontSize: "22px",
//           fontWeight: "bold",
//         }}
//       >
//         Loading
//       </div>
//     );
//   }

//   // console.log(values);

//   return (
//     <>
//       {!(values?.sd?.id > 0) && <Loading loading={true} />}
//       {values?.sd?.id > 0 && (
//         <>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "space-between",

//               padding: "4px 8px 0px 8px",
//               fontWeight: "600",
//             }}
//           >
//             <div className="ml-1">
//               {db_name === "admin" && (
//                 <IoMdArrowRoundBack
//                   style={{ cursor: "pointer" }}
//                   size={24}
//                   onClick={() => {
//                     navigate("/school-list");
//                   }}
//                 />
//               )}
//             </div>
//             <div className="flex items-center">
//               {check_permission(permissions, EDIT) && <p
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   fontWeight: "600",
//                   width: "60px",
//                 }}
//                 className="cursor-pointer hover:underline"
//                 onClick={() => {
//                   navigate("/school-registration", {
//                     state: {
//                       db_name:
//                         parsed_user_data?.db_name === "admin"
//                           ? state?.db_name
//                           : values?.sd?.db_name,
//                       m_id:
//                         parsed_user_data?.db_name === "admin"
//                           ? state?.id
//                           : values?.sd?.m_school_id,
//                       board: board_name,
//                     },
//                   });
//                 }}
//               >
//                 Edit &nbsp;
//                 <AiFillEdit />
//               </p>}
//               {check_permission(permissions, PDF) && <p
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   fontWeight: "600",
//                   width: "60px",
//                 }}
//                 className="cursor-pointer hover:underline"
//                 onClick={() => {
//                   setTimeout(() => {
//                     create_pdf();
//                   }, 200);
//                 }}
//               >
//                 Print &nbsp;
//                 <AiFillPrinter />
//               </p>}
//             </div>
//           </div>
//           <div className="px-4" ref={ref_p}>
//             <Content>
//               <Card
//                 bodyClass="m-0 p-0 pt-14 lg:pt-5 "
//                 className=" flex flex-col-reverse mb-0 mt-1"
//                 style={{
//                   backgroundImage: `url(${cover_url})`,
//                   backgroundPosition: "center",
//                   backgroundRepeat: "no - repeat",
//                   backgroundSize: "cover",
//                   minHeight: "20vw",
//                 }}
//               >
//                 <div
//                   style={{ position: "relative", backgroundColor: "#00000069" }}
//                 >
//                   <div
//                     style={{ top: "-20px", position: "absolute", left: "20px" }}
//                   >
//                     <Avatar
//                       size={100}
//                       className="bg-white"
//                       src={logo_url}
//                       icon={<HiOutlineUser />}
//                     />
//                   </div>
//                   <div className="py-2 " style={{ marginLeft: "140px" }}>
//                     <div className="">
//                       <h2 style={{ color: "#fff" }}>{values?.sd?.name}</h2>
//                       <p
//                         style={{
//                           color: "#fff",
//                           display: "flex",
//                           alignItems: "center",
//                         }}
//                       >
//                         <span>
//                           <FiMapPin fontSize={"12px"} />
//                         </span>{" "}
//                         &nbsp;{values?.sd?.address}
//                       </p>
//                     </div>
//                     <div className="flex justify-between flex-wrap pr-3">
//                       <div
//                         className="flex"
//                         style={{ color: "#fff", fontSize: "12px" }}
//                       >
//                         <span className="flex" style={{ alignItems: "center" }}>
//                           <HiOutlinePhone />
//                           &nbsp;
//                           <a href={primaryPhone ? `tel:+${primaryPhone}` : "#"}>
//                             {primaryPhone
//                               ? primaryPhone
//                               : "No primary contact available"}
//                           </a>
//                         </span>
//                         <span
//                           className=" flex mx-2"
//                           style={{ alignItems: "center" }}
//                         >
//                           <HiOutlineMail />
//                           &nbsp;
//                           <a
//                             href={`mailto:${values?.sc &&
//                               values?.sc.length > 0 &&
//                               values?.sc.filter((item) => {
//                                 return item.primary === true;
//                               })[0].email
//                               }`}
//                           >
//                             {values?.sc &&
//                               values?.sc.length > 0 &&
//                               values?.sc.filter((item) => {
//                                 return item.primary === true;
//                               })[0].email}
//                           </a>
//                         </span>

//                         <span className="flex" style={{ alignItems: "center" }}>
//                           <HiOutlineGlobeAlt />
//                           &nbsp;
//                           <a
//                             href={`https://${values?.sd?.website}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             {values?.sd?.website}
//                           </a>
//                         </span>
//                       </div>
//                       <div style={{ color: "#fff", fontSize: "14px" }}>
//                         <b>Affiliated to {values?.sd?.boardname}</b>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </Card>
//               <Card bodyClass="" className=" border-0">
//                 <p style={{ fontSize: "20px", fontWeight: "bold" }}>
//                   {" "}
//                   ABOUT SCHOOL
//                 </p>
//                 <p dangerouslySetInnerHTML={{ __html: values?.sd?.desc }}></p>
//               </Card>
//               <hr />
//               <Card className="border-0">
//                 <SchoolSlider
//                   img_width={"170px"}
//                   img_height={"170px"}
//                   box_width={"250px"}
//                   values={values}
//                   reg_db_name={tt}
//                 />
//               </Card>
//               <hr />
//               <Card bodyClass="" className=" border-0">
//                 <p style={{ fontSize: "20px", fontWeight: "bold" }}>
//                   {" "}
//                   GET DIRECTION
//                 </p>
//                 <div className="mt-3">
//                   <GoogleMap
//                     center={markercenter}
//                     zoom={15}
//                     mapContainerStyle={{ width: "100%", height: "25vw" }}
//                   >
//                     <MarkerF position={markercenter} />
//                   </GoogleMap>
//                 </div>
//               </Card>
//             </Content>
//           </div>
//           {print_flag && (
//             <div style={{ visibility: "hidden" }} className="w-full">
//               <div className="px-4" ref={ref_p}>
//                 <Content>
//                   <Card
//                     bodyClass="m-0 p-0 pt-14 lg:pt-5 "
//                     className=" flex flex-col-reverse mb-0 mt-1"
//                     style={{
//                       backgroundImage: `url(${cover_url})`,
//                       backgroundPosition: "center",
//                       backgroundRepeat: "no - repeat",
//                       backgroundSize: "cover",
//                       minHeight: "18vw",
//                     }}
//                   >
//                     <div
//                       style={{
//                         position: "relative",
//                         backgroundColor: "#00000069",
//                       }}
//                     >
//                       <div
//                         style={{
//                           top: "-20px",
//                           position: "absolute",
//                           left: "20px",
//                         }}
//                       >
//                         <Avatar
//                           size={70}
//                           className="bg-white"
//                           src={logo_url}
//                           icon={<HiOutlineUser />}
//                         />
//                       </div>

//                       <div
//                         style={{
//                           marginLeft: "140px",
//                           padding: "0px 0px 3px 0px",
//                         }}
//                       >
//                         <div style={{ lineHeight: "6px" }}>
//                           {
//                             <h4 style={{ color: "#fff" }}>
//                               {values?.sd?.name}
//                             </h4>
//                           }
//                           <p
//                             style={{
//                               color: "#fff",
//                               display: "flex",
//                               alignItems: "center",
//                             }}
//                           >
//                             <span>
//                               <FiMapPin fontSize={"12px"} />
//                             </span>{" "}
//                             &nbsp;{values?.sd?.nameaddress}
//                           </p>
//                         </div>
//                         {/* <div className="flex justify-between flex-wrap pr-3">
//                           <div
//                             className="flex"
//                             style={{ color: "#fff", fontSize: "12px" }}
//                           >
//                             <span
//                               className="flex"
//                               style={{ alignItems: "center" }}
//                             >
//                               <HiOutlinePhone />
//                               &nbsp;
//                               {values?.sc &&
//                                 values?.sc.length > 0 &&
//                                 values?.sc.filter((item) => {
//                                   return item?.primary === true;
//                                 })?.[0]?.name}
//                             </span>
//                             <span
//                               className=" flex mx-2"
//                               style={{ alignItems: "center" }}
//                             >
//                               <HiOutlineMail />
//                               &nbsp;
//                               {values?.sc &&
//                                 values?.sc.length > 0 &&
//                                 values?.sc.filter((item) => {
//                                   return item?.primary === true;
//                                 })?.[0]?.email}
//                             </span>
//                             <span
//                               className="flex"
//                               style={{ alignItems: "center" }}
//                             >
//                               <HiOutlineGlobeAlt />
//                               &nbsp;{values?.sd}
//                             </span>
//                           </div>
//                           <div style={{ color: "#fff", fontSize: "14px" }}>
//                             <b>Affiliated to {values?.sd?.boardname}</b>
//                           </div>
//                         </div> */}
//                       </div>
//                     </div>
//                   </Card>

//                   <Card bodyClass="" className=" border-0">
//                     <p style={{ fontSize: "16px", fontWeight: "bold" }}>
//                       {" "}
//                       ABOUT SCHOOL
//                     </p>

//                     <p style={{ fontSize: "13px" }} dangerouslySetInnerHTML={{ __html: values?.sd?.desc }}></p>

//                   </Card>
//                   <hr />
//                   <Card className=" border-0 w-full">
//                     <SchoolSlider
//                       img_width={"130px"}
//                       img_height={"130px"}
//                       box_width={"200px"}
//                       values={values}
//                       reg_db_name={tt}
//                     />
//                   </Card>
//                   <hr />
//                   {!print_flag && (
//                     <Card bodyClass="" className=" border-0">
//                       <p style={{ fontSize: "20px", fontWeight: "bold" }}>
//                         {" "}
//                         GET DIRECTION
//                       </p>
//                       <div className="mt-3">
//                         <GoogleMap
//                           center={markercenter}
//                           zoom={15}
//                           mapContainerStyle={{ width: "100%", height: "25vw" }}
//                         >
//                           <MarkerF position={markercenter} />
//                         </GoogleMap>
//                       </div>
//                     </Card>
//                   )}
//                 </Content>
//               </div>
//             </div>
//           )}
//         </>
//       )}
//     </>
//   );
// };

// export default School_profile;



import { Avatar, Card } from "components/ui";
import React, { useEffect, useRef, useState } from "react";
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

import { useLocation, useNavigate } from "react-router-dom";
import { Loading } from "components/shared";
import { AiFillEdit, AiFillPrinter } from "react-icons/ai";
import { IoMdArrowRoundBack } from "react-icons/io";
import CryptoJS from "crypto-js";
import {
  EDIT,
  PDF,
  SCHOOL_DATA_ENCRYPTION_KEY,
  check_permission,
  getKeyData,
  getPermissionsByPath,
} from "constants/app.constant";
import { useSelector } from "react-redux";
import Content from "views/PDF/Content";
const School_profile = () => {
  const { user, profile_data } = useSelector((state) => state?.auth);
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
  const [st_data, setst_data] = useState({});
  const [isDataFetched, setIsDataFetched] = useState(false); // Tracks if data is fetched
  const { pathname } = useLocation();

  const permissions = getPermissionsByPath(pathname) || {};

  const [isFetched, setisFetched] = useState(false);
  // const data = localStorage.getItem("keys");
  // const decryptedData = data
  //   ? CryptoJS.AES.decrypt(data, SCHOOL_DATA_ENCRYPTION_KEY).toString(
  //       CryptoJS.enc.Utf8
  //     )
  //   : {};
  // const parsedData = !decryptedData ? {} : JSON.parse(decryptedData);
  const [values, setvalues] = useState("");
  const [board_options, setboard_options] = useState([]);
  const markercenter = {
    lat: values?.sd?.lat,
    lng: values?.sd?.long,
  };

  useEffect(() => {
    const data = localStorage.getItem("keys");
    if (!data) {
      // get_school_json();
    } else {
      const values_data = getKeyData();
      setvalues(values_data);
    }
  }, [localStorage.getItem("keys")]);
  const board_name =
    board_options?.length > 0 &&
    board_options?.filter((el) => {
      return el.value === values?.sd?.board;
    })[0];
  const cover_url = `${BASE_URL}files/Schools/${
    db_name === "admin" ? values?.sd?.db_name : db_name
  }/${values?.sd?.cover_name}`;

  const logo_url = `${BASE_URL}files/Schools/${
    db_name === "admin" ? values?.sd?.db_name : db_name
  }/${values?.sd?.logo_name}`;
  // Extract the primary phone number
  const primaryPhone =
    values?.sc &&
    values?.sc.length > 0 &&
    values?.sc.find((item) => item.primary)?.phone;

  const tt = db_name === "admin" ? values?.sd?.db_name : db_name;
  const create_pdf = () => {
    setprint_flag(true);
    setTimeout(() => {
      generatepdf();
    }, 50);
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

  // console.log(values);

  return (
    <>
      {!(values?.sd?.id > 0) && <Loading loading={true} />}
      {values?.sd?.id > 0 && (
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
              {check_permission(permissions, EDIT) && (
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
                            : values?.sd?.db_name,
                        m_id:
                          parsed_user_data?.db_name === "admin"
                            ? state?.id
                            : values?.sd?.m_school_id,
                        board: board_name,
                      },
                    });
                  }}
                >
                  Edit &nbsp;
                  <AiFillEdit />
                </p>
              )}
              {check_permission(permissions, PDF) && (
                <p
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "600",
                    width: "60px",
                  }}
                  className="cursor-pointer hover:underline"
                  onClick={() => {
                    setTimeout(() => {
                      create_pdf();
                    }, 200);
                  }}
                >
                  Print &nbsp;
                  <AiFillPrinter />
                </p>
              )}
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
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    backgroundColor: "#00000069",
                  }}
                  className="py-2 px-4"
                >
                  {/* <div
                    style={
                      {
                        // bottom: "4px",
                        // position: "absolute",
                        // left: "20px",
                      }
                    }
                  > */}
                  <Avatar
                    size={80}
                    className="bg-white"
                    src={logo_url}
                    icon={<HiOutlineUser />}
                  />
                  {/* </div> */}
                  <div className="flex-1">
                    <div className="">
                      <h2 style={{ color: "#fff" }}>{values?.sd?.name}</h2>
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
                        &nbsp;{values?.sd?.address}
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
                            href={`mailto:${
                              values?.sc &&
                              values?.sc.length > 0 &&
                              values?.sc.filter((item) => {
                                return item?.primary === true;
                              })[0]?.email || 'school@gmail.com'
                            }`}
                          >
                            {values?.sc &&
                              values?.sc.length > 0 &&
                              values?.sc.filter((item) => {
                                return item?.primary === true;
                              })[0]?.email || "school@gmail.com"}
                          </a>
                        </span>

                        <span className="flex" style={{ alignItems: "center" }}>
                          <HiOutlineGlobeAlt />
                          &nbsp;
                          <a
                            href={`https://${values?.sd?.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {values?.sd?.website}
                          </a>
                        </span>
                      </div>
                      <div style={{ color: "#fff", fontSize: "14px" }}>
                        <b>Affiliated to {values?.sd?.boardname}</b>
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
                <p dangerouslySetInnerHTML={{ __html: values?.sd?.desc }}></p>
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
                      backgroundImage: `url(${cover_url})`,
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
                          {
                            <h4 style={{ color: "#fff" }}>
                              {values?.sd?.name}
                            </h4>
                          }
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
                            &nbsp;{values?.sd?.nameaddress}
                          </p>
                        </div>
                        {/* <div className="flex justify-between flex-wrap pr-3">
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
                              {values?.sc &&
                                values?.sc.length > 0 &&
                                values?.sc.filter((item) => {
                                  return item?.primary === true;
                                })?.[0]?.name}
                            </span>
                            <span
                              className=" flex mx-2"
                              style={{ alignItems: "center" }}
                            >
                              <HiOutlineMail />
                              &nbsp;
                              {values?.sc &&
                                values?.sc.length > 0 &&
                                values?.sc.filter((item) => {
                                  return item?.primary === true;
                                })?.[0]?.email}
                            </span>
                            <span
                              className="flex"
                              style={{ alignItems: "center" }}
                            >
                              <HiOutlineGlobeAlt />
                              &nbsp;{values?.sd}
                            </span>
                          </div>
                          <div style={{ color: "#fff", fontSize: "14px" }}>
                            <b>Affiliated to {values?.sd?.boardname}</b>
                          </div>
                        </div> */}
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
                      dangerouslySetInnerHTML={{ __html: values?.sd?.desc }}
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
