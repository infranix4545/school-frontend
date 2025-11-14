import React, { useEffect, useState } from 'react'
import reducer from './store'
import { injectReducer } from 'store/index'
import { AdaptableCard } from 'components/shared'
import { useDispatch, useSelector } from 'react-redux'
import StudentTable from './Table'
import StudentTableTools from './StudentTableTools'
import { setSelectedRows } from './store/stateSlice'
import NavHeading from 'utilities/NavHeading'
injectReducer('leaveList', reducer)

const Leave_applications = () => {
    const { total } = useSelector((state) => state.leaveList.data.tableData);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSelectedRows([]));
    }, []);

    const [windowHeight, setWindowHeight] = useState(window.innerHeight);
    const [text, settext] = useState('');
    const [class_id, setclass_id] = useState(0);
    const [date_range, setdate_range] = useState([]);


    useEffect(() => {

        function handleResize() {
            setWindowHeight(window.innerHeight);
        }
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };

    }, []);




    return (
        <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
            <NavHeading heading="LEAVE APPLICATIONS" />
            <div className="flex items-center justify-between px-6 py-1 bg-white border-b">
                <span style={{ fontSize: "18px", color: "#6E7176" }}>Records ({total || 0})</span>
                <StudentTableTools date_range={date_range} text={text} class_id={class_id}
                    setdate_range={setdate_range} settext={settext} setclass_id={setclass_id} />
            </div>
            <div className='px-2 pt-2' style={{ minHeight: windowHeight - 110 }}>
                <StudentTable date_range={date_range} text={text} class_id={class_id} />
            </div>
        </AdaptableCard>
    )
}

export default Leave_applications