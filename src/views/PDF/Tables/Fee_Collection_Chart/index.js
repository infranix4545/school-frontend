import React, { useEffect, useState } from 'react'
import reducer from './store'
import { injectReducer } from 'store/index'
import { AdaptableCard } from 'components/shared'
import { useDispatch, useSelector } from 'react-redux'
import FeeTable from './Table'
import FeeTableTools from './FeeTableTools'
import { setSelectedRow, setSelectedRows } from './store/stateSlice'
import NavHeading from 'utilities/NavHeading'
injectReducer('feeReport', reducer)

const Fee_collection_chart = () => {
    const { total } = useSelector((state) => state.feeReport.data.tableData);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setSelectedRows([]));
    }, []);

    const [windowHeight, setWindowHeight] = useState(window.innerHeight);
    const [text, settext] = useState('');
    const [class_id, setclass_id] = useState(0);
    const [date_range, setdate_range] = useState([new Date(), new Date()]);
    const [date_changed, setdate_changed] = useState(false);
    const [classes, setclasses] = useState([]);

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
            <NavHeading heading="FEE REPORT" />
            {/*<div className="flex items-center justify-between px-6 py-1 bg-white border-b"
                style={{ height: "55px" }}
            >
                <span style={{ fontSize: "20px", color: "#6E7176" }}>Total Fees {total ? '(' + total + ')' : ''}</span>
                <FeeTableTools
                    classes={classes}
                    setclasses={setclasses}
                    setdate_changed={setdate_changed} date_range={date_range} text={text} class_id={class_id}
                    setdate_range={setdate_range} settext={settext} setclass_id={setclass_id}
                />
    </div>*/}
            <div className='px-2 pt-2' >
                <FeeTable
                    classes={classes}
                    setclasses={setclasses}
                    date_changed={date_changed} date_range={date_range} text={text} class_id={class_id} />
            </div>
        </AdaptableCard>
    )
}

export default Fee_collection_chart