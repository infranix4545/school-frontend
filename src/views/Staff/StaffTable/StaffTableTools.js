import React, { useState, useEffect, useRef } from "react";
import { Button, Dropdown, Select, Tooltip } from "components/ui";
import {
  HiDownload,
  HiOutlineArrowNarrowLeft,
  HiOutlineTrash,
} from "react-icons/hi";
import { useSelector, useDispatch } from "react-redux";
import { setDeleteMode, setSelectedRow } from "./store/stateSlice";
import { Link, useLocation } from "react-router-dom";
import { BASE_URL } from "constants/api.constant";
import StaffTableSearch from "./StaffTableSearch";
import {
  getStaff,
  getStaffDownload,
  setStaffList,
  setTableData,
} from "./store/dataSlice";
import Openconfirm_dialog from "utilities/Confirm_Dialog";
import OpenNotification from "utilities/ToastNotification";
// import { delete_staffs } from 'services/SchoolService'
import { borderColors } from "utilities/color";
import { motion } from "framer-motion";
import { delete_staff_api, get_desg_api } from "services/SchoolService";
import { setSelectedRows } from "./store/stateSlice";
import { TbSend } from "react-icons/tb";
import Papa from "papaparse";
import { useReactToPrint } from "react-to-print";
import Staff_Pdf from "./StaffPdf";
import { check_permission, EXCEL, getPermissionsByPath, PDF } from "constants/app.constant";

