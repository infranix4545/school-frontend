// import React from "react";
// import { Select, Switcher, Tooltip } from "components/ui";
// import { HiOutlineTrash } from "react-icons/hi";
// import Openconfirm_dialog from "utilities/Confirm_Dialog";

// const Teacher_subject_table = ({ prop_data }) => {
//   const { tableData, teacher_list, filterData, setteacher_subjects } =
//     prop_data;
//   const delete_elem = (item, id) => {
//     setteacher_subjects(
//       tableData.map((el) => {
//         const t_data = el.teacher_subjects.filter((li) => {
//           return li != item;
//         });
//         if (el.id == id) {
//           return {
//             ...el,
//             teacher_subjects: t_data,
//           };
//         } else {
//           return el;
//         }
//       })
//     );
//   };
//   return (
//     <>
//       <div className="col-span-2 m-2">
//         <div className="table-wrp block h-[76vh] overflow-auto ">
//           <table className="w-full">
//             <thead
//               className="border sticky -top-1"
//               style={{ backgroundColor: "#F9FAFC", zIndex: "10" }}
//             >
//               <tr>
//                 <th
//                   scope="col"
//                   className="pl-3 text-[14px] font-semibold px-2 py-[7px] text-left"
//                 >
//                   {"#"}
//                 </th>
//                 <th
//                   scope="col"
//                   className="text-[14px] font-semibold px-2 py-[7px] text-left"
//                 >
//                   {"Subject"}
//                 </th>
//                 <th
//                   scope="col"
//                   className="text-[14px] font-semibold px-2 py-[7px] text-left"
//                 >
//                   {"Teacher"}
//                 </th>
//                 <th
//                   scope="col"
//                   className="text-[14px] font-semibold px-2 py-[7px] text-left"
//                 >
//                   {"Class Teacher"}
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {tableData.length > 0 &&
//                 tableData
//                   ?.sort((a, b) => {
//                     const labelA = a.subject.toUpperCase(); // Ignore upper and lowercase
//                     const labelB = b.subject.toUpperCase(); // Ignore upper and lowercase
//                     if (labelA < labelB) {
//                       return -1;
//                     }
//                     if (labelA > labelB) {
//                       return 1;
//                     }
//                     // names must be equal
//                     return 0;
//                   })
//                   ?.map((item, index) => {
//                     const sr_no = index + 1;
//                     // const teacher_id = item.teacher_subjects[0];
//                     const teacher_data = item.teacher_subjects.filter((el) => {
//                       return el.section_id == filterData.section_id;
//                     })[0];
//                     return (
//                       <tr
//                         key={index}
//                         className="bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100"
//                       >
//                         <td className="pl-3 font-normal text-[14px] px-2 py-[6px] text-left">
//                           {sr_no > 9 ? sr_no : "0" + sr_no}
//                         </td>
//                         <td className="px-2 py-[6px] text-left font-normal text-[14px]">
//                           {item.subject}
//                         </td>
//                         <td className="font-normal text-[14px] px-2 py-[6px] text-left">
//                           <Select
//                             size="sm"
//                             className="w-[350px]"
//                             options={teacher_list}
//                             value={
//                               teacher_data?.section_id
//                                 ? teacher_list.filter((li) => {
//                                     return li.value == teacher_data?.teacher_id;
//                                   })[0]
//                                 : ""
//                             }
//                             onChange={(e) => {
//                               delete_elem(teacher_data, item.id)
//                               const t_obj = teacher_data || {};
//                               const t_arr = tableData.map((el) => {
//                                 if (el.id == item.id) {
//                                   return {
//                                     ...el,
//                                     teacher_subjects: [
//                                       {
//                                         ...t_obj,
//                                         subject_id: item.id,
//                                         teacher_id: e.value,
//                                         section_id: filterData.section_id,
//                                         class_id: filterData.class_id,
//                                       },
//                                     ],
//                                   };
//                                 } else {
//                                   return el;
//                                 }
//                               });
// console.log('t_arr',t_arr);
//                               setteacher_subjects(t_arr);
//                             }}
//                           />
//                         </td>
//                         <td className="font-normal text-[14px] px-2 py-[6px] text-left">
//                           <Switcher
//                             checkedContent="Y"
//                             unCheckedContent="N"
//                             checked={teacher_data?.class_teacher ? true : false}
//                             onClick={(e) => {
//                               const t_obj = teacher_data || {};

//                               const t_arr = tableData.map((el) => {
//                                 if (el.id == item.id) {
//                                   return {
//                                     ...el,
//                                     teacher_subjects: [
//                                       {
//                                         ...t_obj,
//                                         class_teacher:
//                                           teacher_data?.class_teacher == true
//                                             ? false
//                                             : true,
//                                         section_id: filterData.section_id,
//                                         class_id: filterData.section_id,
//                                       },
//                                     ],
//                                   };
//                                 } else {
//                                   return {
//                                     ...el,
//                                     teacher_subjects: el.teacher_subjects.map(
//                                       (elem) => {
//                                         return {
//                                           ...elem,
//                                           class_teacher: false,
//                                         };
//                                       }
//                                     ),
//                                   };
//                                 }
//                               });
//                               setteacher_subjects(t_arr);
//                             }}
//                           />
//                         </td>
//                         <td className="font-normal text-[14px] px-2 py-[6px] text-left">
//                           <Tooltip title={"Delete"}>
//                             <span
//                               className={`cursor-pointer hover:text-red-500 border`}
//                             >
//                               <HiOutlineTrash
//                                 className="text-lg "
//                                 onClick={() => {
//                                   if (teacher_data) {
//                                     Openconfirm_dialog(
//                                       "Delete!",
//                                       "Do you want to remove the assigned subject from this teacher?",
//                                       () => {
//                                         // delete_teacher_subject(item.id);
//                                         delete_elem(teacher_data, item.id);
//                                       }
//                                     );
//                                   }
//                                 }}
//                               />
//                             </span>
//                           </Tooltip>
//                         </td>
//                       </tr>
//                     );
//                   })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Teacher_subject_table;






import React from "react";
import { Select, Switcher, Tooltip } from "components/ui";
import { HiOutlineTrash } from "react-icons/hi";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { useMediaQuery } from "@mui/material";

const Teacher_subject_table = ({ prop_data }) => {
  const { tableData, teacher_list, filterData, setteacher_subjects } =
    prop_data;
  const delete_elem = (item, id) => {
    setteacher_subjects(
      tableData.map((el) => {
        const t_data = el.teacher_subjects.filter((li) => {
          return li != item;
        });
        if (el.id == id) {
          return {
            ...el,
            teacher_subjects: t_data,
          };
        } else {
          return el;
        }
      })
    );
  };

const uiMatches = useMediaQuery("(min-width:1152px)");

  return (
    <>
      <div className="col-span-2 m-2">
        <div className="table-wrp block h-[76vh] overflow-auto ">
          <table className="w-full">
            <thead
              className="border sticky -top-1"
              style={{ backgroundColor: "#F9FAFC", zIndex: "10" }}
            >
              <tr className={`${uiMatches ? "" : "text-[13px]"}`}>
                <th
                  scope="col"
                  className="pl-3  font-semibold px-2 py-[7px] text-left"
                >
                  {"#"}
                </th>
                <th
                  scope="col"
                  className=" font-semibold px-2 py-[7px] text-left"
                >
                  {"Subject"}
                </th>
                <th
                  scope="col"
                  className=" font-semibold px-2 py-[7px] text-left"
                >
                  {"Teacher"}
                </th>
                <th
                  scope="col"
                  className=" font-semibold px-2 py-[7px] text-left"
                >
                  {"Class Teacher"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tableData.length > 0 &&
                tableData
                  ?.sort((a, b) => {
                    const labelA = a.subject.toUpperCase(); // Ignore upper and lowercase
                    const labelB = b.subject.toUpperCase(); // Ignore upper and lowercase
                    if (labelA < labelB) {
                      return -1;
                    }
                    if (labelA > labelB) {
                      return 1;
                    }
                    // names must be equal
                    return 0;
                  })
                  ?.map((item, index) => {
                    const sr_no = index + 1;
                    // const teacher_id = item.teacher_subjects[0];
                    const teacher_data = item.teacher_subjects.filter((el) => {
                      return el.section_id == filterData.section_id;
                    })[0];
                    return (
                      <tr
                        key={index}
                        className={`bg-white cursor-pointer border transition duration-300 ease-in-out hover:bg-gray-100 ${uiMatches ? "" : "text-[12px]"}`}
                      >
                        <td className="pl-3 font-normal  px-2 py-[6px] text-left">
                          {sr_no > 9 ? sr_no : "0" + sr_no}
                        </td>
                        <td className="px-2 py-[6px] text-left font-normal ">
                          {item.subject}
                        </td>
                        <td className="font-normal  px-2 py-[6px] text-left">
                          <Select
                            size="sm"
                            className="w-[350px]"
                            options={teacher_list}
                            value={
                              teacher_data?.section_id
                                ? teacher_list.filter((li) => {
                                    return li.value == teacher_data?.teacher_id;
                                  })[0]
                                : ""
                            }
                            onChange={(e) => {
                              delete_elem(teacher_data, item.id)
                              const t_obj = teacher_data || {};
                              const t_arr = tableData.map((el) => {
                                if (el.id == item.id) {
                                  return {
                                    ...el,
                                    teacher_subjects: [
                                      {
                                        ...t_obj,
                                        subject_id: item.id,
                                        teacher_id: e.value,
                                        section_id: filterData.section_id,
                                        class_id: filterData.class_id,
                                      },
                                    ],
                                  };
                                } else {
                                  return el;
                                }
                              });
console.log('t_arr',t_arr);
                              setteacher_subjects(t_arr);
                            }}
                          />
                        </td>
                        <td className="font-normal  px-2 py-[6px] text-left">
                          <Switcher
                            checkedContent="Y"
                            unCheckedContent="N"
                            checked={teacher_data?.class_teacher ? true : false}
                            onClick={(e) => {
                              const t_obj = teacher_data || {};

                              const t_arr = tableData.map((el) => {
                                if (el.id == item.id) {
                                  return {
                                    ...el,
                                    teacher_subjects: [
                                      {
                                        ...t_obj,
                                        class_teacher:
                                          teacher_data?.class_teacher == true
                                            ? false
                                            : true,
                                        section_id: filterData.section_id,
                                        class_id: filterData.section_id,
                                      },
                                    ],
                                  };
                                } else {
                                  return {
                                    ...el,
                                    teacher_subjects: el.teacher_subjects.map(
                                      (elem) => {
                                        return {
                                          ...elem,
                                          class_teacher: false,
                                        };
                                      }
                                    ),
                                  };
                                }
                              });
                              setteacher_subjects(t_arr);
                            }}
                          />
                        </td>
                        <td className="font-normal  px-2 py-[6px] text-left">
                          <Tooltip title={"Delete"}>
                            <span
                              className={`cursor-pointer hover:text-red-500 border`}
                            >
                              <HiOutlineTrash
                                className="text-lg "
                                onClick={() => {
                                  if (teacher_data) {
                                    Openconfirm_dialog(
                                      "Delete!",
                                      "Do you want to remove the assigned subject from this teacher?",
                                      () => {
                                        // delete_teacher_subject(item.id);
                                        delete_elem(teacher_data, item.id);
                                      }
                                    );
                                  }
                                }}
                              />
                            </span>
                          </Tooltip>
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Teacher_subject_table;