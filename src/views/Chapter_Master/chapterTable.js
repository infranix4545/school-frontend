

import React, { useEffect, useState, useRef } from 'react'
import { Table, Input } from 'components/ui'

import { HiOutlinePlusCircle, HiOutlineXCircle, HiOutlineCheckCircle, HiOutlineTrash } from 'react-icons/hi'

import NewChapterPop from './newChapterPop'
import OpenNotification from 'utilities/ToastNotification'
import { create_topics_api, delete_chapter_api, delete_topic_api, update_topic_api } from 'services/SchoolService'
import { MdOutlineDone } from "react-icons/md"
import Openconfirm_dialog from 'utilities/Confirm_Dialog'
import { useDispatch, useSelector } from 'react-redux'
import { setSubjects } from 'store/base/subjectSlice'


const { Tr, Th, Td, THead, TBody } = Table



const ChapterTable = (props) => {
    const dispatch = useDispatch();
    // const [arrRow, setarrRow] = useState([1])
    const subjects = useSelector((state) => state.base.subject_data.subjects);
    const { elem, chapter_table, subject_id, get_subjects } = props;
    const [rowdata, setRowData] = useState(
        elem.m_topics_tables.length > 0 ?
            [...elem.m_topics_tables,
            { topic: '', description: '' }
            ] :
            [{ topic: '', description: '' }]
    )
    const [height, setHeight] = useState('auto');
    const [chapName, setChapName] = useState("A Letter to God Dust of Snow")
    const textareaRef = useRef(null);
    // useEffect(() => {
    //     setRowData(props.elem.chapter_topics_tables)

    // }, [])



    const onChangeInput = (e, id) => {


        const { name, value } = e.target
        if (e.target.value == "") {
            setHeight(`auto`);
        }
        const editData = rowdata.map((item, index) =>
            id == index && name ? { ...item, [name]: value } : item
        )

        setRowData(editData)
    }

    const removeItem = (index) => {
        const filteredItems = rowdata.filter((item, i) => {
            return i !== index;
        });
        setRowData(filteredItems);
    }

    // this is for temprary testing
    const stateTemp = (chName) => {
        setChapName(chName)
    }

    useEffect(() => {
        if (textareaRef.current) {
            setHeight(`${textareaRef.current.scrollHeight}px`);
        }
    }, [rowdata]);

    const createTopic = (topic, description, id) => {
        // console.log({ topic, description, elem });
        create_topics_api({
            chapter_id: elem.id,
            topic: topic,
            description: description
        }).then((res) => {
            console.log(res);
            OpenNotification('success', 'Topic added successfully');

            setRowData([...rowdata,
            {
                topic: "", Description: ""
            }
                //  rowdata[rowdata.length - 1] + 1
            ])
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured')
        })
    }

    const updateTopic = (item) => {
        console.log(item);
        update_topic_api(item).then((res) => {
            console.log(res);
            OpenNotification('success', 'Topic updated successfully');
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occured')
        })
    }

    const deleteTopic = (item, index) => {
        // const func =
        Openconfirm_dialog('Delete topic!', 'Do you want to delete this topic?', () => {
            delete_topic_api(item).then((res) => {
                console.log(res);
                removeItem(index)
                OpenNotification('success', 'Topic deleted successfully');
            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occured')
            })
        })

    }
    const { sub_class_id } = useSelector((state) => state.base.subject_data);

    const delete_chapter = (id) => {
        Openconfirm_dialog('Delete chapter!', 'Do you want to delete this chapter?', () => {
            delete_chapter_api({
                id: id
            }).then((res) => {
                console.log(res);
                // get_
                // dispatch(setSubjects(new_subjects_table));
                OpenNotification('success', 'Chapter deleted successfully!');
                get_subjects(sub_class_id)

            }).catch((err) => {
                console.log(err);
                OpenNotification('danger', 'Some error occured')
            })
        })
    }

    return (
        <>
            <div className='pb-5'   >

                <div className='mb-1 mt-2 flex items-center'>
                    <span style={{ fontSize: "15px", fontWeight: 600 }}>Chapter :</span><span >{elem.chapter_name}</span>
                    <span style={{ display: "flex", alignItems: "center" }}>
                        <NewChapterPop get_subjects={get_subjects} chapName={elem.chapter_name} id={elem.id} stateTemp={stateTemp} chapter_table={chapter_table} />
                        <HiOutlineTrash size={16} className='cursor-pointer'
                            onClick={() => {
                                delete_chapter(elem.id);
                            }}
                        />
                    </span></div>
                <div className='border mx-3'>
                    <Table >
                        <THead style={{ background: '#f5f0ffd1' }}>

                            <Tr  >
                                <Th style={{ textAlign: 'center', fontWeight: 800, fontSize: '12px', }} >Topic</Th>
                                <Th style={{ textAlign: 'center', fontWeight: 800, fontSize: '12px', }} >Description</Th>
                                <Th style={{ textAlign: 'center', fontWeight: 800, fontSize: '12px', }} ></Th>
                            </Tr>

                        </THead>
                        <TBody style={{ backgroundColor: '#f5f0ff75' }}>
                            {
                                rowdata.map(({ topic, description, id }, index) => {
                                    return <Tr key={index} style={{ fontSize: '13px' }}>
                                        <Td style={{ margin: 0, padding: "5px 10px", cursor: 'pointer', width: '20%' }} >
                                            <Input ref={textareaRef} className="overflow-hidden resize-none scrollbar-none border-transparent bg-transparent hover:border-gray-300 focus:bg-white " textArea style={{ minHeight: height, margin: '0px', padding: '0px 5px', }} size={"sm"} name="topic" value={topic} onChange={(e) => onChangeInput(e, index)} placeholder="Write Topic" />   </Td>
                                        <Td style={{ margin: 0, padding: "5px 10px", cursor: 'pointer' }} >{<Input ref={textareaRef} className="overflow-hidden resize-none scrollbar-none border-transparent bg-transparent hover:border-gray-300 focus:bg-white " textArea style={{ minHeight: height, margin: '0px', padding: '0px 5px' }} size={"sm"} name="description" value={description} onChange={(e) => onChangeInput(e, index)} placeholder="Write Description" />}</Td>
                                        <Td className="" style={{ margin: 0, padding: "5px 10px", textAlign: "center", width: '0%' }}>
                                            <div className='flex  items-center' >
                                                {
                                                    (rowdata.length > 1 && index != rowdata.indexOf(rowdata[rowdata.length - 1])) &&
                                                    <HiOutlineXCircle className='mx-1' style={{ fontSize: '22px', cursor: 'pointer' }}
                                                        onClick={() => {
                                                            deleteTopic({ id: id }, index)

                                                        }
                                                        } />
                                                }
                                                {
                                                    index == rowdata.indexOf(rowdata[rowdata.length - 1]) &&
                                                    <HiOutlinePlusCircle className='mx-1' style={{ fontSize: '22px', cursor: 'pointer' }}
                                                        onClick={() => {
                                                            if (topic == '' || description == '') {
                                                                OpenNotification('danger', 'Please enter both fields first')
                                                            }
                                                            else {
                                                                createTopic(topic, description, id);
                                                            }
                                                        }} />
                                                }
                                                {
                                                    index < rowdata.indexOf(rowdata[rowdata.length - 1]) &&
                                                    <HiOutlineCheckCircle className='mx-1' style={{ fontSize: '22px', cursor: 'pointer' }}
                                                        onClick={() => {
                                                            if (topic == '' || description == '') {
                                                                OpenNotification('danger', 'Please enter both fields first')
                                                            }
                                                            else {
                                                                updateTopic({ topic, description, id });
                                                            }
                                                        }} />
                                                }
                                            </div>
                                        </Td>
                                    </Tr>
                                })
                            }
                        </TBody>
                    </Table>
                </div>



            </div>
        </>
    )
}

export default ChapterTable
