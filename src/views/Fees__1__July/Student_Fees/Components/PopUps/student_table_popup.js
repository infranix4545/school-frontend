import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  FormContainer,
  FormItem,
  Select,
  Input,
  Table,
  InputGroup,
  toast,
  Notification,
} from "components/ui";
import {
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineSearch,
  HiPhone,
  HiX,
} from "react-icons/hi";
import { ImTable } from "react-icons/im";
import CryptoJS from 'crypto-js';
import Student_table from "./Tables/student_table";
import { useDispatch, useSelector } from "react-redux";
import Fee_history from "./Fee_history";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { get_classes } from "services/SchoolService";
import { setClasses } from "store/base/classSlice";
import { encryptData } from "utilities/Store_data";
import { setUser } from "store/auth/userSlice";
const { Tr, Th, Td, THead, TBody } = Table;
// const Student_table_poppup = (props) => {
//   const {
//     widthPop,
//     matches,
//     get_student_fee_func,
//     student_profile,
//     setreg_no,
//     reg_no,
//     flag_1,
//     get_student_details,
//     flag,
//     setflag,
//     setstudent_details_data,
//     student_details_data,
//     setstudent_details,
//     set_student_selected
//   } = props;
//   const class_data = useSelector((state) => state.base.class_data.classes);

//   const [text, settext] = useState("");
//   const [class_id, setclass_id] = useState(0);
//   const [section_id, setsection_id] = useState(0);
//   const [section_options, setsection_options] = useState([]);
//   const dispatch = useDispatch();
//   const [dialogIsOpen, setIsOpen] = useState(false);
//   const openDialog = () => {
//     setIsOpen(true);
//     settext("");
//     setclass_id(0);
//     setsection_id(0);
//     setsection_options([]);
//   };

//   const onDialogClose = (e) => {
//     console.log("onDialogClose", e);
//     setIsOpen(false);
//     set_student_selected(true)

//   };

//   const onDialogOk = (e) => {
//     console.log("onDialogOk", e);
//     setIsOpen(false);
//   };

//   function enterKeyPressed(event) {
//     // console.log(event);
//     if (event.charCode == 13) {
//       get_student_fee_func(reg_no);
//       return true;
//     } else {
//       return false;
//     }
//   }

//   const class_options = [
//     {
//       label: "All",
//       value: 0,
//     },
//     ...class_data?.map((el) => {
//       return {
//         label: el.class,
//         value: el.id,
//       };
//     }),
//   ];
//   const inputIcon = (
//     <span
//       className="cursor-pointer"
//       onClick={() => {
//         get_student_fee_func(reg_no);
//       }}
//     >
//       <HiOutlineSearch size={20} />
//     </span>
//   );
//   const { user } = useSelector((state) => state?.auth);
//   const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
//   const current_session = parsed_user_data.session_year;
//   // const session_options = useSelector((state) => state.base.session_list.session_options)
//   const getPreviousSession = (currentSession) => {
//     const [start, end] = currentSession.split('-').map((n) => parseInt(n.trim()));
//     if (isNaN(start) || isNaN(end)) return null;
//     return `${start - 1}-${String(end - 1).slice(-2)}`;
//   };
//   function closeNotification(key) {
//     if (typeof key !== 'string') {
//       key.then((resolvedValue) => {
//         toast.remove(resolvedValue)
//       })
//     } else {
//       toast.remove(key)
//     }
//   }

//   function openNotification() {
//     const notificationKey = toast.push(
//       <Notification title="Alert" duration={0}>
//         <div>
//           {`Switching to session ${getPreviousSession(current_session)}.`}
//           <br />
//           Continue collecting balance fee?
//         </div>

//         <div className="text-right mt-3">
//           <Button
//             size="sm"
//             variant="solid"
//             className="mr-2"
//             onClick={() => {
//               const user_data = encryptData(
//                 SCHOOL_DATA_ENCRYPTION_KEY,
//                 JSON.stringify({
//                   ...parsed_user_data,
//                   session_year: getPreviousSession(current_session),
//                 })
//               );

//               dispatch(setUser(user_data));

//               get_classes({
//                 session_y: getPreviousSession(current_session),
//               })
//                 .then((res) => {
//                   dispatch(
//                     setClasses(
//                       res.data.map((li) => ({
//                         ...li,
//                         class: li.class_name,
//                       }))
//                     )
//                   );

//                   // ✅ Set flag and reload
//                   localStorage.setItem("runFunctionAfterReload", reg_no);

//                   setTimeout(() => {
//                     window.location.reload();
//                   }, 200);
//                 })
//                 .catch((err) => {
//                   console.log(err);
//                 });
//             }}

