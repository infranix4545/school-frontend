import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Input, Select, Tabs, } from 'components/ui'
import FeeHead from './FeeHead'
import Fee_Profile from './Fee_Profile'
import Fee_Installments from './Fee_Installments'
import NavHeading from 'utilities/NavHeading'
import SelectDDL from './SelectDDL'
import Add_fine from './Add_fine'
import calc_pic from "assets/ui/fee_exemption.png"

const { TabNav, TabList, TabContent } = Tabs

const Fee_Settings = () => {
    const [currentTab, setCurrentTab] = useState('tab1');

    return (
        <div style={{ position: "relative", width: "100%" }}>
            <NavHeading heading="FEE SETTINGS" />
            <img
                src={calc_pic}
                className="hidden lg:block"
                style={{
                    height: '270px',
                    position: "fixed",
                    bottom: 17,
                    right: 17,
                    zIndex: 1
                }}
            />
            {/*<SelectDDL/>*/}
            <div style={{ position: "absolute", zIndex: 2, width: "100%" }}>
                <Tabs style={{ position: "relative" }} value={currentTab} onChange={(val) => setCurrentTab(val)}>
                    {
                        (currentTab == 'tab1' || currentTab == 'tab2') &&
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center",position: "absolute", right: "18px", top: "12px" }}>
                            <div style={{
                                 backgroundColor: "rgb(99 102 241/var(--tw-bg-opacity))",
                                height: "12px", width: "12px", borderRadius: "50%"
                            }}></div>
                            &nbsp;
                            <span style={{fontWeight:"600"}}>Extra Fee</span>
                        </div>
                    }
                    <TabList>
                        <TabNav value="tab1">Fee Head</TabNav>
                        <TabNav value="tab2">Fee Profile</TabNav>
                        <TabNav value="tab3">Fee Installment</TabNav>
                        <TabNav value="tab4">Add Fine</TabNav>
                    </TabList>
                    <div className="p-0" >
                        <TabContent value="tab1">
                            <FeeHead />
                        </TabContent>
                        <TabContent value="tab2">
                            <Fee_Profile />
                        </TabContent>
                        <TabContent value="tab3">
                            <Fee_Installments />
                        </TabContent>
                        <TabContent value="tab4">
                            <Add_fine />
                        </TabContent>
                    </div>
                </Tabs>
            </div>
        </div >
    )
}

export default Fee_Settings;

