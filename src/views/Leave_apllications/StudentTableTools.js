import React, { useRef, useState } from 'react'
import { Button, Dropdown } from 'components/ui'
import { HiDownload, HiOutlineTrash } from 'react-icons/hi'
import { useSelector, useDispatch } from 'react-redux'
import StudentTableSearch from './StudentTableSearch'
import { setStudentList, setTableData } from './store/dataSlice'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import OpenNotification from 'utilities/ToastNotification'
import { delete_students } from 'services/SchoolService'
import { borderColors } from 'utilities/color'
import LeaveApplicationPdf from './LeaveApplicationPdf'
import { useReactToPrint } from 'react-to-print'
import Papa from "papaparse";
import { getFormattedDate } from 'constants/app.constant'

const BatchDeleteButton = ({ selectedRows, data, setdate_range, settext, setclass_id }) => {
  const dispatch = useDispatch()
  const tableData = useSelector((state) => state.leaveList.data.tableData);
  const onBatchDelete = (e) => {
    e.preventDefault();
    Openconfirm_dialog('Delete Batch', ' Do you want to delete these students?', () => {
      delete_students({ students: selectedRows }).then((res) => {
        OpenNotification('success', 'Successfully deleted students');
        dispatch(setStudentList(data.filter((item) => {
          return !selectedRows.includes(item.id);
        })))
        dispatch(setTableData({
          ...tableData,
          total: tableData.total - selectedRows.length
        }))
      })
    })
  }

  return (
    <Button
      variant="solid"
      color="red-600"
      size="sm"
      icon={<HiOutlineTrash />}
      onClick={onBatchDelete}
    >
    </Button>
  )
}

const StudentTableTools = ({ setdate_range, settext, setclass_id, date_range, text, class_id }) => {
  const selectedRows = useSelector((state) => state.leaveList.state.selectedRows)
  // const data = useSelector((state) => state.leaveList.data.leaveList);
  const data = useSelector((state) => state.leaveList.data.leaveList);

  const renderToggle = <div className='hover' style={{
    padding: "5px",
    borderRadius: "8px",
    border: "1px solid " + borderColors.gray,
    // marginTop: "5px",
    cursor: "pointer"
  }} >
    <HiDownload size={24} />
  </div>
  // const downloadXLS = (arr, fee_arr) => {
  //   const key_array = [
  //     "#",
  //     "RegNo.",
  //     "Name",
  //     "Duration",
  //     "Date",
  //   ];
  //   const xl_data = arr
  //     .map((item) => {
  //       return item?.fee_data;
  //     })
  //     .flat()
  //     .map((li, index) => {
  //       return [
  //         index + 1,
  //         getFormattedDate(new Date(li?.txn_date)),
  //         li.rct_id,
  //         li.st_id + "/" + li?.scholar_no,
  //         li.name,
  //         li.class_name + " - " + li.section_name,
  //         li.amt_due,
  //         li.rebate,
  //         li.exemption_amt,
  //         li.balance,
  //         li.paid_amt,
  //       ];
  //     });
  //   const dataArray = [key_array, ...xl_data];
  //   const csv = Papa.unparse(dataArray);

  //   const blob = new Blob([csv], { type: "text/csv" });
  //   const url = URL.createObjectURL(blob);

  //   const a = document.createElement("a");
  //   a.href = url;
  //   a.download = "data.csv";
  //   document.body.appendChild(a);
  //   a.click();
  //   document.body.removeChild(a);
  //   URL.revokeObjectURL(url);
  // };
  const [isOpen, setisOpen] = useState(false);
  // get_leave_reqs_api
  const [print_comp, setprint_comp] = useState(false);

  const ref_print = useRef(null);
  const generateprint = useReactToPrint({
    documentTitle: "",
    content: () => ref_print.current,
  });
  const create_pdf = () => {
    // setprint_flag(true);
    setTimeout(() => {
      generateprint();
    }, 200);
  };
  const downloadXLS = (arr) => {
    if (arr.length != 0) {
      const key_array = [
        "#",
        "Reg No.",
        "Name",
        "Class",
        "Duration",
        "From Date",
        "Reason",
      ];

      const xl_data = arr.map((el, index) => {
        const row = el
        const leave_from = new Date(row.leave_from).setHours(0, 0, 0, 0);
        const leave_to = new Date(row.leave_to).setHours(0, 0, 0, 0);
        const dur = (leave_to - leave_from) / (1000 * 60 * 60 * 24);
        return [
          index + 1,
          `${el.promotion_table?.student?.st_id}`,
          `${el.promotion_table?.student?.name}`,
          `${el?.promotion_table?.class_name + "/" + el?.promotion_table?.section_name}`,
          `${dur}`,
          `${getFormattedDate(new Date(el?.leave_from))}`,
          `${el?.leave_purpose}`,
        ];
      });


      const dataArray = [key_array, ...xl_data];
      // console.log("dataArray", dataArray);


      const csv = Papa.unparse(dataArray);

      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "Estimated_Collection.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };
  return (
    <div className="flex flex-row items-center gap-4">
      {false && <BatchDeleteButton selectedRows={selectedRows} data={data} />}
      {print_comp &&
        <LeaveApplicationPdf
          ref_p={ref_print}
          fee_arr={data}
        />
      }
      <StudentTableSearch
        date_range={date_range} text={text} class_id={class_id}
        setdate_range={setdate_range} settext={settext} setclass_id={setclass_id} />
      <Dropdown placement="middle-end-top" renderTitle={renderToggle}>
        <Dropdown.Item
          onClick={() => {
            downloadXLS(data)
          }}
          eventKey="a" >
          <p style={{ textAlign: "center", width: "100%" }}>Excel</p>
        </Dropdown.Item>
        <Dropdown.Item
          onClick={() => {
            setprint_comp(true)
            create_pdf()
          }}
          eventKey="b">
          <p style={{ textAlign: "center", width: "100%" }}>PDF</p>
        </Dropdown.Item>
      </Dropdown>
    </div>
  )
}

export default StudentTableTools