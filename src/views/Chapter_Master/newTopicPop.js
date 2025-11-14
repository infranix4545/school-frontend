

import React, { useState } from 'react'
import { Button, Dialog, FormContainer, Input, FormItem } from 'components/ui'

import { HiOutlinePlusCircle } from 'react-icons/hi'
import { create_chapter_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
import { useDispatch, useSelector } from 'react-redux'
import { setSubjects } from 'store/base/subjectSlice'

const NewTopicPop = ({ subject_id, chapter_table, get_subjects }) => {
    const [dialogIsOpen, setIsOpen] = useState(false)
    const [chapter, setchapter] = useState('')
    const [topic, settopic] = useState('')
    const [description, setdescription] = useState('')
    const subjects = useSelector((state) => state.base.subject_data.subjects);
    const dispatch = useDispatch();
    const { sub_class_id } = useSelector((state) => state.base.subject_data);

    const create_chapter = () => {
        if (chapter) {
            create_chapter_api({
                subject_id: subject_id,
                chapter_name: chapter,
                topic: topic,
                description: description,
                class_id: sub_class_id
            }).then((res) => {
                console.log(res);
                if (res.data.status == 1) {
                    OpenNotification('success', 'Chapter created successfully');
                    get_subjects(sub_class_id);
                    // const added_array = subjects.map((item) => {
                    //     if (item.subject_id == subject_id) {
                    //         item.subject_chapters_tables = [...item.subject_chapters_tables, res.data.subject_chapters_response];
                    //         return item;
                    //     }
                    //     else {
                    //         return item;
                    //     }
                    // })
                    // console.log(added_array);
                    // dispatch(setSubjects(added_array));
                }
                else {
                    OpenNotification('danger', 'Some error occured')
                }
                setIsOpen(false)
            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occured')
            })
        }
        else {
            OpenNotification('danger', 'Enter chapter name!');
        }
    }

    const openDialog = () => {
        setchapter('');
        settopic('');
        setdescription('');
        setIsOpen(true)
    }

    const onDialogClose = e => {
        console.log('onDialogClose', e)
        setIsOpen(false)
    }

    const onDialogOk = e => {
        console.log('onDialogOk', e)
        create_chapter()
    }

    return (
        <div>

            <HiOutlinePlusCircle onClick={() => openDialog()} style={{ fontSize: '22px', cursor: 'pointer' }} />
            <Dialog
                isOpen={dialogIsOpen}
                onClose={onDialogClose}
                onRequestClose={onDialogClose}
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
            >
                <div ><span style={{ fontSize: '18px', fontWeight: 800 }}> Add Chapter</span></div>
                <div>
                    <FormContainer className="mt-2">
                        <FormItem label="Chapter" className="mb-2"
                            style={{ margin: '0px', padding: '3px 0px' }}
                        >
                            <Input

                                type="text"
                                name="name"
                                placeholder=" Enter Chapter"
                                value={chapter}
                                onChange={(e) => {
                                    setchapter(e.target.value)
                                }}

                            />
                        </FormItem>
                        <FormItem label="Topic" className="mb-2"
                            style={{ margin: '0px', padding: '3px 0px' }}
                        >
                            <Input
                                type="text"
                                name="name"
                                placeholder=" Enter Topic"
                                value={topic}
                                onChange={(e) => {
                                    settopic(e.target.value)
                                }}
                            />
                        </FormItem>
                        <FormItem label="Description" className="mb-0" style={{ margin: '0px', padding: '3px 0px ' }}>
                            <Input
                                className="my-0 "
                                type="text"
                                name="name"
                                placeholder="Enter Description..."
                                textArea
                                value={description}
                                onChange={(e) => {
                                    setdescription(e.target.value)
                                }}
                            />
                        </FormItem>
                    </FormContainer>
                </div>
                <div className="text-right mt-4">
                    <Button size={"sm"} className="ltr:mr-2 rtl:ml-2" variant="plain" onClick={onDialogClose}>Cancel</Button>
                    <Button size={"sm"} variant="solid" onClick={onDialogOk}>Add</Button>
                </div>
            </Dialog>
        </div>
    )
}

export default NewTopicPop