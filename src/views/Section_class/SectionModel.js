import React, { useState } from 'react'
import { Button, Dialog } from 'components/ui'
import SectionForm from './SectionForm'

const SectionModel = ({ dialogIsOpen, setIsOpen, setupdate_data, update_data }) => {

    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = (e) => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = (e) => {
        console.log('onDialogOk', e);
        setupdate_data({});
        setIsOpen(false)
    }

    return (
        <div>

            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                width={700}

            >
                <div className="flex flex-col h-full justify-between">
                    <h5 className="mb-4">Add Section</h5>
                    <SectionForm
                        update_data={update_data}
                        onDialogOk={onDialogOk} />
                </div>
            </Dialog>
        </div>
    )
}

export default SectionModel

