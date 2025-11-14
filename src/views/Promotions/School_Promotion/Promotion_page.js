// // import { Button } from 'components/ui'
// // import React from 'react'
// // import { ImArrowRight } from 'react-icons/im'
// // import { useDispatch, useSelector } from 'react-redux'
// // import CryptoJS from 'crypto-js';
// // import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
// // import { add_new_session_api } from 'services/SchoolService';
// // import OpenNotification from 'utilities/ToastNotification';
// // import Openconfirm_dialog from 'utilities/Confirm_Dialog';
// // import { encryptData } from 'utilities/Store_data';
// // import { setUser } from 'store/auth/userSlice';
// // import { useNavigate } from 'react-router-dom';
// // import { setloader } from 'store/base/commonSlice';
// // import { setOptions } from 'store/base/session_years';
// // import new_icon from "assets/ui/new_icon.png";
// // import concat_array from 'utilities/Concat_array';
// // import { setClasses } from 'store/base/classSlice';

// // const Promotion_page = () => {
// //     const dispatch = useDispatch();
// //     const { user } = useSelector((state) => state?.auth);
// //     const session_options = useSelector((state) => state.base.session_list.session_options)
// //     const parsed_user_data = JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8));
// //     const current_session = parsed_user_data.session_year;
// //     function getCurrentSession() {
// //         const today = new Date();
// //         const currentYear = today.getFullYear();
// //         const currentMonth = today.getMonth(); // 0-indexed: January = 0, December = 11

// //         // Assuming the session starts from April
// //         const startYear = currentMonth >= 3 ? currentYear : currentYear - 1;
// //         const endYearShort = (startYear + 1).toString().slice(-2);

// //         return `${startYear}-${endYearShort}`;
// //     }

// //     const is_current_session_exist = session_options?.find((item) => item?.value == getCurrentSession())


// //     const next_year = '20' + (current_session.split('-')[1]);
// //     const second_year = parseInt(current_session.split('-')[1]) + 1;
// //     const next_session = next_year + '-' + second_year;
// //     const class_data = useSelector((state) => state.base.class_data.classes);
// //     const class_insert_data = class_data.map((el) => {
// //         return {
// //             m_class_id: el.m_class_id,
// //             class_name: el.class_name,
// //             class_serial: el.class_serial,
// //             board_id: el.board_id,
// //             fee_profile: 0,
// //             fee_installment: 0,
// //             session_year: next_session,
// //             deleted: false
// //         }
// //     });
// //     console.log("class_insert_data", class_insert_data);
// //     const navigate = useNavigate();

// //     const add_new_session = () => {
// //         Openconfirm_dialog('New Session', 'Do you want to create a new session?', () => {
// //             dispatch(setloader(true));
// //             const class_insert_data = class_data.map((el) => {
// //                 return {
// //                     m_class_id: el.m_class_id,
// //                     class_name: el.class_name,
// //                     class_serial: el.class_serial,
// //                     board_id: el.board_id,
// //                     fee_profile: 0,
// //                     fee_installment: 0,
// //                     session_year: next_session,
// //                     deleted: false
// //                 }
// //             });

// //             const section_insert_data = concat_array(class_data.map((el) => {
// //                 return el.class_sections_tables.length > 0 ?
// //                     el.class_sections_tables.map((li) => {
// //                         return {
// //                             ...li,
// //                             class_name: el.class_name
// //                         }
// //                     })
// //                     : []
// //             })).map((el) => {
// //                 return {
// //                     section: el.section,
// //                     class_name: el.class_name
// //                 }
// //             });

// //             // console.log({ section_insert_data });

// //             add_new_session_api({ session_year: next_session, class_insert_data, section_insert_data }).then((res) => {
// //                 if (res.data.status == 1) {
// //                     const user_data = encryptData(SCHOOL_DATA_ENCRYPTION_KEY, JSON.stringify(
// //                         {
// //                             ...parsed_user_data,
// //                             session_year: next_session
// //                         }));
// //                     dispatch(setUser(user_data));
// //                     dispatch(setOptions([
// //                         ...session_options,
// //                         {
// //                             label: next_session,
// //                             value: next_session
// //                         }
// //                     ]));

// //                     const class_overwrite_data = res.data.class_resp.map((li) => {
// //                         return {
// //                             ...li,
// //                             class: li.class_name,
// //                             class_sections_tables: res.data.section_resp.filter((el) => {
// //                                 return el.class_id == li.id
// //                             })
// //                         }
// //                     });
// //                     dispatch(setClasses(class_overwrite_data));
// //                     OpenNotification('success', 'Session created successfully!');
// //                     dispatch(setloader(false));
// //                     setTimeout(() => {
// //                         navigate("/fee-settings");
// //                     }, 200);
// //                 }
// //             }).catch((err) => {
// //                 console.log(err);
// //                 OpenNotification('danger')
// //             })
// //         });
// //     }

