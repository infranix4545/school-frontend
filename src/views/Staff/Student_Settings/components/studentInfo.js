import React from 'react'
import {
    Input,
    Card,
    Avatar,

} from 'components/ui'
import { HiOutlineUser, HiSearch } from 'react-icons/hi'
import { get_student_details_api } from 'services/SchoolService'
import OpenNotification from 'utilities/ToastNotification'
const StudentInfo = ({ subject_arr,
    class_id, setclass_id, get_subjects, get_pickups, get_headers,
    reg_no, setreg_no, student_details, setstudent_details, get_paid_subjects, get_paid_exemptions }) => {

    const get_student_details = () => {
        get_student_details_api({
            reg_no
        }).then((res) => {
            if (res.data.length > 0) {
                setstudent_details(res.data)
                const c_id = res.data[0].promotion_table?.class_id;
                const p_id = res.data[0].promotion_table?.id;
                setclass_id(c_id);
                get_subjects(c_id);
                get_paid_subjects(c_id, p_id);
                get_headers(c_id);
                get_paid_exemptions(c_id, p_id)
            }
            else {
                OpenNotification('danger', 'Please enter a correct registration number');
                setstudent_details([]);
            }
        }).catch((err) => {
            console.log(err);
        })
    }

    function enterKeyPressed(event) {
        // console.log(event);
        if (event.charCode == 13) {
            console.log("Enter key is pressed");
            get_student_details();
            return true;
        } else {
            return false;
        }
    }

    const s_name = student_details.length > 0 && student_details[0].name;
    const s_father_name = student_details.length > 0 && student_details[0].father_name;
    const s_class = student_details.length > 0 && student_details[0].promotion_table?.m_class?.class_name;

    return (
        <div
            style={{ background: '#f5f5fb', borderTop: "1px solid #E2E2E2", borderBottom: "1px solid #E2E2E2" }}
            className='flex items-center justify-between flex-wrap  px-5 py-2 '>
            <div className=' xl:my-0' style={{ minHeight: "50px" }}>
                {
                    student_details.length > 0 &&
                    <Card bodyClass="p-1 px-3 m-0 flex  justify-between" className="sm:min-w-[300px] w-full  border-0 " style={{
                        backgroundColor: "#f5f5fb"
                    }}>
                        <div className='flex justify-center items-center'>
                            <Avatar size={40} className="ml-1" icon={<HiOutlineUser />} />
                            <div className='ml-2' style={{ fontSize: "13px" }}>
                                <p className="flex "><span className='font-bold'>Name</span>
                                    <span className='mx-5 font-medium'>{s_name}</span></p>
                                <p className="flex font-medium"><span className='font-bold'>Father</span>
                                    <span className='mx-4'>{s_father_name}</span>
                                </p>
                            
                            </div>
                        </div>
                        <p className="flex "><span className='font-bold'>Class</span>
                            <span className='mx-4 font-medium'>{s_class ? s_class : '-'}</span></p>
                    </Card>
                }
            </div>
            <div className='flex  '>
                <div className=''>
                    <Input
                        type="number"
                        onChange={(e) => setreg_no(e.target.value)}
                        onKeyPress={enterKeyPressed}
                        size="sm" placeholder="Registration Number" suffix={
                            <HiSearch className='text-lg cursor-pointer'
                                onClick={get_student_details}
                            />
                        } />
                </div>
            </div>
        </div>
    )
}

export default StudentInfo