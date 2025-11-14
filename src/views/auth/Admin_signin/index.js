import React from 'react'
import SignInForm from './SignInForm'
import { IoSchool } from 'react-icons/io5'

const Admin_signin = () => {
	return (
		<div>
			{/*<div className='bg-gray-100' style={{ height: "92vh", paddingTop: "15vh" }}>
			<div className="mb-8" >
				<h3 className="mb-1">Welcome back!</h3>
				<p>Please enter your credentials to sign in!</p>
			</div>
			<SignInForm disableSubmit={false} />
	</div>*/}
			<div className="mb-5" style={{ marginTop: "-10px" }} >
				{/* <div className='flex items-center mb-5 gap-2'>
					<IoSchool size={24} />
					<b>School App</b>
				</div> */}
				<h3 className="mb-1 mt-4">Welcome back!</h3>
				<p>Please enter your credentials to sign in!</p>
			</div>
			<SignInForm disableSubmit={false} />
		</div>
	)
}

export default Admin_signin