//           >
//             Confirm
//           </Button>
//           <Button
//             size="sm"
//             onClick={() =>
//               closeNotification(notificationKey)
//             }
//           >
//             Close
//           </Button>
//         </div>
//       </Notification>,
//       { placement: "top-center" }
//     )
//   }
//   useEffect(() => {
//     const val = localStorage.getItem("runFunctionAfterReload")
//     if (val) {
//       setreg_no(val)
//       get_student_fee_func(val);
//       localStorage.removeItem("runFunctionAfterReload");
//     }
//   }, []);

//   return (
//     <div>
//       <div
//         className={
//           " items-center pr-3" +
//           (matches ? " flex justify-between mt-3 mb-4" : "my-3")
//         }
//       >
//         <div className="flex " style={{ width: "300px" }}>
//           {flag_1 && (
//             <Input
//               size="sm"
//               id="reg_no"
//               placeholder="type reg no. and click enter"
//               className="ml-3"
//               style={{
//                 boxShadow:
//                   "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
//               }}
//               value={reg_no}
//               onChange={(e) => {
//                 setreg_no(e.target.value);
//               }}
//               type={"text"}
//               suffix={inputIcon}
//               onKeyPress={enterKeyPressed}
//             />
//           )}
//           &nbsp;
//           <Button
//             size="sm"
//             className="border border-gray-400"
//             style={{
//               boxShadow:
//                 "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
//             }}
//             icon={<ImTable size={20} />}
//             onClick={() => openDialog()}
//           ></Button>
//         </div>
//         <div className="flex flex-1 mr-4 justify-end flex-end ">
//           {student_profile?.prev_year_balance > 0 && (
//             <span className="cursor-pointer text-sm font-semibold" onClick={openNotification}>
//               Outstanding fee for Session {getPreviousSession(current_session)} is :{" "}
//               <span className="text-[16px] font-semibold text-black">
//                 ₹{student_profile.prev_year_balance}
//               </span>
//             </span>

//           )}

//         </div>
//         {flag_1 && (
//           <Fee_history
//             flag={flag}
//             setflag={setflag}
//             reg_no={reg_no}
//             class_id={class_id}
//             student_profile={student_profile}
//           />
//         )}
//       </div>
//       <Dialog
//         contentClassName="p-0 overflow-hidden"
//         closable={false}
//         isOpen={dialogIsOpen}
//         onClose={onDialogClose}
//         onRequestClose={onDialogClose}
//         width={700}
//       >
//         <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
//           <h5 className="">Student Table</h5>
//           <h5 className="flex items-center justify-center cursor-pointer">
//             <HiX onClick={onDialogClose} />
//           </h5>
//         </div>
//         <div style={{ marginTop: "10px" }}>
//           <div>
//             <div className="flex justify-around items-center">
//               <Input
//                 type="text"
//                 size={"sm"}
//                 className="w-3/5"
//                 placeholder="Search here.."
//                 value={text}
//                 onChange={(e) => {
//                   settext(e.target.value);
//                 }}
//               />

//               <div className="lg:mx-0 xl:mx-0 mx-1 flex flex-col ">
//                 <InputGroup className="">
//                   <Select
//                     placeholder="Class"
//                     size={"sm"}
//                     options={class_options}
//                     onChange={(e) => {
//                       // console.log(e);
//                       setclass_id(e.value);
//                       const class_Sections = class_data.filter((el) => {
//                         return el.id == e.value;
//                       });
//                       setsection_options(
//                         class_Sections.length > 0
//                           ? class_Sections[0].class_sections_tables.map(
//                             (li) => {
//                               return {
//                                 label: li.section,
//                                 value: li.id,
//                               };
//                             }
//                           )
//                           : []
//                       );
//                       setsection_id(0);
//                     }}
//                     value={
//                       class_options.length > 0
//                         ? class_options.filter((el) => {
//                           return el.id == class_id;
//                         })[0]
//                         : 0
//                     }
//                   />
//                   <Select
//                     placeholder="Section"
//                     size={"sm"}
//                     options={[
//                       {
//                         label: "All",
//                         value: 0,
//                       },
//                       ...section_options,
//                     ]}
//                     onChange={(e) => {
//                       setsection_id(e.value);
//                     }}
//                     value={
//                       section_options.length > 0
//                         ? section_options.filter((el) => {
//                           return el.id == section_id;
//                         })[0]
//                         : 0
//                     }
//                   />
//                 </InputGroup>
//               </div>
//               <div className="lg:mx-0 xl:mx-0 mx-1 flex flex-col">
//                 <Button size={"sm"} icon={<HiOutlineSearch />} />
//               </div>
//             </div>
//           </div>
//           <Student_table
//             text={text}
//             class_id={class_id}
//             section_id={section_id}
//             setreg_no={setreg_no}
//             onDialogClose={onDialogClose}
//             get_student_fee_func={get_student_fee_func}
//             flag_1={flag_1}
//             setstudent_details={setstudent_details}
//             setstudent_details_data={setstudent_details_data}
//             student_details_data={student_details_data}
//             get_student_details={get_student_details}
//           />
//         </div>
//       </Dialog>
//     </div>
//   );
// };

