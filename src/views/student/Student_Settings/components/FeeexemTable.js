import React, { useEffect, useState } from "react";
import {
  Button,
  Checkbox,
  Dialog,
  Input,
  Select,
  Spinner,
  Table,
  Tooltip,
} from "components/ui";
import { HiX } from "react-icons/hi";
import { CgRemove } from "react-icons/cg";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import {
  add_exemptions_option,
  delete_exemption_option,
  delete_st_exemptions_api,
  get_exemptions_option,
  insert_st_exemptions_api,
  update_exemption_status,
} from "services/SchoolService";
import { FaSave } from "react-icons/fa";
import { MdFormatListBulletedAdd } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import OpenNotification from "utilities/ToastNotification";
import { useDispatch, useSelector } from "react-redux";
import { set_fee_exempt_option } from "../store/stateSlice";
const { Tr, Th, Td, THead, TBody } = Table;

const FeeexemTable = ({
  get_paid_exemptions,
  promotion_id,
  paid_exemptions,
  setpaid_exemptions,
  selected_exemptions,
  setselected_exemptions,
  head_arr,
  sethead_arr,
  setselected_fee_arr,
  update_exempted,
  setupdate_exepmted,
}) => {

  const delete_exemption = (item) => {
    const amount = parseFloat(item?.m_fee?.amount || 0);
    const exemption_percent = parseFloat(item?.exemp || 0);

    const exempt_amount = (amount * exemption_percent) / 100;

    let fee_months = [];

    if (Array.isArray(item?.m_fees) && item.m_fees.length > 0) {
      // Case 1: item.m_fees is an array
      fee_months = item.m_fees.flatMap(fee => fee?.m_fee_months || []).map(fm => fm?.month);
    } else if (item?.m_fee && Array.isArray(item.m_fee.m_fee_months)) {
      // Case 2: item.m_fee is a single object
      fee_months = item.m_fee.m_fee_months.map(fm => fm?.month);
    }

    if (fee_months.length === 0) {
      OpenNotification("danger", "Something went wrong!");
      return;
    }

    delete_st_exemptions_api({
      id: item?.id,
      promotion_id,
      status: paid_exemptions.length !== 1, // true if more than 1 exemption exists
      exempt_amount,
      fee_month: fee_months,
    })
      .then(() => {
        // Remove from paid_exemptions
        setpaid_exemptions((prev) => (prev || []).filter((el) => el.id !== item?.id));

        // ✅ Normalize and update ID to fee_header_id
        const restoredItem = {
          ...item,
          id: item?.fee_header_id, // ✅ Replace ID with fee_header_id
          checked: false,
          exemp: "",
          exempted_by: "",
          m_fees: Array.isArray(item.m_fees) && item.m_fees.length > 0 ? item.m_fees : [item.m_fee],
        };

        // ✅ Avoid duplicates based on fee_header_id
        sethead_arr((prev) => {
          const exists = prev.some((el) => el.id == restoredItem.id);
          if (exists) return prev; // Don't add again if already there
          return [restoredItem, ...(prev || [])];
        });

        setupdate_exepmted([]);
      })
      .catch((err) => {
        console.error(err);
      });
  };


  // const delete_exemption = (item) => {
  //   const amount = parseFloat(item?.m_fee?.amount || 0);
  //   const exemption_percent = parseFloat(item?.exemp || 0);

  //   const exempt_amount = (amount * exemption_percent) / 100;
  //   console.log("item?.m_fees", item);

  //   let fee_months = [];

  //   if (Array.isArray(item?.m_fees) && item.m_fees.length > 0) {
  //     // Case 1: item.m_fees is an array
  //     fee_months = item.m_fees
  //       .flatMap(fee => fee?.m_fee_months || [])
  //       .map(fm => fm?.month);
  //   } else if (item?.m_fee && Array.isArray(item.m_fee.m_fee_months)) {
  //     // Case 2: item.m_fee is a single object
  //     fee_months = item.m_fee.m_fee_months.map(fm => fm?.month);
  //   }

  //   if (fee_months?.length == 0) {
  //     OpenNotification(
  //       "danger",
  //       "Something wrong!."
  //     );
  //     return
  //   }
  //   delete_st_exemptions_api({
  //     id: item?.id,
  //     promotion_id,
  //     status: paid_exemptions.length === 1 ? false : true,
  //     exempt_amount,
  //     fee_month: fee_months,
  //   })
  //     .then((res) => {
  //       setpaid_exemptions((prev) =>
  //         (prev || []).filter((el) => el.id !== item?.id)
  //       );
  //       sethead_arr((prev) => [
  //         {
  //           ...item,
  //           m_fees: item?.m_fee,
  //           checked: false,
  //           exemp: 0,
  //         },
  //         ...(prev || []),
  //       ]);
  //       setupdate_exepmted([]);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };

  const [exemptreason, setexempreason] = useState([]);
  const [isFetch, setIsFetch] = useState(false);
  const dispatch = useDispatch()
  const store_data = useSelector((state) => state?.student_settings?.state)
  // console.log(store_data?.fee_exempt_option);

  const get_option = async () => {
    // if (exemptreason?.length == 0)
    try {
      const res = await get_exemptions_option();
      const option = res.data.map((item) => ({
        value: item?.id,
        label: item?.option,
      }));
      dispatch(set_fee_exempt_option(option))
      setexempreason(option);
      setIsFetch(true); // Set fetch complete after successfully fetching
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!isFetch) {
      if (store_data?.fee_exempt_option?.length != 0) {
        setexempreason(store_data?.fee_exempt_option);
        return
      }
      get_option();
    }
  }, [isFetch]);

  const [exemp_id, setexemp_id] = useState(
    paid_exemptions?.[0]?.promotion_table?.exempt_reason
  );
  const [checkbox_val, setcheckbox_val] = useState(
    paid_exemptions?.[0]?.promotion_table?.exempt_reason == null ||
      paid_exemptions?.[0]?.promotion_table?.exempt_reason == 0
      ? false
      : true
  );
  const handleChange = (e) => {
    paid_exemptions?.[0]?.promotion_table?.exempt_reason == e?.value
      ? setcheckbox_val(true)
      : setcheckbox_val(false);
    setexemp_id(e?.value);
  };
  const [loader, setloader] = useState(false);
  const update_exemp_reason = () => {
    setloader(true);
    const param = {
      exemp_id: exemp_id,
      st_id: promotion_id,
    };
    update_exemption_status(param)
      .then((res) => {
        if (res) {
          setloader(false);
          get_paid_exemptions();
        }
      })
      .catch((err) => {
        setloader(false);
        console.error(err);
      });
  };
  const [dialogIsOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
    setedit_id();
    setreason();
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const MAX_LENGTH = 50;
  const ELLIPSIS = "...";

  // Function to truncate text
  const truncateText = (text) => {
    return text.length > MAX_LENGTH
      ? text.slice(0, MAX_LENGTH) + ELLIPSIS
      : text;
  };
  const [reason, setreason] = useState("");
  const delete_option = (id) => {
    const param = {
      id: id,
    };
    delete_exemption_option(param)
      .then((res) => {
        if (res) {
          onDialogClose();
          get_option();
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const add_option = () => {
    if (typeof reason === "string" && reason.length >= 10) {
      if (edit_id == undefined) {
        const param = {
          option: reason,
        };
        add_exemptions_option(param)
          .then((res) => {
            // if (res) {
            get_option();
            // }
          })
          .catch((err) => {
            console.error(err);
          });
      } else {
        const param = {
          id: edit_id,
          option: reason,
        };
        add_exemptions_option(param)
          .then((res) => {
            // if (res) {
            setedit_id(undefined);
            setreason("");
            get_option();
            // }
          })
          .catch((err) => {
            console.error(err);
          });
      }
    } else {
      OpenNotification(
        "danger",
        "Reason must be a string and at least 10 characters long."
      );
    }
  };

  const onDialogOk = (e) => {
    add_option();
    setIsOpen(false);
  };
  const [edit_id, setedit_id] = useState(undefined);

  // const add_fee_exemption = () => {
  //   const fault_arr = update_exempted.filter((ele) => {
  //     return ele.checked && !(ele.exemp && ele.exemp > 0);
  //   });

  //   const new_exemp = update_exempted.filter((ele) => {
  //     return ele.checked && ele.exemp && ele.exemp > 0;
  //   });


  //   if (fault_arr?.length == 0) {
  //     const result = new_exemp.map((item) => {
  //       const amount = parseFloat(item.m_fee?.amount || 0);
  //       const exemption_percent = parseFloat(item.exemp || 0);

  //       const exempt_amount = (amount * exemption_percent) / 100;
  //       const final_amount = amount - exempt_amount;

  //       return {
  //         exempt_amount
  //       };
  //     });
  //     const totalExemptAmount = result.reduce((acc, item) => {
  //       return acc + (parseFloat(item?.exempt_amount) || 0);
  //     }, 0);
  //     console.log('====>', {
  //       exemp_id: exemp_id,
  //       promotion_id,
  //       exemptions: new_exemp.map((el) => {
  //         return {
  //           fee_header_id: el.id,
  //           exemption: el.exemp,
  //           exempted_by: 1,
  //           promotion_id,
  //           fee_month: el?.m_fees[0]?.m_fee_months,
  //           amount: el?.m_fee?.amount
  //         };
  //       }),
  //       exempt_amount: totalExemptAmount

  //     });

  //     insert_st_exemptions_api({
  //       exemp_id: exemp_id,
  //       promotion_id,
  //       exemptions: new_exemp.map((el) => {
  //         return {
  //           fee_header_id: el.id,
  //           exemption: el.exemp,
  //           exempted_by: 1,
  //           promotion_id,
  //           fee_month: el?.m_fees[0]?.m_fee_months,
  //           amount: el?.m_fee?.amount
  //         };
  //       }),
  //       exempt_amount: totalExemptAmount

  //     })
  //       .then((res) => {
  //         OpenNotification("success", "Exemption added successfully");
  //         // Extract the IDs from the response
  //         const responseItems = res?.data?.response || []; // Assuming `response` is an array of objects containing `fee_header_id` and `id`

  //         setpaid_exemptions((prev) =>
  //           prev
  //             .map((item) => {
  //               // Check if the current item exists in `new_exemp`
  //               const updatedItem = new_exemp.find((el) => el.id === item.id);
  //               if (updatedItem) {
  //                 const responseItem = responseItems.find(
  //                   (resp) => resp.fee_header_id === item.id
  //                 );
  //                 return {
  //                   ...item,
  //                   ...updatedItem,
  //                   exempted_by: "1",
  //                   fee_header_id: item.id, // Ensure fee_header_id is preserved
  //                   id: responseItem?.id || item.id, // Update ID if available
  //                 };
  //               }
  //               return item; // Keep unchanged if not in `new_exemp`
  //             })
  //             .concat(
  //               // Add new items from `new_exemp` not already in `prev`
  //               new_exemp
  //                 .filter((el) => !prev.some((item) => item.id === el.id))
  //                 .map((el) => {
  //                   const responseItem = responseItems.find(
  //                     (resp) => resp.fee_header_id === el.id
  //                   );
  //                   return {
  //                     ...el,
  //                     exempted_by: "1",
  //                     fee_header_id: el.id, // Include fee_header_id here
  //                     id: responseItem?.id || el.id,
  //                   };
  //                 })
  //             )
  //         );


  //         // Clear `update_exempted`
  //         setupdate_exepmted([]);
  //       })
  //       .catch((err) => {
  //         console.log(err);
  //         OpenNotification("danger", "Some error occurred");
  //       });

  //   } else {
  //     OpenNotification("danger", "Enter exemption first!");
  //   }
  // };
  const add_fee_exemption = () => {

    const fault_arr = update_exempted.filter((ele) => {
      return ele.checked && !(ele.exemp && ele.exemp > 0);
    });

    const new_exemp = update_exempted.filter((ele) => {
      return ele.checked && ele.exemp && ele.exemp > 0;
    });

    // ✅ Validation: Check if any selected item has missing fee_month
    // console.log("new_exemp", new_exemp);

    const missingMonth = new_exemp.find((el) => !el?.m_fees?.[0]?.m_fee_months);
    if (missingMonth) {
      OpenNotification("danger", "Some selected records are missing fee month data.");
      return; // Stop further execution
    }

    if (fault_arr?.length === 0) {
      const result = new_exemp.map((item) => {
        const amount = parseFloat(item.m_fee?.amount || 0);
        const exemption_percent = parseFloat(item.exemp || 0);

        const exempt_amount = (amount * exemption_percent) / 100;

        return { exempt_amount };
      });

      const totalExemptAmount = result.reduce((acc, item) => {
        return acc + (parseFloat(item?.exempt_amount) || 0);
      }, 0);
      setloader(true)
      insert_st_exemptions_api({
        exemp_id: exemp_id,
        promotion_id,
        exemptions: new_exemp.map((el) => {
          return {
            fee_header_id: el.id,
            exemption: el.exemp,
            exempted_by: 1,
            promotion_id,
            fee_month: el?.m_fees?.[0]?.m_fee_months,
            amount: el?.m_fee?.amount
          };
        }),
        exempt_amount: totalExemptAmount
      })
        .then((res) => {
          OpenNotification("success", "Exemption added successfully");
          const responseItems = res?.data?.response || [];
          setloader(false)

          setpaid_exemptions((prev) =>
            prev
              .map((item) => {
                const updatedItem = new_exemp.find((el) => el.id === item.id);
                if (updatedItem) {
                  const responseItem = responseItems.find(
                    (resp) => resp.fee_header_id === item.id
                  );
                  return {
                    ...item,
                    ...updatedItem,
                    exempted_by: "1",
                    fee_header_id: item.id,
                    id: responseItem?.id || item.id,
                  };
                }
                return item;
              })
              .concat(
                new_exemp
                  .filter((el) => !prev.some((item) => item.id === el.id))
                  .map((el) => {
                    const responseItem = responseItems.find(
                      (resp) => resp.fee_header_id === el.id
                    );
                    return {
                      ...el,
                      exempted_by: "1",
                      fee_header_id: el.id,
                      id: responseItem?.id || el.id,
                    };
                  })
              )
          );

          setupdate_exepmted([]);
        })
        .catch((err) => {
          setloader(false)

          console.log(err);
          OpenNotification("danger", "Some error occurred");
        });

    } else {
      OpenNotification("danger", "Enter exemption first!");
    }
  };
  const new_exemp = update_exempted.filter((ele) => {
    return ele.checked && ele.exemp && ele.exemp > 0;
  });
  return (
    <div className="w-full ">
      <div className="flex">
        {/* <div className="flex  flex-1">
          <Select
            className="w-full"
            isClearable
            value={exemptreason.filter((item) => item?.value == exemp_id)}
            onChange={handleChange}
            placeholder="Select Exempted Reason"
            options={exemptreason}
          />
        </div> */}
        {/* <div className="justify-center items-center flex  mx-2">
          <Tooltip title="Save">
            <Checkbox
              checked={checkbox_val}
              color="green-500"
              onChange={(e) => {
                if (e == false) {
                  window.alert("reason");
                  update_exemp_reason();
                  setcheckbox_val(true);
                } else {
                  setcheckbox_val(false);
                }
              }}
            />
          </Tooltip>
          <Button
            shape="circle"
            size="xs"
            onClick={() => openDialog()}
            icon={<MdFormatListBulletedAdd />}
          />
        </div> */}
      </div>
      <div className="h-[350px]">
        {paid_exemptions.length > 0 &&
          paid_exemptions.map((item, index) => {
            return (
              <div
                className="flex items-center justify-between py-2 px-2 w-full border-b"
                style={{}}
              >
                <span>
                  {item.fee_header +
                    " (₹" +
                    item.m_fee?.amount +
                    ") - " +
                    item.exemp +
                    "%"}
                </span>
                <CgRemove
                  className="cursor-pointer"
                  // onClick={() => {
                  //   if (item?.exempted_by) {
                  //     Openconfirm_dialog(
                  //       "Remove exemptions",
                  //       "Do you want to remove this exemption?",
                  //       () => {
                  //         delete_exemption(item);
                  //       }
                  //     );
                  //   } else {
                  //     const itemId = item?.id;

                  //     if (!itemId) return; // skip if item or item.id is undefined/null

                  //     setupdate_exepmted((prev) =>
                  //       (prev || []).filter((el) => el?.id !== itemId)
                  //     );

                  //     setpaid_exemptions((prev) =>
                  //       (prev || []).filter((el) => el?.id !== itemId)
                  //     );

                  //     sethead_arr((prev) => [
                  //       {
                  //         ...item,
                  //         m_fees: item?.m_fee || 0,
                  //         checked: false,
                  //         exemp: 0,
                  //       },
                  //       ...(prev || []),
                  //     ]);
                  //   }
                  // }}
                  onClick={() => {
                    if (item?.exempted_by) {
                      Openconfirm_dialog(
                        "Remove exemptions",
                        "Do you want to remove this exemption?",
                        () => {
                          delete_exemption(item);
                        }
                      );
                    } else {
                      const itemId = item?.id;
                      if (!itemId) return; // skip if item or item.id is undefined/null

                      setupdate_exepmted((prev) =>
                        (prev || []).filter((el) => el?.id !== itemId)
                      );

                      setpaid_exemptions((prev) =>
                        (prev || []).filter((el) => el?.id !== itemId)
                      );

                      sethead_arr((prev) => [
                        {
                          ...item,
                          m_fees: [
                            {
                              ...(item?.m_fees?.[0] || {}),
                              m_fee_months: item?.m_fees?.[0]?.m_fee_months || [], // ✅ Ensure months array exists
                            },
                          ],
                          m_fee: item?.m_fee || 0,
                          checked: false,
                          exemp: 0,
                        },
                        ...(prev || []),
                      ]);
                    }
                  }}

                />
              </div>
            );
          })}
      </div>
      <div className="flex items-center gap-1 pb-1 px-3">
        {/* Select Dropdown with Add Icon */}
        <div className="flex items-center gap-1 flex-1">
          <Select
            className="w-full"
            isClearable
            value={exemptreason.filter((item) => item?.value == exemp_id)}
            placeholder="Reason To Exempt"
            options={[...exemptreason, { label: "➕Add", value: "add_user", isAddUser: true }]}
            size="sm"
            menuPlacement="top"
            onChange={(e) => {
              if (e?.value === "add_user") {
                openDialog();
                return;
              } else {
                handleChange(e)
              }
            }}
          />
          {/* <Button
            shape="circle"
            size="xs"
            onClick={() => openDialog()}
            icon={<MdFormatListBulletedAdd />}
          /> */}
        </div>

        {/* Save Button */}
        <div
          onClick={() => {
            add_fee_exemption();
          }}
          className="flex items-center justify-between py-1 px-1 hover:bg-slate-100 cursor-pointer user-select"
        >
          <Button loading={loader} disabled={new_exemp?.length == 0} size="sm" variant="solid" className="w-full">
            Save
          </Button>
        </div>
      </div>

      <Dialog
        isOpen={dialogIsOpen}
        onClose={onDialogClose}
        onRequestClose={onDialogClose}
      >
        <h5 className="mb-4">Fee Exempt Reasons</h5>
        <div className="flex">
          <div className="flex  flex-1">
            <Input
              value={reason}
              onChange={(e) => {
                setreason(e.target.value);
              }}
              placeholder="Enter your reason..."

            />
          </div>
          <div className="justify-center items-center flex  mx-2"></div>
        </div>
        <div>
          <Table compact className="my-2">
            <THead>
              <Tr>
                <Th>Reason</Th>
                <Th className="text-right">Action</Th>
              </Tr>
            </THead>
            {exemptreason.map((item) => {
              return (
                <>
                  <TBody>
                    <Tr>
                      <Td>{truncateText(item?.label)}</Td>

                      <Td className="flex flex-row">
                        <MdModeEdit
                          onClick={() => {
                            // if (edit_id == undefined) {
                            //   setedit_id(item?.value);
                            //   setreason(item?.label);
                            // } else {
                            //   setedit_id(undefined);
                            //   setreason("");
                            // }
                            setedit_id(item?.value);
                            setreason(item?.label);
                          }}
                          className=" cursor-pointer"
                        />
                        <MdDelete
                          className=" cursor-pointer"
                          onClick={() => {
                            delete_option(item?.value);
                          }}
                        />
                      </Td>
                    </Tr>
                  </TBody>
                </>
              );
            })}
          </Table>
        </div>
        <div className="text-right mt-6">
          <Button
            className="ltr:mr-2 rtl:ml-2"
            variant="plain"
            onClick={onDialogClose}
          >
            Cancel
          </Button>
          <Button variant="solid" onClick={onDialogOk}>
            {edit_id ? "Update" : "Save"}
          </Button>
        </div>
      </Dialog>
    </div>
  );
};

export default FeeexemTable;
