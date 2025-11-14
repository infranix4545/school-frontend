import React, { useEffect, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import FeeHeadForm from './SubjectForm';
import FeeHeadTable from './SubjectTable';
import { Card } from 'components/ui';
import { get_fee_headers_api, get_m_boards_api, get_m_classes_api, get_m_subjects_api, import_subject_from_board_api } from 'services/SchoolService';
import { get_login_data_api } from 'services/AuthService';
import OpenNotification from 'utilities/ToastNotification';
const FeeHead = ({ master_subjects, source_board, setsource_board, subject_arr, setsubject_arr, class_id, header_arr, setheader_arr, board_id, setboard_id, class_arr, setclass_arr, get_classes }) => {
    const matches = useMediaQuery('(max-width:1023px)');
    const [update_data, setupdate_data] = useState('');
    const [board_options, setboard_options] = useState([]);
    // const [class_arr, setclass_arr] = useState([]);
    const [checkboxList, setcheckboxList] = useState([])
    const [subject_name, setsubject_name] = useState('');
    // const [i_sub_arr, seti_sub_arr] = useState([])




    const get_subjects = () => {
        get_m_subjects_api({ board_id, class_id }).then((res) => {
            if (res.data.status == '0') {
                setsubject_arr([])
            }
            else {
                setsubject_arr(res.data);
            }
        }).catch((err) => {
            console.log(err);
        })
    }

    useEffect(() => {
        get_subjects();
    }, [class_id])

    useEffect(() => {
        setupdate_data('');
    }, [board_id]);

    const import_subject_data_from_board = () => {
        import_subject_from_board_api({ target_board: board_id, source_board }).then((res) => {
            if (res.data.status == 1) {
                setsubject_arr(res.data.result);
                setsource_board(0);
                OpenNotification('success', 'Successfully imported data!')
            }
            else {
                OpenNotification('danger', 'Some error occured');
            }
        }).catch((err) => {
            console.log(err);
            OpenNotification('danger', 'Some error occurred');
        })
    }

    useEffect(() => {
        if (source_board > 0) {
            import_subject_data_from_board();
        }
    }, [source_board])


    return (
        <div>
            <div className='grid grid-cols-12 lg:grid-cols-12 xl:grid-cols-12   ' >
                <div className='pl-1  lg:col-span-4 xl:col-span-4 col-span-12 px-4' style={matches ? { borderRight: '1px dashed  #e5e7eb' } : { borderRight: '1px dashed  #e5e7eb' }} >
                    <div className='pt-4 pl-2 w-full xl:mx-auto'>
                        {
                            update_data?.id &&
                            <FeeHeadForm
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                                board_options={board_options}
                                get_classes={get_classes} setclass_arr={setclass_arr}
                                class_arr={class_arr} get_subjects={get_subjects}
                                subject_arr={subject_arr} setsubject_arr={setsubject_arr}
                                board_id={board_id}
                                setboard_id={setboard_id}
                                checkboxList={checkboxList}
                                setcheckboxList={setcheckboxList}
                                subject_name={subject_name}
                                setsubject_name={setsubject_name}
                                master_subjects={master_subjects}
                            />
                        }

                        {
                            !update_data?.id &&
                            <FeeHeadForm
                                header_arr={header_arr} setheader_arr={setheader_arr}
                                update_data={update_data} setupdate_data={setupdate_data}
                                board_options={board_options} get_classes={get_classes}
                                class_arr={class_arr} get_subjects={get_subjects}
                                subject_arr={subject_arr} setsubject_arr={setsubject_arr}
                                setclass_arr={setclass_arr}
                                board_id={board_id}
                                setboard_id={setboard_id}
                                checkboxList={checkboxList}
                                setcheckboxList={setcheckboxList}
                                subject_name={subject_name}
                                setsubject_name={setsubject_name}
                                master_subjects={master_subjects}

                            />
                        }

                    </div>
                </div>
                <div className='pt-4 xl:col-span-8  lg:col-span-8 col-span-12 xl:px-16 pl-0' style={matches ? { borderLeft: '1px dashed  #e5e7eb' } : { borderLeft: '1px dashed  #e5e7eb' }}>
                    <Card bodyClass="p-0 m-0  " className=" w-full rounded-none border-1 ">
                        <FeeHeadTable
                            subject_arr={subject_arr} setsubject_arr={setsubject_arr}
                            update_data={update_data} setupdate_data={setupdate_data}
                            get_subjects={get_subjects} class_arr={class_arr}
                            setcheckboxList={setcheckboxList}
                            setsubject_name={setsubject_name}
                        />
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default FeeHead