const BatchDeleteButton = ({
  selectedRows,
  data,
  setdate_range,
  settext,
  setclass_id,
}) => {
  const dispatch = useDispatch();
  const tableData = useSelector((state) => state.staffList.data.tableData);
  const onBatchDelete = (e) => {
    e.preventDefault();
    Openconfirm_dialog(
      "Delete Batch",
      " Do you want to delete these staffs?",
      () => {
        delete_staff_api({ deleted_staff: selectedRows }).then((res) => {
          OpenNotification("success", "Successfully deleted staffs");
          dispatch(
            setStaffList(
              data.filter((item) => {
                return !selectedRows.includes(item.id);
              })
            )
          );
          dispatch(
            setTableData({
              ...tableData,
              total: tableData.total - selectedRows.length,
            })
          );
          dispatch(setSelectedRows([]));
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
const BatchNotificationButton = ({
  selectedRows,
  data,
  setdate_range,
  settext,
  setclass_id,
}) => {
  const dispatch = useDispatch();
  const tableData = useSelector((state) => state.staffList.data.tableData);
  const onBatchDelete = (e) => {
    e.preventDefault();
    Openconfirm_dialog(
      "Delete Batch",
      " Do you want to delete these staffs?",
      () => {
        delete_staff_api({ deleted_staff: selectedRows }).then((res) => {
          OpenNotification("success", "Successfully deleted staffs");
          dispatch(
            setStaffList(
              data.filter((item) => {
                return !selectedRows.includes(item.id);
              })
            )
          );
          dispatch(
            setTableData({
              ...tableData,
              total: tableData.total - selectedRows.length,
            })
          );
          dispatch(setSelectedRows([]));
        });
      }
    );
  };

  return (
    <Button
      variant="solid"
      color="gray-500"
      size="sm"
      icon={<TbSend />}
    // onClick={onBatchDelete}
    ></Button>
  );
};

const StaffTableTools = ({
  setdate_range,
  settext,
  setclass_id,
  date_range,
  text,
  class_id,
}) => {
  const selectedRows = useSelector(
    (state) => state.staffList.state.selectedRows
  );
  const data = useSelector((state) => state.staffList.data.staffList);
  const renderToggle = (
    <Tooltip title={"Download"}>
      <div
        className="hover"
        style={{
          padding: "5px",
          borderRadius: "8px",
          border: "1px solid " + borderColors.gray,
          marginTop: "5px",
          cursor: "pointer",
        }}
      >
        <HiDownload size={24} />
      </div>
    </Tooltip>
  );
  const [isOpen, setisOpen] = useState(false);
  const downloadXLS = (arr) => {
    const key_array = [
      "#",
      "Reg No",
      "EmpCode.",
      "DOJ",
      "Name",
      "Father",
      // "Mother",
      "Sex",
      "DOB",
      "Type",
      "Designation",
      // "Category",
      "Phone",
    ];

    const xl_data = arr.map((li, index) => {
      return [
        index + 1,
        li.id,
        li.staff_id,
        li.doj,
        li.name,
        li.father_name,
        // li.mother_name,
        // li.promotion_table.class_name,
        // + "/" + li.promotion_table.section_name
        // li.promotion_table.section_name,
        li.gender == 1 ? "Male" : li.gender == 2 ? "Female" : "Other",
        li.dob,
        li.staff_type == 1 ? "Teaching" : "Non-Teaching",
        li.m_designation?.designation,
        li.permanent_phone,
      ];
    });
    // Convert data to an array of arrays
    const dataArray = [key_array, ...xl_data];
    const csv = Papa.unparse(dataArray);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "data.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const dispatch = useDispatch();
  const checkBoxLists = useSelector(
    (state) => state.staffList.data.checkBoxLists
  );

  const { pageIndex, pageSize, sort, query, total, offset } = useSelector(
    (state) => state.staffList.data.tableData
  );
  const staffdownloadList = useSelector(
    (state) => state.staffList.data.staffdownloadList
  );
  const ref_p = useRef(null);
  const [print_comp, setprint_comp] = useState(false);

  const downloadPDF = useReactToPrint({
    documentTitle: "",
    // pageStyle: `.divider { background-color:red }`,
    // onAfterPrint: () => {
    //     setprint_flag(false);
    // },
    content: () => ref_p.current,
  });
  const fetch_staff_list = () => {
    dispatch(
      getStaffDownload({
        pageIndex,
        total,
        sort,
        offset,
        date_range,
        staff_type: checkBoxLists == 0 ? [1, 2] : checkBoxLists,
        query: text.toLowerCase(),
        class_text: class_id ? JSON.stringify(class_id) : "",
      })
    );
  };
  // useEffect(() => {
  //   fetch_staff_list();
  // }, [
  //   dispatch,
  //   pageIndex,
  //   total,
  //   sort,
  //   text,
  //   date_range,
  //   class_id,
  //   offset,
  //   checkBoxLists,
  // ]);
  const { pathname } = useLocation();
  const permissions = getPermissionsByPath(pathname);
  return (
    <div className="flex flex-row items-center gap-4">
      {print_comp && <Staff_Pdf ref_p={ref_p} data={staffdownloadList} />}

      {selectedRows.length > 0 && (
        <BatchDeleteButton selectedRows={selectedRows} data={data} />
      )}
      {selectedRows.length > 0 && (
        <BatchNotificationButton selectedRows={selectedRows} data={data} />
      )}
      <StaffTableSearch
        date_range={date_range}
        text={text}
        class_id={class_id}
        setdate_range={setdate_range}
        settext={settext}
        setclass_id={setclass_id}
      />

      {(check_permission(permissions, EXCEL) || check_permission(permissions, PDF)) && (
        <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
          {check_permission(permissions, EXCEL) && (
            <Dropdown.Item
              onClick={() => {
                fetch_staff_list();
                downloadXLS(staffdownloadList);
              }}
              eventKey="a"
            >
              <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
            </Dropdown.Item>
          )}

          {check_permission(permissions, PDF) && (
            <Dropdown.Item
              onClick={() => {
                fetch_staff_list();
                setprint_comp(true);
                downloadPDF(staffdownloadList);
              }}
            >
              <p style={{ textAlign: "center", width: "100%" }}>PDF</p>
            </Dropdown.Item>
          )}
        </Dropdown>
      )}

      {/* </Tooltip> */}
    </div>
  );
};

export default StaffTableTools;
