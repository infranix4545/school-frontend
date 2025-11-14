import React, { useEffect, useState } from "react";
import reducer from "./store";
import { injectReducer } from "store/index";
import { AdaptableCard } from "components/shared";
// import DummyTable from './Table'
// import OrderDeleteConfirmation from './StudentDeleteConfirmation'
// import OrderTableSearch from './FeeTableSearch'
// import OrdersTableTools from './FeeTableTools'
// import StatusChange from './StatusChange'
import { useDispatch, useSelector } from "react-redux";
import FeeTable from "./Table";
import FeeTableTools from "./FeeTableTools";
import { setSelectedRow, setSelectedRows } from "./store/stateSlice";
import NavHeading from "utilities/NavHeading";
import AmountModal from "./AmountModal";
import { Get_rounded_num_inr } from "utilities/GetRoundedNum";
injectReducer("feeReport", reducer);

const FeeReport = () => {
  const { total } = useSelector((state) => state.feeReport.data.tableData);
  const data = useSelector((state) => state.feeReport.data.feeReport);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSelectedRows([]));
  }, []);

  const [windowHeight, setWindowHeight] = useState(window.innerHeight);
  const [text, settext] = useState("");
  const [class_id, setclass_id] = useState(0);
  const [date_range, setdate_range] = useState([new Date(), new Date()]);
  const [from_date_range, setfrom_date_range] = useState(new Date());
  const [end_date_range, setend_date_range] = useState(new Date());

  const [date_changed, setdate_changed] = useState(false);
  const [classes, setclasses] = useState([]);

  useEffect(() => {
    function handleResize() {
      setWindowHeight(window.innerHeight);
    }
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const bottom_filter = [
    {
      label: "Regular",
      value: 0,
    },
    {
      label: "Cancelled",
      value: 1,
    },
    {
      label: "Prospectus",
      value: 2,
    },
  ];
  const [filter_value, setfilter_value] = useState(bottom_filter[0].value);
  const bottom_filter_2 = [
    {
      label: "All",
      value: 0,
    },
    {
      label: "Cash",
      value: 1,
    },
    {
      label: "Online/QR",
      value: 2,
    },
    {
      label: "Cheque/DD",
      value: 3,
    },
    {
      label: "App",
      value: 4,
    },
  ];

  const [selectedFilter, setSelectedFilter] = useState(
    bottom_filter_2[0].value
  ); // Renamed state and setter
  const [dialogIsOpen, setIsOpen] = useState(false);
  // console.log("date_range", date_range);

  return (
    <AdaptableCard className="h-full bg-transparent" bodyClass="h-full">
      <NavHeading heading="FEE COLLECTION" />
      <div
        className="flex items-center justify-between px-2 py-1 bg-white border-b"
        style={{
          height: "55px",
        }}
      >
        <span
          className="cursor-pointer"
          onClick={() => {
            setIsOpen(!dialogIsOpen);
          }}
          style={{ fontSize: "18px", color: "#6E7176" }}
        >
          Records{total ? "(" + total + ")" : "(0)"} {" | Amount"}{" "}
          {"₹" +
            Get_rounded_num_inr(data?.reduce((accumulator, currentValue) => {
              return accumulator + currentValue.paid_amt;
            }, 0))}
        </span>
        <AmountModal
          data={data}
          date_range={from_date_range}
          end_date_range={end_date_range}
          isOpen={dialogIsOpen}
          onDialogClose={() => {
            setIsOpen(!dialogIsOpen);
          }}
        />
        <FeeTableTools
          classes={classes}
          setclasses={setclasses}
          date_changed={date_changed}
          filter_value={filter_value}
          from_date_range={from_date_range}
          setfrom_date_range={setfrom_date_range}
          end_date_range={end_date_range}
          setend_date_range={setend_date_range}
          setdate_changed={setdate_changed}
          date_range={date_range}
          text={text}
          class_id={class_id}
          setdate_range={setdate_range}
          settext={settext}
          setclass_id={setclass_id}
        />
      </div>
      <div className="px-2 pt-2">
        <FeeTable
          bottom_filter={bottom_filter}
          setfilter_value={setfilter_value}
          setSelectedFilter={setSelectedFilter}
          selectedFilter={selectedFilter}
          bottom_filter_2={bottom_filter_2}
          filter_value={filter_value}
          classes={classes}
          setclasses={setclasses}
          date_changed={date_changed}
          date_range={date_range}
          text={text}
          from_date_range={from_date_range}
          end_date_range={end_date_range}
          class_id={class_id}
        />
      </div>
    </AdaptableCard>
  );
};

export default FeeReport;
