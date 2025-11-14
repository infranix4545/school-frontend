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

// import SchoolSlider from "./SchoolSlider"
// import { BASE_URL } from "constants/api.constant";
// import {
//   get_m_boards_api,
//   get_school_contacts_api,
//   get_school_db_api,
// } from "services/SchoolService";
// import { useLocation, useNavigate } from "react-router-dom";
// import { Loading } from "components/shared";
// import { AiFillEdit, AiFillPrinter } from "react-icons/ai";
// import {

//   IoMdArrowRoundBack,
// } from "react-icons/io";
// import CryptoJS from "crypto-js";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import { useSelector } from "react-redux";
// import Content from "views/PDF/Content";

// const School_profile = () => {
//   const { user } = useSelector((state) => state?.auth);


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
//   const [st_data, setst_data] = useState({});
//   const [values, setvalues] = useState("");
//   const [board_options, setboard_options] = useState([]);
//   const [isContactsFetched, setIsContactsFetched] = useState(false);
//   const [isDetailsFetched, setIsDetailsFetched] = useState(false);

//   const generatepdf = useReactToPrint({
//     content: () => ref_p.current,
//     documentTitle: "",
//     onBeforePrint: () => setprint_flag(true),
//     onAfterPrint: () => setprint_flag(false),
//   });

//   const markercenter = {
//     lat: values.lat,
//     lng: values.long,
//   };

//   const { isLoaded } = useJsApiLoader({
//     googleMapsApiKey: "AIzaSyAbwv5P-iff_vVB7TpstiQ1RI1kvktza48",
//   });

//   // if (!isLoaded) {
//   //   return (
//   //     <div
//   //       style={{
//   //         height: "100%",
//   //         width: "100%",
//   //         display: "flex",
//   //         justifyContent: "center",
//   //         alignItems: "center",
//   //         fontSize: "22px",
//   //         fontWeight: "bold",
//   //       }}
//   //     >
//   //       Loading
//   //     </div>
//   //   );
//   // }

//   const get_school_json = () => {
//     if (!isDetailsFetched && !(st_data?.id > 0)) {
//       if (state) {
//         setst_data(state);
//         const param = {
//           m_id: state?.id,
//           reg_db_name: state?.db_name,
//         };

//         get_school_db_api(param)
//           .then((res) => {
//             setst_data(res?.data?.result[0]);
//             setIsDetailsFetched(true);
//           })
//           .catch((err) => console.log(err));
//       } else {
//         const param = {
//           m_id: parsed_user_data?.id,
//         };
//         get_school_db_api(param)
//           .then((res) => {
//             setst_data(res?.data?.result[0]);
//             setIsDetailsFetched(true);
//           })
//           .catch((err) => console.log(err));
//       }
//     }
//   };

//   const get_school_contacts = () => {
//     if (!isContactsFetched && !(values?.id > 0)) {
//       get_school_contacts_api({
//         db_name: db_name === "admin" ? state?.db_name : db_name,
//       })
//         .then((res) => {
//           const resp_data = {
//             ...st_data,
//             db_name: db_name === "admin" ? state?.db_name : db_name,
//             contact_info: res.data,
//           };
//           setvalues(resp_data);
//           setIsContactsFetched(true);
//         })
//         .catch((err) => console.log(err));
//     }
//   };

//   const get_boards = () => {
//     if (!(board_options.length > 0)) {
//       get_m_boards_api()
//         .then((res) => {
//           const resp_data = res.data.map((el) => ({
//             label: el.board_name,
//             value: el.id,
//           }));
//           setboard_options(resp_data);
//         })
//         .catch((err) => console.log(err));
//     }
//   };

//   const board_name =
//     board_options.length > 0 &&
//     board_options.find((el) => el.value === values.board);

//   useEffect(() => {
//     get_school_json();
//     get_school_contacts();
//     get_boards();
//   }, []); // Empty dependency array ensures these are only called once

//   const create_pdf = () => {
//     setprint_flag(true);
//     setTimeout(() => generatepdf(), 50);
//   };

//   const cover_url = `${BASE_URL}files/Schools/${db_name === "admin" ? state?.db_name : db_name
//     }/${values.cover_name}`;
//   const logo_url = `${BASE_URL}files/Schools/${db_name === "admin" ? state?.db_name : db_name
//     }/${values.logo_name}`;
//   const primaryPhone =
//     values.contact_info &&
//     values.contact_info.length > 0 &&
//     values.contact_info.find((item) => item.primary)?.phone;


