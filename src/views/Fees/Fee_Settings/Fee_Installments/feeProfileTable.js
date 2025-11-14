import { Select, Table, Button } from "components/ui";
import { HiPencilAlt, HiTrash } from "react-icons/hi";
import React, { useState } from "react";
import { delete_fee_installments_api } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import { useSelector } from "react-redux";
const { Tr, Th, Td, THead, TBody } = Table;
const FeeProfileTable = ({
  month_arr,
  setmonth_arr,
  deposit_month,
  setdeposit_month,
  installment_arr,
  setinstallment_arr,
  update_data,
  setupdate_data,
  get_fee_installments,
}) => {
  const class_data = useSelector((state) => state.base.class_data.classes);
  const month_options = [
    { value: "1", label: "Jan" },
    { value: "2", label: "Feb" },
    { value: "3", label: "Mar" },
    { value: "4", label: "Apr" },
    { value: "5", label: "May" },
    { value: "6", label: "Jun" },
    { value: "7", label: "Jul" },
    { value: "8", label: "Aug" },
    { value: "9", label: "Sept" },
    { value: "10", label: "Oct" },
    { value: "11", label: "Nov" },
    { value: "12", label: "Dec" },
  ];

  const delete_installments = (id) => {
    delete_fee_installments_api({
      id,
    })
      .then((res) => {
        OpenNotification("success", "Deletion successfull!");
        setinstallment_arr(
          installment_arr.filter((item) => {
            return item.id != id;
          })
        );
        setmonth_arr([]);
        // setclass_id('');
        setdeposit_month("");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const class_options = [
    {
      label: "All",
      value: null,
    },
    ...class_data.map((item) => {
      return {
        label: item.class,
        value: item.id,
      };
    }),
  ];
  // console.log("installment_arr", installment_arr);
  const [selected_class, setselected_class] = useState(0)
  const filter_data = (arr) => {
    if (selected_class?.[0] == 0 || selected_class == 0) {
      console.log("No class selected (selected_class = 0), returning full array:", arr);
      return arr;
    } else {
      const filtered = arr.filter((item) => item?.class_id == selected_class[0]);
      console.log("Filtered array based on class_id:", filtered);
      return filtered;
    }
  };


  return (
    <div className="">
      <div className="flex flex-col mt-4 ">
        <div className="xl:w-3/12 w-6/12 ">
          <Select
            placeholder="Class"
            size={"sm"}
            options={class_options}
            onChange={(e) => {
              if (e?.value != "All") {
                setselected_class([e?.value])
              } else {
                setselected_class([0])
              }
              // if (e.value) {
              //   get_fee_installments([e.value]);
              // } else {
              //   get_fee_installments();
              // }
            }}
          />
        </div>
      </div>
      <div
        className="mt-2 border"
        style={{ maxHeight: "500px", overflowY: "auto", position: "relative" }}
      >
        <Table className="">
          <THead
            style={{
              position: "sticky",
              top: 0,
              backgroundColor: "#fff",
              zIndex: 1,
            }}
          >
            <Tr>
              <Th style={{ textAlign: "center" }}>Class</Th>
              <Th style={{ textAlign: "center" }}>Inst#</Th>
              <Th style={{ textAlign: "center" }}>Months</Th>
              <Th style={{ textAlign: "center" }}>Dep. Month</Th>
              <Th style={{ textAlign: "center" }}>Action</Th>
            </Tr>
          </THead>
          <TBody style={{ backgroundColor: "#fff" }}>
            {filter_data(installment_arr)?.length > 0 &&
              filter_data(installment_arr)?.map((item, index) => {
                return (
                  <Tr key={index}>
                    <Td
                      style={{
                        margin: "0px",
                        padding: "10px 0px",
                        textAlign: "center",
                      }}
                    >
                      {item.m_class.class_name}
                    </Td>
                    <Td
                      style={{
                        margin: "0px",
                        padding: "10px 0px",
                        textAlign: "center",
                      }}
                    >
                      {item?.installment_no}
                    </Td>
                    <Td
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "center",
                      }}
                    >
                      {month_options
                        .filter((el) => {
                          return item.installment_months
                            .split(",")
                            .includes(el.value);
                        })
                        .map((el) => {
                          return el.label;
                        })
                        .toString()}
                    </Td>
                    <Td
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "center",
                      }}
                    >
                      {
                        month_options.filter((el) => {
                          return el.value == item.deposit_month;
                        })[0].label
                      }
                    </Td>

                    <Td
                      style={{
                        margin: "0px",
                        padding: "0px",
                        textAlign: "center",
                      }}
                    >
                      <Button
                        className="mb-1 border-0 mx-1 "
                        style={{
                          width: "25px",
                          height: "25px",
                          color: "#a2a2a2",
                        }}
                        icon={
                          <HiPencilAlt onClick={() => setupdate_data(item)} />
                        }
                      />
                      <Button
                        className="mb-1 border-0 mx-1"
                        style={{
                          width: "25px",
                          height: "25px",
                          color: "#a2a2a2",
                        }}
                        onClick={() => {
                          Openconfirm_dialog(
                            "Delete",
                            "Do you want to delete this installments?",
                            () => {
                              delete_installments(item.id);
                            }
                          );
                        }}
                        icon={<HiTrash />}
                      />
                    </Td>
                  </Tr>
                );
              })}
          </TBody>
        </Table>
      </div>
    </div>
  );
};
export default FeeProfileTable;
