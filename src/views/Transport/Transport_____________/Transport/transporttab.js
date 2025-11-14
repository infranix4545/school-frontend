// import React from 'react'

// const Transporttab = () => {
//     return (
//         <div>transporttab</div>
//     )
// }

// export default Transporttab

import React, { useState } from 'react'
import { Tabs, } from 'components/ui'
import TransportProfile from './TransportProfile'
import TransportRegistration from './TransportRegistration'
import TransportRoutes from './TransportRoutes'



const { TabNav, TabList, TabContent } = Tabs

const Transporttab = () => {
    const [currentTab, setCurrentTab] = useState('tab1')
    return (
        <div>
            <Tabs value={currentTab} onChange={(val) => setCurrentTab(val)}>
                <TabList className="bg-sky-300">
                    <TabNav value="tab1">PickUp point</TabNav>
                    <TabNav value="tab2">Transports</TabNav>
                    <TabNav value="tab3">Routes</TabNav>


                </TabList>
                <div className="p-0" >

                    <TabContent value="tab1">
                        <TransportProfile />

                    </TabContent>
                    <TabContent value="tab2">
                        <TransportRegistration />
                    </TabContent>
                    <TabContent value="tab3">
                        <TransportRoutes />
                    </TabContent>
                </div >
            </Tabs>
        </div >
    )
}

export default Transporttab

