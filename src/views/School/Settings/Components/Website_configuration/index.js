import TabContent from "components/ui/Tabs/TabContent";
import TabList from "components/ui/Tabs/TabList";
import TabNav from "components/ui/Tabs/TabNav";
import React, { useEffect, useState } from "react";
import Logo_and_Banner from "./Components/Logo_and_Banner";
import { Button, Checkbox, Tabs } from "components/ui";
import Bio_comp from "./Components/Bio_comp";
import Faculty_message from "./Components/Faculty_message";
import News_component from "./Components/News_component";
import Facilities from "./Components/Facilities";
import Social_links_form from "./Components/Social_media";
import Location_comp from "./Components/Location_comp";
import Academics from "./Components/Academics";
import { decryptData } from "utilities/Store_data";
import { useSelector } from "react-redux";
import { SCHOOL_DATA_ENCRYPTION_KEY } from "constants/app.constant";
import CryptoJS from "crypto-js";
import {
  get_web_configuration_api,
  web_configuration_api,
} from "services/SchoolService";
import OpenNotification from "utilities/ToastNotification";
import Announcement_component from "./Components/Announcement";
import { injectReducer } from "store";
import reducer from "./store";
import Others_Component from "./Components/Others";
import NavHeading from "utilities/NavHeading";
injectReducer("web_conf", reducer);

