import { Button, Input, Select } from "components/ui";
import { getKeyData, updateKeyData } from "constants/app.constant";
import React, { useState } from "react";
import { add_fee_settings } from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
const ReceiptSetting = ({ data }) => {
  const resultArray = data?.data?.filter((item) => item?.fee_type === "Receipt Printing")[0]
    ?.particulars;
  const [value, setvalue] = useState(resultArray ?? 0);
  const fee_setting_data = getKeyData("fs");
  console.log(JSON.stringify(fee_setting_data));

  const add_data = () => {
    const params = {
      fee_type: "Receipt Printing",
      particulars: value,
    };
    const updatedData = fee_setting_data.map(item =>
      item.fee_type == "Receipt Printing"
        ? { ...item, particulars: value.toString() }
        : item
    );
    add_fee_settings(params)
      .then((res) => {
        OpenNotification("success", "Success")
        const fee_setting_update = {
          fs: updatedData,
        };
        updateKeyData(fee_setting_update);
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const options = [
    { value: '1', label: '1 Copy' },
    { value: '2', label: '2 Copies' },
  ];

  return (
    <>
      <div className="w-full p-4 pt-5 flex ">
        <div className="border px-4 pb-4 bg-white rounded-md w-[480px] pt-5">
          <div className="flex items-center mb-3">
            <span className="font-semibold pr-6">Receipt Printing:</span>
            <div className=" flex items-center">
              {/* <Input
                type="number"
                size="sm"
                className="w-[200px]"
                value={value}
                // disabled={!fine_values.fine_status}
                onChange={(e) => {
                  // setfine_values({
                  //   ...fine_values,
                  //   max_limit: e.target.value,
                  // });
                  setvalue(e.target.value);
                  //   setsubmit_flag(false);
                }}
              /> */}
              <Select
                size="sm"
                placeholder="Please Select"
                options={options}
                onChange={(e) => {
                  // console.log(e);
                  setvalue(e.value)
                }}
                value={options?.filter((item) => item?.value == value)}
              />
              {/* <span className="ml-3">₹</span> */}
            </div>
          </div>
          {/* Submit Button */}
          <div className="flex justify-end mt-4">
            <Button
              //   disabled={submit_flag}
              variant="solid"
              size="sm"
              onClick={add_data}
            >
              {"Save"}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
export default ReceiptSetting;