// //     const dotted_div = <div style={{ position: "absolute", left: "-10px", top: "8px", height: "5px", width: "5px", borderRadius: "50%", backgroundColor: '#000' }}> </div>

// //     return (
// //         <>
// //             <div className='w-full flex justify-center'>
// //                 <div className='w-[80%] mt-3 py-2'
// //                     style={{
// //                         borderRadius: "10px", border: "2px dashed #c9c9c9",
// //                         backgroundColor: "#fff",
// //                         display: "flex", alignItems: "center", justifyContent: "space-between"
// //                     }}>
// //                     <div style={{ width: "33%" }}>
// //                         <div style={{ width: "100%", textAlign: "center" }}>
// //                             <h4>Current Session</h4>
// //                         </div>
// //                         <div style={{ width: "100%", textAlign: "center" }}>
// //                             <h5>{current_session}</h5>
// //                         </div>
// //                     </div>
// //                     <div style={{ width: "33%", display: "flex", justifyContent: "center", alignItems: "center" }}>
// //                         <ImArrowRight size={25} />
// //                     </div>
// //                     <div style={{ width: "33%" }}>
// //                         <div style={{ width: "100%", textAlign: "center" }}>
// //                             <h4>New Session</h4>
// //                         </div>
// //                         <div style={{ width: "100%", textAlign: "center" }}>
// //                             <h5>{next_session}</h5>
// //                         </div>
// //                     </div>
// //                     {/**/}
// //                 </div>
// //             </div>
// //             <div className='w-full flex justify-center mt-4'>
// //                 <div className='w-[280px] '>
// //                     <img
// //                         src={new_icon}
// //                         style={{ height: "280px", width: "100%" }}
// //                     />
// //                     {!is_current_session_exist &&
// //                         <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
// //                             <Button variant="solid" className="w-full" onClick={add_new_session}>CREATE NEW SESSION</Button>
// //                         </div>}
// //                 </div>
// //             </div>
// //             <div className='w-full flex justify-center mt-4'>
// //                 {is_current_session_exist ? <div style={{ maxWidth: "70%", width: "70%", whiteSpace: "wrap" }} className='text-start  mt-3 py-2'>
// //                     <h5>Session 2025–26 is already set up. The following is the checklist to start the new session:</h5>
// //                     <ul className='mt-1'>
// //                         <li className='pb-[4px]' style={{ position: "relative" }}>
// //                             {dotted_div}
// //                             Fee Settings

// //                         </li>
// //                         <li className='pb-[4px]' style={{ position: "relative" }}>
// //                             {dotted_div}
// //                             Student Settings
// //                         </li>
// //                         <li className='pb-[4px]' style={{ position: "relative" }}>
// //                             {dotted_div}
// //                             Student Promotion

// //                         </li>
// //                         <li className='pb-[4px]' style={{ position: "relative" }}>
// //                             {dotted_div}
// //                             Transport Settings
// //                         </li>
// //                     </ul>
// //                 </div>
// //                     :
// //                     <div style={{ maxWidth: "70%", width: "70%", whiteSpace: "wrap" }} className='text-start  mt-3 py-2'>
// //                         <h4>What you'll get in the new session:</h4>
// //                         <ul className='mt-1'>
// //                             <li className='pb-[4px]' style={{ position: "relative" }}>
// //                                 {dotted_div}
// //                                 Lorem Ipsum is simply dummy text of the printing and typesetting industry
// //                             </li>
// //                             <li className='pb-[4px]' style={{ position: "relative" }}>
// //                                 {dotted_div}
// //                                 Lorem Ipsum is simply dummy text of the printing and typesetting industry
// //                             </li>
// //                             <li className='pb-[4px]' style={{ position: "relative" }}>
// //                                 {dotted_div}
// //                                 Lorem Ipsum is simply dummy text of the printing and typesetting industry
// //                             </li>
// //                             <li className='pb-[4px]' style={{ position: "relative" }}>
// //                                 {dotted_div}
// //                                 Lorem Ipsum is simply dummy text of the printing and typesetting industry
// //                             </li>
// //                         </ul>
// //                     </div>}
// //             </div>
// //         </>
// //     )
// // }

// // export default Promotion_page




