import { Dialog, Table, Tooltip } from "components/ui";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  get_fee_headers_api,
  get_student_fee_history_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { getStudents } from "views/Fees/Student_Fees/store/dataSlice";
import history_pic from "../../../../../assets/ui/Frame 11.png";
import removebgpreview from "../../../../../assets/ui/removebgpreview.jpg";

import Fee_history_table from "./Tables/Fee_history_table";
import { HiX } from "react-icons/hi";
const { Tr, Th, Td, THead, TBody } = Table;

const Fee_history = ({ reg_no, student_profile, class_id, flag, setflag }) => {
  const [history_arr, sethistory_arr] = useState([]);

  const get_fee_history = () => {
    if (student_profile[0]?.class_id && student_profile[0]?.p_id)
      get_student_fee_history_api({
        reg_no,
        class_id: student_profile[0]?.class_id,
        p_id: student_profile[0]?.p_id,
      })
        .then((result) => {
          // console.log(result);

          if (result.data) {
            setflag(true)
            const resp_ins_data = result.data?.filter((el) => {
              return el.installment_months != null;
            });
            const resp_non_ins_data = result.data?.filter((el) => {
              return el.installment_months == null;
            });
            // let new_result;
            if (resp_ins_data.length > 0) {
              let combinedData = {};

              // Iterate through the original
              // console.log('resp_ins_data',resp_ins_data);
              resp_ins_data.forEach((entry) => {
                if (!combinedData[entry.id]) {
                  // If 'id' not in the combined data, add a new entry without 'id'
                  combinedData[entry.id] = {
                    ...entry,
                    installment_months: entry.installment_months
                      .split(",")
                      .map((el) => {
                        return el;
                      }),
                  };
                } else {
                  // If 'id' is already in the combined data, update the 'installment_months' field

                  combinedData[entry.id].installment_months = Array.from(
                    new Set([
                      ...combinedData[entry.id].installment_months,
                      ...entry.installment_months.split(",").map((el) => {
                        return el;
                      }),
                    ])
                  );
                }
              });

              // Convert the combined data object into an array and remove 'id' field
              let new_result = Object.values(combinedData).map((entry) => {
                // delete entry.id;
                return entry;
              });
              if (resp_non_ins_data.length > 0) {
                sethistory_arr([...new_result, ...resp_non_ins_data]);
              } else {
                sethistory_arr(new_result);
              }
            } else {
              sethistory_arr(resp_non_ins_data);
            }
            // sethistory_arr([...new_result, ...resp_non_ins_data]);
          } else {
            setIsOpen(false)
          }
        })
        .catch((err) => {
          console.log(err);
          OpenNotification("danger", "Some error occured!");
        });
  };

  const [dialogIsOpen, setIsOpen] = useState(false);
  const openDialog = () => {
    // get_fee_history();

    // if (student_profile.length > 0) {
    if (!flag) {
      get_fee_history();
    }
    setIsOpen(true);

    // }
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };
  // console.log(student_profile);
  // useEffect(() => {
  //   get_fee_history();
  // }, [student_profile, reg_no]);
  console.log("student_profile", student_profile);

  return (
    <>
      <Tooltip
        placement="left"
        title={
          "Get fee history " +
          (student_profile.length > 0 ? " of " + student_profile[0].name : "")
        }
      >
        {/* <img
          src={history_arr.length == 0 ? removebgpreview : history_pic}
          style={{
            cursor: history_arr.length == 0 ? "not-allowed" : "pointer",
            height: "35px",
            borderRadius: "7px",
          }}
          onClick={history_arr.length == 0 ? null : openDialog}
        /> */}
        <img
          src={student_profile.length == 0 ? removebgpreview : history_pic}
          style={{
            cursor: student_profile.length == 0 ? "not-allowed" : "pointer",

            height: "35px",
            borderRadius: "7px",
          }}
          onClick={openDialog}
        />
      </Tooltip>

      {history_arr.length > 0 &&
        <Dialog
          contentClassName="p-0 overflow-hidden"
          closable={false}
          isOpen={dialogIsOpen}
          onClose={onDialogClose}
          onRequestClose={onDialogClose}
          width={850}
        >
          <div className="px-4 flex justify-between py-3 bg-slate-50  border-t-4">
            <h5 className="">Fee History</h5>
            <h5 className="flex items-center justify-center cursor-pointer">
              <HiX onClick={onDialogClose} />
            </h5>
          </div>
          {history_arr.length > 0 && (
            <Fee_history_table
              data={history_arr}
              student_profile={student_profile}
            />
          )}
        </Dialog>
      }
    </>
  );
};

export default Fee_history;
