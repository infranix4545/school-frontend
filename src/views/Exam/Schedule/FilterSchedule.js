// import { Button, FormContainer, FormItem, Select } from "components/ui";
// import { sort_az } from "constants/app.constant";
// import React, { useEffect, useRef, useState } from "react";
// import { useSelector } from "react-redux";
// import { get_subjects_api } from "services/SchoolService";
// import OpenNotification from "utilities/ToastNotification";

// const FilterSchedule = ({ inputMinVal, inputMaxVal, date, prop_data }) => {
//   const {
//     update_statedata,
//     state_data,
//     submit_values,
//     reset_values,
//     get_exam_schedule,
//     btn_flag,
//     tt,
//     settt,
//   } = prop_data;
//   const {
//     filterData,
//     exam_options,
//     exam_id,
//     subject_options,
//     subject_id,
//     exam_type,
//     selected_exam_obj,
//     alloted_slots,
//     current_index,
//   } = state_data;
//   const { class_id } = filterData;

//   const class_data = useSelector((state) => state.base.class_data.classes);
//   // console.log(class_data);

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   const get_subjects = (exam_id, e) => {
//     get_subjects_api({
//       class_id: JSON.stringify(class_id),
//     })
//       .then((res) => {
//         const res_data = res.data.rows.map((li) => {
//           return {
//             value: li.id,
//             label: li.subject,
//           };
//         });
//         const exam_obj = exam_id ? { exam_id } : {};
//         const type_obj =
//           e?.exam_type == 1
//             ? { schedule_arr: [], stored: [], exam_type: 1 }
//             : {};
//         update_statedata({
//           subject_options: res_data,
//           selected_exam_obj: e,
//           schedule_arr: [],
//           stored_data: [],
//           ...exam_obj,
//           ...type_obj,
//         });
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   };

//   const containerRef = useRef(null); // Ref for the container
//   const selectedElementRef = useRef(null); // Ref for the selected element

//   const short_months = Array.from({ length: 12 }, (_, i) => ({
//     id: i + 1, // Month ID (1 for January, 2 for February, etc.)
//     name: new Date(0, i).toLocaleString("en-US", { month: "short" }), // Short month name
//   }));
//   const monthsInSlots = new Set(
//     tt.map((slot) => new Date(slot.date_of_exam).getMonth() + 1) // Extract month (1-12)
//   );

//   // Filter the short_months array to only include those months that are in the alloted_slots
//   const filteredShortMonths = short_months.filter((month) =>
//     monthsInSlots.has(month.id)
//   );
//   useEffect(() => {
//     if (selectedElementRef.current) {
//       selectedElementRef.current.scrollIntoView({
//         behavior: "smooth", // Smooth scrolling
//         inline: "center", // Centers horizontally
//       });
//     }
//   }, [current_index]); // Re-run whenever current_index changes
//   useEffect(() => {
//     update_statedata({
//       current_index: filteredShortMonths[0]?.id,
//     });
//   }, [exam_id]);
//   return (
//     <>
//       <div class="grid grid-cols-2 gap-4">
//         <div className="col-span-1 flex center justify-between  items-center gap-3  m-2">
//           <div className="flex center items-center gap-3">
//             <Select
//               className="w-[200px]"
//               placeholder={
//                 <span className="text-[14px] font-normal">Select Class </span>
//               }
//               size="sm"
//               options={class_options}
//               value={
//                 class_id
//                   ? class_options.filter((li) => {
//                       return li.value == class_id;
//                     })[0]
//                   : ""
//               }
//               onChange={(e) => {
//                 update_statedata({
//                   filterData: {
//                     class_id: e.value,
//                   },
//                   schedule_arr: [],
//                   stored_arr: [],
//                   exam_id: "",
//                   subject_id: "",
//                   subject_options: [],
//                 });
//               }}
//             />
//             <Select
//               className="w-[200px]"
//               size="sm"
//               isDisabled={!(class_id > 0)}
//               placeholder={
//                 <span className="text-[14px] font-normal">Select Exam </span>
//               }
//               options={exam_options}
//               value={
//                 exam_id
//                   ? exam_options.filter((li) => {
//                       return li.value == exam_id;
//                     })[0]
//                   : ""
//               }
//               onChange={(e) => {
//                 // if (e.mwt_data > 0) {
//                 if (e.exam_type == 1) {
//                   get_subjects(e.value, e);
//                 } else {
//                   // update_statedata({ subject_id: '', exam_id: e.value });
//                   get_exam_schedule(
//                     {
//                       ...filterData,
//                       // class_id,
//                       exam_id: e.value,
//                       subject_id: "",
//                     },
//                     e
//                   );
//                 }
//                 // } else {
//                 //   OpenNotification(
//                 //     "danger",
//                 //     "This is exam has no weightage assigned to it!"
//                 //   );
//                 // }
//               }}
//             />
//             <Select
//               className="w-[200px]"
//               size="sm"
//               isDisabled={!exam_type || exam_type == 2}
//               placeholder={
//                 <span className="text-[14px] font-normal">Select Subject </span>
//               }
//               options={subject_options}
//               value={
//                 subject_id
//                   ? subject_options.filter((li) => {
//                       return li.value == subject_id;
//                     })[0]
//                   : ""
//               }
//               onChange={(e) => {
//                 // update_statedata({ subject_id: e.value });
//                 get_exam_schedule({
//                   ...filterData,
//                   // class_id,
//                   exam_id: exam_id,
//                   subject_id: e.value,
//                 });
//               }}
//             />
//           </div>
//         </div>

