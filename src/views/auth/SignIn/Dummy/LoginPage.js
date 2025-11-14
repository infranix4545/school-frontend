import React from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Alert } from 'components/ui'
import { PasswordInput, ActionLink } from 'components/shared'
import useTimeOutMessage from 'utils/hooks/useTimeOutMessage'
import { Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import useAuth from 'utils/hooks/useAuth'

const validationSchema = Yup.object().shape({
	email: Yup.string().required('Please enter your user name'),
	password: Yup.string().required('Please enter your password'),
	rememberMe: Yup.bool()
})

const LoginPage = () => {

	return (
		<div >
			<Formik
				// Remove this initial value
				initialValues={{
					email: 'admin@gmail.com', 
					password: '123Qwe', 
					rememberMe: true 
				}}
				validationSchema={validationSchema}
				onSubmit={(values, { setSubmitting }) => {
					// if(!disableSubmit) {
					// 	onSignIn(values, setSubmitting)
					// } else {
					// 	setSubmitting(false)
					// }
				}}
			>
				{({touched, errors, isSubmitting}) => (
					<Form>
						<FormContainer>
							<FormItem
								label="Email"
								className="text-[14px] font-semibold "
								style={{lineHeight:"16.94px",color:"#4D5566"}}
								invalid={errors.email && touched.email}
								errorMessage={errors.email}
							>
								<Field 
									type="text" 
									autoComplete="off" 
									name="email" 
									placeholder="Email" 
									className="text-[12px] text-[#8C8C8C]" 
									component={Input} 
								/>
							</FormItem>
							<FormItem
								label="Password"
								className="text-[14px]  "
								style={{lineHeight:"16.94px",color:"#4D5566"}}
								invalid={errors.password && touched.password}
								errorMessage={errors.password}
							>
								<Field
									autoComplete="off" 
									name="password" 
									placeholder="Password"
									className="text-[14px] font-bold text-[#8C8C8C]" 
									component={PasswordInput} 
								/>
							</FormItem>
							<div className="flex justify-between mb-6 text-[14px] text-[#4D5566]">
							

										<Checkbox  color="green-500">
									Remember Me
									</Checkbox>
								
								  
								<ActionLink to={'/'} >
									<span className="text-[#558BF4] text-[14px]" style={{opacity:0.8}}>Forgot Password?</span> 
								</ActionLink>
							</div>
							<Button block loading={isSubmitting} variant="solid" type="submit" className="text-[14px]">
								{ isSubmitting ? 'Signing in...' : 'Sign In' }
							</Button>
							<div className="mt-4 text-center text-[12px] ">
								<span className='text-[#000]'>Don't have an account yet? </span>
								<ActionLink to={'/'}>
								<span className="text-[#558BF4]" style={{opacity:0.8}}>Sign up</span> 
								</ActionLink>
							</div>
						</FormContainer>
					</Form>
				)}
			</Formik>
		</div>
	)
}

export default LoginPage