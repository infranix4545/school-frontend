import { Button, Card } from "components/ui";
import React, { useEffect, useState } from "react";
import {
  HiArrowCircleDown,
  HiArrowCircleUp,
  HiChevronRight,
  HiX,
} from "react-icons/hi";
import { Checkbox } from "components/ui";
import AddSubjectTable from "./AddSubjectTable";
import {
  create_st_paid_subjects,
  remove_st_paid_subjects,
  student_settings_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { CgRemove } from "react-icons/cg";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import subject_pic from "assets/ui/subject_choice.png";

const Subject = ({
  promotion_id,
  subject_arr,
  org_sub_arr,
  paid_subjects,
  setpaid_subjects,
  setsubject_arr,
  student_settings,
  reg_no,
  student_details,
  get_subjects,
  class_id,
  matches,
}) => {
  // const [checkboxList, setcheckboxList] = useState([])
  const [selectBox, setSelectBox] = useState(true);
  // const [selected_sub_arr, setselected_sub_arr] = useState([]);
  // const [selected_flag, setselected_flag] = useState(false);
  const [selected_subjects, setselected_subjects] = useState([]);
  // const [org_sub_arr, setorg_sub_arr] = useState()

  const paidIds = Array.isArray(paid_subjects)
    ? paid_subjects.map((li) => li.id)
    : [];

  const sub_arr = subject_arr?.filter((er) => !paidIds.includes(er.id));


  const check_subject = (val) => {
    // if (selected_subjects.length > 0) {
    //   create_st_paid_subjects({ selected_subjects, promotion_id }).then(
    //     (res) => {
    //       console.log(res);
    //       OpenNotification("success", "Subject selected successfully!");
    //       const res_ids = res.data.resp.map((li) => {
    //         return li.subject_id;
    //       });
    //       const paid_st_data = selected_subjects.map((el) => {
    //         if (res_ids.includes(el.id)) {
    //           return {
    //             ...el,
    //             student_subjects: res.data.resp.filter((it) => {
    //               return it.subject_id == el.id;
    //             }),
    //           };
    //         }
    //         return el;
    //       });
    //       setsubject_arr(
    //         sub_arr.filter((item, ind) => {
    //           return !selected_subjects.includes(item);
    //         })
    //       );
    //       setpaid_subjects([
    //         ...paid_st_data,
    //         ...paid_subjects.filter((el) => {
    //           return !selected_subjects
    //             .map((li) => {
    //               return parseInt(li.id);
    //             })
    //             .includes(parseInt(el?.id));
    //         }),
    //       ]);
    //       setselected_subjects([]);
    //     }
    //   );
    // } else {
    //   OpenNotification("danger", "Select atleast one subject!");
    // }

    if (selected_subjects.length > 0) {
      // Map selected subjects to create the new structure
      const paid_st_data = selected_subjects.map((el) => ({
        ...el,
        student_subjects: [], // Add an empty array or desired default value
      }));

      // Update `sub_arr` by removing the selected subjects
      setsubject_arr(
        sub_arr.filter((item) => !selected_subjects.includes(item))
      );

      // Concatenate `paid_st_data` with the existing `paid_subjects` excluding duplicates
      setpaid_subjects([
        ...paid_st_data,
        ...paid_subjects.filter((el) => {
          return !selected_subjects
            .map((li) => parseInt(li.id))
            .includes(parseInt(el?.id));
        }),
      ]);

      // Clear the selected subjects
      // setselected_subjects([]);

      // Notify success
      // OpenNotification("success", "Subject selected successfully!");
    } else {
      OpenNotification("danger", "Select at least one subject!");
    }
  };

  const remove_paid_subject = (item) => {
    // console.log("item", item);
    const paid_amount = (item?.price * item?.exemption) / 100;
    const exempt_amount = item?.price - paid_amount;
    // console.log(exempt_amount);
    const updatedPaidSubjects = paid_subjects.filter((el) => el.id !== item?.id);

    // Sum remaining paid subjects
    const remainingTotal = updatedPaidSubjects.reduce(
      (sum, subj) => sum + (subj.price || 0),
      0
    );
    remove_st_paid_subjects({
      id: item.student_subjects?.[0]?.id,
      // flag_status: paid_subjects.length == 1 ? 1 : 0,
      flag_status: remainingTotal <= 0 ? 1 : 0,
      reg_no,
      exempt_amount,
      paid_amount: item?.price,
      // final_amt,
      p_id: student_details?.promotion_table?.id
    })
      .then((res) => {
        OpenNotification("success", "Deleted successfully!");
        setsubject_arr([
          {
            ...item,
            exemption: 0,
          },
          ...sub_arr,
        ]);
        setpaid_subjects(
          paid_subjects.filter((el) => {
            return el.id != item?.id;
          })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const [filt_value, setfilt_value] = useState("");

  useEffect(() => {
    if (filt_value == "") {
      setsubject_arr(org_sub_arr);
    } else {
      setsubject_arr(
        subject_arr.filter((el) => {
          return JSON.stringify(el.subject)
            .toLowerCase()
            .includes(filt_value.toLowerCase());
        })
      );
    }
  }, [filt_value]);
  useEffect(() => {
    if (subject_arr?.length == 0) {
      get_subjects(student_details?.promotion_table?.class_id)
    }
  }, [subject_arr?.id])
  // const hasEmpty = paid_subjects?.some(item => item.student_subjects.length == 0);
  const hasEmpty = Array.isArray(paid_subjects)
    ? paid_subjects.some(item => (item?.student_subjects?.length ?? 0) === 0)
    : false;
  const [loader, setloader] = useState(false)

  return (
    <>
      <div style={{ display: "flex" }} className="gap-10">
        <div style={{ flex: 1 }} className="w-full sm:max-w-[500px]">
          <Card
            bodyClass="p-0 m-0 flex flex-col justify-between"
            className=" w-full border-1"
          >
            <div>
              {selectBox && (
                <div className="relative">
                  <input
                    className="ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm bg-transparent text-gray-500 dark:text-gray-100"
                    placeholder="Subject here.."
                    value={filt_value}
                    onChange={(e) => {
                      setfilt_value(e.target.value);
                    }}
                  />
                  <div className="absolute  top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2   ">
                    <HiX
                      className="cursor-pointer text-lg"
                      onClick={() => {
                        setfilt_value("");
                      }}
                    />
                  </div>
                </div>
              )}
              {selectBox && (
                <div>
                  <div className="h-[350px] overflow-auto">
                    <div
                      className="flex relative items-center justify-between py-1 pl-4 pr-4 w-full font-bold"
                      style={{
                        backgroundColor: "#F9FAFC",
                        borderBottom: "1px solid #E8E8E8",
                      }}
                    >
                      <span>Subject</span>
                      <span
                        style={{
                          float: "right",
                          marginRight: "0px",
                          position: "absolute",
                          right: 137,
                        }}
                      >
                        Fees
                      </span>
                      <span>Exempt in %</span>
                    </div>
                    <div className="w-full m-0 p-0 gap-y-0 pl-2 pr-2">
                      {sub_arr.map((item, index) => {
                        const item_is_selected = selected_subjects
                          .map((el) => {
                            return el.id;
                          })
                          .includes(item.id);
                        return (
                          <Checkbox
                            color="green-500"
                            className="flex items-center relative rounded-none p-1 w-full hover:bg-slate-100 cursor-pointer user-select h-9 border-b "
                            checked={item_is_selected}
                            onChange={() => {
                              if (item_is_selected) {
                                setselected_subjects(
                                  selected_subjects.filter((el) => {
                                    return el.id != item.id;
                                  })
                                );
                              } else {
                                setselected_subjects([
                                  item,
                                  ...selected_subjects,
                                ]);
                              }
                            }}
                          >
                            <div className="w-full flex items-center justify-between">
                              {item.subject}
                              <span
                                style={{
                                  float: "right",
                                  marginRight: "0px",
                                  position: "absolute",
                                  right: 130,
                                }}
                              >
                                {item.price + "₹"}
                              </span>

                              <input
                                id={"sub_" + (index + 1)}
                                placeholder="0"
                                value={item.exemption}
                                onChange={(e) => {
                                  setsubject_arr(
                                    subject_arr.map((el) => {
                                      if (el.id == item.id) {
                                        return {
                                          ...el,
                                          exemption: e.target.value,
                                        };
                                      } else {
                                        return el;
                                      }
                                    })
                                  );
                                  setselected_subjects(
                                    selected_subjects.map((el) => {
                                      if (el.id == item.id) {
                                        return {
                                          ...el,
                                          exemption: e.target.value,
                                        };
                                      } else {
                                        return el;
                                      }
                                    })
                                  );
                                }}
                                // disabled={!item_is_selected}
                                disabled={!item_is_selected || item.price == 0}

                                style={{
                                  float: "right",
                                  marginRight: "0px",
                                  position: "absolute",
                                  textAlign: "center",
                                  right: 2,
                                  width: "20%",
                                  borderRadius: "5px",
                                  height: "30px",
                                  border:
                                    "1px solid rgb(229 231 235/var(--tw-border-opacity))",
                                }}
                              />
                            </div>
                          </Checkbox>
                        );
                      })}
                      {/*{
                                                sub_arr.map((item, index) => {
                                                    return (
                                                        <div
                                                            onClick={() => {
                                                                const check_val = item.checked == false ? true : false;
                                                                setsub_arr(sub_arr.map((ele, el_id) => {
                                                                    if (el_id == index) {
                                                                        return {
                                                                            ...ele,
                                                                            checked: check_val
                                                                        }
                                                                    }
                                                                    else {
                                                                        return ele;
                                                                    }
                                                                }))
                                                            }}
                                                            key={index}
                                                            className='cursor-pointer w-full flex items-center justify-between hover:bg-slate-100 border-b pt-2 pb-1 px-2'>
                                                            <div
                                                                style={{ width: "85%" }}
                                                            >
                                                                <Checkbox
                                                                    color="green-500"
                                                                    checked={item.checked}>
                                                                    {item.subject}
                                                                </Checkbox>
                                                            </div>
                                                            <span>{item.price}</span>
                                                        </div>
                                                    )
                                                })
                                            }*/}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="p-1">
              <Button
                size="sm"
                shape="none"
                variant="solid"
                block
                onClick={() => {

                  if (student_details) {
                    check_subject(true);
                  } else {
                    OpenNotification("danger", "Please select student first!");
                  }
                }}
              >
                Add
              </Button>
            </div>
          </Card>
        </div>
        {paid_subjects.length > 0 && (
          <div
            style={{ flex: 2 }}
            className="w-full sm:max-w-[400px] h-[400px]  border-b border-solid"
          >
            <Card
              bodyClass="p-0 m-0 "
              className="w-full border-1 h-[400px]  border-b border-solid flex-row"
            >
              <div
                className="w-full overflow-auto h-[355px]"
                style={{ borderRadius: "5px" }}
              >
                <div
                  className="flex items-center justify-between py-2 px-2 w-full font-bold "
                  style={{
                    backgroundColor: "#F9FAFC",
                    borderBottom: "1px solid #E8E8E8",
                    borderRadius: "10px 10px 0px 0px",
                  }}
                >
                  <span>SELECTED SUBJECTS</span>
                </div>
                {paid_subjects.map((item, index) => {
                  return (
                    <div
                      className="flex items-center justify-between py-1 px-2 w-full border-b"
                      style={{}}
                    >
                      <span>
                        {item.subject +
                          "(₹" +
                          item.price +
                          ")" +
                          (item.exemption > 0
                            ? " - " + item.exemption + "% exempt."
                            : "")}
                      </span>
                      <CgRemove
                        className="cursor-pointer"
                        onClick={() => {
                          if (!item?.student_subjects) {
                            setsubject_arr([
                              {
                                ...item,
                                exemption: 0,
                              },
                              ...sub_arr,
                            ]);
                            setpaid_subjects(
                              paid_subjects.filter((el) => {
                                return el.id != item.id;
                              })
                            );
                            return;
                          } else {
                            console.log(item);

                            Openconfirm_dialog(
                              "Delete Subject",
                              "Do you want tod delete this subject?",
                              () => {
                                remove_paid_subject(item);
                              }
                            );
                          }
                          // paid_subjects.slice(paid_subjects.indexOf(item), 1);
                        }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="p-1">
                <Button
                  size="sm"
                  shape="none"
                  variant="solid"
                  block
                  disabled={!hasEmpty}
                  loading={loader}
                  onClick={() => {

                    if (student_details) {
                      setloader(true)
                      create_st_paid_subjects({
                        selected_subjects,
                        promotion_id,
                      }).then((res) => {
                        if (res) {
                          OpenNotification(
                            "success",
                            "Subject selected successfully!"
                          );
                          setloader(false)

                          const subjectsFromRes = res?.data?.student_subjects || [];

                          const updatedPaidSubjects = paid_subjects.map((el, index) => {


                            const matchingSubject = subjectsFromRes.find(
                              (respItem) => respItem?.subject_id === el?.id
                            );


                            if (matchingSubject) {
                              const updatedStudentSubjects = [
                                ...(el.student_subjects || []),
                                {
                                  reg_no: 0,
                                  id: matchingSubject.id,
                                  subject_id: matchingSubject.subject_id,
                                  deleted: matchingSubject.deleted,
                                  exemption: matchingSubject.exemption,
                                  promotion_id: matchingSubject.promotion_id,
                                  createdAt: matchingSubject.createdAt,
                                  updatedAt: matchingSubject.updatedAt,
                                },
                              ];

                              console.log("→ Appending to student_subjects:", updatedStudentSubjects);

                              return {
                                ...el,
                                student_subjects: updatedStudentSubjects,
                              };
                            }

                            console.log("→ No match found. Returning original element.");
                            return el;
                          });

                          console.log("\nStep 4: Final updatedPaidSubjects array:");
                          console.log(JSON.stringify(updatedPaidSubjects, null, 2));

                          // Set updated state
                          setpaid_subjects([...updatedPaidSubjects]);

                          console.log("\nStep 5: setpaid_subjects called with updated data.");


                          setselected_subjects([]); // Reset selected subjects
                        }
                      });
                    } else {
                      OpenNotification(
                        "danger",
                        "Please select a student firstsss!"
                      );
                    }
                  }}
                >
                  Save
                </Button>
              </div>
            </Card>

          </div>
        )}

        <img
          src={subject_pic}
          className={`${matches ? "block" : "hidden"}`}
          style={{
            height: "300px",
            position: "fixed",
            bottom: 15,
            right: 15,
          }}
        />
      </div>
    </>
  );
};

export default Subject;




// import { Button, Card } from "components/ui";
// import React, { useEffect, useState } from "react";
// import {
//   HiArrowCircleDown,
//   HiArrowCircleUp,
//   HiChevronRight,
//   HiX,
// } from "react-icons/hi";
// import { Checkbox } from "components/ui";
// import AddSubjectTable from "./AddSubjectTable";
// import {
//   create_st_paid_subjects,
//   remove_st_paid_subjects,
//   student_settings_api,
// } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";
// import { CgRemove } from "react-icons/cg";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";
// import subject_pic from "assets/ui/subject_choice.png";

// const Subject = ({
//   promotion_id,
//   subject_arr,
//   org_sub_arr,
//   paid_subjects,
//   setpaid_subjects,
//   setsubject_arr,
//   student_settings,
//   reg_no,
//   student_details,
//   get_subjects,
//   class_id,
//   matches,
// }) => {
//   // const [checkboxList, setcheckboxList] = useState([])
//   const [selectBox, setSelectBox] = useState(true);
//   // const [selected_sub_arr, setselected_sub_arr] = useState([]);
//   // const [selected_flag, setselected_flag] = useState(false);
//   const [selected_subjects, setselected_subjects] = useState([]);
//   // const [org_sub_arr, setorg_sub_arr] = useState()

//   const paidIds = Array.isArray(paid_subjects)
//     ? paid_subjects.map((li) => li.id)
//     : [];

//   const sub_arr = subject_arr?.filter((er) => !paidIds.includes(er.id));

//   const check_subject = (val) => {
//     // if (selected_subjects.length > 0) {
//     //   create_st_paid_subjects({ selected_subjects, promotion_id }).then(
//     //     (res) => {
//     //       console.log(res);
//     //       OpenNotification("success", "Subject selected successfully!");
//     //       const res_ids = res.data.resp.map((li) => {
//     //         return li.subject_id;
//     //       });
//     //       const paid_st_data = selected_subjects.map((el) => {
//     //         if (res_ids.includes(el.id)) {
//     //           return {
//     //             ...el,
//     //             student_subjects: res.data.resp.filter((it) => {
//     //               return it.subject_id == el.id;
//     //             }),
//     //           };
//     //         }
//     //         return el;
//     //       });
//     //       setsubject_arr(
//     //         sub_arr.filter((item, ind) => {
//     //           return !selected_subjects.includes(item);
//     //         })
//     //       );
//     //       setpaid_subjects([
//     //         ...paid_st_data,
//     //         ...paid_subjects.filter((el) => {
//     //           return !selected_subjects
//     //             .map((li) => {
//     //               return parseInt(li.id);
//     //             })
//     //             .includes(parseInt(el?.id));
//     //         }),
//     //       ]);
//     //       setselected_subjects([]);
//     //     }
//     //   );
//     // } else {
//     //   OpenNotification("danger", "Select atleast one subject!");
//     // }

//     if (selected_subjects.length > 0) {
//       // Map selected subjects to create the new structure
//       const paid_st_data = selected_subjects.map((el) => ({
//         ...el,
//         student_subjects: [], // Add an empty array or desired default value
//       }));

//       // Update `sub_arr` by removing the selected subjects
//       setsubject_arr(
//         sub_arr.filter((item) => !selected_subjects.includes(item))
//       );

//       // Concatenate `paid_st_data` with the existing `paid_subjects` excluding duplicates
//       setpaid_subjects([
//         ...paid_st_data,
//         ...paid_subjects.filter((el) => {
//           return !selected_subjects
//             .map((li) => parseInt(li.id))
//             .includes(parseInt(el?.id));
//         }),
//       ]);

//       // Clear the selected subjects
//       // setselected_subjects([]);

//       // Notify success
//       // OpenNotification("success", "Subject selected successfully!");
//     } else {
//       OpenNotification("danger", "Select at least one subject!");
//     }
//   };

//   const remove_paid_subject = (item) => {
//     remove_st_paid_subjects({
//       id: item.student_subjects[0].id,
//       flag_status: paid_subjects.length == 1 ? 1 : 0,
//       reg_no,
//     })
//       .then((res) => {
//         OpenNotification("success", "Deleted successfully!");
//         setsubject_arr([
//           {
//             ...item,
//             exemption: 0,
//           },
//           ...sub_arr,
//         ]);
//         setpaid_subjects(
//           paid_subjects.filter((el) => {
//             return el.id != item.id;
//           })
//         );
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };
//   const [filt_value, setfilt_value] = useState("");

//   useEffect(() => {
//     if (filt_value == "") {
//       setsubject_arr(org_sub_arr);
//     } else {
//       setsubject_arr(
//         subject_arr.filter((el) => {
//           return JSON.stringify(el.subject)
//             .toLowerCase()
//             .includes(filt_value.toLowerCase());
//         })
//       );
//     }
//   }, [filt_value]);
//   useEffect(() => {
//     if (subject_arr?.length == 0) {
//       get_subjects(student_details?.promotion_table?.class_id);
//     }
//   }, [subject_arr?.id]);
//   return (
//     <>
//       <div style={{ display: "flex" }} className="gap-10">
//         <div style={{ flex: 1 }} className="w-full sm:max-w-[500px]">
//           <Card
//             bodyClass="p-0 m-0 flex flex-col justify-between"
//             className=" w-full border-1"
//           >
//             <div>
//               {selectBox && (
//                 <div className="relative">
//                   <input
//                     className="ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm bg-transparent text-gray-500 dark:text-gray-100"
//                     placeholder="Subject here.."
//                     value={filt_value}
//                     onChange={(e) => {
//                       setfilt_value(e.target.value);
//                     }}
//                   />
//                   <div className="absolute  top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2   ">
//                     <HiX
//                       className="cursor-pointer text-lg"
//                       onClick={() => {
//                         // setsubject_arr(subject_arr);
//                         setfilt_value("");
//                       }}
//                     />
//                   </div>
//                 </div>
//               )}
//               {selectBox && (
//                 <div>
//                   <div className="h-[350px] overflow-auto">
//                     <div
//                       className="flex relative items-center justify-between py-1 pl-4 pr-4 w-full font-bold"
//                       style={{
//                         backgroundColor: "#F9FAFC",
//                         borderBottom: "1px solid #E8E8E8",
//                       }}
//                     >
//                       <span>Subject</span>
//                       <span
//                         style={{
//                           float: "right",
//                           marginRight: "0px",
//                           position: "absolute",
//                           right: 137,
//                         }}
//                       >
//                         Fees
//                       </span>
//                       <span>Exempt in %</span>
//                     </div>
//                     <div className="w-full m-0 p-0 gap-y-0 pl-2 pr-2">
//                       {sub_arr.map((item, index) => {
//                         const item_is_selected = selected_subjects
//                           .map((el) => {
//                             return el.id;
//                           })
//                           .includes(item.id);
//                         return (
//                           <Checkbox
//                             color="green-500"
//                             className="flex items-center relative rounded-none p-1 w-full hover:bg-slate-100 cursor-pointer user-select h-9 border-b "
//                             // value={item.id}
//                             checked={item_is_selected}
//                             onChange={() => {
//                               if (item_is_selected) {
//                                 setselected_subjects(
//                                   selected_subjects.filter((el) => {
//                                     return el.id != item.id;
//                                   })
//                                 );
//                               } else {
//                                 setselected_subjects([
//                                   item,
//                                   ...selected_subjects,
//                                 ]);
//                               }
//                             }}
//                           >
//                             <div className="w-full flex items-center justify-between">
//                               {item.subject}
//                               <span
//                                 style={{
//                                   float: "right",
//                                   marginRight: "0px",
//                                   position: "absolute",
//                                   right: 130,
//                                 }}
//                               >
//                                 {item.price + "₹"}
//                               </span>

//                               <input
//                                 id={"sub_" + (index + 1)}
//                                 placeholder="0"
//                                 value={item.exemption}
//                                 onChange={(e) => {
//                                   setsubject_arr(
//                                     subject_arr.map((el) => {
//                                       if (el.id == item.id) {
//                                         return {
//                                           ...el,
//                                           // checked: true,
//                                           exemption: e.target.value,
//                                         };
//                                       } else {
//                                         return el;
//                                       }
//                                     })
//                                   );
//                                   setselected_subjects(
//                                     selected_subjects.map((el) => {
//                                       if (el.id == item.id) {
//                                         return {
//                                           ...el,
//                                           exemption: e.target.value,
//                                         };
//                                       } else {
//                                         return el;
//                                       }
//                                     })
//                                   );
//                                 }}
//                                 disabled={!item_is_selected}
//                                 style={{
//                                   float: "right",
//                                   marginRight: "0px",
//                                   position: "absolute",
//                                   textAlign: "center",
//                                   // paddingLeft: "6px",
//                                   right: 2,
//                                   width: "20%",
//                                   borderRadius: "5px",
//                                   height: "30px",
//                                   border:
//                                     "1px solid rgb(229 231 235/var(--tw-border-opacity))",
//                                 }}
//                               />
//                             </div>
//                           </Checkbox>
//                         );
//                       })}
//                       {/*{
//                                                 sub_arr.map((item, index) => {
//                                                     return (
//                                                         <div
//                                                             onClick={() => {
//                                                                 const check_val = item.checked == false ? true : false;
//                                                                 setsub_arr(sub_arr.map((ele, el_id) => {
//                                                                     if (el_id == index) {
//                                                                         return {
//                                                                             ...ele,
//                                                                             checked: check_val
//                                                                         }
//                                                                     }
//                                                                     else {
//                                                                         return ele;
//                                                                     }
//                                                                 }))
//                                                             }}
//                                                             key={index}
//                                                             className='cursor-pointer w-full flex items-center justify-between hover:bg-slate-100 border-b pt-2 pb-1 px-2'>
//                                                             <div
//                                                                 style={{ width: "85%" }}
//                                                             >
//                                                                 <Checkbox
//                                                                     color="green-500"
//                                                                     checked={item.checked}>
//                                                                     {item.subject}
//                                                                 </Checkbox>
//                                                             </div>
//                                                             <span>{item.price}</span>
//                                                         </div>
//                                                     )
//                                                 })
//                                             }*/}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//             <div className="p-1">
//               <Button
//                 size="sm"
//                 shape="none"
//                 variant="solid"
//                 block
//                 onClick={() => {
//                   console.log("student_details", student_details);

//                   if (student_details) {
//                     check_subject(true);
//                   } else {
//                     OpenNotification("danger", "Please select student first!");
//                   }
//                 }}
//               >
//                 Add
//               </Button>
//             </div>
//           </Card>
//         </div>
//         {paid_subjects.length > 0 && (
//           <div
//             style={{ flex: 2 }}
//             className="w-full sm:max-w-[400px] h-[400px]  border-b border-solid"
//           >
//             <Card
//               bodyClass="p-0 m-0 "
//               className="w-full border-1 h-[400px]  border-b border-solid flex-row"
//             >
//               <div
//                 className="w-full overflow-auto h-[355px]"
//                 style={{ borderRadius: "5px" }}
//               >
//                 <div
//                   className="flex items-center justify-between py-2 px-2 w-full font-bold "
//                   style={{
//                     backgroundColor: "#F9FAFC",
//                     borderBottom: "1px solid #E8E8E8",
//                     borderRadius: "10px 10px 0px 0px",
//                   }}
//                 >
//                   <span>SELECTED SUBJECTS</span>
//                 </div>
//                 {paid_subjects.map((item, index) => {
//                   return (
//                     <div
//                       className="flex items-center justify-between py-1 px-2 w-full border-b"
//                       style={{}}
//                     >
//                       <span>
//                         {item.subject +
//                           "(₹" +
//                           item.price +
//                           ")" +
//                           (item.exemption > 0
//                             ? " - " + item.exemption + "% exempt."
//                             : "")}
//                       </span>
//                       <CgRemove
//                         className="cursor-pointer"
//                         onClick={() => {
//                           if (item?.student_subjects?.length == 0) {
//                             setsubject_arr([
//                               {
//                                 ...item,
//                                 exemption: 0,
//                               },
//                               ...sub_arr,
//                             ]);
//                             setpaid_subjects(
//                               paid_subjects.filter((el) => {
//                                 return el.id != item.id;
//                               })
//                             );
//                             return;
//                           } else {
//                             Openconfirm_dialog(
//                               "Delete Subject",
//                               "Do you want tod delete this subject?",
//                               () => {
//                                 remove_paid_subject(item);
//                               }
//                             );
//                           }
//                           // paid_subjects.slice(paid_subjects.indexOf(item), 1);
//                         }}
//                       />
//                     </div>
//                   );
//                 })}
//               </div>
//               <div className="p-1">
//                 <Button
//                   size="sm"
//                   shape="none"
//                   variant="solid"
//                   block
//                   onClick={() => {
//                     if (student_details) {
//                       create_st_paid_subjects({
//                         selected_subjects,
//                         promotion_id,
//                       }).then((res) => {
//                         if (res) {
//                           OpenNotification(
//                             "success",
//                             "Subject selected successfully!"
//                           );
//                           // Update `paid_subjects` array
//                           const updatedPaidSubjects = paid_subjects.map(
//                             (el) => {
//                               // Check if the subject matches the response's subject_id
//                               const matchingSubject = res?.data?.resp.find(
//                                 (respItem) => respItem.subject_id === el.id
//                               );
//                               if (matchingSubject) {
//                                 return {
//                                   ...el,
//                                   student_subjects: [
//                                     ...el.student_subjects,
//                                     {
//                                       reg_no: 0,
//                                       id: matchingSubject.id,
//                                       subject_id: matchingSubject.subject_id,
//                                       deleted: matchingSubject.deleted,
//                                       exemption: matchingSubject.exemption,
//                                       promotion_id:
//                                         matchingSubject.promotion_id,
//                                       createdAt: matchingSubject.createdAt,
//                                       updatedAt: matchingSubject.updatedAt,
//                                     },
//                                   ],
//                                 };
//                               }
//                               return el; // Keep other subjects unchanged
//                             }
//                           );

//                           setpaid_subjects(updatedPaidSubjects);
//                           setselected_subjects([]); // Reset selected subjects
//                         }
//                       });
//                     } else {
//                       OpenNotification(
//                         "danger",
//                         "Please select a student firstsss!"
//                       );
//                     }
//                   }}
//                 >
//                   Save
//                 </Button>
//               </div>
//             </Card>
//           </div>
//         )}

//         <img
//           src={subject_pic}
//           className={`${matches ? "block" : "hidden"}`}
//           style={{
//             height: "300px",
//             position: "fixed",
//             bottom: 15,
//             right: 15,
//           }}
//         />
//       </div>
//     </>
//   );
// };

// export default Subject;
