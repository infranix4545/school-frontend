import { Button, DatePicker, Input, Select, Tabs } from "components/ui";
import React, { useEffect, useState } from "react";
import TabList from "components/ui/Tabs/TabList";
import TabNav from "components/ui/Tabs/TabNav";
import TabContent from "components/ui/Tabs/TabContent";
import TransportFeeSetting from "./component/TransportFeeSetting";
import RteFeeSetting from "./component/RteFeeSetting";
import { get_fee_settings } from "services/SchoolService";
import ReceiptSetting from "./component/ReceiptSetting";

const FeeSettings = () => {
  const [currentTab, setCurrentTab] = useState("tab1");
  const [data, setdata] = useState([]);
  useEffect(() => {
    get_fee_settings()
      .then((res) => {
        setdata(res?.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);
  const test = (
    data?.data
      ?.filter((item) => item?.fee_type === "Transport")[0]
      ?.particulars?.split(",") || []
  );

  const finalData = test.length === 1 && test[0] === "0" ? [] : test;

  return (
    <>
      <Tabs value={currentTab} onChange={(val) => setCurrentTab(val)}>
        <TabList>
          <TabNav value="tab1">Transport</TabNav>
          <TabNav value="tab2">RTE</TabNav>
          <TabNav value="tab3">Receipt Printing</TabNav>
        </TabList>
        <div className="p-0">
          <TabContent value="tab1">
            <TransportFeeSetting
              data={finalData}
            />
          </TabContent>
          <TabContent value="tab2">
            <RteFeeSetting data={data} />
          </TabContent>
          <TabContent value="tab3">
            <ReceiptSetting data={data} />
          </TabContent>
        </div>
      </Tabs>
    </>
  );
};

export default FeeSettings;
