import { RichTextEditor } from "components/shared";
import {
  Avatar,
  Button,
  FormContainer,
  FormItem,
  Input,
  Upload,
} from "components/ui";
import {
  BASE_URL,
  IMG_PREFIX,
  ACADEMIC_IMG_PREFIX,
} from "constants/api.constant";
import React, { useState } from "react";
import { FcImageFile } from "react-icons/fc";
import { HiOutlinePlus } from "react-icons/hi";
import { useSelector } from "react-redux";
import {
  insert_academics_api,
  update_academics_api,
} from "services/SchoolService";
import { compress_img } from "utilities/Compress_img";
import DDL from "utilities/DDL";
import { onFileUpload } from "utilities/Form_files";
import { get_date_ist } from "utilities/Getdate";
import OpenNotification from "utilities/ToastNotification";
import Img_cropper from "utilities/Img_cropper";
// import { convert_into_base64 } from "utilities/Rename_file";

import Image_Form from "views/School/School_registration/Components/Basic_Info_Form/Image_Form";
import Compressor from "compressorjs";
const News_form = ({
  state_data,
  upd_state_data,
  db_name,
  onDialogClose,
  a_ids,
  get_academics,
}) => {
  console.log({ a_ids });

  const {
    title,
    description,
    image_name,
    id,
    classes,
    class_names,
    academic_img,
  } = state_data;
  const class_data = useSelector((state) => state.base.class_data.classes);

  const a_id_arr =
    classes?.length > 0
      ? a_ids?.length > 0
        ? a_ids.filter((el) => {
            return !classes?.includes(el);
          })
        : []
      : a_ids || [];

  const class_options = [
    ...class_data
      .filter((li) => {
        return !a_id_arr?.includes(JSON.stringify(li.id));
      })
      .map((item) => {
        return {
          label: item.class,
          value: JSON.stringify(item.id),
        };
      }),
  ];

  const Img = academic_img?.includes("base64")
    ? academic_img
    : image_name
    ? BASE_URL + IMG_PREFIX + db_name + "/" + ACADEMIC_IMG_PREFIX + image_name
    : null;

  const insert_academics_data = () => {
    insert_academics_api({
      title,
      description,
      classes: classes.toString(),
      class_names: class_options
        .filter((li) => {
          return classes.includes(li.value);
        })
        .map((li) => {
          return li.label;
        })
        .toString(),
      academic_img: bio_img,
      image_name,
    })
      .then((res) => {
        OpenNotification("success", "Inserted news successfully!");
        onDialogClose();
        get_academics();
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
      });
  };

  const update_academics_data = () => {
    update_academics_api({
      title,
      description,
      classes: classes.toString(),
      class_names: class_options
        .filter((li) => {
          return classes.includes(li.value);
        })
        .map((li) => {
          return li.label;
        })
        .toString(),
      // academic_img,
      academic_img: bio_img,
      image_name,
      id: state_data?.id,
    })
      .then((res) => {
        OpenNotification("success", "Updated news successfully!");
        onDialogClose();
        get_academics();
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
      });
  };

  const submit_values = () => {
    console.log({ state_data, id });
    if (id > 0) {
      update_academics_data();
    } else {
      insert_academics_data();
    }
  };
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
        const base64String = canvas.toDataURL('image/jpeg', 0.55); // You can use 'image/jpeg' or 'image/webp' as needed

        // Pass the base64 string to the callback function
        func(base64String);
      };
    };

    // Read the file as a Data URL (Base64-encoded)
    reader.readAsDataURL(file);
  };
  const [bio_img, setbio_img] = useState("");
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
  const [crop_func, setcrop_func] = useState(() => () => {});

  return (
    <div className="w-full px-4 py-2">
      {/* <FormContainer className='w-full flex items-center justify-between'>
                <FormItem
                    label="Title"
                    className="w-[66%]"
                >
                    <Input
                        className="w-[100%]"
                        size="sm"
                        value={title}
                        onChange={(e) => {
                            upd_state_data('title', e.target.value);
                        }}
                    />
                </FormItem>
                <FormItem
                    label="Date"
                    className="w-[32%]"
                >
                    <DDL
                        className={'w-[100%]'}
                        selected_arr={classes}
                        defaultTitle={'Select Class'}
                        options={class_options}
                        title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
                        title_maxLength={30}
                        checkall={(el) => {
                            upd_state_data('classes', el);
                        }}
                        select_item={(el, status) => {
                            upd_state_data('classes', [...classes, el.value]);
                        }}
                        remove_item={(el, status) => {
                            upd_state_data('classes', classes.filter((li) => {
                                return li != el.value
                            }));

                            console.log({ el, classes, a_id_arr });

                        }}
                    />

                </FormItem>
            </FormContainer> */}
      <FormContainer className="w-full flex items-start justify-between">
        <div className="w-[66%] flex flex-col">
          <FormItem label="Title" className="w-full ">
            <Input
              className="w-full"
              value={title}
              onChange={(e) => {
                upd_state_data("title", e.target.value);
              }}
            />
          </FormItem>
          <FormItem label="Class" className="mt-[-15px]">
            <DDL
              className={"w-[100%]"}
              selected_arr={classes}
              defaultTitle={"Select Class"}
              options={class_options}
              title={class_options
                .filter((li) => {
                  return classes.includes(li.value);
                })
                .map((li) => {
                  return li.label;
                })
                .toString()}
              title_maxLength={30}
              checkall={(el) => {
                upd_state_data("classes", el);
              }}
              select_item={(el, status) => {
                upd_state_data("classes", [...classes, el.value]);
              }}
              remove_item={(el, status) => {
                upd_state_data(
                  "classes",
                  classes.filter((li) => {
                    return li != el.value;
                  })
                );

                console.log({ el, classes, a_id_arr });
              }}
            />
          </FormItem>
        </div>
        <div className="w-[32%] flex flex-col items-center mt-7 justify-center">
          {/* <Upload
            className="cursor-pointer"
            showList={false}
            uploadLimit={1}
            // beforeUpload={beforeUpload}
            onChange={(e) => {
              compress_img(e[0], (val) => {
                upd_state_data("academic_img", val);
              });
            }}
          >
            <Avatar size={140} src={Img} icon={<HiOutlinePlus />} />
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
          <span className="font-semibold pt-1"> {"500x500 (>500kb)"}</span>
        </div>
      </FormContainer>
      <FormContainer className="mt-[-20px]">
        <FormItem label="Description" className="w-[100%] h-[200px]">
          <Input
            textArea
            className="h-[160px]"
            placeholder="News description.."
            value={description}
            onChange={(e) => {
              upd_state_data("description", e.target.value);
            }}
          />
        </FormItem>
      </FormContainer>
      {/* <FormContainer className="mt-[-20px]">
        <FormItem label="Image" className="w-[100%]">
          <Upload
            className="cursor-pointer"
            showList={false}
            uploadLimit={1}
            // beforeUpload={beforeUpload}
            onChange={(e) => {
              compress_img(e[0], (val) => {
                upd_state_data("academic_img", val);
              });
            }}
            style={{ height: "120px", width: "100%" }}
          >
            <div
              className=" text-6xl group relative justify-center items-center border-0 rounded  max-w-full  flex"
              style={{
                height: "120px",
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
          </Upload>
        </FormItem>
      </FormContainer> */}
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

export default News_form;
