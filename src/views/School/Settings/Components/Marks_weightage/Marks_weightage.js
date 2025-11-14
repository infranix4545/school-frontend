import { Button, Dialog, Input, Select, Table } from "components/ui";
import { sort_az } from "constants/app.constant";
import React, { useEffect, useState } from "react";
import { HiOutlinePlus, HiOutlineTrash } from "react-icons/hi";
import {
  get_marks_weightage_api,
  insert_marks_weightage_api,
  update_marks_weightage_api,
} from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import DDL from "utilities/DDL";
import { get_arr_sum } from "utilities/Get_arr_sum";
import OpenNotification from "utilities/ToastNotification";

const Marks_weightage_table = () => {
  const [isOpen, setisOpen] = useState(false);

  const openDialog = () => {
    setisOpen(true);
  };

  const closeDialog = () => {
    setisOpen(false);
  };

  const [weightage_arr, setweightage_arr] = useState([]);
  const [stored_data, setstored_data] = useState([]);
  const [exam_options, setexam_options] = useState([]);

  const get_weightage = () => {
    get_marks_weightage_api({ exams_also: true })
      .then((res) => {
        const weightage_data = res.data.weightage_res?.map((li) => {
          return {
            weightage: li.weightage,
            exams: li.exams?.split(","),
            id: li.id,
          };
        });
        const exams_data = res.data.exams_res;
        setexam_options(
          exams_data?.sort()?.map((li) => {
            return {
              label: li.exam_name,
              value: JSON.stringify(li.id),
            };
          })
        );
        setweightage_arr([
          ...weightage_data,
          {
            weightage: 0,
            exams: [],
          },
        ]);
        setstored_data(weightage_data);
      })
      .catch((err) => {
        console.log(err);
        OpenNotification("danger", "Some error occured!");
      });
  };

  useEffect(get_weightage, []);

  const create_houses = (weightage, exams) => {
    const updated_values = weightage_arr.filter((item) => {
      // Check if every element in the new exams array is in the current item's exams array
      return !exams.every((exam) => item.exams.includes(exam));
    });

    const new_arr = [
      ...updated_values,
      {
        weightage,
        exams,
      },
    ];

    setweightage_arr([
      ...new_arr,
      {
        weightage: 0,
        exams: [],
      },
    ]);

    // setweightage_arr((prevArr) => [
    //   ...prevArr,
    //   { weightage, exams },
    //   {weightage:0,exams:[]},
    // ]);
  };

  const update_weightages = (weightage, exams, id) => {
    update_marks_weightage_api({
      weightage,
      exams: exams.toString(),
      id,
    })
      .then((res) => {
        OpenNotification("success", "House updated successfully!");
        const new_arr = weightage_arr.map((el, index) => {
          if (index == id) {
            return {
              weightage,
              exams,
            };
          } else {
            return el;
          }
        });
        setweightage_arr(new_arr);
        setstored_data(new_arr);
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occured!");
      });
  };

  const delete_houses = (h_id) => {
    // delete_marks_weightage_api({
    //     id: h_id
    // }).then((res) => {
    //     OpenNotification('success', 'House deleted successfully!');
    const new_arr = weightage_arr.filter((el) => {
      return el.id != h_id;
    });
    setweightage_arr(new_arr);
    // setstored_data(new_arr);
    // }).catch((err) => {
    //     OpenNotification('danger', 'Some error occured!')
    // })
  };

  const customStyles = {
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999, // Adjust the z-index as needed
      cursor: "pointer",
    }),
  };

  function processNumber(str, weightage) {
    const isNumber = !isNaN(Number(str));
    if (isNumber) {
      const w_sum =
        weightage_arr?.length > 0
          ? weightage_arr
              .filter((li) => {
                return li.active_change == false;
              })
              .reduce((x, y) => x + parseFloat(y.weightage), 0)
          : 0;
      const total_rem = 100 - w_sum;
      const modifiedNumber = Math.min(Math.abs(Number(str)), total_rem);
      return modifiedNumber.toString();
    } else {
      return weightage;
    }
  }

  const upd_exam_arr = (exams, index) => {
    const data = weightage_arr?.sort().map((li, ind) => {
      if (ind == index) {
        return {
          ...li,
          exams: exams,
          active_change: true,
        };
      } else {
        return {
          ...li,
          active_change: false,
        };
      }
    });
    setweightage_arr(data);
  };

  const filled_exams = weightage_arr
    ?.map((li) => {
      return li.exams;
    })
    .toString()
    .split(",");

  const e_options =
    filled_exams &&
    exam_options &&
    filled_exams.length > 0 &&
    exam_options.length > 0
      ? exam_options?.sort()?.filter((li) => {
          return !filled_exams.includes(li.value);
        })
      : [];

  const submit_values = () => {
    const data_values = weightage_arr.filter((li) => {
      return li.weightage > 0 && li.exams?.length > 0;
    });
    const insert_values = data_values.filter((li) => {
      return !(li.id > 0);
    });
    const update_values = data_values.filter((li) => {
      return li.id > 0;
    });
    const defaulter_values = weightage_arr.filter((li) => {
      return (
        (li.id > 0 ? !(li.weightage > 0 && li.exams?.length > 0) : false) ||
        (li.weightage > 0 ? !(li.exams?.length > 0) : false) ||
        (li.exams?.length > 0 ? !(li.weightage > 0) : false)
      );
    });
    const deleted_values = stored_data
      .filter((li) => {
        return !weightage_arr
          .map((el) => {
            return el.id;
          })
          .includes(li.id);
      })
      .map((li) => {
        return li.id;
      });
    const total_weightage = get_arr_sum(data_values, "weightage", "float");
    if (total_weightage != 100) {
      OpenNotification("danger", `Total weightage should be 100!`);
    } else {
      if (defaulter_values.length == 0) {
        insert_marks_weightage_api({
          insert_values,
          update_values,
          deleted_values,
        })
          .then((res) => {
            OpenNotification("success", "Weightage added successfully!");
            get_weightage();
          })
          .catch((err) => {
            console.log({ err });
          });
      } else {
        OpenNotification("danger", "Please fill all values!");
      }
    }
  };
  return (
    <div className="w-full" style={{ zIndex: 1000 }}>
      <table style={{ zIndex: 1000, width: "100%" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>EXAM</th>
            <th>Weightage</th>
            <th></th>
          </tr>
        </thead>
        <tbody style={{ backgroundColor: "#fff", zIndex: "1000" }}>
          {weightage_arr.length > 0 &&
            weightage_arr.map((el, index) => {
              const exams = el.exams == "" ? [] : el.exams || [];
              // console.log({ ex: el.exams });
              const ex_options = [
                ...e_options,
                ...exam_options?.sort()?.filter((li) => {
                  return el.exams ? el.exams?.includes(li.value) : false;
                }),
              ];
              return (
                <tr className="border-b" style={{ zIndex: 1000 }}>
                  <td style={{ zIndex: 1000, textAlign: "center" }}>
                    {index + 1}
                  </td>
                  <td
                    style={{
                      zIndex: 1000,
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <DDL
                      className={"w-[300px] mt-1.5"}
                      selected_arr={exams}
                      defaultTitle={"Select Exams"}
                      options={sort_az(ex_options,'label')}
                      title={
                        exams.length > 0
                          ? ex_options
                              .filter((li) => {
                                return exams.includes(li.value);
                              })
                              .map((li) => {
                                return li.label;
                              })
                              .toString()
                          : "Select Exams"
                      }
                      title_maxLength={30}
                      checkall={(li, labels) => {
                        // setexams(el);
                        upd_exam_arr(li, index);
                      }}
                      select_item={(li, status) => {
                        upd_exam_arr([...exams, li.value], index);
                      }}
                      remove_item={(li, status) => {
                        // setexams([...exams, el.value]);
                        upd_exam_arr(
                          exams.filter((elem) => {
                            return elem != li.value;
                          }),
                          index
                        );
                      }}
                      prefix={"exams" + index}
                    />
                  </td>
                  <td className="py-2" style={{ zIndex: 1000 }}>
                    <div className="w-full flex justify-center items-center">
                      <Input
                        size="sm"
                        className="w-[200px]"
                        value={el.weightage}
                        onKeyPress={(event) => {
                          if (event.charCode == 13) {
                            if (el.weightage) {
                              if (el.id && el.active_change) {
                                update_weightages(el.weightage, el.exams);
                              } else {
                                create_houses(el.weightage, el?.exams);
                              }
                            } else {
                              OpenNotification("danger", "Enter house name!");
                            }
                          }
                        }}
                        onChange={(e) => {
                          const data = weightage_arr.map((li, ind) => {
                            if (ind == index) {
                              return {
                                ...li,
                                weightage: processNumber(
                                  e.target.value,
                                  el.weightage
                                ),
                                active_change: true,
                              };
                            } else {
                              return {
                                ...li,
                                active_change: false,
                              };
                            }
                          });
                          setweightage_arr(data);
                          console.log(weightage_arr);
                        }}
                      />
                    </div>
                  </td>
                  <td style={{ zIndex: 1000 }}>
                    <div className="w-full flex items-center justify-content w-[100px]">
                      {!el.id && (
                        <HiOutlinePlus
                          onClick={() => {
                            if (el.exams && el.exams.length > 0) {
                              create_houses(el.weightage, el.exams);
                              //   console.log(
                              //     "el.weightage, el.exams",
                              //     el.weightage,
                              //     el.exams
                              //   );
                            } else {
                              OpenNotification("danger", "Enter both details!");
                            }
                          }}
                          style={{ cursor: "pointer" }}
                          size={20}
                        />
                      )}
                      {el.id && (
                        <HiOutlineTrash
                          onClick={() => {
                            Openconfirm_dialog(
                              "Delete!",
                              "Do you want to delete this?",
                              () => {
                                delete_houses(el.id);
                              }
                            );
                          }}
                          style={{ cursor: "pointer" }}
                          size={20}
                        />
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
      <div className="flex w-full justify-end items-center bg-white p-2">
        <Button variant="solid" onClick={submit_values}>
          Save
        </Button>
      </div>
    </div>
  );
};

export default Marks_weightage_table;
