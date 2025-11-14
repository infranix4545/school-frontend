// import { Button, Card, Checkbox, Input } from "components/ui";
// import React, { useEffect, useRef, useState } from "react";
// import { CiPercent } from "react-icons/ci";
// import { IoMdArrowDropright } from "react-icons/io";
// import FeeexemTable from "./FeeexemTable";
// import OpenNotification from "utilities/ToastNotification";
// import { HiX } from "react-icons/hi";
// import exemption_pic from "assets/ui/fee_exemption.png";
// import {
//   get_paid_exemptions_api,
//   insert_st_exemptions_api,
// } from "services/SchoolService";

// const FeeExemption = ({
//   class_id,
//   promotion_id,
//   reg_no,
//   student_settings,
//   org_head_arr,
//   head_arr,
//   sethead_arr,
//   paid_exemptions,
//   setpaid_exemptions,
//   get_headers,
// }) => {
//   const inputRef = useRef([]);
//   const get_paid_exemptions = () => {
//     if (promotion_id > 0)
//       get_paid_exemptions_api({
//         class_id: class_id,
//         promotion_id: promotion_id,
//       })
//         .then((res) => {
//           setpaid_exemptions(
//             res.data.map((el) => {
//               return {
//                 ...el,
//                 fee_header: el.fee_header.fee_header,
//                 exemp: el.exemption,
//                 checked: false,
//               };
//             })
//           );
//         })
//         .catch((err) => {
//           console.log(err);
//         });
//   };
//   const [selected_fee_arr, setselected_fee_arr] = useState([]);
//   const [selected_exemptions, setselected_exemptions] = useState([]);

//   const [head_label, sethead_label] = useState(head_arr[0]);
//   const [head_value, sethead_value] = useState("");
//   // const [org_head_arr, setorg_head_arr] = useState(head_arr);

//   // const add_fee_exemption = () => {
//   //   const fault_arr = h_arr.filter((ele) => {
//   //     return ele.checked && !(ele.exemp && ele.exemp > 0);
//   //   });
//   //   const new_arr = [
//   //     ...h_arr.filter((ele) => {
//   //       return ele.checked && ele.exemp && ele.exemp > 0;
//   //     }),
//   //     ...paid_exemptions,
//   //   ];

//   //   const new_exemp = h_arr.filter((ele) => {
//   //     return ele.checked && ele.exemp && ele.exemp > 0;
//   //   });

//   //   if (fault_arr?.length == 0) {
//   //     // insert_st_exemptions_api({
//   //     //   promotion_id,
//   //     // exemptions: new_exemp.map((el) => {
//   //     //   return {
//   //     //     fee_header_id: el.id,
//   //     //     exemption: el.exemp,
//   //     //     exempted_by: 1,
//   //     //     promotion_id,
//   //     //   };
//   //     // }),
//   //     // })
//   //     //   .then((res) => {
//   //     //     OpenNotification("success", "Exemption added successfully");
//   //     //     get_paid_exemptions();
//   //     sethead_arr(
//   //       h_arr
//   //         .filter((item, ind) => {
//   //           return !new_arr
//   //             .map((el) => {
//   //               return el.id;
//   //             })
//   //             .includes(item.id);
//   //         })
//   //         .map((li) => {
//   //           return {
//   //             ...li,
//   //             exemp: "",
//   //             checked: false,
//   //           };
//   //         })
//   //     );
//   //     setselected_fee_arr([]);
//   //     // })
//   //     // .catch((err) => {
//   //     //   console.log(err);
//   //     //   OpenNotification("danger", "Some error occurred");
//   //     // });
//   //   } else {
//   //     OpenNotification("danger", "Enter exemption first!");
//   //   }
//   // };
//   const [update_exempted, setupdate_exepmted] = useState([]);
//   const add_fee_exemption = () => {
//     const fault_arr = h_arr.filter((ele) => {
//       return ele.checked && !(ele.exemp && ele.exemp > 0);
//     });

