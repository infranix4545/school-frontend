import { RichTextEditor } from "components/shared";
import { Button, FormContainer, FormItem, Input, Upload } from "components/ui";
import {
  BASE_URL,
  FACILITIES_IMG_PREFIX,
  IMG_PREFIX,
} from "constants/api.constant";
import React, { useState } from "react";
import { HiOutlinePlus } from "react-icons/hi";
import {
  insert_facilities_api,
  update_facilities_api,
} from "services/SchoolService";
import { compress_img } from "utilities/Compress_img";
import OpenNotification from "utilities/ToastNotification";
import Compressor from "compressorjs";
import { FcImageFile } from "react-icons/fc";
// import { convert_into_base64 } from "utilities/Rename_file";
import Img_cropper from "utilities/Img_cropper";
import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";
const Facilities_form = ({
  db_name,
  state_data,
  upd_state_data,
  onDialogClose,
  facility_arr,
  setfacility_arr,
  get_facilities,
}) => {
  const {
    title,
    description,
    facility_img,
    image_name,
    facility_icon,
    icon_name,
    id,
  } = state_data;

  const Img = facility_img?.includes("base64")
    ? facility_img
    : image_name
    ? BASE_URL + IMG_PREFIX + db_name + "/" + FACILITIES_IMG_PREFIX + image_name?.split(".")[0] + '_80.' + image_name?.split(".")[1]
    : null;
  const Icon_Img = facility_icon?.includes("base64")
    ? facility_icon
    : icon_name
    ? BASE_URL + IMG_PREFIX + db_name + "/" + FACILITIES_IMG_PREFIX + icon_name
    : null;

  const insert_facilities_data = () => {
    insert_facilities_api({
      title,
      description,
      facility_img: bio_img,
      facility_icon,
    })
      .then((res) => {
        OpenNotification("success", "Inserted facilities successfully!");
        onDialogClose();
        upd_state_data("title", "");
        upd_state_data("description", "");
        upd_state_data("facility_img", "");
        upd_state_data("facility_icon", "");
        get_facilities();
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
      });
  };

  const update_facilities_data = () => {
    update_facilities_api({
      title,
      description,
      facility_img: bio_img,
      image_name,
      facility_icon,
      icon_name,
      id: state_data?.id,
    })
      .then((res) => {
        OpenNotification("success", "Updated facilities successfully!");
        onDialogClose();
        upd_state_data("title", "");
        upd_state_data("description", "");
        upd_state_data("facility_img", "");
        upd_state_data("facility_icon", "");
        get_facilities();
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
      });
  };

  const submit_values = () => {
    if (id > 0) {
      update_facilities_data();
    } else {
      insert_facilities_data();
    }
  };
  const [bio_img, setbio_img] = useState("");
  const convert_into_base64 = (file, func) => {
    const reader = new FileReader();

    // Define the onload event handler for the FileReader
    reader.onload = function (event) {
      // Create an image element from the base64 result
      const img = new Image();
      img.src = event.target.result;

      // Once the image is loaded, compress and convert it to base64
      img.onload = function () {
        // Create a canvas to draw the image onto
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Set the canvas size based on the image dimensions (auto resize based on the original size)
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw the image onto the canvas
        ctx.drawImage(img, 0, 0, img.width, img.height);

        // Compress and convert the image to base64 (JPEG/WEBP format with reduced quality)
        const base64String = canvas.toDataURL('image/jpeg', 0.30); // You can use 'image/jpeg' or 'image/webp' as needed

        // Pass the base64 string to the callback function
        func(base64String);
      };
    };

    // Read the file as a Data URL (Base64-encoded)
    reader.readAsDataURL(file);
  };
  const resize_and_store = (val) => {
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
      // quality: 0.9,
      success: (compressedResult) => {
        convert_into_base64(compressedResult, (base64img) => {
          setbio_img(base64img);
        });
      },
    });
  };
  const base64exists = bio_img.includes("base64");
  const [selected_img, setselected_img] = useState("");
  const [isOpen, setisOpen] = useState(false);
  const [crop_func, setcrop_func] = useState(() => () => {});
  return (
    <div className="w-full px-4 py-2">
      <FormContainer className="w-full flex items-center justify-between">
        <FormItem label="Title" className="w-[90%]">
          <Input
            className="w-[100%]"
            value={title}
            onChange={(e) => {
              upd_state_data("title", e.target.value);
            }}
          />
        </FormItem>
        <FormItem label="Icon" className="w-[8%]">
          <Upload
            className="cursor-pointer"
            showList={false}
            uploadLimit={1}
            // beforeUpload={beforeUpload}
            onChange={(e) =>
              compress_img(e[0], (val) => {
                upd_state_data("facility_icon", val);
              })
            }
            style={{ height: "43px", width: "100%" }}
          >
            <div
              className=" text-6xl group relative justify-center items-center border-0 rounded  max-w-full  flex"
              style={{
                height: "43px",
                width: "100%",
                backgroundColor: "#8e939d",
              }}
            >
              {Icon_Img ? (
                <img
                  className="rounded "
                  style={{
                    width: "-webkit-fill-available",
                    border: "1px dashed #000",
                    height: "-webkit-fill-available",
                  }}
                  src={Icon_Img}
                  alt={"/"}
                />
              ) : (
                <HiOutlinePlus size={30} />
              )}
            </div>
          </Upload>
        </FormItem>
      </FormContainer>
      <FormContainer className="w-full flex items-center justify-between">
        <FormItem label="Description" className="w-[68%] ">
          <Input
            textArea
            placeholder="Facility description.."
            value={description}
            className="h-[160px]"
            onChange={(e) => {
              upd_state_data("description", e.target.value);
            }}
          />
        </FormItem>
        <FormItem label="Image" className="w-[30%]">
          {/* <Upload
            className="cursor-pointer"
            showList={false}
            uploadLimit={1}
            // beforeUpload={beforeUpload}
            onChange={(e) =>
              compress_img(e[0], (val) => {
                upd_state_data("facility_img", val);
              })
            }
            style={{ height: "162px", width: "100%" }}
          >
            <div
              className=" text-6xl group relative justify-center items-center border-0 rounded  max-w-full  flex"
              style={{
                height: "162px",
                width: "100%",
                backgroundColor: "#8e939d",
              }}
            >
              {Img ? (
                <img
                  className="rounded "
                  style={{
                    width: "-webkit-fill-available",
                    border: "1px dashed #000",
                    height: "-webkit-fill-available",
                  }}
                  src={Img}
                  alt={"/"}
                />
              ) : (
                <FcImageFile />
              )}
            </div>
          </Upload> */}
          <Image_Form
            height="140px"
            width="140px"
            Img={base64exists ? bio_img : image_name ? Img : null}
            setImg={(val) => {
              setcrop_func(() => (val) => {
                resize_and_store(val);
              });
              setisOpen(true);
              setselected_img(val);
            }}
            contain={"object-cover"}
            no_form_value={true}
            no_resize={true}
            Icon={<FcImageFile />}
          />
        </FormItem>
      </FormContainer>
      {selected_img && (
        <Img_cropper
          cropped_img_height={220}
          cropped_img_width={220}
          isOpen={isOpen}
          setIsOpen={setisOpen}
          src={selected_img}
          setCropped_img={(val) => {
            crop_func(val);
          }}
          aspect={1 / 1}
        />
      )}
      <div className="flex items-center mt-[-20px] justify-end gap-2">
        {id > 0 && (
          <Button size="sm" variant="solid" color="red">
            Reset
          </Button>
        )}
        <Button size="sm" variant="solid" onClick={submit_values}>
          Save
        </Button>
      </div>
    </div>
  );
};

export default Facilities_form;
