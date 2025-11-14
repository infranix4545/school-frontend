import { Button, Input } from "components/ui";
import React, { useEffect, useState } from "react";
import { AiOutlineCloseCircle, AiOutlinePlusCircle } from "react-icons/ai";
import { ImCancelCircle } from "react-icons/im";
import {
  add_other_fine_api,
  get_other_fine_api,
  update_other_fine_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";

// const Other_Fine_Table = () => {
//   const other_fine_obj = {
//     id: 0,
//     fine_head: "",
//     amount: "",
//   };

//   const [other_fine_arr, setother_fine_arr] = useState([other_fine_obj]);
//   const [stored_data, setstored_data] = useState([]);

//   const new_fines = other_fine_arr.filter((el) => {
//     return el.id == 0 && el.fine_head != "" && el.amount > 0;
//   });

//   const old_fines = other_fine_arr.filter((el) => {
//     return el.id > 0 && el.fine_head != "" && el.amount > 0;
//   });

//   const add_row = () => {
//     const last_element = other_fine_arr[other_fine_arr.length - 1];
//     if (last_element.fine_head != "" && last_element.amount > 0) {
//       setother_fine_arr([...other_fine_arr, other_fine_obj]);
//     } else {
//       OpenNotification("danger", "Enter empty fields first!");
//     }
//   };

//   const remove_row = (ind, id) => {
//     setother_fine_arr(
//       other_fine_arr.filter((el, index) => {
//         return index != ind;
//       })
//     );
//   };

//   const update_arr = (id, field, value) => {
//     setother_fine_arr(
//       other_fine_arr.map((item, index) => {
//         if (index == id) {
//           return {
//             ...item,
//             [field]: value,
//           };
//         } else {
//           return item;
//         }
//       })
//     );
//   };
//   const submit_other_fine = () => {
//     // Check for empty amounts in new fines

//     if (new_fines.length == 0 && old_fines.length == 0) {
//       OpenNotification("danger", "Enter correct fields");
//     } else {
//       const new_fine_arr = new_fines.map((el) => {
//         return {
//           fine_head: el.fine_head,
//           amount: el.amount,
//         };
//       });

//       const other_fine_id_arr = other_fine_arr.map((el) => {
//         return el.id;
//       });

//       const deleted_fines = stored_data
//         .filter((el) => {
//           return !other_fine_id_arr.includes(el.id);
//         })
//         .map((el) => {
//           return el.id;
//         });

//       add_other_fine_api({ new_fines: new_fine_arr, old_fines, deleted_fines })
//         .then((result) => {
//           const resp_data = result.data;
//           if (resp_data.status == 1) {
//             OpenNotification("success", "Successfully added fine!");
//           } else {
//             OpenNotification("danger", "Some error occurred!");
//           }
//         })
//         .catch((err) => {
//           OpenNotification("danger", "Some error occurred!");
//         });
//     }
//   };

//   const get_other_fines = () => {
//     get_other_fine_api()
//       .then((result) => {
//         const resp = result.data.response;
//         if (resp.length > 0) {
//           setother_fine_arr(result.data.response);
//           setstored_data(result.data.response);
//         }
//       })
//       .catch((err) => {
//         console.log(err);
//         OpenNotification("danger", "Some error occured!");
//       });
//   };

//   useEffect(() => {
//     get_other_fines();
//   }, []);

//   return (
//     <div className="p-4 w-full">
//       <div
//         className="w-full border"
//         style={{ width: "650px", backgroundColor: "#fff" }}
//       >
//         <div style={{ minHeight: "250px", width: "!00%" }}>
//           <table className="w-full">
//             <thead>
//               <tr className="bg-slate-100 border-b">
//                 <th style={{ padding: "6px 5px" }}>#</th>
//                 <th>Fine Head</th>
//                 <th>Amount</th>
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody>
//               {other_fine_arr.map((item, index) => {
//                 return (
//                   <tr className="border-b" style={{ backgroundColor: "#fff" }}>
//                     <td className="text-center">{index + 1}</td>
//                     <td>
//                       <div className="w-full flex justify-center py-1">
//                         <Input
//                           size="sm"
//                           className="w-[200px]"
//                           value={item.fine_head}
//                           onChange={(e) => {
//                             update_arr(index, "fine_head", e.target.value);
//                           }}
//                         />
//                       </div>
//                     </td>
//                     <td>
//                       <div className="w-full flex justify-center">
//                         <Input
//                           type="number"
//                           size="sm"
//                           className="w-[200px]"
//                           value={item.amount}
//                           onChange={(e) => {
//                             update_arr(index, "amount", e.target.value);
//                           }}
//                         />
//                       </div>
//                     </td>
//                     <td>
//                       <div className="w-full flex justify-end pr-3">
//                         {index == other_fine_arr.length - 1 && (
//                           <AiOutlinePlusCircle
//                             className="cursor-pointer mr-1"
//                             onClick={() => {
//                               add_row();
//                             }}
//                             size="24"
//                           />
//                         )}
//                         {
//                           <AiOutlineCloseCircle
//                             className="cursor-pointer"
//                             onClick={() => {
//                               remove_row(index, item.id);
//                             }}
//                             size="24"
//                           />
//                         }
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//         <div className="flex justify-end p-2">
//           <Button
//             variant="solid"
//             size="sm"
//             onClick={() => {
//               submit_other_fine();
//             }}
//           >
//             Save
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };


const Other_Fine_Table = ({ fines, setFines }) => {
  const other_fine_obj = {
    id: 0,
    fine_head: "",
    amount: "",
  };

  const [other_fine_arr, setother_fine_arr] = useState([other_fine_obj]);
  const [stored_data, setstored_data] = useState([]);

  // ✅ Whenever parent gives new fines, sync them
  useEffect(() => {
    if (fines && fines.length > 0) {
      setother_fine_arr(fines);
      setstored_data(fines);
    } else {
      setother_fine_arr([other_fine_obj]);
      setstored_data([]);
    }
  }, [fines]);

  const new_fines = other_fine_arr.filter((el) => {
    return el.id == 0 && el.fine_head != "" && el.amount > 0;
  });

  const old_fines = other_fine_arr.filter((el) => {
    return el.id > 0 && el.fine_head != "" && el.amount > 0;
  });

  const add_row = () => {
    const last_element = other_fine_arr[other_fine_arr.length - 1];
    if (last_element.fine_head != "" && last_element.amount > 0) {
      setother_fine_arr([...other_fine_arr, other_fine_obj]);
    } else {
      OpenNotification("danger", "Enter empty fields first!");
    }
  };

  const remove_row = (ind, id) => {
    setother_fine_arr(
      other_fine_arr.filter((el, index) => {
        return index != ind;
      })
    );
  };

  const update_arr = (id, field, value) => {
    setother_fine_arr(
      other_fine_arr.map((item, index) => {
        if (index == id) {
          return {
            ...item,
            [field]: value,
          };
        } else {
          return item;
        }
      })
    );
  };
  const submit_other_fine = () => {
    // Check for empty amounts in new fines

    if (new_fines.length == 0 && old_fines.length == 0) {
      OpenNotification("danger", "Enter correct fields");
    } else {
      const new_fine_arr = new_fines.map((el) => {
        return {
          fine_head: el.fine_head,
          amount: el.amount,
        };
      });

      const other_fine_id_arr = other_fine_arr.map((el) => {
        return el.id;
      });

      const deleted_fines = stored_data
        .filter((el) => {
          return !other_fine_id_arr.includes(el.id);
        })
        .map((el) => {
          return el.id;
        });

      add_other_fine_api({ new_fines: new_fine_arr, old_fines, deleted_fines })
        .then((result) => {
          const resp_data = result.data;
          if (resp_data.status == 1) {
            OpenNotification("success", "Successfully added fine!");
            // ✅ Update stored data for comparison next time
            setstored_data([...other_fine_arr]);

            // ✅ Update parent state so no need to refresh
            setFines([...other_fine_arr]);
          } else {
            OpenNotification("danger", "Some error occurred!");
          }
        })
        .catch((err) => {
          OpenNotification("danger", "Some error occurred!");
        });
    }
  };

  // const get_other_fines = () => {
  //   get_other_fine_api()
  //     .then((result) => {
  //       const resp = result.data.response;
  //       if (resp.length > 0) {
  //         setother_fine_arr(result.data.response);
  //         setstored_data(result.data.response);
  //       }
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //       OpenNotification("danger", "Some error occured!");
  //     });
  // };

  // useEffect(() => {
  //   get_other_fines();
  // }, []);

  return (
    <div className="p-4 w-full">
      <div
        className="w-full border"
        style={{ width: "650px", backgroundColor: "#fff" }}
      >
        <div style={{ minHeight: "250px", width: "!00%" }}>
          <table className="w-full">
            <thead>
              <tr className="bg-slate-100 border-b">
                <th style={{ padding: "6px 5px" }}>#</th>
                <th>Fine Head</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {other_fine_arr.map((item, index) => {
                return (
                  <tr className="border-b" style={{ backgroundColor: "#fff" }}>
                    <td className="text-center">{index + 1}</td>
                    <td>
                      <div className="w-full flex justify-center py-1">
                        <Input
                          size="sm"
                          className="w-[200px]"
                          value={item.fine_head}
                          onChange={(e) => {
                            update_arr(index, "fine_head", e.target.value);
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <div className="w-full flex justify-center">
                        <Input
                          type="number"
                          size="sm"
                          className="w-[200px]"
                          value={item.amount}
                          onChange={(e) => {
                            update_arr(index, "amount", e.target.value);
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <div className="w-full flex justify-end pr-3">
                        {index == other_fine_arr.length - 1 && (
                          <AiOutlinePlusCircle
                            className="cursor-pointer mr-1"
                            onClick={() => {
                              add_row();
                            }}
                            size="24"
                          />
                        )}
                        {
                          <AiOutlineCloseCircle
                            className="cursor-pointer"
                            onClick={() => {
                              remove_row(index, item.id);
                            }}
                            size="24"
                          />
                        }
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex justify-end p-2">
          <Button
            variant="solid"
            size="sm"
            onClick={() => {
              submit_other_fine();
            }}
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Other_Fine_Table;
