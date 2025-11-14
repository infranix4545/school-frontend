import React, { useEffect, useRef, useState } from "react";
import { AdaptableCard, RichTextEditor } from "components/shared";
import {
  Input,
  FormItem,
  Upload,
  Avatar,
  Select,
  Steps,
  InputGroup,
  FormContainer,
} from "components/ui";
import { Field } from "formik";
import DateTimepicker from "components/ui/DatePicker/DateTimepicker";
import { HiOutlinePlus } from "react-icons/hi";
import { school_label, formfield } from "./Formstyle";
import { Logo_cover } from "./Logo_cover";
import { GrLocation, IconName } from "react-icons/gr";
import mapImg from "../../../assets/map.png";
import { useMediaQuery } from "@mui/material";
import Map_Modal from "../Map_Modal";
import { BsPlus } from "react-icons/bs";
import { FcImageFile } from "react-icons/fc";
import { beforeUpload, onFileUpload } from "utilities/Form_files";
import Image_Form from "./Image_Form";
import { BASE_URL } from "constants/api.constant";
import { board_data, state_city } from "./Select_data";
import { get_m_boards_api } from "services/SchoolService";
import {
  CleanNumText,
  Clean_alphabetFormat,
  Clean_alphabetFormat_withdots,
  RemoveSpecialCharacters,
  alpha_num_at_Start_Format,
} from "utilities/remove_special_chars";
import OpenNotification from "utilities/ToastNotification";
import Img_cropper from "utilities/Img_cropper";
import ResizeFile from "utilities/ResizeImage";
import Compressor from "compressorjs";
import { convert_into_base64 } from "utilities/Rename_file";
import { getKeyData } from "constants/app.constant";

export const categories = [
  { label: "Bags", value: "bags" },
  { label: "Cloths", value: "cloths" },
  { label: "Devices", value: "devices" },
  { label: "Shoes", value: "shoes" },
  { label: "Watches", value: "watches" },
];

