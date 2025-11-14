// import React, { useEffect, useMemo, useState } from "react";
// import { Button, DatePicker, Input, Select } from "components/ui";
// import { useDispatch, useSelector } from "react-redux";
// import cloneDeep from "lodash/cloneDeep";

// import { setTableData } from "../store/dataSlice";

// const AttendanceTools = ({ prop_data }) => {
//   const {
//     state_data,
//     upd_state_data,
//     get_class_students,
//     reset_values,
//     submit_values,
//     btn_flag,
//   } = prop_data;
//   const { class_id, section_id, attendance_date } = state_data;
//   const { pageIndex, pageSize, sort, query, total, offset } = useSelector(
//     (state) => state.attendance?.data?.tableData
//   );
//   const [section_list, setsection_list] = useState([]);
//   const class_data = useSelector((state) => state.base.class_data.classes);

//   const get_Sections = (class_id) => {
//     if (class_id > 0) {
//       // console.log();
//       const section_data = class_data
//         .filter((item) => {
//           return item.id == class_id;
//         })
//         .map((item) => {
//           return item.class_sections_tables.map((item) => {
//             return {
//               label: item.section,
//               value: item.id,
//             };
//           });
//         })[0];
//       setsection_list(section_data);
//     }
//   };

//   const class_options = class_data.map((item) => {
//     return {
//       label: item.class,
//       value: item.id,
//     };
//   });

//   useEffect(() => {
//     if (section_id > 0) {
//       get_class_students();
//     }
//   }, [section_id, offset, pageSize]);
//   const tableData = useMemo(
//     () => ({ pageIndex, pageSize, sort, query, total, offset }),
//     [pageIndex, pageSize, sort, query, total, offset]
//   );
//   const dispatch = useDispatch();
//   return (
//     <div className="flex justify-between items-center">
//       <div className="flex items-center gap-3 mx-2">

//         <Input
//           size="sm"
//           placeholder="Search Here"
//           onChange={(e) => {
//             // upd_state_data({ query_text: e.target.value });
//             const newTableData = cloneDeep(tableData);
//             newTableData.query = e.target.value;
//             dispatch(setTableData(newTableData));
//           }}
//           className="w-[190px]"
//         />
//         <DatePicker
//           className={"text-center w-36"}
//           size="sm"
//           value={attendance_date}
//           placeholder="Pick a date "
//           clearable={false}
//           onChange={(e) => {
//             // upd_state_data({ attendance_date: new Date(e) });
//             if (section_id > 0) {
//               get_class_students(e, "date_changed");
//             } else {
//               upd_state_data({
//                 attendance_date: new Date(e),
//                 date_changed: true,
//               });
//             }
//           }}
//         />
//         <Select
//           size="sm"
//           className="w-[140px]"
//           options={class_options}
//           value={
//             class_id
//               ? class_options.filter((el) => {
//                   return el.value == class_id;
//                 })[0]
//               : ""
//           }
//           onChange={(e) => {
//             get_Sections(e.value);
//             upd_state_data({ class_id: e.value, section_id: "" });
//           }}
//         />
//         <Select
//           size="sm"
//           options={section_list}
//           value={
//             section_id
//               ? section_list.filter((el) => {
//                   return el.value == section_id;
//                 })[0]
//               : ""
//           }
//           onChange={(e) => {
//             upd_state_data({ section_id: e.value });
//           }}
//         />

//       </div>
//       <div className="flex items-center gap-3 mx-2">
//         <Button
//           size="sm"
//           variant="solid"
//           color="red-600"
//           disabled={btn_flag}
//           onClick={reset_values}
//         >
//           Reset
//         </Button>
//         <Button
//           size="sm"
//           variant="solid"
//           disabled={btn_flag}
//           onClick={submit_values}
//         >
//           Save
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default AttendanceTools;






