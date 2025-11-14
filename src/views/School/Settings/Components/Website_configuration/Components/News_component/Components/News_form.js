import { RichTextEditor } from "components/shared";
import {
  Avatar,
  Button,
  FormContainer,
  FormItem,
  Input,
  Upload,
} from "components/ui";
import { BASE_URL, IMG_PREFIX, NEWS_IMG_PREFIX } from "constants/api.constant";
import React, { useState } from "react";
import { FcImageFile } from "react-icons/fc";
import { HiOutlinePlus } from "react-icons/hi";
import { insert_news_api, update_news_api } from "services/SchoolService";
import { compress_img } from "utilities/Compress_img";
import { onFileUpload } from "utilities/Form_files";
import { get_date_ist } from "utilities/Getdate";
import Img_cropper from "utilities/Img_cropper";
// import { convert_into_base64 } from "utilities/Rename_file";
import OpenNotification from "utilities/ToastNotification";
import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";
import Compressor from "compressorjs";

const News_form = ({
  state_data,
  upd_state_data,
  db_name,
  onDialogClose,
  get_news = { get_news },
  resetStateData
}) => {
  const { title, description, news_date, news_img, image_name, id } =
    state_data;
  const Img = news_img?.includes("base64")
    ? news_img
    : image_name
      ? BASE_URL + IMG_PREFIX + db_name + "/" + NEWS_IMG_PREFIX + image_name?.split(".")[0] + '_80.' + image_name?.split(".")[1]
      : null;
  const insert_news_data = () => {
    insert_news_api({
      title,
      description,
      news_date: get_date_ist(news_date),
      news_img: bio_img,
    })
      .then((res) => {
        OpenNotification("success", "Inserted news successfully!");
        onDialogClose();
        upd_state_data("title", "");
        upd_state_data("news_date", "");
        get_news();
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
      });
  };
  const update_news_data = () => {
    update_news_api({
      title,
      description,
      news_date: get_date_ist(news_date),
      image_name,
      news_img: bio_img,
      id: state_data?.id,
    })
      .then((res) => {
        OpenNotification("success", "Updated news successfully!");
        upd_state_data("title", "");
        upd_state_data("news_date", "");
        upd_state_data("description", "");
        upd_state_data("image_name", "");
        resetStateData()
        onDialogClose();
        get_news();
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
      });
  };
  const submit_values = () => {
    if (id > 0) {
      update_news_data();
    } else {
      insert_news_data();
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
      // quality: 0.6,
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
  const [crop_func, setcrop_func] = useState(() => () => { });

  return (
    <div className="w-full px-4 py-2">
      <FormContainer className="w-full flex flex-wrap items-start justify-between">
        {/* Left Section: Title */}
        <div className="w-[66%]">
          <FormItem label="Title" className="w-full">
            <Input
              className="w-full"
              value={title}
              onChange={(e) => {
                upd_state_data("title", e.target.value);
              }}
            />
          </FormItem>
        </div>

        {/* Right Section: Date */}
        <div className="w-[32%]">
          <FormItem label="Date" className="w-full">
            <Input
              type="date"
              value={news_date}
              onChange={(e) => {
                upd_state_data("news_date", e.target.value);
              }}
            />
          </FormItem>
        </div>

        {/* Image Upload (Full Width Below Title & Date) */}
        <div className="w-full  ">
          <FormItem label="Image" className="w-full">
            <Image_Form
              height="130px"
              width="100%"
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
          {/* <span className="font-semibold pt-2 block text-center">
            {"500x500 (>500kb)"}
          </span> */}
        </div>
      </FormContainer>

      <FormContainer>
        <FormItem label="Description" className="w-[100%]">
          <RichTextEditor
            style={{ backgroundColor: "white", height: "130px" }}
            onChange={(e) => {
              upd_state_data("description", e);
            }}
            value={description}
          />
        </FormItem>
      </FormContainer>
      <div className="flex items-center mt-[60px] justify-end gap-2">
        {id > 0 && (
          <Button size="sm" variant="solid" color="red">
            Reset
          </Button>
        )}
        <Button size="sm" variant="solid" onClick={submit_values}>
          Save
        </Button>
      </div>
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
    </div>
  );
};

export default News_form;
