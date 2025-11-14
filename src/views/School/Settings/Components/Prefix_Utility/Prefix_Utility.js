import { Button, Input } from "components/ui";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY, updateKeyData } from "constants/app.constant";
import {
  get_school_prefix,
  insert_school_prefix,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import { CleanNumText } from "utilities/remove_special_chars";
import { createNumber } from "utilities/create_suffix_num";
import { CiCircleCheck } from "react-icons/ci";
import { FaCheckCircle } from "react-icons/fa";
import Openconfirm_dialog from "utilities/Confirm_Dialog";

const Prefix_Utility = () => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const [json_data, setjson_data] = useState({});
  const [stored_json_data, setstored_json_data] = useState({});
  const [stored_prefix_data, setstored_prefix_data] = useState({});

  const get_json_data = (flag) => {
    // axios
    //   .get(BASE_URL + IMG_PREFIX + db_name + "/" + db_name + ".json")
    //   .then((res) => {
    //     console.log({ res: res.data });
    //     setjson_data(res.data);
    //     setstored_json_data(res.data);
    //   })
    //   .catch((err) => {
    //     console.log({ err });
    //   });
    get_school_prefix()
      .then((res) => {
        setstored_prefix_data(res?.data?.data);
        if (flag) {
          const prefix_update = {
            px: res?.data?.data,
          }
          updateKeyData(prefix_update)
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const save_json_data = (val, status) => {
    if (!val) {
      OpenNotification("danger", "Enter all fields!");
      return;
    }
  
    const { start, prefix, digits } = val;
  
    const val_obj =
      status == 1
        ? { st_prefix: val }
        : status == 2
          ? { rct_prefix: val }
          : status == 4
            ? { prosp_prefix: val }
            : { staff_prefix: val };
  
    if (start && prefix && digits) {
      Openconfirm_dialog(
        "Save!",
        "Are you sure you want to save prefix? You can't change it back",
        () => {
          const param = {
            type:
              status == 1
                ? "ST_PREFIX"
                : status == 2
                  ? "RCT_PREFIX"
                  : status == 4
                    ? "PROSP_PREFIX"
                    : "STAFF_PREFIX",
            digit_count: digits,
            starts_with: start,
            prefix: prefix,
          };
          insert_school_prefix(param)
            .then((res) => {
              if (res) {
                get_json_data(1);
              }
            })
            .catch((err) => {
              console.error(err);
            });
          OpenNotification("success", "Successfully set prefix");
        }
      );
    } else {
      OpenNotification("danger", "Enter all fields!");
    }
  };
  
  useEffect(get_json_data, []);
  function get_prefixs(data, type) {
    if (data?.length > 0 && data) {
      let filteredData = data?.filter((item) => item?.type == type);

      if (filteredData && filteredData.length > 0) {
        let updatedItem = {
          ...filteredData[0],
          digits: filteredData[0].digit_count,
          start: filteredData[0].starts_with,
        };
        delete updatedItem.digit_count;
        delete updatedItem.starts_with;
        return updatedItem;
      } else {
        return {};
      }
    }
  }
  function isEmpty(obj) {
    for (var prop in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, prop)) {
        return false;
      }
    }

    return true;
  }
  const st_prefix_obj = isEmpty(get_prefixs(stored_prefix_data, "ST_PREFIX"))
    ? json_data?.st_prefix
    : get_prefixs(stored_prefix_data, "ST_PREFIX");
  const rct_prefix_obj = isEmpty(get_prefixs(stored_prefix_data, "RCT_PREFIX"))
    ? json_data?.rct_prefix
    : get_prefixs(stored_prefix_data, "RCT_PREFIX");
  const staff_prefix_obj = isEmpty(
    get_prefixs(stored_prefix_data, "STAFF_PREFIX")
  )
    ? json_data?.staff_prefix
    : get_prefixs(stored_prefix_data, "STAFF_PREFIX");
  const prosp_prefix_obj = isEmpty(
    get_prefixs(stored_prefix_data, "PROSP_PREFIX")
  )
    ? json_data?.prosp_prefix
    : get_prefixs(stored_prefix_data, "PROSP_PREFIX");

  const upd_json_data = (val, type) => {
    if (type == 1) {
      setjson_data({
        ...json_data,
        st_prefix: {
          ...st_prefix_obj,
          ...val,
        },
      });
      //   const param = {
      //     type: json_data?.st_prefix?.prefix,
      //     digit_count: json_data?.st_prefix?.digits,
      //     starts_with: json_data?.st_prefix?.start,
      //     prefix: json_data?.st_prefix?.prefix,
      //   };

      //   insert_school_prefix(param);
    }
    if (type == 2) {
      setjson_data({
        ...json_data,
        rct_prefix: {
          ...rct_prefix_obj,
          ...val,
        },
      });
    }
    if (type == 3) {
      setjson_data({
        ...json_data,
        staff_prefix: {
          ...staff_prefix_obj,
          ...val,
        },
      });
    }
    if (type == 4) {
      setjson_data({
        ...json_data,
        prosp_prefix: {
          ...prosp_prefix_obj,
          ...val,
        },
      });
    }
  };
  // const existingData = localStorage.getItem("keys") || [];
  // const dummy_data = existingData ? JSON.parse(
  //   CryptoJS.AES.decrypt(existingData, SCHOOL_DATA_ENCRYPTION_KEY).toString(
  //     CryptoJS.enc.Utf8
  //   )) : {}

  return (
    <div className="w-full">
      <div className="w-full flex justify-between items-center bg-white rounded-md border-2 border-dashed">
        <div className="flex w-[90%] flex-wrap justify-between items-center p-2 ">
          <span style={{ fontWeight: "600", width: "120px" }}>Fee Reciept</span>
          <div className="flex items-center gap-4">
            <Input
              className="w-20"
              placeholder="Prefix"
              value={rct_prefix_obj?.prefix}
              disabled={get_prefixs(stored_prefix_data, "RCT_PREFIX")?.id}
              onChange={(e) => {
                upd_json_data({ prefix: e.target.value }, 2);
              }}
            />
            <Input
              className="w-20"
              placeholder="Start"
              value={rct_prefix_obj?.start}
              // disabled={stored_json_data?.rct_prefix?.prefix}
              disabled={get_prefixs(stored_prefix_data, "RCT_PREFIX")?.id}
              onChange={(e) => {
                upd_json_data({ start: CleanNumText(e.target.value) }, 2);
              }}
            />
            <Input
              className="w-20"
              placeholder="Digits"
              value={rct_prefix_obj?.digits}
              // disabled={stored_json_data?.rct_prefix?.prefix}
              disabled={get_prefixs(stored_prefix_data, "RCT_PREFIX")?.id}
              onChange={(e) => {
                if (e.target.value <= 10) {
                  upd_json_data({ digits: CleanNumText(e.target.value) }, 2);
                }
              }}
            />
          </div>
          <span style={{ width: "120px" }}>
            {(rct_prefix_obj?.prefix || "") +
              (rct_prefix_obj?.start > 0
                ? "-" +
                createNumber(rct_prefix_obj?.start, rct_prefix_obj?.digits)
                : "")}
          </span>
        </div>
        <div className="flex w-[9%] h-[100%] p-2  justify-center items-center border-l-2 border-dashed ">
          {get_prefixs(stored_prefix_data, "RCT_PREFIX")?.id && (
            <FaCheckCircle size={30} />
          )}
          {!get_prefixs(stored_prefix_data, "RCT_PREFIX")?.id && (
            <CiCircleCheck
              onClick={() => save_json_data(rct_prefix_obj, 2)}
              className="cursor-pointer"
              size={30}
            />
          )}
        </div>
      </div>
      <div className="my-2 w-full flex justify-between items-center bg-white rounded-md border-2 border-dashed">
        <div className="flex w-[90%] flex-wrap justify-between items-center p-2 ">
          <span style={{ fontWeight: "600", width: "120px" }}>
            Student reg no.
          </span>
          <div className="flex items-center gap-4">
            <Input
              className="w-20"
              placeholder="Prefix"
              value={st_prefix_obj?.prefix}
              disabled={get_prefixs(stored_prefix_data, "ST_PREFIX")?.id}
              onChange={(e) => {
                upd_json_data({ prefix: e.target.value }, 1);
              }}
            />
            <Input
              className="w-20"
              placeholder="Start"
              value={st_prefix_obj?.start}
              disabled={get_prefixs(stored_prefix_data, "ST_PREFIX")?.id}
              onChange={(e) => {
                upd_json_data({ start: CleanNumText(e.target.value) }, 1);
              }}
            />
            <Input
              className="w-20"
              placeholder="Digits"
              value={st_prefix_obj?.digits}
              disabled={get_prefixs(stored_prefix_data, "ST_PREFIX")?.id}
              onChange={(e) => {
                if (e.target.value <= 10) {
                  upd_json_data({ digits: CleanNumText(e.target.value) }, 1);
                }
              }}
            />
          </div>
          <span style={{ width: "120px" }}>
            {(st_prefix_obj?.prefix || "") +
              (st_prefix_obj?.start > 0
                ? "-" +
                createNumber(st_prefix_obj?.start, st_prefix_obj?.digits)
                : "")}
          </span>
        </div>
        <div className="flex w-[9%] h-[100%] p-2  justify-center items-center border-l-2 border-dashed ">
          {get_prefixs(stored_prefix_data, "ST_PREFIX")?.id && (
            <FaCheckCircle size={30} />
          )}
          {!get_prefixs(stored_prefix_data, "ST_PREFIX")?.id && (
            <CiCircleCheck
              onClick={() => save_json_data(st_prefix_obj, 1)}
              className="cursor-pointer"
              size={30}
            />
          )}
        </div>
      </div>
      <div className="w-full flex justify-between items-center bg-white rounded-md border-2 border-dashed">
        <div className="flex w-[90%] flex-wrap justify-between items-center p-2 ">
          <span style={{ fontWeight: "600", width: "120px" }}>
            Staff reg no.
          </span>
          <div className="flex items-center gap-4">
            <Input
              className="w-20"
              placeholder="Prefix"
              value={staff_prefix_obj?.prefix}
              disabled={get_prefixs(stored_prefix_data, "STAFF_PREFIX")?.id}
              // disabled={stored_json_data?.staff_prefix?.prefix}
              onChange={(e) => {
                upd_json_data({ prefix: e.target.value }, 3);
              }}
            />
            <Input
              className="w-20"
              placeholder="Start"
              value={staff_prefix_obj?.start}
              disabled={get_prefixs(stored_prefix_data, "STAFF_PREFIX")?.id}
              // disabled={stored_json_data?.staff_prefix?.prefix}
              onChange={(e) => {
                upd_json_data({ start: CleanNumText(e.target.value) }, 3);
              }}
            />
            <Input
              className="w-20"
              placeholder="Digits"
              value={staff_prefix_obj?.digits}
              disabled={get_prefixs(stored_prefix_data, "STAFF_PREFIX")?.id}
              // disabled={stored_json_data?.staff_prefix?.prefix}
              onChange={(e) => {
                if (e.target.value <= 10) {
                  upd_json_data({ digits: CleanNumText(e.target.value) }, 3);
                }
              }}
            />
          </div>
          <span style={{ width: "120px" }}>
            {(staff_prefix_obj?.prefix || "") +
              (staff_prefix_obj?.start > 0
                ? "-" +
                createNumber(
                  staff_prefix_obj?.start,
                  staff_prefix_obj?.digits
                )
                : "")}
          </span>
        </div>
        <div className="flex w-[9%] h-[100%] p-2  justify-center items-center border-l-2 border-dashed ">
          {get_prefixs(stored_prefix_data, "STAFF_PREFIX")?.id && (
            <FaCheckCircle size={30} />
          )}
          {!get_prefixs(stored_prefix_data, "STAFF_PREFIX")?.id && (
            <CiCircleCheck
              onClick={() => save_json_data(staff_prefix_obj, 3)}
              className="cursor-pointer"
              size={30}
            />
          )}
        </div>
      </div>
      <div className="w-full mt-2 flex justify-between items-center bg-white rounded-md border-2 border-dashed">
        <div className="flex w-[90%] flex-wrap justify-between items-center p-2 ">
          <span style={{ fontWeight: "600", width: "120px" }}>
            Prospectus no.
          </span>
          <div className="flex items-center gap-4">
            <Input
              className="w-20"
              placeholder="Prefix"
              value={prosp_prefix_obj?.prefix}
              disabled={get_prefixs(stored_prefix_data, "PROSP_PREFIX")?.id}
              // disabled={stored_json_data?.prosp_prefix?.prefix}
              onChange={(e) => {
                upd_json_data({ prefix: e.target.value }, 4);
              }}
            />
            <Input
              className="w-20"
              placeholder="Start"
              value={prosp_prefix_obj?.start}
              // disabled={stored_json_data?.prosp_prefix?.prefix}
              disabled={get_prefixs(stored_prefix_data, "PROSP_PREFIX")?.id}
              onChange={(e) => {
                upd_json_data({ start: CleanNumText(e.target.value) }, 4);
              }}
            />
            <Input
              className="w-20"
              placeholder="Digits"
              value={prosp_prefix_obj?.digits}
              // disabled={stored_json_data?.prosp_prefix?.prefix}
              disabled={get_prefixs(stored_prefix_data, "PROSP_PREFIX")?.id}
              onChange={(e) => {
                if (e.target.value <= 10) {
                  upd_json_data({ digits: CleanNumText(e.target.value) }, 4);
                }
              }}
            />
          </div>
          <span style={{ width: "120px" }}>
            {(prosp_prefix_obj?.prefix || "") +
              (prosp_prefix_obj?.start > 0
                ? "-" +
                createNumber(
                  prosp_prefix_obj?.start,
                  prosp_prefix_obj?.digits
                )
                : "")}
          </span>
        </div>
        <div className="flex w-[9%] h-[100%] p-2  justify-center items-center border-l-2 border-dashed ">
          {get_prefixs(stored_prefix_data, "PROSP_PREFIX")?.id && (
            <FaCheckCircle size={30} />
          )}
          {!get_prefixs(stored_prefix_data, "PROSP_PREFIX")?.id && (
            <CiCircleCheck
              onClick={() => save_json_data(prosp_prefix_obj, 4)}
              className="cursor-pointer"
              size={30}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Prefix_Utility;
