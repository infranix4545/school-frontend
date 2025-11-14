import React, { useEffect, useRef, useState } from "react";
import { Button, Dropdown } from "components/ui";
import { HiDownload, HiOutlineTrash } from "react-icons/hi";
import { useSelector, useDispatch } from "react-redux";
import { setDeleteMode, setSelectedRows } from "./store/stateSlice";
import { Link, useLocation } from "react-router-dom";
import { BASE_URL } from "constants/api.constant";
import FeeTableSearch from "./FeeTableSearch";
import { getPrintFees, setfeeReport, setTableData } from "./store/dataSlice";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import OpenNotification from "utilities/ToastNotification";
import { delete_students } from "services/SchoolService";
import { borderColors } from "utilities/color";
import { motion } from "framer-motion";
import Papa from "papaparse";
import Daily_fee_collection from "views/PDF/Components/Daily_fee_collection";
import { check_permission, EXCEL, getFormattedDate, getPermissionsByPath, PDF } from "constants/app.constant";
import { add_days } from "utilities/Inc_dec_days";
import { useReactToPrint } from "react-to-print";

const BatchDeleteButton = ({
  selectedRows,
  data,
  setdate_range,
  settext,
  setclass_id,
}) => {
  const dispatch = useDispatch();
  const tableData = useSelector((state) => state.feeReport.data.tableData);
  const onBatchDelete = (e) => {
    e.preventDefault();
    Openconfirm_dialog(
      "Delete Batch",
      " Do you want to delete these students?",
      () => {
        delete_students({ students: selectedRows }).then((res) => {
          OpenNotification("success", "Successfully deleted students");
          dispatch(
            setfeeReport(
              data.filter((item) => {
                return !selectedRows.includes(item.id);
              })
            )
          );
          dispatch(setSelectedRows([]));
          dispatch(
            setTableData({
              ...tableData,
              total: tableData.total - selectedRows.length,
            })
          );
        });
      }
    );
  };

  return (
    <Button
      variant="solid"
      color="red-600"
      size="sm"
      icon={<HiOutlineTrash />}
      onClick={onBatchDelete}
    ></Button>
  );
};

