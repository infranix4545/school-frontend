// import { Avatar, DatePicker, Input } from "components/ui";
// import { IMG_PREFIX } from "constants/api.constant";
// import { STU_IMG_PREFIX } from "constants/api.constant";
// import { BASE_URL } from "constants/api.constant";
// import React, { useState } from "react";
// import { HiOutlinePlus } from "react-icons/hi";
// import { useSelector } from "react-redux";
// import { getCovertedDate } from "utilities/Getdate";

// import { check_permission, getPermissionsByPath, SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import CryptoJS from "crypto-js";
// import { get_st_img_name } from "utilities/getst_img_name";
// import { createNumber } from "utilities/create_suffix_num";
// import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
// import { useLocation } from "react-router-dom";

// const Student_Profile = (props) => {
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user
//     ? JSON.parse(
//       CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//         CryptoJS.enc.Utf8
//       )
//     )
//     : {};
//   const options = [
//     { value: "-1", label: "All" },
//     { value: "0", label: "General" },
//     { value: "1", label: "Management" },
//     { value: "2", label: "RTE" },
//     { value: "4", label: "New Admissions" },
//     { value: "3", label: "Inactive" },
//   ];
//   const db_name = parsed_user_data.db_name;
//   const {
//     matches,
//     student_profile,
//     cur_date,
//     rct_prefix,
//     settxn_date,
//     txn_date,
//   } = props;

//   const [deposited, setDeposited] = useState(false);

//   const HandleDeposited = () => {
//     // alert("dfhj")
//     if (!deposited) {
//       setDeposited(true);
//     } else {
//       setDeposited(false);
//     }
//   };
//   function formatDateToCustomFormat(date) {
//     const months = [
//       "Jan",
//       "Feb",
//       "Mar",
//       "Apr",
//       "May",
//       "Jun",
//       "Jul",
//       "Aug",
//       "Sep",
//       "Oct",
//       "Nov",
//       "Dec",
//     ];

//     const day = date.getDate().toString().padStart(2, "0");
//     const month = months[date.getMonth()];
//     const year = date.getFullYear();

//     return `${day}-${month}-${year}`;
//   }
//   // console.log(student_profile);

//   const rct_id =
//     (rct_prefix?.prefix ? rct_prefix?.prefix + "-" : "") +
//     createNumber(student_profile?.last_receipt_no, rct_prefix?.digits);
//   const { pathname } = useLocation();
//   const permissions = getPermissionsByPath(pathname);
//   // console.log("student_profile",student_profile?.prev_year_balance);
  
//   return (
//     <div>
//       <div className="flex justify-between flex-col lg:flex-row xl:flex-row mb-0 ml-1">
//         <div style={{ flex: "6" }}>
//           <div className="flex px-2">
//             <div className="">
//               <Avatar
//                 style={{ height: "100px", width: "100px" }}
//                 src={
//                   student_profile?.name
//                     ? get_st_img_name(student_profile?.profile_pic, db_name)
//                     : "https://cdn.pixabay.com/photo/2012/04/14/17/04/boy-34619_960_720.png"
//                 }
//                 icon={<HiOutlinePlus />}
//               />
//             </div>
//             <div className="ml-4 pt-1.5">
//               {/* Name */}
//               <div className="flex justify-between whitespace-nowrap">
//                 <div className="flex" style={{ width: "120px" }}>
//                   <p
//                     style={{
//                       fontSize: "15px",
//                       fontWeight: "bold",
//                       textAlign: "left",
//                       width: "150px",
//                     }}
//                   >
//                     Name
//                   </p>
//                   <span style={{ width: "10px" }}>:</span>
//                 </div>
//                 <p className="w-full" style={{ fontSize: "14px" }}>
//                   {student_profile?.name} {student_profile?.student_type_2 == "2" || student_profile?.student_type_2 == "1" ? " | " : ""}
//                   {student_profile?.student_type_2 == "2" && (
//                     <span className="font-[600]">(RTE)</span>
//                   )}
//                   {student_profile?.student_type_2 == "1" && (
//                     <span className="font-[600]">(Management)</span>
//                   )}
//                 </p>

//               </div>

//               {/* Father Name */}
//               <div className="flex justify-between whitespace-nowrap">
//                 <div className="flex" style={{ width: "120px" }}>
//                   <p
//                     style={{
//                       fontSize: "15px",
//                       fontWeight: "600",
//                       textAlign: "left",
//                       width: "150px",
//                     }}
//                   >
//                     Father Name
//                   </p>
//                   <span style={{ width: "10px" }}>:</span>
//                 </div>
//                 <p className="w-full" style={{ fontSize: "14px" }}>
//                   {student_profile?.father_name}
//                 </p>
//               </div>

