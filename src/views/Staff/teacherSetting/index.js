import React, { useEffect, useMemo, useState } from "react";
import { useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom";
import {
  get_staff_list_api,
  get_subjects_api,
  get_teacher_subject_api,
  submit_teacher_subject_values_api,
} from "services/SchoolService";
import { useSelector } from "react-redux";
import { Button, Select } from "components/ui";
import Teacher_subject_table from "./Teacher_subject_table";
import OpenNotification from "utilities/ToastNotification";
import NavHeading from "utilities/NavHeading";
import TeacherScheduleTable from "./TeacherScheduleTable";

const TeacherSetting = () => {
  const matches = useMediaQuery(`(min-width:1024px)`);
  const location = useLocation();
  const { selectedData } = location.state || {};
  const [stateData, setstateData] = useState({
    id: "",
    teacher_id: "",
    subject_id: "",
    class_id: "",
    section_id: "",
  });
  const [filterData, setfilterData] = useState({
    teacher_id: "",
    subject_id: "",
    class_id: "",
    section_id: "",
  });
  const [teacher_subjects, setteacher_subjects] = useState([]);
  const [teacher_list, setteacher_list] = useState([]);
  const [subject_list, setsubject_list] = useState([]);
  const [stored_data, setstored_data] = useState([]);

  const get_teacher_subjects = (filterData) => {
    if (!filterData?.class_id) return
    get_teacher_subject_api(filterData)
      .then((res) => {
        setteacher_subjects(res.data.sort());
        setstored_data(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const get_staff_list = () => {
    get_staff_list_api({ staff_type: 1 })
      .then((res) => {
        // setteacher_list(
        //   res.data.rows.map((li) => {
        //     return {
        //       value: li.id,
        //       label: li?.m_designation?.designation + " - " + li.name,
        //     };
        //   })
        // );
        setteacher_list(
          res.data.rows
            .map((li) => ({
              value: li.id,
              label: li?.m_designation?.designation + " - " + li.name,
            }))
            .sort((a, b) => {
              const labelA = a.label.toUpperCase(); // Ignore upper and lowercase
              const labelB = b.label.toUpperCase(); // Ignore upper and lowercase
              if (labelA < labelB) {
                return -1;
              }
              if (labelA > labelB) {
                return 1;
              }
              // names must be equal
              return 0;
            })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const get_subject_list = (id) => {
    // alert(id)
    get_subjects_api({
      class_id: JSON.stringify(id),
    })
      .then((res) => {
        setsubject_list(
          res.data.rows.map((li) => {
            return {
              value: li.id,
              label: li.subject,
            };
          })
        );
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // useEffect(() => {
  //   console.log(stateData);
  // }, [stateData])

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

  useEffect(() => {
    get_staff_list();
    get_teacher_subjects();
  }, []);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  // const [, set] = useState(initialState)

  const prop_data = {
    tableData: teacher_subjects,
    setteacher_subjects,
    teacher_list,
    filterData,
  };

  // const [state, setstate] = useState(initialState)

  const btn_flag = stored_data == teacher_subjects;

  const submit_values = () => {
    // Flatten the teacher_subjects into a single array
    const teacher_subject_data = [].concat(
      ...teacher_subjects.map((el) => {
        return el.teacher_subjects;
      })
    );

    const stored_teacher_subject_data = [].concat(
      ...stored_data.map((el) => {
        return el.teacher_subjects;
      })
    );
    // Identify new values (those without an id)
    const new_values = teacher_subject_data.filter((el) => {
      return !(el.id > 0);
    });
    // Identify old values (those with an id)
    const old_values = teacher_subject_data.filter((el) => {
      return el.id > 0;
    });

    // Get current IDs
    const current_arr = teacher_subject_data.map((li) => li.id);

    // Identify deleted values
    const del_values = stored_teacher_subject_data.filter((li) => {
      return !current_arr.includes(li.id);
    });

    submit_teacher_subject_values_api({ new_values, old_values, del_values })
      .then((res) => {
        if (res.data.status == 1) {
          OpenNotification("success", "Successfully assigned teachers!");
          get_teacher_subjects(filterData);
        }
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occurred");
      });
  };
  // const submit_values = () => {
  //   // Flatten the teacher_subjects into a single array
  //   const teacher_subject_data = [].concat(
  //     ...teacher_subjects.map((el) => {
  //       return el.teacher_subjects;
  //     })
  //   );

  //   const stored_teacher_subject_data = [].concat(
  //     ...stored_data.map((el) => {
  //       return el.teacher_subjects;
  //     })
  //   );

  //   // Identify new values (those without an id, i.e., id is undefined or null)
  //   const new_values = teacher_subject_data.filter((el) => {
  //     return el.id == null; // Check for null or undefined
  //   });

  //   // Identify old values (those with an id, i.e., id exists)
  //   const old_values = teacher_subject_data.filter((el) => {
  //     return el.id != null; // Ensure id exists
  //   });

  //   // Get current IDs from teacher_subject_data where id exists
  //   const current_arr = teacher_subject_data
  //     .filter((li) => li.id != null)
  //     .map((li) => li.id);

  //   // Identify deleted values (those in stored_teacher_subject_data but not in current data)
  //   const del_values = stored_teacher_subject_data.filter((li) => {
  //     return !current_arr.includes(li.id);
  //   });

  //   submit_teacher_subject_values_api({ new_values, old_values, del_values })
  //     .then((res) => {
  //       if (res.data.status == 1) {
  //         OpenNotification("success", "Successfully assigned teachers!");
  //         get_teacher_subjects(filterData);
  //       }
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //       OpenNotification("danger", "Some error occurred");
  //     });
  // };


  const reset_values = () => {
    setteacher_subjects(stored_data);
  };
  const absentTeachers = [
    {
      id: 1,
      name: "Mr. Smith",
      schedule: [
        "Math",
        "English",
        "",
        "History",
        "",
        "Science",
        "PE",
        "",
      ],
      substitutes: [
        { id: 101, name: "Ms. Lee", availablePeriods: [3, 5, 8] },
        { id: 102, name: "Mr. Kumar", availablePeriods: [2, 7] },
      ],
    },
    {
      id: 2,
      name: "Ms. Johnson",
      schedule: [
        "Biology",
        "",
        "Chemistry",
        "",
        "Math",
        "",
        "",
        "Art",
      ],
      substitutes: [
        { id: 103, name: "Mrs. Patel", availablePeriods: [2, 4, 6, 7] },
      ],
    },
    {
      id: 3,
      name: "Mr. Brown",
      schedule: [
        "",            // Period 1 (Free)
        "Geography",   // Period 2
        "Physics",     // Period 3
        "",            // Period 4 (Free)
        "Economics",   // Period 5
        "Music",       // Period 6
        "",            // Period 7 (Free)
        "Drama",       // Period 8
      ],
      substitutes: [], // no one available
    },
  ];
  return (
    <>
      <NavHeading heading="Staff settings" />

      <div className="w-full flex justify-between items-center px-2 pt-3 pb-1">
        <div className="flex items-center">
          <Select
            size="sm"
            placeholder="Class"
            className="w-[160px]"
            options={class_options}
            value={
              class_options
                ? class_options.filter((el) => {
                  return el.value == filterData.class_id;
                })[0]
                : ""
            }
            onChange={(e) => {
              setfilterData({
                ...filterData,
                class_id: e.value,
                section_id: "",
              });
              get_Sections(e.value);
              setteacher_subjects([]);
            }}
          />
          <Select
            size="sm"
            className="ml-2 w-[160px]"
            placeholder="Section.."
            options={section_list}
            value={
              section_list.length > 0 && filterData.section_id > 0
                ? section_list.filter((el) => {
                  return el.value == filterData.section_id;
                })[0]
                : ""
            }
            onChange={(e) => {
              if (filterData.class_id > 0) {
                const f_data = {
                  ...filterData,
                  section_id: e.value,
                };
                setfilterData(f_data);
                get_teacher_subjects(f_data);
              }
            }}
          />
        </div>
        <div className="flex items-center">
          <Button
            size="sm"
            variant="solid"
            disabled={btn_flag}
            onClick={submit_values}
          >
            Save
          </Button>
          <Button
            size="sm"
            variant="solid"
            color="red-600"
            className="ml-2"
            disabled={btn_flag}
            onClick={reset_values}
          >
            Reset
          </Button>
        </div>
      </div>

      <div className="w-full">
        <Teacher_subject_table prop_data={prop_data} />
      </div>
      {/* <TeacherScheduleTable absentTeachers={absentTeachers} /> */}
    </>
  );
};

export default TeacherSetting;