const FeeTableTools = ({
  classes,
  setclasses,
  setdate_changed,
  setdate_range,
  settext,
  setclass_id,
  date_range,
  text,
  class_id,
  date_changed,
  from_date_range,
  end_date_range,
  setfrom_date_range,
  setend_date_range,
  filter_value
}) => {
  const selectedRows = useSelector(
    (state) => state.feeReport.state.selectedRows
  );
  const data = useSelector((state) => state.feeReport.data.feeReport);

  const printfeedata = useSelector(
    (state) => state.feeReport.data.printfeedata
  );
  // console.log("printfeedata", printfeedata);
  const dispatch = useDispatch();
  const renderToggle = (
    <div
      className="hover"
      style={{
        padding: "5px",
        borderRadius: "8px",
        border: "1px solid " + borderColors.gray,
        // marginTop: "5px",
        cursor: "pointer",
      }}
    >
      <HiDownload size={24} />
    </div>
  );

  const [isOpen, setisOpen] = useState(false);
  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "Date",
      "RCT No.",
      "Reg No",
      "SR No",
      "Name",
      "Father Name",
      "Class",
      "Transport",
      "Amount",
      "Txn No.",
      "Mode",
      "Remark"
    ];
    const payModeMap = {
      1: "Cash",
      2: "Online",
      3: "DD_Cheque",
      4: "App", // Include pay_mode 4 as Online
    };
    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        getFormattedDate(new Date(li?.txn_date)),
        li.rct_id,
        li.promotion_table?.student?.st_id,
        li.promotion_table?.student?.scholar_no,
        li.promotion_table?.student?.name,
        li.promotion_table?.student?.father_name,
        li.promotion_table.class_name + "/" + li.promotion_table.section_name,
        li?.transaction_detail_tables[0]?.amount || 0,
        li?.paid_amt,
        li?.txn_no,
        payModeMap[li?.pay_mode],
        li?.fee_remark
      ];
    });
    // Convert data to an array of arrays
    const dataArray = [key_array, ...xl_data];
    const csv = Papa.unparse(dataArray);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "DailyFeeCollection.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const fee_data = useSelector((state) => state.feeReport.data.feeReport);
  const { pageIndex, pageSize, sort, query, pageOffset } = useSelector(
    (state) => state.feeReport.data.tableData
  );
  const { total } = useSelector((state) => state.feeReport.data.tableData);
  const start_date =
    date_range?.length > 1
      ? date_changed
        ? add_days(date_range[0], 1)
        : date_range[0]
      : "";
  const end_date =
    date_range?.length > 1
      ? date_changed
        ? add_days(date_range[1], 2)
        : add_days(date_range[1], 1)
      : "";
  const [print_data, setprint_data] = useState([])
  const fetch_student_list = async (print) => {
    try {
      const response = await dispatch(
        getPrintFees({
          pageIndex,
          pageSize: total,
          sort,
          pageOffset: 0,
          date_range,
          start_date: from_date_range.toISOString().slice(0, 10),
          end_date: end_date_range.toISOString().slice(0, 10),
          query: text.toLowerCase(),
          class_text: class_id ? JSON.stringify(class_id) : "",
          classes,
          cancel_status: filter_value,
          pay_mode: 0,
          is_prospectus: 0,
          page_component: true,
          order: "ASC"
        })
      );
      if (print == "excel") {
        downloadXLS(response?.payload)
        return
      } else {
        setprint_data(response?.payload)
        create_pdf()
      }
      // Do something with response.payload or response.data
    } catch (error) {
      console.error("Error fetching student list:", error);
    }
  };

  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  const ref_p = useRef(null);
  const generatepdf = useReactToPrint({
    documentTitle: "",
    content: () => ref_p.current,
  });
  const create_pdf = () => {

    setTimeout(() => {
      generatepdf();
    }, 200);
  };
  return (
    <div className="flex flex-row items-center gap-2">
      {selectedRows.length > 0 && (
        <BatchDeleteButton selectedRows={selectedRows} data={data} />
      )}
      <FeeTableSearch
        classes={classes}
        setclasses={setclasses}
        setdate_changed={setdate_changed}
        date_range={date_range}
        text={text}
        class_id={class_id}
        setdate_range={setdate_range}
        settext={settext}
        setclass_id={setclass_id}
        from_date_range={from_date_range}
        setfrom_date_range={setfrom_date_range}
        end_date_range={end_date_range}
        setend_date_range={setend_date_range}
      />

      {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
        <Dropdown
          // onClick={fetch_student_list}
          placement="middle-end-top"
          renderTitle={renderToggle}
        >
          {check_permission(permissions, EXCEL) && (
            <Dropdown.Item onClick={() => {
              fetch_student_list("excel")
            }} eventKey="a">
              <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
            </Dropdown.Item>
          )}

          {check_permission(permissions, PDF) && (
            <Daily_fee_collection
              component_part={true}
              show_text={true}
              onClick={() => {
                fetch_student_list("print")
              }}
              data={print_data}
              st_date={from_date_range.toISOString().slice(0, 10)}
              ed_date={end_date_range.toISOString().slice(0, 10)}
              ref_p={ref_p}
            />
          )}
        </Dropdown>
      )}

      {/*<Link
        to={BASE_URL + "downloadExcel/dummy.xls"}
        target="_blank"
        download
      >
        <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
          <Dropdown.Item eventKey="a">
            <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
          </Dropdown.Item>
          <Dropdown.Item eventKey="b">
            <p style={{ textAlign: "center", width: "100%" }}>PDF</p>
          </Dropdown.Item>
        </Dropdown>

      </Link>*/}
    </div>
  );
};

export default FeeTableTools;