//               {/* Class */}
//               <div className="flex justify-between whitespace-nowrap">
//                 <div className="flex" style={{ width: "120px" }}>
//                   <p
//                     style={{
//                       fontSize: "15px",
//                       fontWeight: "600",
//                       textAlign: "left",
//                       width: "150px",
//                     }}
//                   >
//                     Class
//                   </p>
//                   <span style={{ width: "10px" }}>:</span>
//                 </div>
//                 <p className="w-full" style={{ fontSize: "14px" }}>
//                   {student_profile?.class_name &&
//                     student_profile?.class_name +
//                     "/" +
//                     (student_profile?.section_name || "")}
//                 </p>
//               </div>

//               {/* Last deposit */}
//               <div className="flex justify-between whitespace-nowrap">
//                 <div className="flex" style={{ width: "120px" }}>
//                   <p
//                     style={{
//                       fontSize: "15px",
//                       fontWeight: "600",
//                       textAlign: "left",
//                       width: "150px",
//                     }}
//                   >
//                     Last deposit
//                   </p>
//                   <span style={{ width: "10px" }}>:</span>
//                 </div>
//                 <p className="w-full" style={{ fontSize: "14px" }}>
//                   {student_profile?.last_paid && student_profile?.last_paid_amt != 0
//                     ? getCovertedDate(student_profile?.last_paid) +
//                     (student_profile?.last_paid_amt
//                       ? " | " + "₹" + Get_rounded_num_inr(student_profile?.last_paid_amt)
//                       : "") +
//                     (student_profile?.last_receipt_no
//                       ? " | " + rct_id
//                       : "")
//                     : "-"}
//                 </p>
//               </div>
//             </div>

//             <div></div>
//           </div>
//         </div>
//         <div
//           className="relative mb-3"
//           style={{ flex: "9", position: "relative" }}
//         >
//           <div
//             className={matches ? "absolute" : ""}
//             style={{
//               display: "flex",
//               alignItems: "center", // Align items to the center vertically
//               bottom: "0px",
//               flexDirection: "coulmn",
//               right: matches ? "20px" : "",
//               width: matches ? "" : "100%",
//             }}
//           >

//             <div>
//               <p
//                 className="text-[14px]"
//                 style={{
//                   fontWeight: "bold",
//                   margin: matches ? "" : "10px 0 0 0",
//                 }}
//               >
//                 {cur_date && "Collection Date:"}
//               </p>
//             </div>
//             <div className="mr-14 ml-2">
//               {cur_date && (
//                 <DatePicker
//                   disabled={check_permission(permissions, '7') ? false : true}
//                   labelFormat={{
//                     month: "MMMM",
//                     year: "YY",
//                   }}
//                   className="mr-14 ml-2" // Added margin-left to provide some space between the text and the date picker
//                   size="sm"
//                   defaultValue={txn_date}
//                   value={txn_date}
//                   onChange={(e) => {
//                     settxn_date(new Date(e));
//                   }}
//                   placeholder="Select date"
//                 />
//               )}
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Student_Profile;



import { Avatar, DatePicker, Input } from "components/ui";
import { IMG_PREFIX } from "constants/api.constant";
import { STU_IMG_PREFIX } from "constants/api.constant";
import { BASE_URL } from "constants/api.constant";
import React, { useState } from "react";
import { HiOutlinePlus } from "react-icons/hi";
import { useSelector } from "react-redux";
import { getCovertedDate } from "utilities/Getdate";

import {
  check_permission,
  getPermissionsByPath,
  SCHOOL_DATA_ENCRYPTION_KEY,
} from "constants/app.constant";
import CryptoJS from "crypto-js";
import { get_st_img_name } from "utilities/getst_img_name";
import { createNumber } from "utilities/create_suffix_num";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
import { useLocation } from "react-router-dom";

