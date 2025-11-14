
import React, { useState } from 'react'
import { Button, Dialog, FormContainer, Input, FormItem } from 'components/ui'

import { HiOutlinePencilAlt, HiOutlinePlusCircle } from 'react-icons/hi'
import { create_chapter_api, update_chapter_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { useSelector } from 'react-redux'

const NewChapterPop = ({ chapName, id, stateTemp,get_subjects }) => {
    const [dialogIsOpen, setIsOpen] = useState(false)
    const [chapter, setchapter] = useState(chapName)
    const openDialog = () => {
        setIsOpen(true)
    }

    const onDialogClose = e => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = e => {
        console.log('onDialogOk', e)
        if(chapter){
        updateChapter();
        setIsOpen(false)
        }
        else{
            OpenNotification('danger','Enter chapter name!');
        }
    }
    const { sub_class_id } = useSelector((state) => state.base.subject_data);

    const updateChapter = () => {
        update_chapter_api({
            chapter: chapter,
            id: id
        }).then((res) => {
            console.log(res);
            OpenNotification('success', 'Chapter name updated successfully');
            get_subjects(sub_class_id)

        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured');
        })
    }

    return (
        <div>

            <HiOutlinePencilAlt size={16} onClick={() => openDialog()} className="mx-1 cursor-pointer" />

            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
            >
                <div ><span style={{ fontSize: '18px', fontWeight: 800 }}>Update:</span></div>
                <div>
                    <FormContainer className="mt-2">
                        <FormItem label="Chapter Name" className="mb-2"
                            style={{ margin: '0px', padding: '3px 0px' }}
                        >
                            <Input
                                size={"sm"}
                                type="text"
                                name="name"
                                placeholder="Enter Chapter Name "
                                value={chapter}
                                onChange={(e) => { setchapter(e.target.value) }}
                            />
                        </FormItem>


                    </FormContainer>
                </div>
                <div className="text-right mt-4">
                    <Button size={"sm"} className="ltr:mr-2 rtl:ml-2" variant="plain" onClick={onDialogClose}>Cancel</Button>
                    <Button size={"sm"} variant="solid" onClick={onDialogOk}>Update</Button>
                </div>
            </Dialog>
        </div>
    )
}

export default NewChapterPop