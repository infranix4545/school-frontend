import React, { useEffect, useState } from 'react'
import { Select, Tabs, } from 'components/ui'
import FeeHead from './Subjects'
import NavHeading from 'utilities/NavHeading'
import calc_pic from "assets/ui/fee_exemption.png"
import { get_all_master_subjects, get_fee_headers_api, get_m_boards_api, get_m_classes_api, import_subject_from_board_api } from 'services/SchoolService'
import Chapters from './Chapters'
import Topics from './Topics'
import Subject_filter from './Filters/Subject_filter'
import Chapter_filter from './Filters/Chapter_filters'
import Topic_filter from './Filters/Topic_filters'
import AddMasterSubjects from './MasterSubjects/AddMasterSubjects'

const { TabNav, TabList, TabContent } = Tabs;

const Syllabus = () => {
    const [currentTab, setCurrentTab] = useState('tab1');
    const [header_arr, setheader_arr] = useState([]);
    const [board_id, setboard_id] = useState('');
    const [board_options, setboard_options] = useState([]);
    const [class_arr, setclass_arr] = useState([]);
    const [class_id, setclass_id] = useState('');
    const [subject_id, setsubject_id] = useState('');
    const [chapter_id, setchapter_id] = useState('');
    const [source_board, setsource_board] = useState('')
    const [subject_arr, setsubject_arr] = useState([])

    const get_headers = (p_params) => {
        const param = p_params || null;
        get_fee_headers_api(param).then((res) => {
            setheader_arr(res.data)
        }).catch((err) => {
            console.log(err);
        })
    };

    const get_boards = () => {
        get_m_boards_api().then((res) => {
            setboard_options(
                res.data.map((el) => {
                    return {
                        label: el.board_name,
                        value: el.id
                    }
                })
            )
        }).catch((err) => {
            console.log(err);
        })
    };

    const get_classes = (board_id) => {
        get_m_classes_api({ board_id }).then((res) => {
            setclass_arr(res.data);
        }).catch((err) => {
            console.log(err);
        })
    };



    useEffect(() => {
        get_boards();
    }, []);
    const [master_subjects, setmaster_subjects] = useState([])

    useEffect(() => {
        if (board_id)
            get_all_master_subjects({ board_id }).then((res) => {
                setmaster_subjects(res?.data?.data);
            }).catch((err) => {
                console.error(err);
            })
    }, [board_id])
    return (
        <div style={{ position: "relative", width: "100%" }}>
            <NavHeading heading="SYLLABUS" />
            <img
                src={calc_pic}
                className="hidden lg:block"
                style={{
                    height: '270px',
                    position: "fixed",
                    bottom: 17,
                    right: 17,
                    zIndex: 1
                }}
            />
            {/*<SelectDDL/>*/}
            <div style={{ position: "absolute", zIndex: 2, width: "100%" }}>
                <div className='px-4 py-2 border-b bg-white' style={{ display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center" }}>
                    <Select
                        size="sm"
                        className="w-[200px]"
                        placeholder="Select board.."
                        options={board_options}
                        value={(board_options.length > 0 && board_id) ? board_options.filter((li) => { return li.value == board_id })[0] : ""}
                        onChange={(e) => {
                            setclass_id('');
                            setsubject_id('');
                            setchapter_id('')
                            setboard_id(e.value);
                            get_classes(e.value);
                        }}
                    />
                    {
                        ((board_id > 0) && !(subject_arr.length > 0)) &&
                        <div className="flex items-center gap-3">
                            <b style={{ color: "rgb(99 102 241/var(--tw-bg-opacity))" }}>Import subjects from other board</b>
                            <Select
                                size="sm"
                                className="w-[200px]"
                                placeholder="Select board.."
                                options={board_options}
                                value={(board_options.length > 0 && source_board) ? board_options.filter((li) => { return li.value == source_board })[0] : ""}
                                onChange={(e) => {
                                    setsource_board(e.value);
                                }}
                            />
                        </div>
                    }
                </div>
                <Tabs style={{ position: "relative" }} value={currentTab} onChange={(val) => {
                    setclass_id('');
                    setsubject_id('')
                    setchapter_id('')
                    setCurrentTab(val)
                }}>
                    <div className='flex justify-between items-center px-2 border-b'>
                        <TabList>
                            <TabNav value="tab4">Master Subjects</TabNav>
                            <TabNav value="tab1">Class Subjects</TabNav>
                            <TabNav value="tab2">Chapters</TabNav>
                            <TabNav value="tab3">Topics</TabNav>
                        </TabList>
                        <div style={{ display: "flex", alignItems: "center", gap: '4', paddingRight: "15px" }}>
                            {
                                currentTab == 'tab1' && <Subject_filter  board_id={board_id} class_arr={class_arr} class_id={class_id} setclass_id={setclass_id} />
                            }
                            {
                                currentTab == 'tab2' && <Chapter_filter board_id={board_id} class_arr={class_arr} subject_id={subject_id} setsubject_id={setsubject_id} class_id={class_id} setclass_id={setclass_id} />
                            }
                            {
                                currentTab == 'tab3' && <Topic_filter board_id={board_id}
                                    chapter_id={chapter_id} setchapter_id={setchapter_id}
                                    class_arr={class_arr} subject_id={subject_id} setsubject_id={setsubject_id} class_id={class_id} setclass_id={setclass_id} />
                            }
                        </div>
                    </div>
                    <div className="p-0" >
                        <TabContent value="tab4">
                            <AddMasterSubjects board_id={board_id} setmaster_subjects={setmaster_subjects} master_subjects={master_subjects} />
                        </TabContent>
                        <TabContent value="tab1">
                            <FeeHead
                                board_options={board_options}
                                board_id={board_id}
                                setboard_id={setboard_id}
                                master_subjects={master_subjects}
                                get_classes={get_classes}
                                class_arr={class_arr}
                                setclass_arr={setclass_arr}
                                class_id={class_id}
                                subject_arr={subject_arr}
                                setsubject_arr={setsubject_arr}
                                source_board={source_board}
                                setsource_board={setsource_board}
                                header_arr={header_arr} setheader_arr={setheader_arr} get_headers={get_headers} />
                        </TabContent>
                        <TabContent value="tab2">
                            <Chapters
                                board_id={board_id}
                                class_arr={class_arr}
                                class_id={class_id}
                                subject_id={subject_id}
                                setclass_id={setclass_id}
                                setsubject_id={setsubject_id}
                                setclass_arr={setclass_arr}
                                // subject_arr={subject_arr}
                                setboard_id={setboard_id} header_arr={header_arr} setheader_arr={setheader_arr} get_headers={get_headers} />
                        </TabContent>
                        <TabContent value="tab3">
                            <Topics
                                board_id={board_id}
                                class_arr={class_arr}
                                class_id={class_id}
                                subject_id={subject_id}
                                chapter_id={chapter_id}
                                setclass_id={setclass_id}
                                setsubject_id={setsubject_id}
                                setchapter_id={setchapter_id}
                                setclass_arr={setclass_arr}
                                setboard_id={setboard_id} header_arr={header_arr} setheader_arr={setheader_arr} get_headers={get_headers} />
                        </TabContent>
                    </div>
                </Tabs>
            </div>
        </div >
    )
}

export default Syllabus;

