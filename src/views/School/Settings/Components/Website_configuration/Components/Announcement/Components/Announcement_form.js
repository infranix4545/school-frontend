import { RichTextEditor } from "components/shared";
import {
    Avatar,
    Button,
    FormContainer,
    FormItem,
    Input,
    Upload,
} from "components/ui";
import React from "react";
import { HiOutlinePlus } from "react-icons/hi";
import { add_announcement_api, insert_announcement_api, update_announcement_api } from "services/SchoolService";
import { compress_img } from "utilities/Compress_img";
import OpenNotification from "utilities/ToastNotification";

const Announcement_form = ({
    state_data,
    upd_state_data,
    onDialogClose,
    get_announcements,
}) => {
    const { description, announcement_date, link, id } =
        state_data;
    const insert_announcement_data = () => {
        if (description?.length > 100) {
            OpenNotification("danger", "Description cannot be more than 100 characters");
            return
        }
        add_announcement_api({
            description,
            announcement_date,
            link,
        })
            .then(() => {
                OpenNotification("success", "Announcement added successfully!");
                onDialogClose();
                get_announcements();
            })
            .catch(() => {
                OpenNotification("danger", "Some error occurred!");
            });
    };

    const update_announcement_data = () => {
        if (description?.length > 100) {
            OpenNotification("danger", "Description cannot be more than 100 characters");
            return
        }
        update_announcement_api({
            description,
            announcement_date,
            link,
            id,
        })
            .then(() => {
                OpenNotification("success", "Announcement updated successfully!");
                onDialogClose();
                get_announcements();
            })
            .catch(() => {
                OpenNotification("danger", "Some error occurred!");
            });
    };

    const submit_values = () => {
        if (id > 0) {
            update_announcement_data();
        } else {
            insert_announcement_data();
        }
    };

    return (
        <div className="w-full px-4 py-2">
            <FormContainer className="w-full flex items-start justify-between">
                <div className="w-[100%] flex flex-col">
                    <FormItem label="Description" className="w-full">
                        <Input
                            className="w-full"
                            value={description}
                            onChange={(e) => upd_state_data("description", e.target.value)}
                        />
                    </FormItem>
                    <FormItem label="Date">
                        <Input
                            type="date"
                            value={announcement_date}
                            onChange={(e) => upd_state_data("announcement_date", e.target.value)}
                        />
                    </FormItem>
                    <FormItem label="Link" className="w-full">
                        <Input
                            type="url"
                            placeholder="Enter a URL (optional)"
                            className="w-full"
                            value={link}
                            onChange={(e) => upd_state_data("link", e.target.value)}
                        />
                    </FormItem>
                </div>
                {/* <div className="w-[32%] flex flex-col items-center mt-7 justify-center">
          <Upload
            className="cursor-pointer"
            showList={false}
            uploadLimit={1}
            onChange={(e) => {
              compress_img(e[0], (val) => {
                upd_state_data("announcement_img", val);
              });
            }}
          >
            <Avatar size={140} src={Img} icon={<HiOutlinePlus />} />
          </Upload>
          <span className="font-semibold pt-2"> {"500x500 (>500kb)"}</span>
        </div> */}
            </FormContainer>
            {/* <FormContainer className="mt-4">
        <FormItem label="Description" className="w-full">
          <RichTextEditor
            style={{ backgroundColor: "white", height: "160px" }}
            onChange={(e) => upd_state_data("description", e)}
            value={description}
          />
        </FormItem>
      </FormContainer> */}
            <div className="flex items-center mt-[10px] justify-end gap-2">
                {id > 0 && (
                    <Button size="sm" variant="solid" color="red" onClick={onDialogClose}>
                        Cancel
                    </Button>
                )}
                <Button size="sm" variant="solid" onClick={submit_values}>
                    {id > 0 ? 'Update' : 'Save'}
                </Button>
            </div>
        </div>
    );
};

export default Announcement_form;