//     const new_exemp = h_arr.filter((ele) => {
//       return ele.checked && ele.exemp && ele.exemp > 0;
//     });

//     if (fault_arr?.length == 0) {
//       // Uncomment and use this block if you want to call an API
//       // insert_st_exemptions_api({
//       //   promotion_id,
//       //   exemptions: new_exemp.map((el) => {
//       //     return {
//       //       fee_header_id: el.id,
//       //       exemption: el.exemp,
//       //       exempted_by: 1,
//       //       promotion_id,
//       //     };
//       //   }),
//       // })
//       //   .then((res) => {
//       //     OpenNotification("success", "Exemption added successfully");
//       //     get_paid_exemptions();

//       // Update `paid_exemptions` by concatenating with `new_exemp`
//       setpaid_exemptions((prev) => [...prev, ...new_exemp]);
//       setupdate_exepmted((prev) => [...prev, ...new_exemp]);
//       sethead_arr(
//         h_arr
//           .filter((item) => {
//             return !new_exemp.map((el) => el.id).includes(item.id);
//           })
//           .map((li) => ({
//             ...li,
//             exemp: "",
//             checked: false,
//           }))
//       );

//       setselected_fee_arr([]);
//       // })
//       // .catch((err) => {
//       //   console.log(err);
//       //   OpenNotification("danger", "Some error occurred");
//       // });
//     } else {
//       OpenNotification("danger", "Enter exemption first!");
//     }
//   };

//   const h_arr = head_arr.filter((el) => {
//     return !paid_exemptions
//       .map((item) => {
//         return item?.fee_header_id;
//       })
//       .includes(el.id);
//   });

//   const [filt_value, setfilt_value] = useState("");

//   useEffect(() => {
//     if (filt_value == "") {
//       sethead_arr(org_head_arr);
//     } else {
//       sethead_arr(
//         head_arr.filter((el) => {
//           return JSON.stringify(el.fee_header)
//             .toLowerCase()
//             .includes(filt_value.toLowerCase());
//         })
//       );
//     }
//   }, [filt_value]);
//   useEffect(() => {
//     if (head_arr?.length == 0) {
//       get_headers(class_id);
//     }
//     get_paid_exemptions();
//   }, []);

