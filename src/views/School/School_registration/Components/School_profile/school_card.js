import { Card } from 'components/ui'
import { BASE_URL } from 'constants/api.constant'
import React from 'react'
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi'

const School_card = ({ item, reg_db_name }) => {
    return (
        <Card
            className="mt-0 border-0"
            bodyClass=" m-0  flex justify-center items-center  flex-col"

        >
            <div className='flex flex-col justify-center items-center pb-3' style={{ width: '250px', borderRadius: '10px', boxShadow: " rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px" }}>
                <div className='pt-3 relative ' style={{ width: '170px', height: '170px', }}>
                    <img src={BASE_URL + "files/Schools/" + reg_db_name + "/" + item.profile} alt='' style={{ width: '100%', height: '100%', borderRadius: '5%', margin: '0 auto', objectFit: "cover", }} />
                    <div className='absolute bottom-0 text-center  py-1' style={{ backgroundColor: "#00000069", width: "100%", borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }}> <p style={{ color: "white" }}>
                        {item?.m_designation?.designation}
                    </p></div>
                </div>

                <div className='text-center mt-1'>
                    <b>{item.name}</b><br />

                    <p><span className='flex justify-center ' style={{ alignItems: "center", fontSize: "12px" }}><HiOutlinePhone color="#333" />&nbsp;{item.phone}</span></p>
                    <p className='flex ' style={{ fontSize: "12px", alignItems: "center" }}><span><HiOutlineMail color="#333" /></span>&nbsp;<span style={{ wordBreak: 'break-word' }}>{item.email}</span></p>

                </div>
            </div>

        </Card >
    )
}
export default School_card