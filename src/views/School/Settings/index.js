import React, { useEffect, useState } from "react";
import { Tabs } from "components/ui";
import Schedule from "./Components/Schedule";
import {
  get_school_installment_count_api,
  get_school_schedule_api,
} from "services/SchoolService";
import Import_comp from "./Components/Data_import/Import_comp";
import { useSelector } from "react-redux";
import Create_houses from "./Components/Create_houses";
import settings_icon from "assets/ui/settings_icon.png";
import Marks_weightage from "./Components/Marks_weightage";
import Prefix_Utility from "./Components/Prefix_Utility/Prefix_Utility";
import Prospectus_settings from "./Components/Prospectus_settings";
import Website_configuration from "./Components/Website_configuration";

const { TabNav, TabList, TabContent } = Tabs;

const Settings = () => {
  const [currentTab, setCurrentTab] = useState("tab1");

  const [state_data, setstate_data] = useState({
    school_schedule: [],
    week_off_from: "",
    week_on_from: "",
    session_to: 0,
    session_from: 0,
    btn_flag: true,
  });

  const upd_state_data = (val_obj) => {
    setstate_data({
      ...state_data,
      ...val_obj,
    });
  };

  const get_school_schedule = () => {
    get_school_schedule_api()
      .then((res) => {
        if (res.data.status == 1) {
          upd_state_data({
            school_schedule: res.data.result.map((el) => {
              return {
                id: el.id,
                shift_from: el.shift_from,
                shift_to: el.shift_to,
                period: el.period,
                interval: el.interval,
                break_after: el.break_after,
                deleted: false,
              };
            }),
            week_off_from: res.data.result[0].week_off_from,
            week_off_to: res.data.result[0].week_off_to,
            session_from: res.data.result[0].session_from,
            session_to: res.data.result[0].session_to,
          });
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    get_school_schedule();
  }, []);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });

  const get_installment_count = (e, values, form, field) => {
    get_school_installment_count_api({
      classes: class_options.map((el) => {
        return el.value;
      }),
    })
      .then((result) => {
        // if (result.data.count > 0) {
        // }
        // else {
        //     OpenNotification('danger', 'This class has no fee installments!')
        // }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <div style={{ zIndex: "30" }}>
        <Tabs
          value={currentTab}
          onChange={(val) => {
            if (val == "tab2") {
              // get_installment_count();
            }
            setCurrentTab(val);
          }}
        >
          <TabList>
            <TabNav value="tab1">Schedule</TabNav>
            <TabNav value="tab2">Import Utility</TabNav>
            <TabNav value="tab3">Houses</TabNav>
            {/* <TabNav value="tab4">Marks weightage</TabNav> */}
            <TabNav value="tab5">Prefix Utility</TabNav>
            {/* <TabNav value="tab6">Prospectus Settings</TabNav> */}
            {/* <TabNav value="tab7">Website Configuration</TabNav> */}
          </TabList>
          {/* tab 7 is here because no padding p-4 is applied here like the rest of the tabs */}
          {/* <TabContent value="tab7">
            <Website_configuration />
          </TabContent> */}
          <div className={"p-4"} style={{ zIndex: 50 }}>
            <TabContent value="tab1">
              <Schedule
                state_data={state_data}
                upd_state_data={upd_state_data}
                get_school_schedule={get_school_schedule}
              />
            </TabContent>
            <TabContent value="tab2">
              <Import_comp />
            </TabContent>
            <TabContent value="tab3">
              <Create_houses />
            </TabContent>
            <TabContent value="tab4">
              <Marks_weightage />
            </TabContent>
            <TabContent value="tab5">
              <Prefix_Utility />
            </TabContent>
            {/* <TabContent value="tab6">
              <Prospectus_settings />
            </TabContent> */}
          </div>
        </Tabs>
      </div>
      <img
        src={settings_icon}
        style={{
          position: "fixed",
          zIndex: "-1",
          bottom: "15px",
          right: "20px",
          height: "250px",
        }}
      />
    </>
  );
};

export default Settings;
