import React, { useState } from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Alert, DatePicker, TimeInput } from 'components/ui'
import { PasswordInput, ActionLink, AdaptableCard } from 'components/shared'
import useTimeOutMessage from 'utils/hooks/useTimeOutMessage'
import { Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import useAuth from 'utils/hooks/useAuth'
import DateTimepicker from 'components/ui/DatePicker/DateTimepicker'

const validationSchema = Yup.object().shape({
	userName: Yup.string().required('Please enter your user name'),
	password: Yup.string().required('Please enter your password'),
	rememberMe: Yup.bool()
})

const ActivityPage = () => {
    const [dateRange, setDateRange] = useState ('')
    const handleRangePickerChange = (date) => {
        console.log('Selected range date', date)
        setDateRange(date)
    }
	return (
		<>

			<div className='col-span-1 border   p-4 rounded-lg bg-white py-5 ml-2'>


				<div className={""}>
					<Formik
					
						initialValues={{
						}}
						validationSchema={validationSchema}
					// onSubmit={(values, { setSubmitting }) => {
					// 	if(!disableSubmit) {
					// 		onSignIn(values, setSubmitting)
					// 	} else {
					// 		setSubmitting(false)
					// 	}
					// }}
					>
						{({ touched, errors, isSubmitting }) => (
							<Form>
								
									<FormContainer >
                                    <div className='flex w-full gap-2 justify-between '>
										<FormItem
                                        className="w-full"
											label="Title"
											style={{ margin: 0 }}
											invalid={errors.userName && touched.userName}
											errorMessage={errors.userName}
										>
											<Field name="title"
											size="sm"
											placeholder="title"
											component={Input}

										> 
										</Field>


										</FormItem>
                                        <FormItem
										label="Dates"
                                        className="w-full"
										style={{ margin: 0 }}
										invalid={errors.userName && touched.userName}
										errorMessage={errors.userName}
									>
										<Field name="dates"
											size={"sm"}
											placeholder="dates"
                                           
										

										>
											{({ field, form }) => (
                                       <DatePicker.DatePickerRange
                                       placeholder="Select dates range"
									   size="sm"
                                       value={dateRange}
                                       onChange={handleRangePickerChange}
                                   />
									
                                    )}
										</Field>


									</FormItem>
								</div>
									</FormContainer>

								

								

								<p className='float-right'>
									<Button className="w-24" variant="solid" type="submit" size={"sm"}>
										{"save"}
									</Button></p>

							</Form>
						)}
					</Formik>
				</div>


			</div>







		</>
	)
}

export default ActivityPage