// import { Button } from "components/ui";
// import React from "react";
// import { ImArrowRight } from "react-icons/im";
// import { useDispatch, useSelector } from "react-redux";
// import CryptoJS from "crypto-js";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
// import { add_new_session_api } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import { encryptData } from "utilities/Store_data";
// import { setUser } from "store/auth/userSlice";
// import { useNavigate } from "react-router-dom";
// import { setloader } from "store/base/commonSlice";
// import { setOptions } from "store/base/session_years";
// import new_icon from "assets/ui/new_icon.png";
// import concat_array from "utilities/Concat_array";
// import { setClasses } from "store/base/classSlice";

// const Promotion_page = () => {
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state?.auth);
//   const session_options = useSelector(
//     (state) => state.base.session_list.session_options
//   );
//   const parsed_user_data = JSON.parse(
//     CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
//       CryptoJS.enc.Utf8
//     )
//   );
//   const current_session = parsed_user_data.session_year;
//   function getCurrentSession() {
//     const today = new Date();
//     const currentYear = today.getFullYear();
//     const currentMonth = today.getMonth(); // 0-indexed: January = 0, December = 11

//     // Assuming the session starts from April
//     const startYear = currentMonth >= 3 ? currentYear : currentYear - 1;
//     const endYearShort = (startYear + 1).toString().slice(-2);

//     return `${startYear}-${endYearShort}`;
//   }

//   const is_current_session_exist = session_options?.find(
//     (item) => item?.value == getCurrentSession()
//   );

//   const next_year = "20" + current_session.split("-")[1];
//   const second_year = parseInt(current_session.split("-")[1]) + 1;
//   const next_session = next_year + "-" + second_year;
//   const class_data = useSelector((state) => state.base.class_data.classes);
//   const class_insert_data = class_data.map((el) => {
//     return {
//       m_class_id: el.m_class_id,
//       class_name: el.class_name,
//       class_serial: el.class_serial,
//       board_id: el.board_id,
//       fee_profile: 0,
//       fee_installment: 0,
//       session_year: next_session,
//       deleted: false,
//     };
//   });
//   console.log("class_insert_data", class_insert_data);
//   const navigate = useNavigate();

//   const add_new_session = () => {
//     Openconfirm_dialog(
//       "New Session",
//       "Do you want to create a new session?",
//       () => {
//         dispatch(setloader(true));
//         const class_insert_data = class_data.map((el) => {
//           return {
//             m_class_id: el.m_class_id,
//             class_name: el.class_name,
//             class_serial: el.class_serial,
//             board_id: el.board_id,
//             fee_profile: 0,
//             fee_installment: 0,
//             session_year: next_session,
//             deleted: false,
//           };
//         });

//         const section_insert_data = concat_array(
//           class_data.map((el) => {
//             return el.class_sections_tables.length > 0
//               ? el.class_sections_tables.map((li) => {
//                   return {
//                     ...li,
//                     class_name: el.class_name,
//                   };
//                 })
//               : [];
//           })
//         ).map((el) => {
//           return {
//             section: el.section,
//             class_name: el.class_name,
//           };
//         });

//         // console.log({ section_insert_data });

//         add_new_session_api({
//           session_year: next_session,
//           class_insert_data,
//           section_insert_data,
//         })
//           .then((res) => {
//             if (res.data.status == 1) {
//               const user_data = encryptData(
//                 SCHOOL_DATA_ENCRYPTION_KEY,
//                 JSON.stringify({
//                   ...parsed_user_data,
//                   session_year: next_session,
//                 })
//               );
//               dispatch(setUser(user_data));
//               dispatch(
//                 setOptions([
//                   ...session_options,
//                   {
//                     label: next_session,
//                     value: next_session,
//                   },
//                 ])
//               );

//               const class_overwrite_data = res.data.class_resp.map((li) => {
//                 return {
//                   ...li,
//                   class: li.class_name,
//                   class_sections_tables: res.data.section_resp.filter((el) => {
//                     return el.class_id == li.id;
//                   }),
//                 };
//               });
//               dispatch(setClasses(class_overwrite_data));
//               OpenNotification("success", "Session created successfully!");
//               dispatch(setloader(false));
//               setTimeout(() => {
//                 navigate("/fee-settings");
//               }, 200);
//             }
//           })
//           .catch((err) => {
//             console.log(err);
//             OpenNotification("danger");
//           });
//       }
//     );
//   };

//   const dotted_div = (
//     <div
//       style={{
//         position: "absolute",
//         left: "-10px",
//         top: "8px",
//         height: "5px",
//         width: "5px",
//         borderRadius: "50%",
//         backgroundColor: "#000",
//       }}
//     >
//       {" "}
//     </div>
//   );

