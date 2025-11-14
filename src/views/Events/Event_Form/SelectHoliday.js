import React, { useState } from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Alert, DatePicker, Upload, Select } from 'components/ui'
import { PasswordInput, ActionLink, AdaptableCard, DoubleSidedImage } from 'components/shared'
import useTimeOutMessage from 'utils/hooks/useTimeOutMessage'
import { Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import useAuth from 'utils/hooks/useAuth'
import { img_list } from './Img_array'
import { HiXCircle } from 'react-icons/hi'
import { useMediaQuery } from '@mui/material'

const validationSchema = Yup.object().shape({
  userName: Yup.string().required('Please enter your user name'),
  password: Yup.string().required('Please enter your password'),
  rememberMe: Yup.bool()
})

const SelectHoliday = ({img_design}) => {
 const matches = useMediaQuery(`(max-width:1024px)`)
  const [img_date, setImgDate] = useState(img_list);
  const colourOptions = [
    { value: 'ocean', label: 'Ocean', color: '#00B8D9' },
    { value: 'blue', label: 'Blue', color: '#0052CC' },
    { value: 'purple', label: 'Purple', color: '#5243AA' },
    { value: 'red', label: 'Red', color: '#FF5630' },
    { value: 'orange', label: 'Orange', color: '#FF8B00' },
    { value: 'yellow', label: 'Yellow', color: '#FFC400' },
    { value: 'green', label: 'Green', color: '#36B37E' },
    { value: 'forest', label: 'Forest', color: '#00875A' },
    { value: 'slate', label: 'Slate', color: '#253858' },
    { value: 'silver', label: 'Silver', color: '#666666' },
  ]



  const handleDeleteImage = (index) => {
    // Create a copy of the img_date array without the image at the specified index
    const updatedImgDate = [...img_date];
    updatedImgDate.splice(index, 1);
    setImgDate(updatedImgDate);
  };

  return (
    <>

      <div className='bg-white px-3 pt-2 pb-20'>
        <Formik

        >
          {({ touched, errors, isSubmitting }) => (
            <Form>



         {!img_design && <FormContainer className="ml-2 mr-[4px]">
                <FormItem
                  // label="Upload Logo"
                  className=" mt-2 mb-4 "
                  style={{ margin: "0" }}
                >
                  <Field name="img_logo">
                    {({ field, form }) => (
                      <Select
                        placeholder="Select Event Name"
                        options={colourOptions}
                      />


                    )}
                  </Field>
                </FormItem>
              </FormContainer>}

              <div className={'max-h-[380px] overflow-auto border-1 w-full  bg-[#F8F8F8] border-slate-400 mx-auto mt-3'} >

                <FormContainer className="flex">
                  <FormItem
                    // label="Upload Logo"
                    className=" mt-2 "
                    style={{ margin: "0" }}
                  >
                    <Field name="img_selected">
                      {({ field, form }) => (
                        <div className=''>
                          {img_date && <div className='flex flex-wrap m-2 gap-4 items-center border-1 border-black'>
                            {img_date.length > 0 && img_date.map((item, index) => {
                              return <div >
                                <div className='flex w-[80px] h-[80px] relative' >
                                  <img src={item} className='w-[70px] h-[70px]' />
                                  <div style={{ fontSize: "18px",position:'absolute',zIndex:10 ,right:2,top:-6 }} >
                                    <HiXCircle className='text-red-700   cursor-pointer' onClick={() => handleDeleteImage(index)} />
                                  </div>
                                </div>
                              </div>
                            })}
                          </div>}
                        </div>


                      )}
                    </Field>

                  </FormItem>
                </FormContainer>
              </div>
            </Form>
          )}
        </Formik>
      </div>


    </>
  )
}

export default SelectHoliday