//         {tt?.length > 0 && (
//           <div className="col-span-1">
//             <div className="grid grid-cols-3">
//               <div className="col-span-1" />
//               <div
//                 className="col-span-2 max-w-full no-scrollbar overflow-x-auto whitespace-nowrap p-4 flex justify-start"
//                 ref={containerRef} // Reference to the scrollable container
//               >
//                 {filteredShortMonths?.map((item) => {
//                   return (
//                     <span
//                       onClick={(e) => {
//                         update_statedata({
//                           current_index: item?.id,
//                         });

//                         // Center the selected element without page scroll
//                         e.preventDefault(); // Prevent default behavior (like page scroll)
//                         e.target.scrollIntoView({
//                           behavior: "smooth",
//                           inline: "center",
//                           block: "nearest", // Prevent vertical scrolling
//                         });
//                       }}
//                       ref={(el) => {
//                         if (item?.id === current_index)
//                           selectedElementRef.current = el;
//                       }} // Reference to the selected element
//                       key={item?.id}
//                       className={`cursor-pointer border border-1 inline-block  py-1 px-4 rounded-md border-gray-300 ${
//                         current_index !== item?.id
//                           ? "bg-gray-200"
//                           : "bg-indigo-600"
//                       } text-sm font-semibold mr-4 ${
//                         current_index !== item?.id
//                           ? "text-gray-400"
//                           : "text-white"
//                       }`}
//                     >
//                       {item?.name?.toLocaleUpperCase()}
//                     </span>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default FilterSchedule;