const Student_Profile = (props) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
        CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      )
    : {};
  const options = [
    { value: "-1", label: "All" },
    { value: "0", label: "General" },
    { value: "1", label: "Management" },
    { value: "2", label: "RTE" },
    { value: "4", label: "New Admissions" },
    { value: "3", label: "Inactive" },
  ];
  const db_name = parsed_user_data.db_name;
  const {
    matches,
    student_profile,
    cur_date,
    rct_prefix,
    settxn_date,
    txn_date,
  } = props;

  const [deposited, setDeposited] = useState(false);

  const HandleDeposited = () => {
    // alert("dfhj")
    if (!deposited) {
      setDeposited(true);
    } else {
      setDeposited(false);
    }
  };
  function formatDateToCustomFormat(date) {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const day = date.getDate().toString().padStart(2, "0");
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  }
  // console.log(student_profile);

  const rct_id =
    (rct_prefix?.prefix ? rct_prefix?.prefix + "-" : "") +
    createNumber(student_profile?.last_receipt_no, rct_prefix?.digits);
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    <div>
      <div className="flex justify-between flex-col lg:flex-row xl:flex-row mb-0 ml-1">
        <div style={{ flex: "6" }}>
          <div className="flex px-2">
            <div className="">
              <Avatar
                style={{ height: "100px", width: "100px" }}
                src={
                  student_profile?.name
                    ? get_st_img_name(student_profile?.profile_pic, db_name)
                    : "https://cdn.pixabay.com/photo/2012/04/14/17/04/boy-34619_960_720.png"
                }
                icon={<HiOutlinePlus />}
              />
            </div>
            <div className="ml-4 pt-1.5">
              {/* Name */}
              <div className="flex justify-between whitespace-nowrap">
                <div className="flex" style={{ width: "120px" }}>
                  <p
                    style={{
                      fontSize: "15px",
                      fontWeight: "bold",
                      textAlign: "left",
                      width: "150px",
                    }}
                  >
                    Name
                  </p>
                  <span style={{ width: "10px" }}>:</span>
                </div>
                <p className="w-full" style={{ fontSize: "14px" }}>
                  {student_profile?.name}{" "}
                  {student_profile?.student_type_2 == "2" ||
                  student_profile?.student_type_2 == "1"
                    ? " | "
                    : ""}
                  {student_profile?.student_type_2 == "2" && (
                    <span className="font-[600]">(RTE)</span>
                  )}
                  {student_profile?.student_type_2 == "1" && (
                    <span className="font-[600]">(Management)</span>
                  )}
                </p>
              </div>

              {/* Father Name */}
              <div className="flex justify-between whitespace-nowrap">
                <div className="flex" style={{ width: "120px" }}>
                  <p
                    style={{
                      fontSize: "15px",
                      fontWeight: "600",
                      textAlign: "left",
                      width: "150px",
                    }}
                  >
                    Father Name
                  </p>
                  <span style={{ width: "10px" }}>:</span>
                </div>
                <p className="w-full" style={{ fontSize: "14px" }}>
                  {student_profile?.father_name}
                </p>
              </div>

              {/* Class */}
              <div className="flex justify-between whitespace-nowrap">
                <div className="flex" style={{ width: "120px" }}>
                  <p
                    style={{
                      fontSize: "15px",
                      fontWeight: "600",
                      textAlign: "left",
                      width: "150px",
                    }}
                  >
                    Class
                  </p>
                  <span style={{ width: "10px" }}>:</span>
                </div>
                <p className="w-full" style={{ fontSize: "14px" }}>
                  {student_profile?.class_name &&
                    student_profile?.class_name +
                      "/" +
                      (student_profile?.section_name || "")}
                </p>
              </div>

              {/* Last deposit */}
              <div className="flex justify-between whitespace-nowrap">
                <div className="flex" style={{ width: "120px" }}>
                  <p
                    style={{
                      fontSize: "15px",
                      fontWeight: "600",
                      textAlign: "left",
                      width: "150px",
                    }}
                  >
                    Last deposit
                  </p>
                  <span style={{ width: "10px" }}>:</span>
                </div>
                <p className="w-full" style={{ fontSize: "14px" }}>
                  {student_profile?.last_paid &&
                  student_profile?.last_paid_amt != 0
                    ? getCovertedDate(student_profile?.last_paid) +
                      (student_profile?.last_paid_amt
                        ? " | " +
                          "₹" +
                          Get_rounded_num_inr(student_profile?.last_paid_amt)
                        : "") +
                      (student_profile?.last_receipt_no ? " | " + rct_id : "")
                    : "-"}
                </p>
              </div>
            </div>

            <div></div>
          </div>
        </div>
        <div
          className="relative mb-3 ml-2"
          style={{ flex: "9", position: "relative" }}
        >
          <div
            className={matches ? "absolute" : ""}
            style={{
              display: "flex",
              alignItems: "center", // Align items to the center vertically
              bottom: "0px",
              flexDirection: "coulmn",
              right: matches ? "20px" : "",
              width: matches ? "" : "100%",
            }}
          >
            <div>
              <p
                className="text-[14px]"
                style={{
                  fontWeight: "bold",
                  margin: matches ? "" : "10px 0 0 0",
                }}
              >
                {cur_date && "Collection Date:"}
              </p>
            </div>
            <div className="mr-2 ml-2">
              {cur_date && (
                <DatePicker
                  disabled={check_permission(permissions, "7") ? false : true}
                  labelFormat={{
                    month: "MMMM",
                    year: "YY",
                  }}
                  className="w-[140px]" // Added margin-left to provide some space between the text and the date picker
                  size="sm"
                  defaultValue={txn_date}
                  value={txn_date}
                  onChange={(e) => {
                    settxn_date(new Date(e));
                  }}
                  placeholder="Select date"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Student_Profile;