//   return (
//     <>
//       {/* {!(values?.id > 0 ) && <Loading loading={true} />} */}
//       {values?.id > 0 || values?.contact_info && (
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
//               <p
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
//                           : values?.db_name,
//                       m_id:
//                         parsed_user_data?.db_name === "admin"
//                           ? state?.id
//                           : values?.m_school_id,
//                     },
//                   });
//                 }}
//               >
//                 Edit &nbsp;
//                 <AiFillEdit />
//               </p>

//               <p
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   fontWeight: "600",
//                   width: "60px",
//                 }}
//                 className="cursor-pointer hover:underline"
//                 onClick={() => {
//                   // setedit_flag(true)
//                   setTimeout(() => {
//                     create_pdf();
//                   }, 200);
//                 }}
//               >
//                 Print &nbsp;
//                 <AiFillPrinter />
//               </p>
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
//                   minHeight: "18vw",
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
//                       {<h2 style={{ color: "#fff" }}>{values.name}</h2>}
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
//                         &nbsp;{values.address}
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
//                             href={`mailto:${values.contact_info &&
//                               values.contact_info.length > 0 &&
//                               values.contact_info.filter((item) => {
//                                 return item.primary === true;
//                               })[0].email
//                               }`}
//                           >
//                             {values.contact_info &&
//                               values.contact_info.length > 0 &&
//                               values.contact_info.filter((item) => {
//                                 return item.primary === true;
//                               })[0].email}
//                           </a>
//                         </span>

//                         <span className="flex" style={{ alignItems: "center" }}>
//                           <HiOutlineGlobeAlt />
//                           &nbsp;
//                           <a
//                             href={`https://${values.website}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                           >
//                             {values.website}
//                           </a>
//                         </span>
//                       </div>
//                       <div style={{ color: "#fff", fontSize: "14px" }}>
//                         <b>Affiliated to {board_name?.label}</b>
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
//                 <p dangerouslySetInnerHTML={{ __html: values.desc }}></p>
//               </Card>
//               <hr />
//               <Card className="border-0">
//                 <SchoolSlider
//                   img_width={"170px"}
//                   img_height={"170px"}
//                   box_width={"250px"}
//                   values={values}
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
//                       backgroundImage: `url(` + cover_url + `)`,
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
//                           {<h4 style={{ color: "#fff" }}>{values.name}</h4>}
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
//                             &nbsp;{values.address}
//                           </p>
//                         </div>
//                         <div className="flex justify-between flex-wrap pr-3">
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
//                               {values.contact_info &&
//                                 values.contact_info.length > 0 &&
//                                 values.contact_info.filter((item) => {
//                                   return item.primary === true;
//                                 })[0].name}
//                             </span>
//                             <span
//                               className=" flex mx-2"
//                               style={{ alignItems: "center" }}
//                             >
//                               <HiOutlineMail />
//                               &nbsp;
//                               {values.contact_info &&
//                                 values.contact_info.length > 0 &&
//                                 values.contact_info.filter((item) => {
//                                   return item.primary === true;
//                                 })[0].email}
//                             </span>
//                             <span
//                               className="flex"
//                               style={{ alignItems: "center" }}
//                             >
//                               <HiOutlineGlobeAlt />
//                               &nbsp;{values.website}
//                             </span>
//                           </div>
//                           <div style={{ color: "#fff", fontSize: "14px" }}>
//                             <b>Affiliated to {board_name?.label}</b>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </Card>

