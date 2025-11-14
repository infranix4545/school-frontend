import React, { useEffect, useState } from "react";
import reducer from "./store";
import { injectReducer } from "store/index";
import { AdaptableCard } from "components/shared";
// import DummyTable from './Table'
// import OrderDeleteConfirmation from './StaffDeleteConfirmation'
// import OrderTableSearch from './StaffTableSearch'
// import OrdersTableTools from './StaffTableTools'
// import StatusChange from './StatusChange'
import { useDispatch, useSelector } from "react-redux";
import StaffTable from "./Table";
import StaffTableTools from "./StaffTableTools";
import { Button } from "components/ui";
import { setSelectedRow, setSelectedRows } from "./store/stateSlice";
import NavHeading from "utilities/NavHeading";
injectReducer("staffList", reducer);

const StaffList = () => {
  const { total } = useSelector((state) => state.staffList.data.tableData);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSelectedRows([]));
  }, []);

  const [windowHeight, setWindowHeight] = useState(window.innerHeight);
  const [text, settext] = useState("");
  const [class_id, setclass_id] = useState(0);
  const [date_range, setdate_range] = useState([]);

  useEffect(() => {
    function handleResize() {
      setWindowHeight(window.innerHeight);
    }
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
      <NavHeading heading="STAFF LIST" />
      <div className="flex items-center justify-between px-6 bg-white border-b">
        <span style={{ fontSize: "18px", color: "#6E7176" }}>
          Records({total})
        </span>
        <StaffTableTools
          date_range={date_range}
          text={text}
          class_id={class_id}
          setdate_range={setdate_range}
          settext={settext}
          setclass_id={setclass_id}
        />
      </div>
      <div style={{ overflowX: "hidden" }}>
        <StaffTable date_range={date_range} text={text} class_id={class_id} />
      </div>
    </AdaptableCard>
  );
};

export default StaffList;
