// import { Button, Checkbox } from "components/ui";
// import React, { useState } from "react";
// import { demote_student_api } from "services/SchoolService";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import OpenNotification from "utilities/ToastNotification";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
// import CryptoJS from 'crypto-js';
// import { useSelector } from "react-redux";
// const Demotion_box = ({
//   d_list,
//   setdemotion_list,
//   demotion_list,
//   get_demotion_list,
//   is_new_filter_created,
//   get_promotion_list
// }) => {
//   const [selected_list, setselected_list] = useState([]);
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
//   const current_session = parsed_user_data.session_year;
//   function extractSRegNoAndSession(students) {
//     return students.map(student => ({
//       s_reg_no: student.s_reg_no,
//       session_year: current_session
//     }));
//   }

//   const demote_student = () => {
//     if (selected_list.length > 0) {
//       Openconfirm_dialog(
//         "Demote",
//         "Do you want to demote the selected students?",
//         () => {
//           const p_ids = selected_list.map((el) => {
//             return el.id;
//           });

//           const data = extractSRegNoAndSession(selected_list);
//           demote_student_api({ p_ids, data })
//             .then((result) => {
//               OpenNotification("success", " Demotion successfull!");
//               setdemotion_list(
//                 demotion_list.filter((el) => {
//                   return !p_ids.includes(el.id);
//                 })
//               );
//               get_promotion_list()
//               setselected_list([]);
//             })
//             .catch((err) => {
//               console.log(err);
//             });
//         }
//       );
//     } else {
//       OpenNotification("danger", "Select students first!");
//     }
//   };

//   return (
//     <fieldset
//       className="mb-4 border"
//       style={{
//         backgroundColor: "#fff",
//         padding: "5px 20px 5px 20px",
//         height: "80vh",
//         width: "100%",
//         borderRadius: "6px",
//       }}
//     >
//       <legend
//         style={{
//           backgroundColor: "#fff",
//           padding: "2px 6px",
//           borderRadius: "4px",
//           border: "1px solid #D8D8D8",
//         }}
//       >
//         <b>Student for demotion</b>
//       </legend>
//       <div
//         className="mb-2"
//         style={{
//           width: "100%",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <b>Total searched records : {demotion_list?.length}</b>
//         <Button
//           size="sm"
//           style={{ backgroundColor: "red", color: "#fff" }}
//           onClick={demote_student}
//           disabled={is_new_filter_created?.length == 0}
//         >
//           Demote
//         </Button>
//       </div>
//       <div style={{ height: "65vh", overflowY: "auto" }}>
//         <table style={{ width: "100%", borderCollapse: "collapse" }}>
//           <thead
//             style={{
//               // position: "sticky",
//               // top: 0,
//               backgroundColor: "#F9FAFC",

//               // color: "#fff",
//             }}
//           >
//             <tr style={{
//               // position: "sticky",
//               // top: 0,
//               backgroundColor: "#F9FAFC",

//               // color: "#fff",
//             }}>
//               <th
//                 style={{
//                   display: "flex",
//                   justifyContent: "center",
//                   alignItems: "center",
//                   height: "30px",
//                 }}
//               >
//                 <Checkbox
//                   onClick={() => {
//                     if (
//                       selected_list.length > 0 &&
//                       selected_list.length == d_list.length
//                     ) {
//                       setselected_list([]);
//                     } else {
//                       setselected_list(d_list);
//                     }
//                   }}
//                   checked={
//                     selected_list.length > 0 &&
//                     selected_list.length == d_list.length
//                   }
//                   u
//                 />
//               </th>
//               <th>Reg No.</th>
//               <th className="text-left">Name</th>

//               <th>Class/Sec</th>
//             </tr>
//           </thead>
//           <tbody>
//             {demotion_list?.length > 0 &&
//               demotion_list?.map((el) => {
//                 const student = el.student;
//                 return (
//                   <tr className="border-b ">
//                     <td
//                       style={{
//                         display: "flex",
//                         justifyContent: "center",
//                         alignItems: "center",
//                         height: "35px",
//                       }}
//                     >
//                       <Checkbox
//                         onClick={() => {
//                           if (selected_list.includes(el)) {
//                             setselected_list(
//                               selected_list.filter((li) => {
//                                 return li != el;
//                               })
//                             );
//                           } else {
//                             setselected_list([el, ...selected_list]);
//                           }
//                         }}
//                         checked={selected_list.includes(el)}
//                       />
//                     </td>
//                     <td style={{ textAlign: "center" }}>
//                       {student.id +
//                         (student.scholar_no > 0
//                           ? " (" + student.scholar_no + ")"
//                           : "")}
//                     </td>
//                     <td style={{ textAlign: "left" }}>{student.name}</td>
//                     <td style={{ textAlign: "center" }}>
//                       {el.m_class.class_name +
//                         "/" +
//                         el.class_sections_table.section}
//                     </td>
//                   </tr>
//                 );
//               })}
//           </tbody>
//         </table>
//       </div>
//     </fieldset>
//   );
// };