const Website_configuration = () => {
  const [currentTab, setcurrentTab] = useState("tab1");
  const [web_conf_data, setweb_conf_data] = useState({
    web_configuration_data: {},
    id: 0,
  });

  const [submit_func, setsubmit_func] = useState(() => () => { });

  const { user } = useSelector((state) => state?.auth);
  const parsed_user_data = user
    ? JSON.parse(
      CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
        CryptoJS.enc.Utf8
      )
    )
    : {};
  const { db_name } = parsed_user_data;

  const { web_configuration_data, id } = web_conf_data;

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

  const upd_web_data = (key, value) => {
    setweb_conf_data({
      ...web_conf_data,
      web_configuration_data: {
        ...web_configuration_data,
        [key]: value,
      },
    });
  };

  const is_Checked = (key) => {
    return web_configuration_data[key];
  };

  useEffect(get_web_configuration, []);

  const submit_data = (key, value) => {
    web_configuration_api({
      web_configuration_data: {
        [key]: !value,
      },
      id,
    })
      .then((res) => {
        // console.log({ res });
        if (res.data.status == 1) {
          setweb_conf_data({
            web_configuration_data: {
              ...web_configuration_data,
              [key]: !value,
            },
            id: 1,
          });
        }
      })
      .catch((err) => {
        OpenNotification("danger", "Some error occurred!");
        console.log({ err });
      });
  };

  return (
    <div className="w-full ">
      <NavHeading heading={"Manage Website"} />
      <Tabs
        value={currentTab}
        onChange={(val) => {
          setcurrentTab(val);
        }}
      >
        {/* <TabList className="bg-white">
                    <TabNav value="tab1">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('banner_comp')}
                                onClick={() => {
                                    submit_data('banner_comp', is_Checked('banner_comp'))
                                }}
                            />
                            <span>Banner</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab2">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('about_school_comp')}
                                onClick={() => {
                                    submit_data('about_school_comp', is_Checked('about_school_comp'))
                                }} />
                            <span>About School</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab3">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('management_message_comp')}
                                onClick={() => {
                                    submit_data('management_message_comp', is_Checked('management_message_comp'))
                                }} />
                            <span>Management Message</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab4">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('news_comp')}
                                onClick={() => {
                                    submit_data('news_comp', is_Checked('news_comp'))
                                }} />
                            <span>News</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab5">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('facilities_comp')}
                                onClick={() => {
                                    submit_data('facilities_comp', is_Checked('facilities_comp'))
                                }} />
                            <span>Facilities</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab6">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('social_links_comp')}
                                onClick={() => {
                                    submit_data('social_links_comp', is_Checked('social_links_comp'))
                                }} />
                            <span>Social Links</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab7">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('location_comp')}
                                onClick={() => {
                                    submit_data('location_comp', is_Checked('location_comp'))
                                }} />
                            <span>Location</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab8">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('academics_comp')}
                                onClick={() => {
                                    submit_data('academics_comp', is_Checked('academics_comp'))
                                }} />
                            <span>Academics</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab9">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('announcement_comp')}
                                onClick={() => {
                                    submit_data('announcement_comp', is_Checked('announcement_comp'))
                                }} />
                            <span>Announcement</span>
                        </div>
                    </TabNav>
                    <TabNav value="tab10">
                        <div className='flex items-center'>
                            <Checkbox
                                checked={is_Checked('others')}
                                onClick={() => {
                                    submit_data('others', is_Checked('others'))
                                }} />
                            <span>Others</span>
                        </div>
                    </TabNav>
                </TabList> */}
        <TabList className="bg-white">
          <TabNav value="tab1">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("banner_comp")}
                onClick={() => {
                  submit_data("banner_comp", is_Checked("banner_comp"));
                }}
              />
              <span>Banner</span>
            </div>
          </TabNav>
          <TabNav value="tab2">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("about_school_comp")}
                onClick={() => {
                  submit_data(
                    "about_school_comp",
                    is_Checked("about_school_comp")
                  );
                }}
              />
              <span>About</span>
            </div>
          </TabNav>
          <TabNav value="tab3">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("management_message_comp")}
                onClick={() => {
                  submit_data(
                    "management_message_comp",
                    is_Checked("management_message_comp")
                  );
                }}
              />
              <span>Message</span>
            </div>
          </TabNav>
          <TabNav value="tab4">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("news_comp")}
                onClick={() => {
                  submit_data("news_comp", is_Checked("news_comp"));
                }}
              />
              <span>News</span>
            </div>
          </TabNav>
          <TabNav value="tab5">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("facilities_comp")}
                onClick={() => {
                  submit_data("facilities_comp", is_Checked("facilities_comp"));
                }}
              />
              <span>Facilities</span>
            </div>
          </TabNav>
          <TabNav value="tab6">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("social_links_comp")}
                onClick={() => {
                  submit_data(
                    "social_links_comp",
                    is_Checked("social_links_comp")
                  );
                }}
              />
              <span>Social</span>
            </div>
          </TabNav>
          <TabNav value="tab7">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("location_comp")}
                onClick={() => {
                  submit_data("location_comp", is_Checked("location_comp"));
                }}
              />
              <span>Location</span>
            </div>
          </TabNav>
          <TabNav value="tab8">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("academics_comp")}
                onClick={() => {
                  submit_data("academics_comp", is_Checked("academics_comp"));
                }}
              />
              <span>Academics</span>
            </div>
          </TabNav>
          <TabNav value="tab9">
            <div className="flex items-center">
              <Checkbox
                checked={is_Checked("announcement_comp")}
                onClick={() => {
                  submit_data(
                    "announcement_comp",
                    is_Checked("announcement_comp")
                  );
                }}
              />
              <span>Alert</span>
            </div>
          </TabNav>
          <TabNav value="tab10">
            <div className="flex items-center">
              {/* <Checkbox
                                checked={is_Checked("others")}
                                onClick={() => {
                                    submit_data("others", is_Checked("others"));
                                }}
                            /> */}
              <span>Other</span>
            </div>
          </TabNav>
        </TabList>

        <div style={{ zIndex: 50 }}>
          <TabContent value="tab1">
            <Logo_and_Banner
              setsubmit_func={setsubmit_func}
              db_name={db_name}
            />
          </TabContent>
          <TabContent value="tab2">
            <Bio_comp db_name={db_name} setsubmit_func={setsubmit_func} />
          </TabContent>
          <TabContent value="tab3">
            <Faculty_message
              setsubmit_func={setsubmit_func}
              db_name={db_name}
            />
          </TabContent>
          <TabContent value="tab4">
            <News_component db_name={db_name} />
          </TabContent>
          <TabContent value="tab5">
            <Facilities db_name={db_name} />
          </TabContent>
          <TabContent value="tab6">
            <Social_links_form
              setsubmit_func={setsubmit_func}
              db_name={db_name}
            />
          </TabContent>
          <TabContent value="tab7">
            <Location_comp setsubmit_func={setsubmit_func} db_name={db_name} />
          </TabContent>
          <TabContent value="tab8">
            <Academics db_name={db_name} />
          </TabContent>
          <TabContent value="tab9">
            <Announcement_component db_name={db_name} />
          </TabContent>
          <TabContent value="tab10">
            <Others_Component
              id={id}
              setweb_conf_data={setweb_conf_data}
              db_name={db_name}
              web_configuration_data={web_configuration_data}
            />
          </TabContent>
        </div>
      </Tabs>
      {!(
        currentTab == "tab4" ||
        currentTab == "tab5" ||
        currentTab == "tab8" ||
        currentTab == "tab9" ||
        currentTab == "tab10"
      ) && (
          <div className="flex bg-white border-t fixed bottom-0 right-0 w-full p-2 items-center justify-end gap-2">
            <Button variant="solid" color="red">
              Reset
            </Button>
            <Button variant="solid" onClick={submit_func}>
              Save
            </Button>
          </div>
        )}
      <div className="w-full h-[45px]"></div>
    </div>
  );
};

export default Website_configuration;
