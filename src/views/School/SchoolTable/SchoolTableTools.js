import React from 'react'
import { Button, Dropdown, Input } from 'components/ui'
import { HiDownload, HiOutlineTrash } from 'react-icons/hi'
import { useSelector, useDispatch } from 'react-redux'
import { setDeleteMode } from './store/stateSlice'
import { Link } from 'react-router-dom'
import { BASE_URL } from 'constants/api.constant'
import StudentTableSearch from './SchoolTableSearch'
import { setTableData } from './store/dataSlice'
import { cloneDeep } from 'lodash'
import { AiFillDelete } from 'react-icons/ai'

const BatchDeleteButton = () => {

  const dispatch = useDispatch()

  const onBatchDelete = () => {
    dispatch(setDeleteMode('batch'))
  }


  return (
    <Button
      variant="solid"
      color="red-600"
      size="sm"
      icon={<HiOutlineTrash />}
      onClick={onBatchDelete}
    >
      Batch Delete
    </Button>
  )
}

const StudentTableTools = (props) => {
  const { onSearch, selectedRows, selectedRow, delete_Schools } = props;

  const renderToggle = <Button
    block
    size="sm"
    icon={<HiDownload />}
  >
    Export
  </Button>
  return (
    <div className="flex flex-row items-center gap-4">
      {selectedRows.length > 0 &&
        <div>
          {/*<AiFillDelete
            className="hover:text-red-500"
            onClick={() => {
              if (window.confirm("Do you really want to delete these schools?")) {
                delete_Schools(selectedRows);
              }
            }}
            size={35}
          style={{ cursor: "pointer", padding: "4px", borderRadius: "5px", border: "1px solid rgb(209 213 219)" }} />*/}
        </div>
      }
      <Input size="sm" placeholder="Search here" onChange={(e) => {
        onSearch(e.target.value.toLowerCase());
      }} />
      {/*<StudentTableSearch />*/}
    </div>
  )
}

export default StudentTableTools