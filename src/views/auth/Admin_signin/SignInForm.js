import React from 'react'
import { Input, Button, Checkbox, FormItem, FormContainer, Alert } from 'components/ui'
import { PasswordInput, ActionLink } from 'components/shared'
import useTimeOutMessage from 'utils/hooks/useTimeOutMessage'
import { Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import useAuth from 'utils/hooks/useAuth'
import { useDispatch } from 'react-redux'
import { setClasses } from 'store/base/classSlice'
import { get_classes } from 'services/SchoolService'

const validationSchema = Yup.object().shape({
	user_name: Yup.string().required('Please enter your user name'),
	password: Yup.string().required('Please enter your password'),
	// session: Yup.string().required('Please enter the session you want to enter in'),
	rememberMe: Yup.bool()
})

const Admin_SignInForm = props => {
	const dispatch = useDispatch();
	const {
		disableSubmit = false,
		className,
		forgotPasswordUrl = '/forgot-password',
		signUpUrl = '/sign-up'
	} = props

	const [message, setMessage] = useTimeOutMessage()

	const { signIn } = useAuth()

	const onSignIn = async (values, setSubmitting) => {
		const { user_name, password } = values
		setSubmitting(true)

		const result = await signIn({ user_name, password, admin: 1 });
		// console.log(result);

		if (result.status == 'failed') {
			setMessage(result.message)
		}
		else {

		}
		setSubmitting(false)
	}

	return (
		<div>
			{message && <Alert className="mb-4" type="danger" showIcon>{message}</Alert>}
			<Formik
				// Remove this initial value
				initialValues={{
					userName: 'admin',
					user_name: 'admin',
					password: 'MUTxOv',
					// email: 'gfhfs@gmail.com',
					// password: 'YXd2sy',
					rememberMe: true
				}}
				validationSchema={validationSchema}
				onSubmit={(values, { setSubmitting }) => {
					if (!disableSubmit) {
						onSignIn(values, setSubmitting)
					} else {
						setSubmitting(false)
					}
				}}
			>
				{({ touched, errors, isSubmitting }) => (
					<Form>
						<FormContainer>
							<FormItem
								label="User name"
								invalid={errors.user_name && touched.user_name}
								errorMessage={errors.user_name}
							>
								<Field
									type="text"
									autoComplete="off"
									name="user_name"
									placeholder="User name"
									component={Input}
								/>
							</FormItem>
							<FormItem
								label="Password"
								invalid={errors.password && touched.password}
								errorMessage={errors.password}
							>
								<Field
									autoComplete="off"
									name="password"
									placeholder="Password"
									component={PasswordInput}
								/>
							</FormItem>
							{/* <FormItem
								label="Session"
								invalid={errors.session && touched.session}
								errorMessage={errors.session}
							>
								<Field
									type="text"
									name="session"
									placeholder="Session"
									component={Input}
								/>
							</FormItem> */}
							<div className="flex justify-between mb-6">
								<Field className="mb-0" name="rememberMe" >
									{({ field, form }) => (
										<Checkbox color='green-500' checked={field.value} onChange={(e) => {
											form.setFieldValue(field.name, e)
										}} >Remember Me</Checkbox>
									)}
								</Field>
								<ActionLink to={forgotPasswordUrl}>
									Forgot Password?
								</ActionLink>
							</div>
							<Button block loading={isSubmitting} variant="solid" type="submit">
								{isSubmitting ? 'Signing in...' : 'Sign In'}
							</Button>
							<div className="mt-4 text-center">
								<span>Don't have an account yet? </span>
								<ActionLink to={signUpUrl}>
									Sign up
								</ActionLink>
							</div>
						</FormContainer>
					</Form>
				)}
			</Formik>
		</div>
	)
}

export default Admin_SignInForm