// export default Student_table_poppup;





// import React, { useState } from "react";
// import {
//   Button,
//   Dialog,
//   FormContainer,
//   FormItem,
//   Select,
//   Input,
//   Table,
//   InputGroup,
// } from "components/ui";
// import { Field, Formik, Form } from "formik";
// import useMediaQuery from "@mui/material/useMediaQuery";
// import {
//   HiOutlineEye,
//   HiOutlineEyeOff,
//   HiOutlineSearch,
//   HiPhone,
//   HiX,
// } from "react-icons/hi";
// import { ImTable } from "react-icons/im";
// import history_pic from "../../../../../assets/ui/Frame 11.png";
// import StudentTable from "./Student_Table";
// import Student_table from "./Tables/student_table";
// import { useDispatch, useSelector } from "react-redux";
// import Fee_history from "./Fee_history";
// import { MdSearch } from "react-icons/md";
// import { getStudents } from "../../store/dataSlice";
// const { Tr, Th, Td, THead, TBody } = Table;
const Student_table_poppup = (props) => {
  const {
    widthPop,
    matches,
    get_student_fee_func,
    student_profile,
    setreg_no,
    reg_no,
    flag_1,
    get_student_details,
    flag,
    setflag,
    setstudent_details_data,
    student_details_data,
    setstudent_details,
    set_student_selected,
  } = props;
  const class_data = useSelector((state) => state.base.class_data.classes);

  const [text, settext] = useState("");
  const [class_id, setclass_id] = useState(0);
  const [section_id, setsection_id] = useState(0);
  const [section_options, setsection_options] = useState([]);
  const dispatch = useDispatch();
  const [dialogIsOpen, setIsOpen] = useState(false);
  const openDialog = () => {
    setIsOpen(true);
    settext("");
    setclass_id(0);
    setsection_id(0);
    setsection_options([]);
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
    set_student_selected(true);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };

  function enterKeyPressed(event) {
    // console.log(event);
    if (event.charCode == 13) {
      get_student_fee_func(reg_no);
      return true;
    } else {
      return false;
    }
  }

  const class_options = [
    {
      label: "All",
      value: 0,
    },
    ...class_data?.map((el) => {
      return {
        label: el.class,
        value: el.id,
      };
    }),
  ];
  const inputIcon = (
    <span
      className="cursor-pointer"
      onClick={() => {
        get_student_fee_func(reg_no);
      }}
    >
      <HiOutlineSearch size={20} />
    </span>
  );
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
  const current_session = parsed_user_data.session_year;
  // const session_options = useSelector((state) => state.base.session_list.session_options)
  const getPreviousSession = (currentSession) => {
    const [start, end] = currentSession.split('-').map((n) => parseInt(n.trim()));
    if (isNaN(start) || isNaN(end)) return null;
    return `${start - 1}-${String(end - 1).slice(-2)}`;
  };
  function closeNotification(key) {
    if (typeof key !== 'string') {
      key.then((resolvedValue) => {
        toast.remove(resolvedValue)
      })
    } else {
      toast.remove(key)
    }
  }

  function openNotification() {
    const notificationKey = toast.push(
      <Notification title="Alert" duration={0}>
        <div>
          {`Switching to session ${getPreviousSession(current_session)}.`}
          <br />
          Continue collecting balance fee?
        </div>

        <div className="text-right mt-3">
          <Button
            size="sm"
            variant="solid"
            className="mr-2"
            onClick={() => {
              const user_data = encryptData(
                SCHOOL_DATA_ENCRYPTION_KEY,
                JSON.stringify({
                  ...parsed_user_data,
                  session_year: getPreviousSession(current_session),
                })
              );

              dispatch(setUser(user_data));

              get_classes({
                session_y: getPreviousSession(current_session),
              })
                .then((res) => {
                  dispatch(
                    setClasses(
                      res.data.map((li) => ({
                        ...li,
                        class: li.class_name,
                      }))
                    )
                  );

                  // ✅ Set flag and reload
                  localStorage.setItem("runFunctionAfterReload", reg_no);

                  setTimeout(() => {
                    window.location.reload();
                  }, 200);
                })
                .catch((err) => {
                  console.log(err);
                });
            }}

          >
            Confirm
          </Button>
          <Button
            size="sm"
            onClick={() =>
              closeNotification(notificationKey)
            }
          >
            Close
          </Button>
        </div>
      </Notification>,
      { placement: "top-center" }
    )
  }
  useEffect(() => {
    const val = localStorage.getItem("runFunctionAfterReload")
    if (val) {
      setreg_no(val)
      get_student_fee_func(val);
      localStorage.removeItem("runFunctionAfterReload");
    }
  }, []);
  return (
    <div>
      <div
        className={
          "flex items-center justify-between pr-3 " +
          (matches ? " flex justify-between mt-3 mb-4" : "my-3")
        }
      >
        <div className="flex " style={{ width: "300px" }}>
          {flag_1 && (
            <Input
              size="sm"
              id="reg_no"
              placeholder="type reg no. and click enter"
              className="ml-3"
              style={{
                boxShadow:
                  "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
              }}
              value={reg_no}
              onChange={(e) => {
                setreg_no(e.target.value);
              }}
              type={"text"}
              suffix={inputIcon}
              onKeyPress={enterKeyPressed}
            />
          )}
          &nbsp;
          <Button
            size="sm"
            className="border border-gray-400"
            style={{
              boxShadow:
                "rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px",
            }}
            icon={<ImTable size={20} />}
            onClick={() => openDialog()}
          ></Button>
        </div>
        <div className="flex flex-1 mr-4 justify-end flex-end ">
          {student_profile?.prev_year_balance > 0 && (
            <span className="cursor-pointer text-sm font-semibold" onClick={openNotification}>
              Outstanding fee for Session {getPreviousSession(current_session)} is :{" "}
              <span className="text-[16px] font-semibold text-black">
                ₹{student_profile.prev_year_balance}
              </span>
            </span>

          )}

        </div>
        {flag_1 && (
          <Fee_history
            flag={flag}
            setflag={setflag}
            reg_no={reg_no}
            class_id={class_id}
            student_profile={student_profile}
          />
        )}
      </div>
      <Dialog
        contentClassName="p-0 overflow-hidden"
        closable={false}
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
        width={700}
      >
        <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
          <h5 className="">Student Table</h5>
          <h5 className="flex items-center justify-center cursor-pointer">
            <HiX onClick={onDialogClose} />
          </h5>
        </div>
        <div style={{ marginTop: "10px" }}>
          <div>
            <div className="flex justify-around items-center">
              <Input
                type="text"
                size={"sm"}
                className="w-3/5"
                placeholder="Search here.."
                value={text}
                onChange={(e) => {
                  settext(e.target.value);
                }}
              />

              <div className="lg:mx-0 xl:mx-0 mx-1 flex flex-col ">
                <InputGroup className="">
                  <Select
                    placeholder="Class"
                    size={"sm"}
                    options={class_options}
                    onChange={(e) => {
                      // console.log(e);
                      setclass_id(e.value);
                      const class_Sections = class_data.filter((el) => {
                        return el.id == e.value;
                      });
                      setsection_options(
                        class_Sections.length > 0
                          ? class_Sections[0].class_sections_tables.map(
                            (li) => {
                              return {
                                label: li.section,
                                value: li.id,
                              };
                            }
                          )
                          : []
                      );
                      setsection_id(0);
                    }}
                    value={
                      class_options.length > 0
                        ? class_options.filter((el) => {
                          return el.id == class_id;
                        })[0]
                        : 0
                    }
                  />
                  <Select
                    placeholder="Section"
                    size={"sm"}
                    options={[
                      {
                        label: "All",
                        value: 0,
                      },
                      ...section_options,
                    ]}
                    onChange={(e) => {
                      setsection_id(e.value);
                    }}
                    value={
                      section_options.length > 0
                        ? section_options.filter((el) => {
                          return el.id == section_id;
                        })[0]
                        : 0
                    }
                  />
                </InputGroup>
              </div>
              <div className="lg:mx-0 xl:mx-0 mx-1 flex flex-col">
                <Button size={"sm"} icon={<HiOutlineSearch />} />
              </div>
            </div>
          </div>
          <Student_table
            text={text}
            class_id={class_id}
            section_id={section_id}
            setreg_no={setreg_no}
            onDialogClose={onDialogClose}
            get_student_fee_func={get_student_fee_func}
            flag_1={flag_1}
            setstudent_details={setstudent_details}
            setstudent_details_data={setstudent_details_data}
            student_details_data={student_details_data}
            get_student_details={get_student_details}
          />
        </div>
      </Dialog>
    </div>
  );
};

export default Student_table_poppup;