const Basic_Info_Form = (props) => {
  const [coverImg, setcoverImg] = useState(null);
  const [loginImg, setloginImg] = useState(null);

  const [logoImg, setlogoImg] = useState(null);
  const { touched, errors, values, board_options } = props;
  const [stu_name, setstu_name] = useState("");
  const [stu_address, setstu_address] = useState("");
  const matches = useMediaQuery(`(min-width:1490px)`);
  const [isOpen, setisOpen] = useState(false);
  const [selected_img, setselected_img] = useState("");
  const [cropped_img_height, setcropped_img_height] = useState("");
  const [cropped_img_width, setcropped_img_width] = useState("");
  const [crop_ratio, setcrop_ratio] = useState(0 / 0);

  const states = Object.keys(state_city).map((item) => {
    return { label: item, value: item };
  });

  const cities = Object.entries(state_city)
    .filter((item) => {
      if (values.state) {
        return item?.[0] == values.state;
      } else {
        return item;
      }
    })?.[0]?.[1]
    .map((item) => {
      return { label: item, value: item };
    });

  const contacts_exist =
    values.contact_info &&
    values.contact_info.length > 0 &&
    values.contact_info.filter((el) => {
      return el.id > 0;
    }).length > 0;

  // console.log(values.logo_name ? BASE_URL + "files/Schools/" + values.reg_db_name + "/" + values.logo_name : "");
  const [crop_func, setcrop_func] = useState(() => () => { });

  const resize_and_store = (val, form, field) => {
    // Extract the mime type from the Base64 string
    const mimeType = val.split(";")[0].split(":")[1];

    // Convert Base64 to binary
    const binaryString = atob(val.split(",")[1]);

    // Create Uint8Array from binary string
    const uint8Array = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      uint8Array[i] = binaryString.charCodeAt(i);
    }

    // Create a Blob from the Uint8Array
    const blob = new Blob([uint8Array], { type: mimeType });

    // Create a File object from the Blob
    const file = new File([blob], "filename.png", { type: mimeType });
    new Compressor(file, {
      quality: 0.9,
      success: (compressedResult) => {
        convert_into_base64(compressedResult, (base64img) => {
          form.setFieldValue(field.name, base64img);
        });
      },
    });
  };
  // console.log("values.board",values.board_name);
  // console.log(board_options);
  // Flatten board_options first
  const flattenedOptions = board_options?.flat();

  // Then filter
  const board_data = flattenedOptions.filter(item => item?.value == values?.board);



  return (
    <>
      <AdaptableCard
        className=" bg-transparent px-4"
        divider
        style={{ width: "100%" }}
      >
        <fieldset
          className="mb-4"
          style={{
            border: "1px solid #D8D8D8",
            position: "relative",
            backgroundColor: "#fff",
            padding: "10px 20px 5px 20px",
            borderRadius: "5px",
          }}
        >
          <legend
            style={{
              backgroundColor: "#fff",
              padding: "2px 6px",
              borderRadius: "4px",
              border: "1px solid #D8D8D8",
            }}
          >
            <span>School Info</span>
          </legend>
          <div
            className={
              matches
                ? "grid grid-flow-row-dense grid-cols-3 gap-3"
                : "grid grid-flow-row-dense grid-cols-1"
            }
          >
            <div className="col-span-2">
              <div className="grid grid-cols-2 " style={{ height: "78px" }}>
                <div style={{ width: "98%" }}>
                  <FormItem
                    label="School Name"
                    invalid={errors.name && touched.name}
                    errorMessage={errors.name}
                    style={school_label}
                  >
                    <Field
                      name="name"
                    >
                      {({ field, form }) => {
                        return (
                          <Input
                            autoComplete="off"
                            field={field}
                            form={form}
                            placeholder="Enter School Name"
                            value={field.value}
                            onChange={(e) => {
                              form.setFieldValue(
                                field.name,
                                Clean_alphabetFormat_withdots(e.target.value)
                              );
                            }}
                          />
                        );
                      }}
                    </Field>
                  </FormItem>
                </div>
                <FormItem
                  label="Phone"
                  invalid={errors.phone && touched.phone}
                  errorMessage={errors.phone}
                  style={school_label}
                >
                  <Field name="phone">
                    {({ field, form }) => {
                      return (
                        <Input
                          autoComplete="off"
                          field={field}
                          form={form}
                          placeholder="Phone"
                          value={field.value}
                          onChange={(e) => {
                            form.setFieldValue(
                              field.name,
                              CleanNumText(e.target.value)
                            );
                          }}
                        />
                      );
                    }}
                  </Field>
                </FormItem>
                {/* <FormItem label="Website" style={school_label}>
                  <Field
                    name="website"
                  >
                    {({ field, form }) => {
                      return (
                        <InputGroup>
                          <Input
                            style={{ width: "120px" }}
                            value={"https://www."}
                          />
                          <Input
                            autoComplete="off"
                            field={field}
                            form={form}
                            placeholder="Website"
                            value={field.value}
                            onChange={(e) => {
                              form.setFieldValue(
                                field.name,
                                Clean_alphabetFormat_withdots(e.target.value)
                              );
                            }}
                          />
                        </InputGroup>
                      );
                    }}
                  </Field>
                </FormItem> */}
              </div>
              <div className="grid grid-cols-2 mt-4">
                <div
                  style={{
                    width: "98%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <FormContainer className="w-[49%]">
                    <FormItem label="Website" style={school_label}>
                      <Field
                        name="website"
                      >
                        {({ field, form }) => {
                          return (

                            <Input
                              autoComplete="off"
                              field={field}
                              form={form}
                              placeholder="Website"
                              value={field.value}
                              onChange={(e) => {
                                form.setFieldValue(
                                  field.name,
                                  Clean_alphabetFormat_withdots(e.target.value)
                                );
                              }}
                            />
                          );
                        }}
                      </Field>
                    </FormItem>
                  </FormContainer>
                  <FormContainer className="w-[49%]">
                    <FormItem label="Admin url" style={school_label}>
                      <Field
                        name="admin_url"
                      >
                        {({ field, form }) => {
                          return (

                            <Input
                              autoComplete="off"
                              field={field}
                              form={form}
                              placeholder="Admin url"
                              value={field.value}
                              onChange={(e) => {
                                form.setFieldValue(
                                  field.name,
                                  Clean_alphabetFormat_withdots(e.target.value)
                                );
                              }}
                            />
                          );
                        }}
                      </Field>
                    </FormItem>
                  </FormContainer>
                </div>
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                  }}
                >
                  <FormItem
                    label="Email"
                    invalid={errors.email && touched.email}
                    errorMessage={errors.email}
                    style={{ ...school_label }}
                    className="mr-1 w-[100%]"
                  >
                    <Field
                      type="text"
                      autoComplete="off"
                      name="email"
                      placeholder="Email"
                      component={Input}
                    />
                  </FormItem>
                </div>
              </div>
              <div className="grid grid-cols-2 mt-4">
                <div
                  style={{
                    width: "98%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <FormContainer className="w-[49%]">
                    <FormItem
                      label="Board"
                      invalid={errors.board && touched.board}
                      errorMessage={errors.board}
                      style={school_label}
                    >
                      <Field name="board">
                        {({ field, form }) => {
                          return (
                            <Select
                              autoComplete="off"
                              isDisabled={contacts_exist}
                              field={field}
                              form={form}
                              placeholder="Select Board"
                              options={board_options}
                              value={
                                board_options.length > 0 && values.board
                                  ? board_data
                                  : ""
                              }
                              onChange={(e) => {
                                if (
                                  e.has_classes == true &&
                                  e.has_subjects == true
                                ) {
                                  form.setFieldValue(field.name, e.value);
                                  form.setFieldValue("board_name", e.label);
                                  // console.log(e.label);
                                } else {
                                  OpenNotification(
                                    "danger",
                                    "This board has no classes or no subjects assigned to it!"
                                  );
                                }
                              }}
                            />
                          );
                        }}
                      </Field>
                    </FormItem>
                  </FormContainer>
                  <FormContainer className="w-[49%]">
                    <FormItem
                      label="Affiliation Num."
                      style={school_label}
                    >
                      <Field name="affiliation_no">
                        {({ field, form }) => {
                          return (
                            <Input
                              autoComplete="off"
                              field={field}
                              form={form}
                              placeholder="Affiliation Num."
                              value={field.value}
                              onChange={(e) => {
                                form.setFieldValue(
                                  field.name,
                                  CleanNumText(e.target.value)
                                );
                              }}
                            />
                          );
                        }}
                      </Field>
                    </FormItem>
                  </FormContainer>
                </div>
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <FormItem
                    label="School Code"
                    invalid={errors.branch_code && touched.branch_code}
                    errorMessage={errors.branch_code}
                    style={{ ...school_label }}
                    className="mr-1"
                  >
                    <Field
                      type="text"
                      autoComplete="off"
                      name="branch_code"
                      placeholder="School Code"
                      component={Input}
                    />
                  </FormItem>
                  <FormItem
                    label="Short Name"
                    invalid={errors.short_name && touched.short_name}
                    errorMessage={errors.short_name}
                    style={{ ...school_label }}
                    className="ml-1"
                  >
                    <Field
                      // type="text"
                      // autoComplete="off"
                      name="short_name"
                    // placeholder={"Short Name"}
                    // component={Input}
                    >
                      {({ field, form }) => {
                        return (
                          <Input
                            type="text"
                            placeholder="Short name"
                            value={field.value}
                            onChange={(e) => {
                              if (alpha_num_at_Start_Format(e.target.value)) {
                                form.setFieldValue(field.name, e.target.value);
                              }
                            }}
                          />
                        );
                      }}
                    </Field>
                  </FormItem>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center w-full grid grid-cols-3 lg:grid-cols-1 gap-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
                {/* School Logo Upload */}
                <div className="flex w-full items-center justify-center">
                  <div className="w-full lg:w-2/5">
                    <FormItem
                      label="Logo"
                      style={school_label}
                      invalid={errors.logo && touched.logo}
                      errorMessage={errors.logo}
                    >
                      <Field name="logo">
                        {({ field, form }) => (
                          <Image_Form
                            height="138px"
                            width="130px"
                            contain="cover"
                            Img={
                              logoImg
                                ? logoImg
                                : field.value
                                  ? field.value
                                  : values.logo_name
                                    ? BASE_URL +
                                    "files/Schools/" +
                                    values.reg_db_name +
                                    "/" +
                                    values.logo_name
                                    : null
                            }
                            setImg={(val) => {
                              setcrop_func(() => (val) => {
                                setlogoImg(val);
                                resize_and_store(val, form, field);
                              });
                              setcrop_ratio(1 / 1);
                              setcropped_img_height(200);
                              setcropped_img_width(200);
                              setisOpen(true);
                              setselected_img(val);
                            }}
                            Icon={<HiOutlinePlus />}
                            field={field}
                            form={form}
                            no_form_value={true}
                            no_resize={true}
                          />
                        )}
                      </Field>
                    </FormItem>
                  </div>
                </div>

                {/* Login Image Upload */}
                <div className="flex w-full ">
                  <div className="w-full lg:w-2/5">
                    <FormItem
                      label="Login"
                      style={school_label}
                      invalid={errors.login_image && touched.login_image}
                      errorMessage={errors.login_image}
                    >
                      <Field name="login_image">
                        {({ field, form }) => (
                          <Image_Form
                            height="140px"
                            width="200px"
                            contain="cover"
                            Img={
                              loginImg
                                ? loginImg
                                : field.value
                                  ? field.value
                                  : values.login_img
                                    ? BASE_URL +
                                    "files/Schools/" +
                                    values.reg_db_name +
                                    "/" +
                                    values.login_img
                                    : null
                            }
                            setImg={(val) => {
                              setcrop_func(() => (val) => {
                                setloginImg(val);
                                resize_and_store(val, form, field);
                              });
                              setcrop_ratio(16 / 9);
                              setcropped_img_height(300);
                              setcropped_img_width(500);
                              setisOpen(true);
                              setselected_img(val);
                            }}
                            Icon={<HiOutlinePlus />}
                            field={field}
                            form={form}
                            no_form_value={true}
                            no_resize={true}
                          />
                        )}
                      </Field>
                    </FormItem>
                  </div>
                </div>
              </div>

              <div className="grid col-span-2 lg:hidden">
                <FormItem
                  label="Cover"
                  invalid={errors.cover && touched.cover}
                  errorMessage={errors.cover}
                  style={{ ...school_label, marginLeft: "20px" }}
                  className="col-span-2"
                >
                  <Field name="cover">
                    {({ field, form }) => {
                      return (
                        <Image_Form
                          height="140px"
                          contain="cover"
                          Img={
                            coverImg
                              ? coverImg
                              : field.value
                                ? field.value
                                : values.cover_name
                                  ? BASE_URL +
                                  "files/Schools/" +
                                  values.reg_db_name +
                                  "/" +
                                  values.cover_name
                                  : null
                          }
                          setImg={(val) => {
                            setcrop_func(() => (val) => {
                              setcoverImg(val);
                              resize_and_store(val, form, field);
                              // form.setFieldValue('cover', val);
                              // console.log({ k: 'cover', val });
                            });
                            setcrop_ratio(16 / 9);
                            setcropped_img_height(230);
                            setcropped_img_width(400);
                            setisOpen(true);
                            setselected_img(val);
                          }}
                          no_form_value={true}
                          no_resize={true}
                          Icon={<FcImageFile />}
                          field={field}
                          form={form}
                        />
                      );
                    }}
                  </Field>
                </FormItem>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4" style={{ marginTop: "-5px" }}>
            <FormItem
              className="col-span-3 lg:col-span-2"
              label="School Description"
              labelClass="!justify-start"
              invalid={errors.desc && touched.desc}
              errorMessage={errors.desc}
              style={{ ...school_label }}
            >
              <Field name="desc">
                {({ field, form }) => (
                  <RichTextEditor
                    field={field}
                    form={form}
                    value={field.value}
                    onChange={(val) => {
                      // console.log(val);
                      form.setFieldValue(field.name, val);
                    }}
                  />
                )}
              </Field>
            </FormItem>
            <div className="col-span-1 hidden lg:block">
              <FormItem
                label="School Cover"
                invalid={errors.cover && touched.cover}
                errorMessage={errors.cover}
                style={school_label}
              >
                <Field name="cover">
                  {({ field, form }) => {
                    return (
                      <Image_Form
                        height="160px"
                        Img={
                          coverImg
                            ? coverImg
                            : field.value
                              ? field.value
                              : values.cover_name
                                ? BASE_URL +
                                "files/Schools/" +
                                values.reg_db_name +
                                "/" +
                                values.cover_name
                                : null
                        }
                        setImg={(val) => {
                          setcrop_func(() => (val) => {
                            setcoverImg(val);
                            resize_and_store(val, form, field);
                            // form.setFieldValue('cover', val);
                            console.log({ k: "cover", val });
                          });
                          setcrop_ratio(16 / 9);
                          setcropped_img_height(230);
                          setcropped_img_width(400);
                          setisOpen(true);
                          setselected_img(val);
                        }}
                        no_form_value={true}
                        no_resize={true}
                        Icon={<FcImageFile />}
                        field={field}
                        form={form}
                      />
                    );
                  }}
                </Field>
              </FormItem>
            </div>
          </div>
        </fieldset>
        <fieldset
          className="mb-4"
          style={{
            border: "1px solid #D8D8D8",
            position: "relative",
            backgroundColor: "#fff",
            padding: "10px 20px 5px 20px",
            borderRadius: "5px",
          }}
        >
          <legend
            style={{
              backgroundColor: "#fff",
              padding: "2px 6px",
              borderRadius: "4px",
              border: "1px solid #D8D8D8",
            }}
          >
            <span>Contact</span>
          </legend>
          <div className="grid grid-cols-7 gap-4">
            <FormItem
              className="col-span-7 md:col-span-4"
              label="Address"
              invalid={errors.address && touched.address}
              errorMessage={errors.address}
              style={school_label}
            >
              <Field name="address">
                {({ field, form }) => {
                  return (
                    <Input
                      field={field}
                      form={form}
                      placeholder="Text area example"
                      textArea
                      style={{ minHeight: "90px", width: "100%" }}
                      value={field.value}
                      onChange={(e) => {
                        form.setFieldValue(field.name, e.target.value);
                      }}
                    />
                  );
                }}
              </Field>
            </FormItem>
            <div className="col-span-7 md:col-span-3">
              <div className="flex items-center gap-4">
                <div style={{ width: "35%" }}>
                  <FormItem
                    label="State"
                    invalid={errors.state && touched.state}
                    errorMessage={errors.state}
                    style={school_label}
                  >
                    <Field name="state">
                      {({ field, form }) => {
                        return (
                          <Select
                            field={field}
                            form={form}
                            menuPlacement="top"
                            className="mb-2"
                            placeholder="Select"
                            options={states}
                            value={
                              field.value
                                ? states.filter((item) => {
                                  return item.value == field.value;
                                })[0]
                                : ""
                            }
                            onChange={(e) => {
                              form.setFieldValue(field.name, e.value);
                            }}
                          />
                        );
                      }}
                    </Field>
                  </FormItem>
                </div>
                <div style={{ width: "35%" }}>
                  <FormItem
                    label="City"
                    invalid={errors.city && touched.city}
                    errorMessage={errors.city}
                    style={school_label}
                  >
                    <Field name="city">
                      {({ field, form }) => {
                        return (
                          <Select
                            field={field}
                            form={form}
                            menuPlacement="top"
                            isDisabled={values.state ? false : true}
                            className="mb-2"
                            placeholder="Select"
                            options={cities}
                            value={
                              field.value
                                ? cities.filter((item) => {
                                  return item.value == field.value;
                                })[0]
                                : ""
                            }
                            onChange={(e) => {
                              form.setFieldValue(field.name, e.value);
                            }}
                          />
                        );
                      }}
                    </Field>
                  </FormItem>
                </div>
                <div style={{ width: "30%" }}>
                  <FormItem
                    label="Sub Area"
                    invalid={errors.sub_area && touched.sub_area}
                    errorMessage={errors.sub_area}
                    style={school_label}
                  >
                    <Field name="sub_area">
                      {({ field, form }) => {
                        return (
                          <Input
                            field={field}
                            form={form}
                            className="mb-2"
                            placeholder="Select Area"                            
                            value={field.value}
                            onChange={(e) => {
                              form.setFieldValue(field.name, e.target.value);
                            }}
                          />
                        );
                      }}
                    </Field>
                  </FormItem>

                </div>
              </div>
              <div className="flex items-start" style={{ marginTop: "-25px" }}>
                <FormItem
                  label=""
                  style={school_label}

                >
                  <Field name="lat">
                    {({ field, form }) => {
                      return (
                        <Map_Modal values={values} field={field} form={form} />
                      );
                    }}
                  </Field>
                </FormItem>
                &nbsp;&nbsp;&nbsp;
              </div>
            </div>
          </div>
        </fieldset>
      </AdaptableCard>
      {selected_img && (
        <Img_cropper
          cropped_img_height={cropped_img_height}
          cropped_img_width={cropped_img_width}
          isOpen={isOpen}
          setIsOpen={setisOpen}
          src={selected_img}
          setCropped_img={(val) => {
            crop_func(val);
          }}
          aspect={crop_ratio}
        />
      )}
    </>
  );
};

export default Basic_Info_Form;
