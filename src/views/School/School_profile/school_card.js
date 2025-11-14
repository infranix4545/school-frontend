import { Card } from "components/ui";
import { BASE_URL } from "constants/api.constant";
import React from "react";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { useSelector } from "react-redux";
import CryptoJS from "crypto-js";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
const School_card = ({
  item,
  reg_db_name,
  img_width,
  img_height,
  box_width,
}) => {
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const db_name = reg_db_name ? reg_db_name : parsed_user_data?.db_name;

  return (
    <Card
      className="mt-0 border-0"
      bodyClass=" m-0  flex justify-center items-center  flex-col"
    >
      <div
        className="flex flex-col justify-center items-center pb-3"
        style={{
          width: box_width,
          borderRadius: "10px",
          boxShadow:
            " rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
        }}
      >
        <div
          className="pt-3 relative "
          style={{ width: img_width, height: img_height }}
        >
          <img
            src={
              BASE_URL +
              "files/Schools/" +
              db_name +
              "/" +
              item.profile              
            }
            alt=""
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "5%",
              margin: "0 auto",
              objectFit: "cover", // Ensures the image covers the container
            }}
          />

          <div
            className="absolute bottom-0 text-center  py-1"
            style={{
              backgroundColor: "#00000069",
              width: "100%",
              borderBottomLeftRadius: "12px",
              borderBottomRightRadius: "12px",
            }}
          >
            {" "}
            <p style={{ color: "white" }}>{item?.m_designation?.designation}</p>
          </div>
        </div>

        <div className="text-center mt-1">
          <b>{item.name}</b>
          <br />

          <p>
            <span
              className="flex justify-center "
              style={{ alignItems: "center", fontSize: "12px" }}
            >
              <HiOutlinePhone color="#333" />
              &nbsp;{item.phone}
            </span>
          </p>
          <p
            className="flex "
            style={{ fontSize: "12px", alignItems: "center" }}
          >
            <span>
              <HiOutlineMail color="#333" />
            </span>
            &nbsp;<span style={{ wordBreak: "break-word" }}>{item.email}</span>
          </p>
        </div>
      </div>
    </Card>
  );
};
export default School_card;
