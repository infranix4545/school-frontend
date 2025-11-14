import { Checkbox } from "components/ui";
import React from "react";
import {
  get_web_configuration_api,
  web_configuration_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";

const Others_Component = ({ web_configuration_data, id, setweb_conf_data }) => {
  const is_Checked = (key) => {
    return web_configuration_data[key];
  };
  const get_web_configuration = () => {
    get_web_configuration_api()
      .then((res) => {
        setweb_conf_data({
          web_configuration_data: res.data.resp_data || {},
          id: res.data.resp_data?.id || 0,
        });
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
        console.log({ err });
      });
  };
  const submit_data = (key, value) => {
    web_configuration_api({
      web_configuration_data: {
        [key]: !value,
      },
      id,
    })
      .then((res) => {
        if (res.data.status == 1) {
          get_web_configuration();
        }
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
        console.log({ err });
      });
  };

  return (
    <div className="w-full">
      <div className="p-4">
        {/* Header section */}
        <div className="border-b border-1 p-1">
          <h4 className="text-gray-500">OTHER SETTINGS</h4>
        </div>

        {/* Checkbox List */}
        <div className="flex flex-1 flex-col gap-6 mt-6 mx-2">
          <Checkbox
            value="1"
            checked={is_Checked("gallery_comp")}
            onClick={() => submit_data("gallery_comp", is_Checked("gallery_comp"))}
          >
            Gallery
          </Checkbox>
          <Checkbox
            value="2"
            checked={is_Checked("staff_comp")}
            onClick={() => submit_data("staff_comp", is_Checked("staff_comp"))}
          >
            Staff
          </Checkbox>
          <Checkbox
            value="3"
            checked={is_Checked("birthday_comp")}
            onClick={() => submit_data("birthday_comp", is_Checked("birthday_comp"))}
          >
            Birthdays
          </Checkbox>
          <Checkbox
            value="4"
            checked={is_Checked("feedback_comp")}
            onClick={() => submit_data("feedback_comp", is_Checked("feedback_comp"))}
          >
            Feedback
          </Checkbox>
          <Checkbox
            value="5"
            checked={is_Checked("event_comp")}
            onClick={() => submit_data("event_comp", is_Checked("event_comp"))}
          >
            Events
          </Checkbox>
        </div>
      </div>
    </div>

  );
};

export default Others_Component;