//                   <Card bodyClass="" className=" border-0">
//                     <p style={{ fontSize: "16px", fontWeight: "bold" }}>
//                       {" "}
//                       ABOUT SCHOOL
//                     </p>
//                     <p
//                       style={{ fontSize: "13px" }}
//                       dangerouslySetInnerHTML={{ __html: values.desc }}
//                     ></p>
//                   </Card>
//                   <hr />
//                   <Card className=" border-0 w-full">
//                     <SchoolSlider
//                       img_width={"130px"}
//                       img_height={"130px"}
//                       box_width={"200px"}
//                       values={values}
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
import { getKeyData, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useSelector } from "react-redux";
import Content from "views/PDF/Content";
import { encryptData } from "utilities/Store_data";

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

  // const get_school_json = () => {
  //   // If data is already fetched, do nothing

  //   if (isDataFetched) return;

  //   let param = {};

  //   if (state != null) {
  //     // Handle case where state is not null
  //     if (!(st_data?.id > 0)) {
  //       const data = localStorage.getItem("school_details");
  //       const parseData = JSON.parse(data);
  //       if (parseData?.id) {
  //         return;
  //       }
  //       setst_data(state); // Use state directly
  //       param = {
  //         m_id: state?.id,
  //         reg_db_name: state?.db_name,
  //         contact: true,
  //       };

  //       get_school_db_api(param)
  //         .then((res) => {
  //           // const schoolData = res?.data?.result[0];
  //           // const contact_info = res?.data?.contacts;
  //           // setst_data(schoolData); // Update data
  //           // const resp_data = {
  //           //   ...schoolData,
  //           //   db_name: db_name === "admin" ? state?.db_name : db_name,
  //           //   contact_info: contact_info,
  //           // };

  //           // setvalues(resp_data);
  //           // setIsDataFetched(true); // Mark as fetched
  //           setIsDataFetched(true); // Mark as fetched
  //           const schoolData = res?.data?.result?.[0];
  //           const contact_info = res?.data?.contacts;

  //           setst_data(schoolData); // Update data
  //           const resp_data = {
  //             ...schoolData,
  //             db_name: db_name === "admin" ? state?.db_name : db_name,
  //             contact_info: contact_info,
  //           };

  //           setvalues(resp_data);

  //           const board_data = res.data.m_boards?.map((el) => {
  //             return {
  //               label: el.board_name,
  //               value: el.id,
  //             };
  //           });
  //           setboard_options(board_data);
  //           localStorage.setItem("school_details", resp_data);
  //           const existingData = JSON.parse(localStorage.getItem("keys")) || [];
  //           const dummy_data = JSON.parse(
  //             CryptoJS.AES.decrypt(
  //               existingData,
  //               SCHOOL_DATA_ENCRYPTION_KEY
  //             ).toString(CryptoJS.enc.Utf8)
  //           );

  //           const store_data = {
  //             ...dummy_data,
  //             sd: JSON.stringify(schoolData),
  //             sc: JSON.stringify(contact_info),
  //           };

  //           const updated_store_data = encryptData(
  //             SCHOOL_DATA_ENCRYPTION_KEY,
  //             JSON.stringify(store_data)
  //           );

  //           localStorage.setItem("keys", updated_store_data);
  //         })
  //         .catch((err) => {
  //           console.log(err);
  //         });
  //     }
  //   } else {
  //     // Handle case where state is null

  //     const data = localStorage.getItem("school_details");
  //     const parseData = JSON.parse(data);

  //     if (parseData?.id) {
  //       setIsDataFetched(true); // Mark as fetched
  //       return;
  //     }

  //     param = {
  //       m_id: parsed_user_data?.id,
  //       contact: true,
  //     };

  //     setIsDataFetched(true); // Mark as fetched

  //     get_school_db_api(param)
  //       .then((res) => {
  //         setIsDataFetched(true); // Mark as fetched
  //         const schoolData = res?.data?.result?.[0];
  //         const contact_info = res?.data?.contacts;

  //         setst_data(schoolData); // Update data
  //         const resp_data = {
  //           ...schoolData,
  //           db_name: db_name === "admin" ? state?.db_name : db_name,
  //           contact_info: contact_info,
  //         };
  //         setvalues(resp_data);
  //         const board_data = res.data.m_boards?.map((el) => {
  //           return {
  //             label: el.board_name,
  //             value: el.id,
  //           };
  //         });
  //         setboard_options(board_data);
  //         localStorage.setItem("school_details", JSON.stringify(resp_data));
  //         // Get existing data from localStorage
  //         // const existingData = JSON.parse(localStorage.getItem("keys")) || [];
  //         // const dummy_data = JSON.parse(
  //         //   CryptoJS.AES.decrypt(existingData, SCHOOL_DATA_ENCRYPTION_KEY).toString(
  //         //     CryptoJS.enc.Utf8
  //         //   ))

  //         // const store_data = {
  //         //   ...dummy_data,
  //         //   sd: JSON.stringify(schoolData),
  //         //   sc: JSON.stringify(contact_info)
  //         // }

  //         // const updated_store_data = encryptData(SCHOOL_DATA_ENCRYPTION_KEY, JSON.stringify(
  //         //   store_data));

  //         // localStorage.setItem("keys", updated_store_data);
  //         const existingData = localStorage.getItem("keys");

  //         let dummy_data = {};
  //         if (existingData) {
  //           try {
  //             // Decrypt stored data and parse it
  //             const decryptedData = CryptoJS.AES.decrypt(
  //               existingData,
  //               SCHOOL_DATA_ENCRYPTION_KEY
  //             ).toString(CryptoJS.enc.Utf8);

  //             dummy_data = JSON.parse(decryptedData); // Convert back to object
  //           } catch (error) {
  //             console.error("Decryption or Parsing Error:", error);
  //             dummy_data = {}; // Ensure we always have an object
  //           }
  //         }

  //         // Prepare data to store
  //         const store_data = {
  //           ...dummy_data,
  //           sd: schoolData, // Store objects directly (no JSON.stringify needed)
  //           sc: contact_info,
  //         };

  //         // Encrypt data
  //         const updated_store_data = CryptoJS.AES.encrypt(
  //           JSON.stringify(store_data), // Convert object to string before encrypting
  //           SCHOOL_DATA_ENCRYPTION_KEY
  //         ).toString(); // Convert encryption output to string

  //         // Store encrypted data in localStorage **without quotes**
  //         localStorage.setItem("keys", updated_store_data);

  //         // get_school_contacts(schoolData); // Fetch contacts
  //       })
  //       .catch((err) => {
  //         console.log(err);
  //       });
  //   }
  // };
  const encryptData = (key, data) => {
    return CryptoJS.AES.encrypt(data, key).toString(); // Encrypt and return as a string
  };

  const get_school_json = () => {
    if (isDataFetched) return; // Avoid duplicate API calls

    let param = {};

    if (state != null) {
      if (!(st_data?.id > 0)) {
        const data = localStorage.getItem("school_details");
        const parseData = data ? JSON.parse(data) : null;
        if (parseData?.id) return;

        setst_data(state); // Use state directly
        param = {
          m_id: state?.id,
          reg_db_name: state?.db_name,
          contact: true,
        };

        get_school_db_api(param)
          .then((res) => {
            setIsDataFetched(true); // Mark as fetched
            const schoolData = res?.data?.result?.[0];
            const contact_info = res?.data?.contacts;

            setst_data(schoolData);
            const resp_data = {
              ...schoolData,
              db_name: db_name === "admin" ? state?.db_name : db_name,
              contact_info: contact_info,
            };

            setvalues(resp_data);

            const board_data = res.data.m_boards?.map((el) => ({
              label: el.board_name,
              value: el.id,
            }));
            setboard_options(board_data);

            localStorage.setItem("school_details", JSON.stringify(resp_data));

            // 🔹 FIXED: Retrieve existing encrypted data safely
            const existingData = localStorage.getItem("keys");

            let dummy_data = {};
            if (existingData) {
              try {
                // Decrypt and parse existing data
                const decryptedData = CryptoJS.AES.decrypt(
                  existingData,
                  SCHOOL_DATA_ENCRYPTION_KEY
                ).toString(CryptoJS.enc.Utf8);

                // Ensure decrypted data is valid JSON
                if (decryptedData) {
                  dummy_data = JSON.parse(decryptedData);
                }
              } catch (error) {
                console.error("Decryption or Parsing Error:", error);
                dummy_data = {};
              }
            }

            // 🔹 FIXED: Store object directly before encrypting
            const store_data = {
              ...dummy_data,
              sd: schoolData, // No JSON.stringify needed
              sc: contact_info,
            };
            // Encrypt and store
            const updated_store_data = encryptData(
              JSON.stringify(store_data), // Convert to JSON before encrypting
              SCHOOL_DATA_ENCRYPTION_KEY
            );

            localStorage.setItem("keys", updated_store_data);
          })
          .catch((err) => {
            console.log(err);
          });
      }
    } else {
      const data = localStorage.getItem("school_details");
      const parseData = data ? JSON.parse(data) : null;

      if (parseData?.id) {
        setIsDataFetched(true);
        return;
      }

      param = {
        m_id: parsed_user_data?.id,
        contact: true,
      };

      setIsDataFetched(true);

      get_school_db_api(param)
        .then(async (res) => {
          setIsDataFetched(true);
          const schoolData = res?.data?.result?.[0];
          const contact_info = res?.data?.contacts;

          setst_data(schoolData);
          const resp_data = {
            ...schoolData,
            db_name: db_name === "admin" ? state?.db_name : db_name,
            contact_info: contact_info,
          };
          setvalues(resp_data);

          const board_data = res.data.m_boards?.map((el) => ({
            label: el.board_name,
            value: el.id,
          }));
          setboard_options(board_data);

          localStorage.setItem("school_details", JSON.stringify(resp_data));
          // 🔹 FIXED: Retrieve existing encrypted data safely
          const existingData = localStorage.getItem("keys");
          console.log("existingData", existingData);
          let dummy_data = {};
          if (existingData) {
            try {
              // Decrypt and parse existing data
              const decryptedData = CryptoJS.AES.decrypt(
                existingData,
                SCHOOL_DATA_ENCRYPTION_KEY
              ).toString(CryptoJS.enc.Utf8);

              if (decryptedData) {
                dummy_data = JSON.parse(decryptedData); // Parse the decrypted data into an object
              }
            } catch (error) {
              console.error("Decryption or Parsing Error:", error);
              dummy_data = {}; // Reset to an empty object in case of an error
            }
          }

          // 🔹 Merging existing data with the new data
          const store_data = {
            ...dummy_data, // Merge the existing data
            sd: schoolData, // Add new school data
            sc: contact_info, // Add new contact info
          };
          console.log("store_data", store_data);
          // Encrypt the merged data before storing
          const updated_store_data = CryptoJS.AES.encrypt(
            JSON.stringify(store_data), // Convert the object to a string before encrypting
            SCHOOL_DATA_ENCRYPTION_KEY
          ).toString(); // Convert the encrypted data to a string

          // 🔹 Store the encrypted merged data in localStorage directly
          localStorage.setItem("keys", updated_store_data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  // Fetc
  const [isFetched, setisFetched] = useState(false);

  // const data = localStorage.getItem("school_details");
  // const parseData = JSON.parse(data)
  const [values, setvalues] = useState("");
  const [board_options, setboard_options] = useState([]);
  const markercenter = {
    lat: values?.lat,
    lng: values?.long,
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

  const get_school_contacts = (st_data) => {
    if (!(values?.id > 0)) {
      get_school_contacts_api({
        db_name: db_name === "admin" ? state?.db_name : db_name,
      })
        .then((res) => {
          // console.log(values);
          const resp_data = {
            ...st_data,
            db_name: db_name === "admin" ? state?.db_name : db_name,
            contact_info: res.data,
          };

          setvalues(resp_data);
          // console.log(resp_data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  const get_boards = () => {
    if (isFetched) return;
    setisFetched(true);
    if (!(board_options.length > 0)) {
      get_m_boards_api()
        .then((res) => {
          setisFetched(true);
          const resp_data = res.data.map((el) => {
            return {
              label: el.board_name,
              value: el.id,
            };
          });
          setboard_options(resp_data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const board_name =
    board_options?.length > 0 &&
    board_options?.filter((el) => {
      return el.value === values.board;
    })[0];

  // get_boards();
  // get_school_contacts();
  get_school_json();

  const create_pdf = () => {
    setprint_flag(true);
    setTimeout(() => {
      generatepdf();
    }, 50);
  };
  const cover_url = `${BASE_URL}files/Schools/${
    db_name === "admin" ? state?.db_name : db_name
  }/${values?.cover_name}`;

  const logo_url = `${BASE_URL}files/Schools/${
    db_name === "admin" ? state?.db_name : db_name
  }/${values?.logo_name}?=${Date.now()}`;
  // Extract the primary phone number
  const primaryPhone =
    values?.contact_info &&
    values?.contact_info.length > 0 &&
    values?.contact_info.find((item) => item.primary)?.phone;
  const tt = db_name === "admin" ? state?.db_name : db_name;

  // useEffect(() => {
  //   try {
  const data = localStorage.getItem("keys");
  // if (data) {
  const decryptedData = CryptoJS.AES.decrypt(
    data,
    SCHOOL_DATA_ENCRYPTION_KEY
  ).toString(CryptoJS.enc.Utf8);
  const parsedData = JSON.parse(decryptedData);
  console.log(parsedData);
  //       if (!values?.id) {
  //         setvalues(parsedData);
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Invalid JSON:", error);
  //   }
  // }, []); // Empty dependency array ensures it runs only once when the component mounts

  return (
    <>
      {!(parsedData?.sd?.id > 0) && <Loading loading={true} />}
      {parsedData?.sd?.id > 0 && (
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
                            href={`mailto:${
                              values.contact_info &&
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