import { Button, FormContainer, FormItem, Select } from "components/ui";
import { sort_az } from "constants/app.constant";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { get_subjects_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";

const FilterSchedule = ({ inputMinVal, inputMaxVal, date, prop_data }) => {
  const {
    update_statedata,
    state_data,
    submit_values,
    reset_values,
    get_exam_schedule,
    btn_flag,
    tt,
    settt,
  } = prop_data;
  const {
    filterData,
    exam_options,
    exam_id,
    subject_options,
    subject_id,
    exam_type,
    selected_exam_obj,
    alloted_slots,
    current_index,
    exam_term
  } = state_data;
  const { class_id } = filterData;

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const get_subjects = (exam_id, e) => {
    get_subjects_api({
      class_id: JSON.stringify(class_id),
    })
      .then((res) => {
        const res_data = res.data.rows.map((li) => {
          return {
            value: li.id,
            label: li.subject,
          };
        });
        const exam_obj = exam_id ? { exam_id } : {};
        const type_obj =
          e?.exam_type == 1
            ? { schedule_arr: [], stored: [], exam_type: 1 }
            : {};
        update_statedata({
          subject_options: res_data,
          selected_exam_obj: e,
          schedule_arr: [],
          stored_data: [],
          ...exam_obj,
          ...type_obj,
        });
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const containerRef = useRef(null); // Ref for the container
  const selectedElementRef = useRef(null); // Ref for the selected element

  const short_months = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1, // Month ID (1 for January, 2 for February, etc.)
    name: new Date(0, i).toLocaleString("en-US", { month: "short" }), // Short month name
  }));
  const monthsInSlots = new Set(
    tt?.map((slot) => new Date(slot?.date_of_exam).getMonth() + 1) // Extract month (1-12)
  );

  // Filter the short_months array to only include those months that are in the alloted_slots
  const filteredShortMonths = short_months?.filter((month) =>
    monthsInSlots?.has(month.id)
  );
  useEffect(() => {
    if (selectedElementRef.current) {
      selectedElementRef.current.scrollIntoView({
        behavior: "smooth", // Smooth scrolling
        inline: "center", // Centers horizontally
      });
    }
  }, [current_index]); // Re-run whenever current_index changes
  const exam_terms = [
    ...new Set(exam_options?.map((item) => item?.exam_term)),
  ].map(term => ({
    label: "Term - " + term,
    value: term
  }));


  return (
    <>
      <div class="grid grid-cols-2 gap-4 m-2">
        {/* <div className="col-span-1 flex center justify-between  items-center gap-3  m-2"> */}
        <div className="flex center items-center gap-3">
          <Select
            className="w-[200px]"
            placeholder={
              // <span className="text-[14px] font-normal">Select Class </span>
              <span className="text-[14px] font-normal">Class</span>
            }
            size="sm"
            options={class_options}
            value={
              class_id
                ? class_options.filter((li) => {
                  return li.value == class_id;
                })[0]
                : ""
            }
            onChange={(e) => {
              update_statedata({
                filterData: {
                  class_id: e.value,
                },
                schedule_arr: [],
                stored_arr: [],
                exam_id: "",
                subject_id: "",
                subject_options: [],
              });
            }}
          />

          <Select
            className="w-[200px]"
            size="sm"
            isDisabled={!(class_id > 0)}
            placeholder={
              // <span className="text-[14px] font-normal">Select Exam </span>
              <span className="text-[14px] font-normal">Exam Terms</span>
            }
            options={exam_terms}
            value={
              exam_terms
                ? exam_terms.filter((li) => {
                  return li.value == exam_term;
                })[0]
                : ""
            }
            onChange={(e) => {
              update_statedata({
                exam_term: e.value,
              });
            }}
          />
          <Select
            className="w-[200px]"
            size="sm"
            isDisabled={!(class_id > 0)}
            placeholder={
              // <span className="text-[14px] font-normal">Select Exam </span>
              <span className="text-[14px] font-normal">Exam</span>
            }
            options={exam_options?.filter((item) => item?.exam_term == exam_term)}
            value={
              exam_id
                ? exam_options.filter((li) => {
                  return li.value == exam_id;
                })[0]
                : ""
            }
            onChange={(e) => {
              // if (e.mwt_data > 0) {
              if (e.exam_type == 1) {
                get_subjects(e.value, e);
              } else {
                // update_statedata({ subject_id: '', exam_id: e.value });
                get_exam_schedule(
                  {
                    ...filterData,
                    // class_id,
                    exam_id: e.value,
                    subject_id: "",
                  },
                  e
                );
              }
              // } else {
              //   OpenNotification(
              //     "danger",
              //     "This is exam has no weightage assigned to it!"
              //   );
              // }
            }}
          />
          <Select
            className="w-[200px]"
            size="sm"
            isDisabled={!exam_type || exam_type == 2}
            placeholder={
              // <span className="text-[14px] font-normal">Select Subject </span>
              <span className="text-[14px] font-normal">Subject</span>
            }
            options={subject_options}
            value={
              subject_id
                ? subject_options.filter((li) => {
                  return li.value == subject_id;
                })[0]
                : ""
            }
            onChange={(e) => {
              // update_statedata({ subject_id: e.value });
              get_exam_schedule({
                ...filterData,
                // class_id,
                exam_id: exam_id,
                subject_id: e.value,
              });
            }}
          />
        </div>
        {/* </div> */}

        <div>
          {tt?.length > 0 && current_index && (
            <div className="col-span-1">
              <div className="grid grid-cols-3">
                <div className="col-span-1" />
                <div
                  className="col-span-2 max-w-full no-scrollbar overflow-x-auto whitespace-nowrap p-4 flex justify-start"
                  ref={containerRef} // Reference to the scrollable container
                >
                  {filteredShortMonths?.map((item) => {
                    return (
                      <span
                        onClick={(e) => {
                          update_statedata({
                            current_index: item?.id,
                          });

                          // Center the selected element without page scroll
                          e.preventDefault(); // Prevent default behavior (like page scroll)
                          e.target.scrollIntoView({
                            behavior: "smooth",
                            inline: "center",
                            block: "nearest", // Prevent vertical scrolling
                          });
                        }}
                        ref={(el) => {
                          if (item?.id === current_index)
                            selectedElementRef.current = el;
                        }} // Reference to the selected element
                        key={item?.id}
                        className={`cursor-pointer border border-1 inline-block  py-1 px-4 rounded-md border-gray-300 ${current_index !== item?.id
                          ? "bg-gray-200"
                          : "bg-indigo-600"
                          } text-sm font-semibold mr-4 ${current_index !== item?.id
                            ? "text-gray-400"
                            : "text-white"
                          }`}
                      >
                        {item?.name?.toLocaleUpperCase()}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FilterSchedule;