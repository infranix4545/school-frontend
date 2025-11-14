import { Input, Select } from "components/ui";
import React, { useEffect, useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { HiOutlinePlusCircle, HiOutlineTrash } from "react-icons/hi";
import {
  get_social_links_api,
  submit_social_links_api,
  update_socialstatus_api,
} from "services/SchoolService";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import Img_cropper from "utilities/Img_cropper";
import OpenNotification from "utilities/ToastNotification";

const Social_links_form = ({ setsubmit_func, db_name }) => {
  const [coverImg, setcoverImg] = useState("");
  const [selected_img, setselected_img] = useState("");
  const [isOpen, setisOpen] = useState(false);
  const [crop_func, setcrop_func] = useState(() => () => {});

  const social_links_obj = { link_text: "", link_type: "" };
  const [social_links_arr, setsocial_links_arr] = useState([social_links_obj]);
  const [stored_arr, setstored_arr] = useState([]);

  const social_links_options = [
    {
      label: "Instagram",
      value: "Instagram",
    },
    {
      label: "Youtube",
      value: "Youtube",
    },
    {
      label: "Twitter",
      value: "Twitter",
    },
  ];

  const upd_social_links_arr = (ind, key, value) => {
    const new_arr = social_links_arr.map((el, index) => {
      if (index == ind) {
        return {
          ...el,
          [key]: value,
        };
      } else {
        return el;
      }
    });

    setsocial_links_arr(new_arr);
  };

  const add_more_item = () => {
    setsocial_links_arr([...social_links_arr, social_links_obj]);
  };

  const delete_item = (index) => {
    setsocial_links_arr(
      social_links_arr.filter((li, id) => {
        return id != index;
      })
    );
  };

  const submit_values = () => {
    const s_arr = social_links_arr.filter((el) => {
      return el.link_type != "" && el.link_text != "";
    });

    const insert_data = s_arr.filter((el) => {
      return !(el?.id > 0);
    });

    const upd_data = s_arr.filter((el) => {
      return el?.id > 0;
    });

    const s_ids = upd_data.map((el) => {
      return el.id;
    });

    const del_data = stored_arr
      .filter((el) => {
        return !s_ids.includes(el.id);
      })
      .map((li) => {
        return li.id;
      });

    submit_social_links_api({ insert_data, upd_data, del_data })
      .then((res) => {
        // console.log({ res });
        OpenNotification("success", "Successfully submitted links!");
        get_social_links();
      })
      .catch((err) => {
        console.log({ err });
        OpenNotification("danger", "Some error occurred!");
      });
  };

  const get_social_links = () => {
    get_social_links_api()
      .then((res) => {
        // console.log({ res });
        setsocial_links_arr([
          ...res.data.m_social_links_resp,
          social_links_obj,
        ]);
        setstored_arr(res.data.m_social_links_resp);
      })
      .catch((err) => {
        console.log({ err });
        OpenNotification("danger", "Some error occurred!");
      });
  };

  useEffect(() => {
    setsubmit_func(() => () => {
      submit_values();
    });
  }, [social_links_arr]);

  useEffect(get_social_links, []);

  const s_length_flag = social_links_arr?.length - 1;

  const update_status = (id, status, msg) => {
    try {
      Openconfirm_dialog(
        "Delete!",
        `Do you want to ${msg} this Link?`,
        () => {
          update_socialstatus_api({ id, status })
            .then((res) => {
              get_social_links();
              OpenNotification("success", `Successfully ${msg}  Link!`);
            })
            .catch((err) => {
              console.log({ err });
            });
        }
      );
    } catch (error) {
      OpenNotification("danger", "Some error occurred!");
    }
  };
  return (
    <div className="w-full">
      {social_links_arr.map((el, index) => {
        return (
          <div key={index} className="w-full relative mt-2">
            <div
              style={{
                width: "100%",
                borderBottom: "1px dashed #c9c9c9",
                padding: "10px 18px",
                // borderRadius: "8px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "4",
              }}
            >
              <Select
                placeholder="Select platform"
                className="w-[39%]"
                options={social_links_options}
                value={
                  el?.link_type
                    ? social_links_options.filter((elem) => {
                        return elem.value == el.link_type;
                      })[0]
                    : ""
                }
                onChange={(e) => {
                  upd_social_links_arr(index, "link_type", e.value);
                }}
              />
              <Input
                placeholder="Link"
                className="w-[55%]"
                value={el?.link_text}
                onChange={(e) => {
                  upd_social_links_arr(index, "link_text", e.target.value);
                }}
              />
              {index != s_length_flag && el?.status ? (
                <FaRegEye
                  className="cursor-pointer"
                  size={20}
                  onClick={() => {
                    update_status(el.id, 0, "disbale");
                  }}
                />
              ) : (
                <>
                  {index != s_length_flag && (
                    <FaRegEyeSlash
                      className="cursor-pointer"
                      size={20}
                      onClick={() => {
                        update_status(el.id, 1, "enabale");
                      }}
                    />
                  )}
                </>
              )}
              {index == s_length_flag && (
                <HiOutlinePlusCircle
                  onClick={add_more_item}
                  cursor={"pointer"}
                  size={20}
                />
              )}
              {index != s_length_flag && (
                <HiOutlineTrash
                  onClick={() => delete_item(index)}
                  cursor={"pointer"}
                  size={20}
                />
              )}
            </div>
          </div>
        );
      })}

      {selected_img && (
        <Img_cropper
          cropped_img_height={230}
          cropped_img_width={400}
          isOpen={isOpen}
          setIsOpen={setisOpen}
          src={selected_img}
          setCropped_img={(val) => {
            crop_func(val);
          }}
          aspect={16 / 9}
        />
      )}
    </div>
  );
};

export default Social_links_form;