//   return (
//     <>
//       <div className="w-full flex justify-center">
//         <div
//           className="w-[80%] mt-3 py-2"
//           style={{
//             borderRadius: "10px",
//             border: "2px dashed #c9c9c9",
//             backgroundColor: "#fff",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//           }}
//         >
//           <div style={{ width: "33%" }}>
//             <div style={{ width: "100%", textAlign: "center" }}>
//               <h4>Current Session</h4>
//             </div>
//             <div style={{ width: "100%", textAlign: "center" }}>
//               <h5>{current_session}</h5>
//             </div>
//           </div>
//           <div
//             style={{
//               width: "33%",
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//             }}
//           >
//             <ImArrowRight size={25} />
//           </div>
//           <div style={{ width: "33%" }}>
//             <div style={{ width: "100%", textAlign: "center" }}>
//               <h4>New Session</h4>
//             </div>
//             <div style={{ width: "100%", textAlign: "center" }}>
//               <h5>{next_session}</h5>
//             </div>
//           </div>
//           {/**/}
//         </div>
//       </div>
//       <div className="w-full flex justify-center mt-4">
//         <div className="w-[260px] ">
//           <img src={new_icon} style={{ height: "260px", width: "100%" }} />
//           {!is_current_session_exist && (
//             <div
//               style={{
//                 width: "100%",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <Button
//                 variant="solid"
//                 className="w-full"
//                 onClick={add_new_session}
//               >
//                 CREATE NEW SESSION
//               </Button>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="w-full flex justify-center mt-2">
//         {is_current_session_exist ? (
//           <div
//             style={{ maxWidth: "70%", width: "70%", whiteSpace: "wrap" }}
//             className="text-start  mt-3 py-2"
//           >
//             <h5>
//               Session {current_session} is already set up. The following is the
//               checklist to start the new session:
//             </h5>
//             <ul className="mt-1">
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Fee Settings
//               </li>
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Student Settings
//               </li>
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Student Promotion
//               </li>
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Transport Settings
//               </li>
//             </ul>
//           </div>
//         ) : (
//           <div
//             style={{ maxWidth: "70%", width: "70%", whiteSpace: "wrap" }}
//             className="text-start  mt-3 py-2"
//           >
//             <h4>What you'll get in the new session:</h4>
//             <ul className="mt-1">
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Lorem Ipsum is simply dummy text of the printing and typesetting
//                 industry
//               </li>
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Lorem Ipsum is simply dummy text of the printing and typesetting
//                 industry
//               </li>
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Lorem Ipsum is simply dummy text of the printing and typesetting
//                 industry
//               </li>
//               <li className="pb-[4px]" style={{ position: "relative" }}>
//                 {dotted_div}
//                 Lorem Ipsum is simply dummy text of the printing and typesetting
//                 industry
//               </li>
//             </ul>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default Promotion_page;