//   return (
//     <>
//       <div className="flex flex-wrap gap-8">
//         <div style={{ flex: 1 }} className="w-full md:max-w-[400px] ">
//           <div
//             className="w-full p-0 m-0 flex flex-col justify-between"
//             style={{ border: "1px solid #E8E8E8", borderRadius: "10px" }}
//           >
//             <div className="relative">
//               <input
//                 className="bg-white-500 ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm text-gray-500 dark:text-gray-100"
//                 placeholder="Subject here.."
//                 style={{ borderRadius: "10px 10px 0px 0px" }}
//                 value={filt_value}
//                 onChange={(e) => {
//                   setfilt_value(e.target.value);
//                 }}
//               />
//               <div className="absolute  top-1/2 right-0 transform -translate-x-1/2 -translate-y-1/2   ">
//                 <HiX
//                   className="cursor-pointer text-lg"
//                   onClick={() => {
//                     setfilt_value("");
//                   }}
//                 />
//               </div>
//             </div>
//             <p
//               style={{
//                 backgroundColor: "#F9FAFC",
//                 borderRadius: "10px 10px 0px 0px",
//               }}
//               className="relative flex items-center justify-between border-b p-2 font-semibold cursor-pointer"
//             >
//               <span>Fee head</span>
//               <span style={{ position: "absolute", right: 120 }}>Price</span>
//               <span>Exempt in %</span>
//             </p>
//             <div
//               style={{
//                 backgroundColor: "#fff",
//                 borderRadius: "0px 0px 10px 10px",
//               }}
//               className="h-[335px] overflow-auto"
//             >
//               {h_arr.length > 0 &&
//                 h_arr.map((item, index) => {
//                   return (
//                     <div
//                       key={index}
//                       className={
//                         "relative flex items-center justify-between rounded-none py-1 px-2 hover:bg-slate-100 cursor-pointer user-select border-b"
//                       }
//                     >
//                       <div
//                         onClick={(e) => {
//                           const check_val =
//                             item.checked == false ? true : false;
//                           sethead_arr(
//                             h_arr.map((ele, el_id) => {
//                               if (el_id == index) {
//                                 return {
//                                   ...ele,
//                                   checked: check_val,
//                                 };
//                               } else {
//                                 return ele;
//                               }
//                             })
//                           );
//                           if (check_val) {
//                             document
//                               .getElementById("fee_input" + index)
//                               .focus();
//                           }
//                         }}
//                         style={{
//                           width: "78%",
//                         }}
//                       >
//                         <Checkbox
//                           // checked={selected_fee_arr.length > 0 ? (selected_fee_arr.filter((elem) => { return JSON.stringify(elem) == JSON.stringify(item) }).length ? true : false) : false}
//                           checked={item.checked}
//                           color="green-500"
//                         >
//                           <span>{item.fee_header}</span>
//                         </Checkbox>
//                       </div>
//                       <span style={{ position: "absolute", right: 120 }}>
//                         {"₹ " +
//                           (item.m_fees?.amount
//                             ? item.m_fees?.amount
//                             : item?.m_fees[0]?.amount || 0)}
//                       </span>
//                       <input
//                         // ref={(ref) => (inputRef.current[index] = ref)}
//                         id={"fee_input" + index}
//                         size="sm"
//                         className={"w-20 h-7 border rounded text-center"}
//                         placeholder="%"
//                         value={item.exemp}
//                         onChange={(e) => {
//                           sethead_arr(
//                             h_arr.map((ele, id) => {
//                               console.log({ id, index, ele, item });
//                               if (id == index) {
//                                 return {
//                                   ...ele,
//                                   exemp: e.target.value,
//                                   m_fee: {
//                                     amount: item.m_fees?.amount
//                                       ? item.m_fees?.amount
//                                       : item.m_fees[0]?.amount,
//                                   },
//                                 };
//                               } else {
//                                 return ele;
//                               }
//                             })
//                           );
//                         }}
//                         disabled={!item.checked}
//                       // disabled={selected_fee_arr.length > 0 ? (selected_fee_arr.filter((elem) => { return JSON.stringify(elem) == JSON.stringify(item) }).length ? false : true) : true}
//                       />
//                     </div>
//                   );
//                 })}
//             </div>
//             <div
//               onClick={() => {
//                 add_fee_exemption();
//               }}
//               className={
//                 "flex items-center justify-between rounded-none py-1 px-2 hover:bg-slate-100 cursor-pointer user-select"
//               }
//             >
//               <Button size="sm" variant="solid" className="w-full">
//                 Add
//               </Button>
//             </div>
//           </div>
//         </div>
//         {paid_exemptions.length > 0 && (
//           <div style={{ flex: 2 }} className="w-full md:max-w-[400px]">
//             <Card bodyClass="p-0 m-0" className="w-full ">
//               <FeeexemTable
//                 promotion_id={promotion_id}
//                 paid_exemptions={paid_exemptions}
//                 setpaid_exemptions={setpaid_exemptions}
//                 selected_exemptions={selected_exemptions}
//                 setselected_exemptions={setselected_exemptions}
//                 sethead_arr={sethead_arr}
//                 head_arr={h_arr}
//                 selected_fee_arr={selected_fee_arr}
//                 get_paid_exemptions={get_paid_exemptions}
//                 update_exempted={update_exempted}
//                 setupdate_exepmted={setupdate_exepmted}
//               />
//             </Card>
//           </div>
//         )}

//         <img
//           src={exemption_pic}
//           className="hidden lg:block"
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

// export default FeeExemption;