// export default Demotion_box;



import { Button, Checkbox } from "components/ui";
import React, { useState } from "react";
import { demote_student_api } from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import OpenNotification from "utilities/ToastNotification";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import { useSelector } from "react-redux";
import useMediaQuery from "@mui/material/useMediaQuery";

const Demotion_box = ({
  d_list,
  setdemotion_list,
  demotion_list,
  get_demotion_list,
  is_new_filter_created,
  get_promotion_list,
}) => {
  const [selected_list, setselected_list] = useState([]);
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
        CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
          CryptoJS.enc.Utf8
        )
      )
    : {};
  const current_session = parsed_user_data.session_year;
  function extractSRegNoAndSession(students) {
    return students.map((student) => ({
      s_reg_no: student.s_reg_no,
      session_year: current_session,
    }));
  }

  const demote_student = () => {
    if (selected_list.length > 0) {
      Openconfirm_dialog(
        "Demote",
        "Do you want to demote the selected students?",
        () => {
          const p_ids = selected_list.map((el) => {
            return el.id;
          });

          const data = extractSRegNoAndSession(selected_list);
          demote_student_api({ p_ids, data })
            .then((result) => {
              OpenNotification("success", " Demotion successfull!");
              setdemotion_list(
                demotion_list.filter((el) => {
                  return !p_ids.includes(el.id);
                })
              );
              get_promotion_list();
              setselected_list([]);
            })
            .catch((err) => {
              console.log(err);
            });
        }
      );
    } else {
      OpenNotification("danger", "Select students first!");
    }
  };

  const matches = useMediaQuery("(min-width:1220px)");

  return (
    <fieldset
      className="mb-4 border"
      style={{
        backgroundColor: "#fff",
        padding: "5px 20px 5px 20px",
        height: "80vh",
        width: "100%",
        borderRadius: "6px",
      }}
    >
      <legend
        style={{
          backgroundColor: "#fff",
          padding: "2px 6px",
          borderRadius: "4px",
          border: "1px solid #D8D8D8",
        }}
      >
        <b>For demotion</b>
      </legend>
      <div
        className="mb-2"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <b>Records ({demotion_list?.length})</b>
        <Button
          size="sm"
          style={{ backgroundColor: "red", color: "#fff" }}
          onClick={demote_student}
          disabled={is_new_filter_created?.length == 0}
        >
          Demote
        </Button>
      </div>
      <div style={{ height: "65vh", overflowY: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead
            style={{
              // position: "sticky",
              // top: 0,
              backgroundColor: "#F9FAFC",

              // color: "#fff",
            }}
          >
            <tr
              style={{
                // position: "sticky",
                // top: 0,
                backgroundColor: "#F9FAFC",

                // color: "#fff",
              }}
            >
              <th
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "30px",
                }}
              >
                <Checkbox
                  onClick={() => {
                    if (
                      selected_list.length > 0 &&
                      selected_list.length == d_list.length
                    ) {
                      setselected_list([]);
                    } else {
                      setselected_list(d_list);
                    }
                  }}
                  checked={
                    selected_list.length > 0 &&
                    selected_list.length == d_list.length
                  }
                  u
                />
              </th>
              {/* <th>Reg No.</th> */}
              <th className="text-left">Name</th>

              <th>Class/Sec</th>
            </tr>
          </thead>
          <tbody>
            {demotion_list?.length > 0 &&
              demotion_list?.map((el) => {
                const student = el.student;
                return (
                  <tr
                    // className=" "
                    className={`${matches ? "" : "text-[13px]"} border-b`}
                  >
                    <td
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "35px",
                      }}
                    >
                      <Checkbox
                        onClick={() => {
                          if (selected_list.includes(el)) {
                            setselected_list(
                              selected_list.filter((li) => {
                                return li != el;
                              })
                            );
                          } else {
                            setselected_list([el, ...selected_list]);
                          }
                        }}
                        checked={selected_list.includes(el)}
                      />
                    </td>
                    {/* <td style={{ textAlign: "center" }}>
                      {student.id +
                        (student.scholar_no > 0
                          ? " (" + student.scholar_no + ")"
                          : "")}
                    </td> */}
                    <td style={{ textAlign: "left" }}>
                      {student.name}
                      <br />
                      {student.id +
                        (student.scholar_no > 0
                          ? " (" + student.scholar_no + ")"
                          : "")}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {el.m_class.class_name +
                        "/" +
                        el.class_sections_table.section}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </fieldset>
  );
};

export default Demotion_box;
