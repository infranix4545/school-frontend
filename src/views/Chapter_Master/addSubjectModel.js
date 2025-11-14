


import React, { useState } from 'react'
import { Button, Dialog } from 'components/ui'
import AddSubjectForm from './addSubjectForm'
import OpenNotification from 'utilities/ToastNotification'
import { HiOutlinePencilAlt } from 'react-icons/hi'
import { useSelector } from 'react-redux'

const AddSubjectModel = ({ class_id, table_elem, row_data, get_subjects }) => {
    const { sub_class_id } = useSelector((state) => state.base.subject_data);
    
    const openDialog = () => {
        if (sub_class_id) {
            setIsOpen(true)
        }
        else {
            OpenNotification('danger', 'Select a class first')
        }
    }
    
    const [dialogIsOpen, setIsOpen] = useState(false)
    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e)
        setIsOpen(false)
    }


    return (
        <div>
            {
                table_elem ?
                    <HiOutlinePencilAlt size={20} onClick={() => openDialog()} />
                    :
                    <Button size="sm" variant="solid" onClick={() => openDialog()}>
                        Add
                    </Button>
            }

            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
            >
                <h5 className="mb-4">Add Subject</h5>
                <AddSubjectForm class_id={sub_class_id} get_subjects={get_subjects} onDialogOk={onDialogOk} table_elem={table_elem} row_data={row_data} />
            </Dialog>
        </div>
    )
}

export default AddSubjectModel