import React, { useEffect, useMemo, useState } from "react";
import { Button, DatePicker, Input, Select, Tooltip } from "components/ui";
import { useDispatch, useSelector } from "react-redux";
import cloneDeep from "lodash/cloneDeep";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { setTableData } from "../store/dataSlice";
import { HiOutlineFilter } from "react-icons/hi";
import { useLocation } from "react-router-dom";
const AttendanceTools = ({ prop_data }) => {
  const {
    state_data,
    upd_state_data,
    get_class_students,
    reset_values,
    submit_values,
    btn_flag,
  } = prop_data;
  const { class_id, section_id, attendance_date } = state_data;
  const { pageIndex, pageSize, sort, query, total, offset } = useSelector(
    (state) => state.attendance?.data?.tableData
  );
  const [section_list, setsection_list] = useState([]);
  const class_data = useSelector((state) => state.base.class_data.classes);
  const get_Sections = (class_id) => {
    if (class_id > 0) {
      // console.log();
      const section_data = class_data
        .filter((item) => {
          return item.id == class_id;
        })
        .map((item) => {
          return item.class_sections_tables.map((item) => {
            return {
              label: item.section,
              value: item.id,
            };
          });
        })[0];
      setsection_list(section_data);
    }
  };
  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });
  useEffect(() => {
    if (section_id > 0) {
      get_class_students();
    }
  }, [section_id, offset, pageSize]);
  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query, total, offset }),
    [pageIndex, pageSize, sort, query, total, offset]
  );
  const dispatch = useDispatch();
  const [isModalOpen, setModalOpen] = useState(false)
  const matches = useMediaQuery("(min-width:1240px)");
  const [FilterDialogIsOpen, setFilterIsOpen] = useState(false);
  const openFilterDialog = () => {
    if (FilterDialogIsOpen) {
      setFilterIsOpen(false);
    } else {
      setFilterIsOpen(true);
    }
  };
  const handleModalOpen = () => {
    setModalOpen(true)
  }
  const handleModalClose = () => {
    setModalOpen(false)
  }
  const route_data = useLocation()

  useEffect(() => {
    if (route_data?.state?.current_data?.class_id) {
      setFilterIsOpen(true);
      get_Sections(route_data?.state?.current_data?.class_id)
      upd_state_data({ class_id: route_data?.state?.current_data?.class_id, section_id: route_data?.state?.current_data?.section_id, attendance_date: new Date(route_data?.state?.selected_date) });
    }
  }, [route_data?.state?.current_data?.class_id])
  // console.log("attendance_date", route_data?.state?.current_data?.section_id);

  return (
    <div className="flex justify-between items-center">
      {/* <div className="flex items-center gap-3 mx-2">
        <Input
          size="sm"
          placeholder="Search Here"
          onChange={(e) => {
            // upd_state_data({ query_text: e.target.value });
            const newTableData = cloneDeep(tableData);
            newTableData.query = e.target.value;
            dispatch(setTableData(newTableData));
          }}
          className="w-[190px]"
        />
        <DatePicker
          className={"text-center w-36"}
          size="sm"
          value={attendance_date}
          placeholder="Pick a date "
          clearable={false}
          onChange={(e) => {
            // upd_state_data({ attendance_date: new Date(e) });
            if (section_id > 0) {
              get_class_students(e, "date_changed");
            } else {
              upd_state_data({
                attendance_date: new Date(e),
                date_changed: true,
              });
            }
          }}
        />
        <Select
          size="sm"
          className="w-[140px]"
          options={class_options}
          value={
            class_id
              ? class_options.filter((el) => {
                  return el.value == class_id;
                })[0]
              : ""
          }
          onChange={(e) => {
            get_Sections(e.value);
            upd_state_data({ class_id: e.value, section_id: "" });
          }}
        />
        <Select
          size="sm"
          options={section_list}
          value={
            section_id
              ? section_list.filter((el) => {
                  return el.value == section_id;
                })[0]
              : ""
          }
          onChange={(e) => {
            upd_state_data({ section_id: e.value });
          }}
        />
      </div> */}
      {matches && FilterDialogIsOpen && (
        <motion.div
          className="flex mr-2"
          // animate={{
          //   // width: dialogIsOpen ? windowWidth - 700 : "0px",
          //   visibility: dialogIsOpen ? "visible" : "hidden",
          // }}
          // initial={{ x: 100, opacity: 0 }} // Start off-screen (right)
          animate={{
            // x: FilterDialogIsOpen ? 0 : 100,
            opacity: FilterDialogIsOpen ? 1 : 0
          }} // Animate right to left
          // exit={{ x: 100, opacity: 0 }} // Move back left when closing
          transition={{ duration: 0.3, ease: "easeInOut" }} // Smooth transition
          style={{
            // transform: "translate(-50%, -50%)",
            borderRadius: "8px",
            visibility: FilterDialogIsOpen ? "visible" : "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Input
              size="sm"
              placeholder="Search Here"
              onChange={(e) => {
                // upd_state_data({ query_text: e.target.value });
                const newTableData = cloneDeep(tableData);
                newTableData.query = e.target.value;
                dispatch(setTableData(newTableData));
              }}
              className="w-[190px]"
            />
            <DatePicker
              className={"text-center w-36"}
              size="sm"
              value={attendance_date}
              placeholder="Pick a date "
              clearable={false}
              onChange={(e) => {
                // upd_state_data({ attendance_date: new Date(e) });
                if (section_id > 0) {
                  get_class_students(e, "date_changed");
                } else {
                  upd_state_data({
                    attendance_date: new Date(e),
                    date_changed: true,
                  });
                }
              }}
            />
            <Select
              size="sm"
              className="w-[140px] h-9"
              options={class_options}
              value={
                class_id
                  ? class_options.filter((el) => {
                    return el.value == class_id;
                  })[0]
                  : ""
              }
              onChange={(e) => {
                get_Sections(e.value);
                upd_state_data({ class_id: e.value, section_id: "" });
              }}
            />
            <Select
              size="sm"
              className="h-9"
              options={section_list}
              value={
                section_id
                  ? section_list.filter((el) => {
                    return el.value == section_id;
                  })[0]
                  : ""
              }
              onChange={(e) => {
                upd_state_data({ section_id: e.value });
              }}
            />
          </div>
        </motion.div>
      )}
      <div
        style={{
          padding: "5px 5px 0px 5px",
          borderRadius: "8px",
          border: "1px solid #D1D5DB",
          cursor: "pointer",
        }}
        // onClick={openDialog}
        onClick={matches ? openFilterDialog : handleModalOpen}
      >
        <Tooltip title={"Filter"}>
          <HiOutlineFilter size={24} />
        </Tooltip>
      </div>
      {/* <div className="flex items-center gap-3 mx-2">
        <Button
          size="sm"
          variant="solid"
          color="red-600"
          disabled={btn_flag}
          onClick={reset_values}
        >
          Reset
        </Button>
        <Button
          size="sm"
          variant="solid"
          disabled={btn_flag}
          onClick={submit_values}
        >
          Save
        </Button>
      </div> */}
      {!matches &&
        (isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-[60%] max-w-[600px] relative p-5">
              {/* Close Button */}
              <div className="flex justify-between items-center pb-2">
                <h4 className="">Filters</h4>
                <button
                  className="text-gray-600 hover:text-gray-800  "
                  onClick={handleModalClose}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              {/* Modal Content */}
              <div className="grid grid-cols-2 gap-4 p-2">
                <Input
                  size="sm"
                  placeholder="Search Here"
                  onChange={(e) => {
                    // upd_state_data({ query_text: e.target.value });
                    const newTableData = cloneDeep(tableData);
                    newTableData.query = e.target.value;
                    dispatch(setTableData(newTableData));
                  }}
                // className="w-[190px]"
                />
                <DatePicker
                  // className={"text-center w-36"}
                  size="sm"
                  value={attendance_date}
                  placeholder="Pick a date "
                  clearable={false}
                  onChange={(e) => {
                    // upd_state_data({ attendance_date: new Date(e) });
                    if (section_id > 0) {
                      get_class_students(e, "date_changed");
                    } else {
                      upd_state_data({
                        attendance_date: new Date(e),
                        date_changed: true,
                      });
                    }
                  }}
                />
                <Select
                  size="sm"
                  // className="w-[140px]"
                  options={class_options}
                  value={
                    class_id
                      ? class_options.filter((el) => {
                        return el.value == class_id;
                      })[0]
                      : ""
                  }
                  onChange={(e) => {
                    get_Sections(e.value);
                    upd_state_data({ class_id: e.value, section_id: "" });
                  }}
                />
                <Select
                  size="sm"
                  options={section_list}
                  value={
                    section_id
                      ? section_list.filter((el) => {
                        return el.value == section_id;
                      })[0]
                      : ""
                  }
                  onChange={(e) => {
                    upd_state_data({ section_id: e.value });
                  }}
                />
              </div>
            </div>
          </div>
        ))
      }
    </div>
  );
};
export default AttendanceTools;