import { Button } from "components/ui";
import React from "react";
import { ImArrowRight } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { add_new_session_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { encryptData } from "utilities/Store_data";
import { setUser } from "store/auth/userSlice";
import { useNavigate } from "react-router-dom";
import { setloader } from "store/base/commonSlice";
import { setOptions } from "store/base/session_years";
import new_icon from "assets/ui/new_icon.png";
import concat_array from "utilities/Concat_array";
import { setClasses } from "store/base/classSlice";

const Promotion_page = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state?.auth);
  const session_options = useSelector(
    (state) => state.base.session_list.session_options
  );
  const parsed_user_data = JSON.parse(
    CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
      CryptoJS.enc.Utf8
    )
  );
  const current_session = parsed_user_data.session_year;
  function getCurrentSession() {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth(); // 0-indexed: January = 0, December = 11

    // Assuming the session starts from April
    const startYear = currentMonth >= 3 ? currentYear : currentYear - 1;
    const endYearShort = (startYear + 1).toString().slice(-2);

    return `${startYear}-${endYearShort}`;
  }

  const is_current_session_exist = session_options?.find(
    (item) => item?.value == getCurrentSession()
  );

  const next_year = "20" + current_session.split("-")[1];
  const second_year = parseInt(current_session.split("-")[1]) + 1;
  const next_session = next_year + "-" + second_year;
  const class_data = useSelector((state) => state.base.class_data.classes);
  const class_insert_data = class_data.map((el) => {
    return {
      m_class_id: el.m_class_id,
      class_name: el.class_name,
      class_serial: el.class_serial,
      board_id: el.board_id,
      fee_profile: 0,
      fee_installment: 0,
      session_year: next_session,
      deleted: false,
    };
  });
  console.log("class_insert_data", class_insert_data);
  const navigate = useNavigate();

  const add_new_session = () => {
    Openconfirm_dialog(
      "New Session",
      "Do you want to create a new session?",
      () => {
        dispatch(setloader(true));
        const class_insert_data = class_data.map((el) => {
          return {
            m_class_id: el.m_class_id,
            class_name: el.class_name,
            class_serial: el.class_serial,
            board_id: el.board_id,
            fee_profile: 0,
            fee_installment: 0,
            session_year: next_session,
            deleted: false,
          };
        });

        const section_insert_data = concat_array(
          class_data.map((el) => {
            return el.class_sections_tables.length > 0
              ? el.class_sections_tables.map((li) => {
                  return {
                    ...li,
                    class_name: el.class_name,
                  };
                })
              : [];
          })
        ).map((el) => {
          return {
            section: el.section,
            class_name: el.class_name,
          };
        });

        // console.log({ section_insert_data });

        add_new_session_api({
          session_year: next_session,
          class_insert_data,
          section_insert_data,
        })
          .then((res) => {
            if (res.data.status == 1) {
              const user_data = encryptData(
                SCHOOL_DATA_ENCRYPTION_KEY,
                JSON.stringify({
                  ...parsed_user_data,
                  session_year: next_session,
                })
              );
              dispatch(setUser(user_data));
              dispatch(
                setOptions([
                  ...session_options,
                  {
                    label: next_session,
                    value: next_session,
                  },
                ])
              );

              const class_overwrite_data = res.data.class_resp.map((li) => {
                return {
                  ...li,
                  class: li.class_name,
                  class_sections_tables: res.data.section_resp.filter((el) => {
                    return el.class_id == li.id;
                  }),
                };
              });
              dispatch(setClasses(class_overwrite_data));
              OpenNotification("success", "Session created successfully!");
              dispatch(setloader(false));
              setTimeout(() => {
                navigate("/fee-settings");
              }, 200);
            }
          })
          .catch((err) => {
            console.log(err);
            OpenNotification("danger");
          });
      }
    );
  };

  const dotted_div = (
    <div
      style={{
        position: "absolute",
        left: "-10px",
        top: "8px",
        height: "5px",
        width: "5px",
        borderRadius: "50%",
        backgroundColor: "#000",
      }}
    >
      {" "}
    </div>
  );

  return (
    <>
      <div className="w-full flex justify-center">
        <div
          className="w-[80%] mt-3 py-2"
          style={{
            borderRadius: "10px",
            border: "2px dashed #c9c9c9",
            backgroundColor: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ width: "33%" }}>
            <div style={{ width: "100%", textAlign: "center" }}>
              <h4>Current Session</h4>
            </div>
            <div style={{ width: "100%", textAlign: "center" }}>
              <h5>{current_session}</h5>
            </div>
          </div>
          <div
            style={{
              width: "33%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ImArrowRight size={25} />
          </div>
          <div style={{ width: "33%" }}>
            <div style={{ width: "100%", textAlign: "center" }}>
              <h4>New Session</h4>
            </div>
            <div style={{ width: "100%", textAlign: "center" }}>
              <h5>{next_session}</h5>
            </div>
          </div>
          {/**/}
        </div>
      </div>
      <div className="w-full flex justify-center mt-4">
        <div className="w-[260px] ">
          <img src={new_icon} style={{ height: "260px", width: "100%" }} />
          {!is_current_session_exist && (
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="solid"
                className="w-full"
                onClick={add_new_session}
              >
                CREATE NEW SESSION
              </Button>
            </div>
          )}
        </div>
      </div>
      <div className="w-full flex justify-center mt-2">
        {is_current_session_exist ? (
          <div
            style={{ maxWidth: "70%", width: "70%", whiteSpace: "wrap" }}
            className="text-start  mt-3 py-2"
          >
            <h5>
              Session {current_session} is already set up. The following is the
              checklist to start the new session:
            </h5>
            <ul className="mt-1">
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Fee Settings
              </li>
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Student Settings
              </li>
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Student Promotion
              </li>
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Transport Settings
              </li>
            </ul>
          </div>
        ) : (
          <div
            style={{ maxWidth: "70%", width: "70%", whiteSpace: "wrap" }}
            className="text-start  mt-3 py-2"
          >
            <h4>What you'll get in the new session:</h4>
            <ul className="mt-1">
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry
              </li>
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry
              </li>
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry
              </li>
              <li className="pb-[4px]" style={{ position: "relative" }}>
                {dotted_div}
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry
              </li>
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default Promotion_page;
