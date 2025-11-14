import { Card } from 'components/ui'
import React from 'react'
import { Input, Select, Radio, Button, Checkbox, FormItem, FormContainer } from 'components/ui'
import * as Yup from 'yup'
import { Field, Form, Formik } from 'formik'
const validationSchema = Yup.object().shape({

    locationName: Yup.string().required(' Required'),
    distance: Yup.string().required(' Required'),
    transportCharge: Yup.string().required(' Required'),

})
const Profile = () => {
    const colourOptions = [
        { value: 'Rickshaw', label: 'Rickshaw' },
        { value: 'Bus', label: 'Bus', },

    ]
    const colourOptions2 = [
        { value: 'up32vsh4567', label: 'up32vsh4567' },
        { value: 'up32vsh6367', label: 'up32vsh4567' },

    ]
    return (
        <Card bodyClass="p-0 m-0 flex items-center justify-between " className="  w-full rounded-none border-0 bg-slate-100 bg-sky-100">
            <div className='flex p-1 gap-2 flex-col'>
                <Select

                    size="sm"
                    className=" sm:w-full md:w-[220px] lg:w-[210px] xl:w-[240px]"
                    placeholder="Choose Transports Type"
                    options={colourOptions}
                ></Select>
                <Select
                    size="sm"
                    className=" sm:w-full md:w-[220px] lg:w-[210px] xl:w-[240px]"
                    placeholder="vehicle number"
                    options={colourOptions2}
                ></Select>
            </div>
            <div className='p-1'>
                <Card bodyClass="p-1 px-3 m-0 flex  justify-between " className="sm:min-w-[290px] w-full">
                    <div className=''>
                        <p className="grid grid-cols-2 gap-2  "><span className='font-semibold col-span-1 '>Vehicle number</span><span className=' col-span-1  '>Amit Kumar Yadav</span></p>
                        <p className="grid grid-cols-2 gap-2"><span className='font-semibold col-span-1'>Driver</span><span className=' col-span-1'>Amit Kumar Yadav</span></p>
                        <p className="grid grid-cols-2 gap-2 "><span className='font-semibold col-span-1'>Contact</span><span className=' col-span-1'>6088131984</span></p>
                    </div>
                    {/* <div><Avatar size={60} className="ml-1" icon={<HiOutlineUser />} /></div> */}

                </Card>
            </div>




        </Card>
    )
}

export default Profile

