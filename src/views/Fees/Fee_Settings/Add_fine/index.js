import { Button, DatePicker, Input, Select, Tabs } from 'components/ui'
import React, { useState } from 'react'
import Late_Fine_Form from './Components/Late_Fine_Form'
import Other_Fine_Table from './Components/Other_Fine_Table'
import TabList from 'components/ui/Tabs/TabList'
import TabNav from 'components/ui/Tabs/TabNav'
import TabContent from 'components/ui/Tabs/TabContent'

const Add_fine = ({ lateFine, setLateFine, otherFines, setOtherFines }) => {
    const [currentTab, setCurrentTab] = useState("tab1");

    return (
        <>
            <Tabs value={currentTab} onChange={(val) => setCurrentTab(val)}>
                <TabList>
                    <TabNav value="tab1">Late Fee Fine</TabNav>
                    <TabNav value="tab2">Other Fine</TabNav>
                </TabList>
                <div className="p-0">
                    <TabContent value="tab1">
                        <Late_Fine_Form initialFine={lateFine} setFine={setLateFine} />
                    </TabContent>
                    <TabContent value="tab2">
                        <Other_Fine_Table fines={otherFines} setFines={setOtherFines} />
                    </TabContent>
                </div>
            </Tabs>
        </>
    );
};
export default Add_fine;