import { Button, Card, Checkbox, Input } from "components/ui";
import React, { useEffect, useRef, useState } from "react";
import { CiPercent } from "react-icons/ci";
import { IoMdArrowDropright } from "react-icons/io";
import FeeexemTable from "./FeeexemTable";
import OpenNotification from "utilities/ToastNotification";
import { HiX } from "react-icons/hi";
import exemption_pic from "assets/ui/fee_exemption.png";
import {
  get_paid_exemptions_api,
  insert_st_exemptions_api,
} from "services/SchoolService";
import { getKeyData } from "constants/app.constant";
import { useMediaQuery } from "@mui/material";

const FeeExemption = ({
  class_id,
  promotion_id,
  reg_no,
  student_settings,
  org_head_arr,
  head_arr,
  sethead_arr,
  paid_exemptions,
  setpaid_exemptions,
  get_headers,
  student_details,
  matches,
}) => {
  const inputRef = useRef([]);
  const get_paid_exemptions = () => {
    if (promotion_id > 0)
      get_paid_exemptions_api({
        class_id: class_id,
        promotion_id: promotion_id,
      })
        .then((res) => {
          setpaid_exemptions(
            res.data.map((el) => {
              return {
                ...el,
                fee_header: el.fee_header.fee_header,
                exemp: el.exemption,
                checked: false,
              };
            })
          );
        })
        .catch((err) => {
          console.log(err);
        });
  };
  const [selected_fee_arr, setselected_fee_arr] = useState([]);
  const [selected_exemptions, setselected_exemptions] = useState([]);

  const [head_label, sethead_label] = useState(head_arr[0]);
  const [head_value, sethead_value] = useState("");
  // const [org_head_arr, setorg_head_arr] = useState(head_arr);

  // const add_fee_exemption = () => {
  //   const fault_arr = h_arr.filter((ele) => {
  //     return ele.checked && !(ele.exemp && ele.exemp > 0);
  //   });
  //   const new_arr = [
  //     ...h_arr.filter((ele) => {
  //       return ele.checked && ele.exemp && ele.exemp > 0;
  //     }),
  //     ...paid_exemptions,
  //   ];

  //   const new_exemp = h_arr.filter((ele) => {
  //     return ele.checked && ele.exemp && ele.exemp > 0;
  //   });

  //   if (fault_arr?.length == 0) {
  //     // insert_st_exemptions_api({
  //     //   promotion_id,
  //     // exemptions: new_exemp.map((el) => {
  //     //   return {
  //     //     fee_header_id: el.id,
  //     //     exemption: el.exemp,
  //     //     exempted_by: 1,
  //     //     promotion_id,
  //     //   };
  //     // }),
  //     // })
  //     //   .then((res) => {
  //     //     OpenNotification("success", "Exemption added successfully");
  //     //     get_paid_exemptions();
  //     sethead_arr(
  //       h_arr
  //         .filter((item, ind) => {
  //           return !new_arr
  //             .map((el) => {
  //               return el.id;
  //             })
  //             .includes(item.id);
  //         })
  //         .map((li) => {
  //           return {
  //             ...li,
  //             exemp: "",
  //             checked: false,
  //           };
  //         })
  //     );
  //     setselected_fee_arr([]);
  //     // })
  //     // .catch((err) => {
  //     //   console.log(err);
  //     //   OpenNotification("danger", "Some error occurred");
  //     // });
  //   } else {
  //     OpenNotification("danger", "Enter exemption first!");
  //   }
  // };
  const [update_exempted, setupdate_exepmted] = useState([]);
  const add_fee_exemption = () => {
    const fault_arr = h_arr.filter((ele) => {
      return ele.checked && !(ele.exemp && ele.exemp > 0);
    });

    const new_exemp = h_arr.filter((ele) => {
      return ele.checked && ele.exemp && ele.exemp > 0;
    });

    if (fault_arr?.length == 0) {
      // Uncomment and use this block if you want to call an API
      // insert_st_exemptions_api({
      //   promotion_id,
      //   exemptions: new_exemp.map((el) => {
      //     return {
      //       fee_header_id: el.id,
      //       exemption: el.exemp,
      //       exempted_by: 1,
      //       promotion_id,
      //     };
      //   }),
      // })
      //   .then((res) => {
      //     OpenNotification("success", "Exemption added successfully");
      //     get_paid_exemptions();

      // Update `paid_exemptions` by concatenating with `new_exemp`
      setpaid_exemptions((prev) => [...prev, ...new_exemp]);
      setupdate_exepmted((prev) => [...prev, ...new_exemp]);
      sethead_arr(
        h_arr
          .filter((item) => {
            return !new_exemp.map((el) => el.id).includes(item.id);
          })
          .map((li) => ({
            ...li,
            exemp: "",
            checked: false,
          }))
      );

      setselected_fee_arr([]);
      // })
      // .catch((err) => {
      //   console.log(err);
      //   OpenNotification("danger", "Some error occurred");
      // });
    } else {
      OpenNotification("danger", "Enter exemption first!");
    }
  };

  const h_arr = head_arr.filter((el) => {
    return !paid_exemptions
      .map((item) => {
        return item?.fee_header_id;
      })
      .includes(el.id);
  });

  const [filt_value, setfilt_value] = useState("");

  useEffect(() => {
    if (filt_value == "") {
      sethead_arr(org_head_arr);
    } else {
      sethead_arr(
        head_arr.filter((el) => {
          return JSON.stringify(el.fee_header)
            .toLowerCase()
            .includes(filt_value.toLowerCase());
        })
      );
    }
  }, [filt_value]);
  useEffect(() => {
    if (h_arr?.length == 0) {
      get_headers(class_id);
    }
  }, [class_id]);
  function removeDuplicateFeeHeaders(data) {
    const seen = new Set();
    return data.filter(item => {
      if (!item.fee_header) return true; // keep items without fee_header
      if (seen.has(item.fee_header)) return false;
      seen.add(item.fee_header);
      return true;
    });
  }
  // console.log("removeDuplicateFeeHeaders(h_arr)",removeDuplicateFeeHeaders(h_arr));
  // console.log("<=======h_arr======>",h_arr);
  const uiMatches = useMediaQuery("(min-width:1152px)");
  const fee_setting_data = getKeyData("fs");
  return (
    <>
      <div className={`flex flex-wrap ${uiMatches ? "gap-8" : "gap-4"
        } items-stretch"`}>
        <div style={{ flex: 1 }} className="w-full md:w-1/2 md:max-w-[400px]">
          <div
            className="w-full p-0 m-0 flex flex-col justify-between"
            style={{ border: "1px solid #E8E8E8", borderRadius: "10px" }}
          >
            <div className="relative">
              <input
                className="bg-white-500 ring-0 outline-none block w-full p-1 py-2 border-b border-solid text-sm text-gray-500 dark:text-gray-100"
                placeholder="Subject here.."
                style={{ borderRadius: "10px 10px 0px 0px" }}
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
            <p
              style={{
                backgroundColor: "#F9FAFC",
                borderRadius: "10px 10px 0px 0px",
              }}
              className="relative flex items-center justify-between border-b p-2 font-semibold cursor-pointer"
            >
              <span>Fee head</span>
              <span style={{ position: "absolute", right: 120 }}>Price</span>
              <span>Exempt in %</span>
            </p>
            <div
              style={{
                backgroundColor: "#fff",
                borderRadius: "0px 0px 10px 10px",
              }}
              className="h-[335px] overflow-auto"
            >
              {student_details?.promotion_table?.student_type_2 != 2
                ?
                <>
                  {removeDuplicateFeeHeaders(h_arr)?.length > 0 &&
                    removeDuplicateFeeHeaders(h_arr)?.map((item, index) => {
                      return (
                        <div
                          key={index}
                          className={
                            "relative flex items-center justify-between rounded-none py-1 px-2 hover:bg-slate-100 cursor-pointer user-select border-b"
                          }
                        >
                          <div
                            onClick={(e) => {
                              const check_val =
                                item.checked == false ? true : false;
                              sethead_arr(
                                h_arr.map((ele, el_id) => {
                                  if (el_id == index) {
                                    return {
                                      ...ele,
                                      checked: check_val,
                                    };
                                  } else {
                                    return ele;
                                  }
                                })
                              );
                              if (check_val) {
                                document
                                  .getElementById("fee_input" + index)
                                  .focus();
                              }
                            }}
                            style={{
                              width: "78%",
                            }}
                          >
                            <Checkbox
                              checked={item.checked}
                              color="green-500"
                            >
                              <span>{item.fee_header}</span>
                            </Checkbox>
                          </div>
                          <span style={{ position: "absolute", right: 120 }}>
                            {"₹ " +
                              (item.m_fees?.amount
                                ? item.m_fees?.amount
                                : item?.m_fees[0]?.amount || 0)}
                          </span>
                          <input
                            id={"fee_input" + index}
                            size="sm"
                            className={"w-20 h-7 border rounded text-center"}
                            placeholder="%"
                            value={item.exemp}
                            onChange={(e) => {
                              sethead_arr(
                                h_arr.map((ele, id) => {
                                  if (id == index) {
                                    return {
                                      ...ele,
                                      exemp: e.target.value,
                                      m_fee: {
                                        amount: item.m_fees?.amount
                                          ? item.m_fees?.amount
                                          : item.m_fees[0]?.amount,
                                      },
                                    };
                                  } else {
                                    return ele;
                                  }
                                })
                              );
                            }}
                            disabled={!item.checked}
                          />
                        </div>
                      );
                    })}
                </>
                :
                <div className="w-full max-w-md mx-auto ">
                  {fee_setting_data?.filter((item) => item?.fee_type == "RTE")?.map((_, index) => (
                    <div
                      key={index}
                      className="relative flex items-center justify-between rounded-none py-1 px-2 hover:bg-slate-100 cursor-pointer user-select border-b"
                    >
                      <div style={{ width: "78%" }}>
                        <label className="flex items-center space-x-2">
                          <Checkbox
                            // checked={item.checked}
                            color="green-500"
                            disabled={true}
                          >

                          </Checkbox>
                          <span>RTE</span>
                        </label>
                      </div>
                      <span style={{ position: "absolute", right: 120 }}>₹ {_?.particulars}</span>
                      <input
                        id={"fee_input" + index}
                        size="sm"
                        className="w-20 h-7 border rounded text-center"
                        placeholder="%"
                        value={"0"}
                        disabled
                      />
                    </div>
                  ))}
                </div>
              }
            </div>
            <div
              onClick={() => {
                add_fee_exemption();
              }}
              className={
                "flex items-center justify-between rounded-none py-1 px-2 hover:bg-slate-100 cursor-pointer user-select"
              }
            >
              <Button size="sm" variant="solid" className="w-full">
                Add
              </Button>
            </div>
          </div>
        </div>
        {paid_exemptions.length > 0 && (
          <div style={{ flex: 1 }} className="w-full md:w-1/2 md:max-w-[400px]">
            <Card bodyClass="p-0 m-0" className="w-full ">
              <FeeexemTable
                promotion_id={promotion_id}
                paid_exemptions={paid_exemptions}
                setpaid_exemptions={setpaid_exemptions}
                selected_exemptions={selected_exemptions}
                setselected_exemptions={setselected_exemptions}
                sethead_arr={sethead_arr}
                head_arr={h_arr}
                selected_fee_arr={selected_fee_arr}
                get_paid_exemptions={get_paid_exemptions}
                update_exempted={update_exempted}
                setupdate_exepmted={setupdate_exepmted}
              />
            </Card>
          </div>
        )}

        <img
          src={exemption_pic}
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

export default FeeExemption;
