import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY, getKeyData } from "constants/app.constant";
import { BASE_URL, IMG_PREFIX } from "constants/api.constant";

const Header = ({ img_ml, div_pl, dialog, header_data }) => {
  const { user } = useSelector((state) => state?.auth);
  const store_data = useSelector(
    (state) => state?.base?.class_data?.school_details
  );
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = parsed_user_data.db_name;
  const [school_json, setSchool_json] = useState({});
  const [loading, setLoading] = useState(true);
  const school_contact_details = getKeyData("sc");
  const school_details = getKeyData("sd");
  return (
    <>
      {school_details?.name && (
        <div className="w-full pdf_header">
          <div
            className="w-full flex items-center border-b py-1 relative"
            style={{ backgroundColor: "#ffff", color: "#000" }}
          >
            <img
              src={
                BASE_URL +
                IMG_PREFIX +
                db_name +
                "/" +
                school_details?.logo_name
              }
              alt=""
              style={{
                height: "90px",
                marginLeft: img_ml || "20px",
              }}
            />
            <div
              className="absolute"
              style={{ width: "100%", paddingLeft: div_pl || "0px" }}
            >
              <p
                style={{
                  fontSize: "24px",
                  textAlign: "center",
                  lineHeight: "20px",
                }}
                className="font-semibold"
              >
                {school_details?.name}
              </p>
              <div style={{ textAlign: "center" }}>
                <span className="text-[12px] font-normal">
                  {school_details?.address}
                </span>
              </div>
              <div
                className="text-[12px] font-normal"
                style={{ textAlign: "center" }}
              >
                <span>{school_details?.phone}</span>
                <span> | </span>
                <span>{school_details?.email}</span>
                <span> | </span>
                <span>{school_details?.website}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
