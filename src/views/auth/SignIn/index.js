import React from 'react'
import SignInForm from './SignInForm'
const SignIn = () => {

	return (
		<>
			{/* <div className='h-[100vh] w-[100%] bg-red-500'>
				<div>
					<h3 className="mb-1 mt-4">Welcome back!</h3>
					<p>Please enter your credentials to sign in!</p>
					<SignInForm disableSubmit={false} />
				</div>
			</div> */}



			<div>
				<div className="mb-5" style={{
					marginTop: window.innerWidth >= 1024 ? "-10px" : "70px",
					
				}} >
					<h3 className="mb-1 mt-4">Welcome back!</h3>
					<p>Please enter your credentials to sign in!</p>
				</div>
				<SignInForm disableSubmit={false} />
			</div>
		</>
	)
}

export default SignIn