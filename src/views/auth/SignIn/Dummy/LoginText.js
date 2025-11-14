import React from 'react'
import LoginPage from './LoginPage'
import { FaGraduationCap } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { ActionLink } from 'components/shared'
import graduate_icon from '../Images/mask_group.png'

const LoginText = () => {
    return (
        <>


            <div className='flex justify-start items-center mb-4'>
                <span className='mr-2 w-[33.55px] h-[23.42px] '>
                    {/* <FaGraduationCap className='text-[26px]' /> */}
                    <img src={graduate_icon} alt="" className='w-full h-full' />
                    </span>

                <span className='text-[13px] text-[#3E3E3E] font-bold'> School App</span>
            </div>
            <div className="mb-2">
                <h3 className="mb-1 text-[20px] text-[#4D5566]" style={{ lineHeight: "24.2px" }}>Welcome back!</h3>
                <p className='text-[14px] font-normal mb-8 text-[#8C8C8C]' style={{ lineHeight: "16.94px" }}> Hey, Enter the details to get sign in to your account</p>
                <ActionLink to={'/'} className="no-underline">
                <p className='border-[1px] p-[10px] rounded-[6px] border-[#CCCCCC] flex justify-center items-center my-6' > <span><FcGoogle className='text-[24px] mr-3' /></span>  <span className='text-[16px] font-medium text-[#4D5566]'>Login with Google</span> </p>
                    </ActionLink>     
                <div className='flex justify-center items-center'>
                    <span className='w-full'>
                        <hr className='border border-[#f3f3f3]' />
                    </span>
                    <span className='mx-1 text-[#939393] text-[14px]' style={{lineHeight:"16.94px"}}>Or</span>
                    <span className='w-full'>
                        <hr className='border border-[#f3f3f3]' />
                    </span>
                </div>

            </div>

            <LoginPage />
        </>
    )
}

export default LoginText