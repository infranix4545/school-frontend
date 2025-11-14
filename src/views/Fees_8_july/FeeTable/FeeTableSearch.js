import React, { useEffect, useMemo, useRef, useState } from "react";
import { DatePicker, Dialog, Input, Select } from "components/ui";
import { HiOutlineFilter, HiOutlineSearch } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { getOrders, setTableData } from "./store/dataSlice";
import debounce from "lodash/debounce";
import cloneDeep from "lodash/cloneDeep";
import useMediaQuery from "@mui/material/useMediaQuery";
import { borderColors } from "utilities/color";
import { motion } from "framer-motion";
import Filters from "./Filters";
import DDL from "utilities/DDL";
import moment from "moment";
import OpenNotification from "utilities/ToastNotification";
const FeeTableSearch = ({
  classes,
  setclasses,
  setdate_changed,
  setdate_range,
  settext,
  setclass_id,
  date_range,
  text,
  class_id,
  from_date_range,
  setfrom_date_range,
  end_date_range,
  setend_date_range,
}) => {
  // const matches = useMediaQuery("(min-width:1023px)");
  const matches = useMediaQuery("(min-width:1200px)");

  const data = useSelector((state) => state.feeReport.data.feeReport);

  // const dispatch = useDispatch()

  const searchInput = useRef();

  const onEdit = (e) => {
    // debounceFn(e.target.value)
  };

  const [dialogIsOpen, setIsOpen] = useState(true);

  const openDialog = () => {
    if (dialogIsOpen) {
      setIsOpen(false);
    } else {
      settext("");
      setdate_range([new Date(), new Date()]);
      setclass_id("");
      setIsOpen(true);
    }
  };

  const onDialogClose = (e) => {
    console.log("onDialogClose", e);
    setIsOpen(false);
  };

  const onDialogOk = (e) => {
    console.log("onDialogOk", e);
    setIsOpen(false);
  };

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const class_data = useSelector((state) => state.base.class_data.classes);
  // console.log(class_data);

  const class_options = class_data.map((item) => {
    return {
      label: item.class,
      value: item.id,
    };
  });
  const { pageIndex, pageSize, sort, query, pageOffset } = useSelector(
    (state) => state.feeReport.data.tableData
  );
  const dispatch = useDispatch();
  const tableData = useMemo(
    () => ({ pageIndex, pageSize, sort, query }),
    [pageIndex, pageSize, sort, query]
  );
  const onPaginationChange = (page) => {
    // alert(page);
    const newTableData = cloneDeep(tableData);
    newTableData.pageIndex = page;
    newTableData.pageOffset = (page - 1) * pageSize;
    dispatch(setTableData(newTableData));
  };
  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const [display_from_date, setdisplay_from_date] = useState(new Date());
  const [display_end_date, setdisplay_end_date] = useState(new Date());

  return (
    <div className="flex items-center">
      {matches && (
        <motion.div
          className="w-full mr-2 flex items-center justify-end"
          animate={{
            width: dialogIsOpen ? windowWidth - 700 : "0px",
            visibility: dialogIsOpen ? "visible" : "hidden",
          }}
        >
          {
            <>
              {/* <DatePicker
                size="sm"
                value={display_from_date}
                className="w-[140px]  gap-4"
                placeholder="Pick a date"
                defaultValue={new Date()}
                clearable={false}

                onChange={(e) => {
                  const adjustedDate = moment(e).add(1, "days").toDate();
                  setdisplay_from_date(e)
                  setfrom_date_range(adjustedDate);
                  setdate_changed(true);
                }}
              />
              <DatePicker
                value={display_end_date}
                size="sm"
                defaultValue={new Date()}
                clearable={false}
                onChange={(e) => {
                  const adjustedDate = moment(e).add(1, "days").toDate();
                  setdisplay_end_date(e)
                  setend_date_range(adjustedDate);
                  setdate_changed(true);
                }}
                className="w-[140px] mx-2"
                placeholder="Pick a date"
              /> */}
              <DatePicker
                size="sm"
                value={display_from_date}
                className="w-[140px] gap-4"
                placeholder="Pick a date"
                defaultValue={new Date()}
                clearable={false}
                onChange={(e) => {
                  const adjustedDate = moment(e).add(1, "days").toDate();
                  setdisplay_from_date(e);
                  setfrom_date_range(adjustedDate);

                  // Ensure end date is not earlier than start date
                  if (
                    display_end_date &&
                    moment(display_end_date).isBefore(adjustedDate)
                  ) {
                    setdisplay_end_date(e); // Set end date to match start date if it's earlier
                    setend_date_range(adjustedDate);
                    OpenNotification(
                      "danger",
                      "End date cannot be earlier than the start date. It has been adjusted to match the start date."
                    );
                  }

                  setdate_changed(true);
                }}
              />

              <DatePicker
                value={display_end_date}
                size="sm"
                defaultValue={new Date()}
                clearable={false}
                onChange={(e) => {
                  const adjustedDate = moment(e).add(1, "days").toDate();

                  // Ensure end date is not earlier than start date
                  if (
                    display_from_date &&
                    moment(e).isBefore(display_from_date)
                  ) {
                    // alert(
                    //   "End date cannot be earlier than the start date. Please select a valid date."
                    // );
                    OpenNotification(
                      "danger",
                      "End date cannot be earlier than the start date. Please select a valid date."
                    );
                    return; // Prevent setting an invalid end date
                  }

                  setdisplay_end_date(e);
                  setend_date_range(adjustedDate);
                  setdate_changed(true);
                }}
                className="w-[140px] mx-2"
                placeholder="Pick a date"
              />
            </>
          }
          <DDL
            className={"mx-2 w-[180px]"}
            selected_arr={classes}
            defaultTitle={"Select Class"}
            options={class_options}
            title={class_options
              .filter((li) => {
                return classes.includes(li.value);
              })
              .map((li) => {
                return li.label;
              })
              .toString()}
            title_maxLength={20}
            checkall={(el) => {
              setclasses(el);
              onPaginationChange(1);
            }}
            select_item={(el, status) => {
              setclasses([...classes, el.value]);
              onPaginationChange(1);
            }}
            remove_item={(el, status) => {
              // setclasses([...classes, el.value]);
              setclasses(
                classes.filter((li) => {
                  return li != el.value;
                })
              );
              onPaginationChange(1);
            }}
            prefix={"fee_class"}
          />
          {/*<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
						options={class_options}
						value={class_options.filter((el) => { return el.value == class_id })[0]}
						onChange={(e) => {
							setclass_id(e.value)
						}}
					/>*/}
          <Input
            size="sm"
            className="w-1/4"
            placeholder="Search here..."
            value={text}
            onChange={(e) => {
              settext(e.target.value);
              onPaginationChange(1);
            }}
          />
        </motion.div>
      )}
      <div
        style={{
          padding: "5px",
          borderRadius: "8px",
          border: "1px solid " + borderColors.gray,
          cursor: "pointer",
        }}
        onClick={openDialog}
      >
        <HiOutlineFilter size={24} />
      </div>

      {!matches && (
        <Dialog
          isOpen={dialogIsOpen}
          onClose={onDialogClose}
          onRequestClose={onDialogClose}
          width={660}
        >
          <h4 className="mb-4">Filters</h4>
          <Filters />
        </Dialog>
      )}
    </div>
  );
};

export default FeeTableSearch;
