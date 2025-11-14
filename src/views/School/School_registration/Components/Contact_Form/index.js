// import { useMediaQuery } from '@mui/material';
import { AdaptableCard } from "components/shared";
import {
  Avatar,
  Checkbox,
  FormItem,
  Input,
  Select,
  Upload,
} from "components/ui";
import { Field } from "formik";
import React, { useEffect, useState } from "react";
import { contStyle } from "./Contactstyle";
import {
  HiOutlinePlusCircle,
  HiOutlinePlus,
  HiOutlineUserCircle,
  HiOutlineXCircle,
} from "react-icons/hi";
import useMediaQuery from "@mui/material/useMediaQuery";
import { BASE_URL } from "constants/api.constant";
import {
  Clean_alphabetFormat_withdots,
} from "utilities/remove_special_chars";
import { compress_img } from "utilities/Compress_img";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import { useSelector } from "react-redux";
import { get_desg_api, get_m_school_desg_api } from "services/SchoolService";
import CryptoJS from "crypto-js";

export const categories = [
  { label: "Bags", value: "bags" },
  { label: "Cloths", value: "cloths" },
  { label: "Devices", value: "devices" },
  { label: "Shoes", value: "shoes" },
  { label: "Watches", value: "watches" },
];

const Contact_Form = (props) => {
  const { touched, errors, values } = props;
  const s_data = localStorage.getItem("admin");


  const onFileUpload = (file, data_item) => {
    const cont_result = contact_info?.filter((item, index) => {
      if (index == contact_info.indexOf(data_item)) {
        compress_img(file[0], (result) => {
          item.pic_file = result;
        });
      }
      return item;
    });

    setTimeout(() => {
      setcontact_info(cont_result);
      updateContactList(cont_result);
    }, 100);
  };

  const contact_object = {
    type: "",
    name: "",
    email: "",
    phone: "",
    qualification: "",
    primary: false,
    pic_file: "",
    profile: "",
    deleted: false,
  };
  const [contact_info, setcontact_info] = useState([
    { ...contact_object, primary: true },
  ]);

  const updateContactList = (contact) => {
    // console.log(contact_info);
    values.contact_info = contact;
    // console.log({ contact, vc: values.contact_info, values });
    // return;
  };
  const changeData = (key, data, data_item) => {
    // console.log(key + ',' + data + ',' + data_item);
    const cont_result = contact_info?.filter((item, index) => {
      if (index == contact_info.indexOf(data_item)) {
        if (key == "primary") {
          item.primary = data;
        }
        if (key == "type") {
          item.type = data;
        }
        if (key == "name") {
          item.name = data;
        }
        if (key == "email") {
          item.email = data;
        }
        if (key == "phone") {
          item.phone = data;
        }
        if (key == "qualification") {
          item.qualification = data;
        }
      }
      return item;
    });
    setcontact_info(cont_result);
    updateContactList(cont_result);
  };

  const change_primary = (data_item) => {
    // console.log(key + ',' + data + ',' + data_item);
    const cont_result = contact_info?.map((item, index) => {
      if (index == contact_info.indexOf(data_item)) {
        // item.primary = true
        return {
          ...item,
          primary: true,
        };
      } else {
        return {
          ...item,
          primary: false,
        };
      }
    });
    setcontact_info(cont_result);
    updateContactList(cont_result);
  };

  const deleteData = (data_item) => {
    const cont_result = contact_info.map((item, index) => {
      if (index == contact_info.indexOf(data_item)) {
        return {
          id: item.id ? item.id : 0,
          type: item.type,
          name: item.name,
          email: item.email,
          phone: item.phone,
          qualification: item.qualification,
          primary: false,
          pic_file: item.pic_file,
          profile: item.profile,
          deleted: true,
        };
      } else {
        return item;
      }
      // return index != contact_info.indexOf(data_item);
    });
    setcontact_info(cont_result);
    updateContactList(cont_result);
  };

  const matches = useMediaQuery("(min-width:1220px)");

  useEffect(() => {
    if (values.contact_info && values.contact_info.length > 0) {
      setcontact_info(
        values?.contact_info
        // .map((item) => {
        // 	return {
        // 		...item,
        // 		deleted: false
        // 	}
        // })
      );
    }
  }, []);

  const contacts_array =
    contact_info?.length > 0
      ? contact_info?.filter((item) => {
        return item.deleted == false;
      })
      : [];
  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const [designation, setdesgination] = useState([]);
  const get_desgination = () => {
    if (parsed_user_data?.db_name != "admin") {
      const param = {
        session_data: {
          db_name: values.reg_db_name,
          session_year: parsed_user_data.session_year,
        },
        desig_type: 3,
      };
      get_desg_api(param)
        .then((res) => {
          const formatted_data = res?.data.map((item) => {
            return {
              label: item?.designation?.toLocaleUpperCase(),
              value: item?.id,
            };
          });
          setdesgination(formatted_data);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      const param = {
        session_data: {
          db_name: values.reg_db_name,
          session_year: parsed_user_data.session_year,
        },
        desig_type: 3,
      };
      get_m_school_desg_api(param)
        .then((res) => {
          const formatted_data = res?.data?.map((item) => {
            return {
              label: item?.designation?.toLocaleUpperCase(),
              value: item?.id,
            };
          });
          setdesgination(formatted_data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  useEffect(() => {
    get_desgination();
  }, []);
  return (
    <div
      onBlur={() => {
        // values.contact_info = contact_info;
      }}
    >
      <AdaptableCard
        className="mb-4 bg-transparent px-8"
        divider
        style={{ width: "100%" }}
        onBlur={() => {
          // values.contact_info = contact_info;
        }}
      >
        {contacts_array.length > 0
          ? contacts_array.map((item, index) => {
            let label = designation.filter((colour_item) => {
              return colour_item.value == item.type;
            });
            const img_source =
              item.pic_file && item.pic_file.includes("base64")
                ? item.pic_file
                : item.profile
                  ? BASE_URL +
                  "files/Schools/" +
                  values.reg_db_name +
                  "/" +
                  item.profile +
                  "?=" +
                  new Date()
                  : null;

            return (
              <div className="mb-5" style={{ height: "100%" }} key={index}>
                <div style={{ position: "relative", top: 0, left: 0 }}>
                  <fieldset
                    style={{
                      border: "2px dashed #c9c9c9",
                      WebkitBorderRadius: "10px",
                      backgroundColor: "#fff",
                      padding: "20px 0px 0px 0px",
                      borderRadius: "10px",
                    }}
                  >
                    <legend
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginLeft: "10px",
                        background: "none",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          background: "none",
                        }}
                      >
                        <div>
                          <HiOutlineUserCircle size={43} />
                        </div>
                        <hr
                          style={{
                            width: "20px",
                            borderTop: "dotted 1px #c9c9c9",
                          }}
                        />
                        <div style={{ width: "180px", borderRadius: "50px" }}>
                          <Select
                            size="sm"
                            placeholder="Type"
                            options={designation}
                            value={label}
                            onChange={(e) => {
                              changeData("type", e.value, item);
                            }}
                          ></Select>
                        </div>
                      </div>
                    </legend>
                    <div
                      className={"grid grid-flow-col gap-5 grid-cols-5"}
                      style={{ padding: "0px" }}
                    >
                      <div className="col-span-2">
                        <div
                          style={{
                            width: matches ? "90%" : "100%",
                            paddingLeft: matches ? "73px" : "20px",
                          }}
                        >
                          <FormItem
                            label="Name:"
                            layout="vertical"
                            align-items="center"
                            style={{ ...contStyle, height: "5px" }}
                          >
                            <Input
                              type="text"
                              value={item.name}
                              onChange={(e) => {
                                changeData(
                                  "name",
                                  Clean_alphabetFormat_withdots(
                                    e.target.value
                                  ),
                                  item
                                );
                              }}
                            />
                          </FormItem>
                          <FormItem
                            label="Email:"
                            layout="vertical"
                            style={{
                              ...contStyle,
                              height: "5px",
                              marginTop: "-12px",
                            }}
                          >
                            <Input
                              type="email"
                              value={item.email}
                              onChange={(e) => {
                                changeData("email", e.target.value, item);
                              }}
                            />
                          </FormItem>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <div
                          style={{
                            width: matches ? "90%" : "95%",
                            padding: matches ? "0px 36px" : "0px 0px 0px 0px",
                          }}
                        >
                          <FormItem
                            label="Phone:"
                            layout="vertical"
                            style={{ ...contStyle, height: "5px" }}
                          >
                            <Input
                              type="text"
                              maxLength="10"
                              value={item.phone}
                              onChange={(e) => {
                                changeData(
                                  "phone",
                                  e.target.value.replace(/\D/g, ""),
                                  item
                                );
                              }}
                            />
                          </FormItem>
                          <FormItem
                            label="Qualificaton:"
                            layout="vertical"
                            style={{
                              ...contStyle,
                              height: "5px",
                              marginTop: "-12px",
                            }}
                            invalid={errors.name && touched.name}
                            errorMessage={errors.name}
                          >
                            <Input
                              type="text"
                              value={item.qualification}
                              onChange={(e) => {
                                changeData(
                                  "qualification",
                                  e.target.value,
                                  item
                                );
                              }}
                            />
                          </FormItem>
                        </div>
                      </div>

                      <div className={matches ? "col-span-1" : "col-span-1"}>
                        <FormItem
                          label="Photo"
                          invalid={errors.name && touched.name}
                          errorMessage={errors.name}
                          style={{
                            ...contStyle,
                            height: "15px",
                            marginLeft: matches ? "" : "-10px",
                          }}
                        >
                          <Upload
                            className="cursor-pointer"
                            onChange={(file) => onFileUpload(file, item)}
                            showList={false}
                            uploadLimit={1}
                            accept="image/*"
                            style={{ marginLeft: matches ? "" : "-10px" }}
                          >
                            <Avatar
                              size={matches ? 106 : 70}
                              src={img_source}
                              icon={<HiOutlinePlus />}
                              className="!object-cover"
                            />

                          </Upload>
                        </FormItem>
                      </div>
                    </div>
                  </fieldset>
                  <div
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: 5,
                      right: 0,
                      fontSize: "15px",
                      backgroundColor: "#fff",
                      marginRight: "40px",
                      padding: "5px 0px 0px 10px",
                      border:
                        "1px solid rgb(229 231 235/var(--tw-border-opacity))",
                      borderRadius: "5px",
                    }}
                  >
                    <Checkbox
                      onClick={() => {
                        change_primary(item);
                      }}
                      checked={item.primary}
                    >
                      <p>Primary contact</p>
                    </Checkbox>
                  </div>
                  {contacts_array.length != 1 && (
                    <div
                      style={{
                        position: "absolute",
                        zIndex: "1",
                        top: 15,
                        right: -10,
                      }}
                    >
                      <HiOutlineXCircle
                        style={{
                          width: "25px",
                          height: "25px",
                          cursor: "pointer",
                          backgroundColor: "#fff",
                          borderRadius: "50%",
                        }}
                        onClick={() => {
                          deleteData(item);
                        }}
                      />
                    </div>
                  )}
                </div>
                {index ==
                  contacts_array.indexOf(
                    contacts_array[contacts_array.length - 1]
                  ) && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "end",
                      }}
                    >
                      <div
                        className="hover:underline"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          paddingTop: "4px",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                        onClick={() => {
                          setcontact_info([...contact_info, contact_object]);
                          updateContactList([...contact_info, contact_object]);
                        }}
                      >
                        <HiOutlinePlusCircle size={20} />
                        &nbsp;Add More Contacts
                      </div>
                    </div>
                  )}
              </div>
            );
          })
          : "EMPTY"}
      </AdaptableCard>
    </div>
  );
};

export default Contact_Form;
