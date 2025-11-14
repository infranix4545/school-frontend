import React, { useEffect, useState } from 'react'
import reducer from './store'
import { injectReducer } from 'store/index'
import { AdaptableCard } from 'components/shared'
// import DummyTable from './Table'
// import OrderDeleteConfirmation from './StudentDeleteConfirmation'
// import OrderTableSearch from './StudentTableSearch'
// import OrdersTableTools from './StudentTableTools'
// import StatusChange from './StatusChange'
import { useDispatch, useSelector } from 'react-redux'
import StudentTable from './Table'
import StudentTableTools from './StudentTableTools'
import { Button } from 'components/ui'
import { setSelectedRow, setSelectedRows } from './store/stateSlice'
import NavHeading from 'utilities/NavHeading'
injectReducer('studentList', reducer)

const StudentList = () => {
    const { total } = useSelector((state) => state.studentList.data.tableData);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSelectedRows([]));
    }, []);

    const [windowHeight, setWindowHeight] = useState(window.innerHeight);
    const [text, settext] = useState('');
    const [class_id, setclass_id] = useState(0);
    const [date_range, setdate_range] = useState([]);
    const [classes, setclasses] = useState([]);




    return (
        <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
            <NavHeading heading="STUDENT LIST" />
            <div className="flex items-center justify-between px-2 py-1 bg-white border-b">
                <span style={{ fontSize: "18px", color: "#6E7176" }}>Records ({total})</span>
                <StudentTableTools
                    classes={classes}
                    setclasses={setclasses}
                    date_range={date_range} text={text} class_id={class_id}
                    setdate_range={setdate_range} settext={settext} setclass_id={setclass_id} />
            </div>
            <div className='px-2 pt-2'  >
                <StudentTable classes={classes} date_range={date_range} text={text} class_id={class_id} />
            </div>
        </AdaptableCard>
    )
}

export default StudentList