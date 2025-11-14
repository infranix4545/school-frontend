import React, { useState } from 'react'
import { Button, Dropdown } from 'components/ui'
import { HiDownload, HiOutlineTrash } from 'react-icons/hi'
import { useSelector, useDispatch } from 'react-redux'
import { setDeleteMode, setSelectedRows } from './store/stateSlice'
import { Link } from 'react-router-dom'
import { BASE_URL } from 'constants/api.constant'
import FeeTableSearch from './FeeTableSearch'
import { setfeeReport, setTableData } from './store/dataSlice'
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import OpenNotification from 'utilities/ToastNotification'
import { delete_students } from 'services/SchoolService'
import { borderColors } from 'utilities/color'
import { motion } from "framer-motion";
import Daily_fee_collection from 'views/PDF/Components/Daily_fee_collection'

const BatchDeleteButton = ({ selectedRows, data, setdate_range, settext, setclass_id }) => {

  const dispatch = useDispatch()
  const tableData = useSelector((state) => state.feeReport.data.tableData);
  const onBatchDelete = (e) => {
    e.preventDefault();
    Openconfirm_dialog('Delete Batch', ' Do you want to delete these students?', () => {
      delete_students({ students: selectedRows }).then((res) => {
        OpenNotification('success', 'Successfully deleted students');
        dispatch(setfeeReport(data.filter((item) => {
          return !selectedRows.includes(item.id);
        })))
        dispatch(setSelectedRows([]));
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

const FeeTableTools = ({ classes, setclasses, setdate_changed, setdate_range, settext, setclass_id, date_range, text, class_id }) => {
  const selectedRows = useSelector((state) => state.feeReport.state.selectedRows)
  const data = useSelector((state) => state.feeReport.data.feeReport);
  const renderToggle = <div className='hover' style={{
    padding: "5px",
    borderRadius: "8px",
    border: "1px solid " + borderColors.gray,
    marginTop: "5px",
    cursor: "pointer"
  }} >
    <HiDownload size={24} />
  </div>

  const [isOpen, setisOpen] = useState(false);

  return (
    <div className="flex flex-row items-center gap-4">
      <FeeTableSearch
        classes={classes}
        setclasses={setclasses}
        setdate_changed={setdate_changed}
        date_range={date_range} text={text} class_id={class_id}
        setdate_range={setdate_range} settext={settext} setclass_id={setclass_id} />
      <Daily_fee_collection
        component_part={true}
        data={data}
      />
    </div>
  )
}

export default FeeTableTools