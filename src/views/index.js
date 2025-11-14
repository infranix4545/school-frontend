import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Loading } from 'components/shared'
import { protectedRoutes, publicRoutes } from 'configs/routes.config'
import appConfig from 'configs/app.config'
import PageContainer from 'components/template/PageContainer'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ProtectedRoute from 'components/route/ProtectedRoute'
import PublicRoute from 'components/route/PublicRoute'
import AuthorityGuard from 'components/route/AuthorityGuard'
import AppRoute from 'components/route/AppRoute'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { decryptData } from 'utilities/Store_data'
import CryptoJS from 'crypto-js';
import useAuth from 'utils/hooks/useAuth'

const { authenticatedEntryPath, authenticatedAdminEntryPath } = appConfig

const AllRoutes = props => {

	const user_data = decryptData(useSelector((state) => state.auth.user), SCHOOL_DATA_ENCRYPTION_KEY);
	const userAuthority = user_data.authority;
	const nav_route = user_data?.db_name == 'admin' ? authenticatedAdminEntryPath : authenticatedEntryPath;

	return (
		<Routes>
			<Route path="/" element={<ProtectedRoute />}>
				<Route path="/" element={<Navigate replace to={nav_route} />} />
				{protectedRoutes.map((route, index) => (
					<Route
						key={route.key + index}
						path={route.path}
						element={
							<AuthorityGuard
								userAuthority={userAuthority}
								authority={route.authority}
							>
								{/*<PageContainer {...props} {...route.meta}>*/}
								<AppRoute
									routeKey={route.key}
									component={route.component}
									{...route.meta}
								/>
								{/*</PageContainer>*/}
							</AuthorityGuard>
						}
					/>
				))}
				<Route path="*" element={<Navigate to="/" replace />} />
			</Route>
			<Route path="/" element={<PublicRoute />}>
				{publicRoutes.map(route => (
					<Route
						key={route.path}
						path={route.path}
						element={
							<AppRoute
								routeKey={route.key}
								component={route.component}
								{...route.meta}
							/>
						}
					/>
				))}
			</Route>
		</Routes>
	)

}


// const Views = props => {
// 	const { user } = useSelector((state) => state?.auth);
// 	const { signOut } = useAuth()

// 	// ✅ Decrypt user data
// 	const parsed_user_data = user
// 		? JSON.parse(
// 			CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
// 				CryptoJS.enc.Utf8
// 			)
// 		)
// 		: {};

// 	// ✅ Get session expiration from user data OR default 10 seconds
// 	const INACTIVITY_LIMIT = parsed_user_data.expirationTime - Date.now()


// 	const [lastActivity, setLastActivity] = useState(Date.now());
// 	const timerRef = useRef(null);

// 	// ✅ Reset inactivity timer
// 	const resetTimer = () => {
// 		setLastActivity(Date.now());
// 	};

// 	// ✅ Logout function
// 	const logout = () => {
// 		signOut(parsed_user_data?.db_name, parsed_user_data?.login_session_id)
// 	};

// 	useEffect(() => {
// 		// ✅ Track user activity
// 		const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];

// 		const handleActivity = () => {
// 			resetTimer();
// 		};

// 		events.forEach((event) => window.addEventListener(event, handleActivity));

// 		// ✅ Check inactivity every second
// 		timerRef.current = setInterval(() => {
// 			const now = Date.now();

// 			// If session has absolute expiration time
// 			if (parsed_user_data?.expirationTime) {
// 				if (now > parsed_user_data.expirationTime) {
// 					logout();
// 				}
// 			} else {
// 				// If only inactivity is considered
// 				if (now - lastActivity > INACTIVITY_LIMIT) {
// 					logout();
// 				}
// 			}
// 		}, 1000);

// 		// ✅ Cleanup
// 		return () => {
// 			events.forEach((event) =>
// 				window.removeEventListener(event, handleActivity)
// 			);
// 			clearInterval(timerRef.current);
// 		};
// 	}, [lastActivity, INACTIVITY_LIMIT, parsed_user_data]);
// 	return (
// 		<div style={{
// 			// backgroundColor: color ? color : "#f5f5fB",
// 			// minHeight: !props.auth && "91.5vh"
// 		}}>
// 			<Suspense fallback={<Loading loading={true} />}>
// 				<AllRoutes {...props} />
// 			</Suspense>
// 		</div>
// 	)
// }
const Views = props => {
	// const { user } = useSelector((state) => state?.auth);
	// const { signOut } = useAuth()

	// // ✅ Decrypt user data 
	// const parsed_user_data = user
	// 	? JSON.parse(
	// 		CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(
	// 			CryptoJS.enc.Utf8
	// 		)
	// 	)
	// 	: {};

	// // ✅ Set inactivity limit to 30 seconds
	// const INACTIVITY_LIMIT = 10 * 60 * 1000; // 30 seconds

	// const lastActivityRef = useRef(Date.now()); // Use ref instead of state
	// const timerRef = useRef(null);

	// // ✅ Reset inactivity timer 
	// const resetTimer = useCallback(() => {
	// 	lastActivityRef.current = Date.now();
	// }, []);

	// // ✅ Logout function 
	// const logout = useCallback(() => {
	// 	if (timerRef.current) {
	// 		clearInterval(timerRef.current);
	// 	}
	// 	signOut(parsed_user_data?.db_name, parsed_user_data?.login_session_id);
	// }, [parsed_user_data?.db_name, parsed_user_data?.login_session_id, signOut]);

	// useEffect(() => {
	// 	// ✅ Track user activity 
	// 	const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];

	// 	const handleActivity = () => {
	// 		resetTimer();
	// 	};

	// 	// Add event listeners
	// 	events.forEach((event) => window.addEventListener(event, handleActivity, { passive: true }));

	// 	// ✅ Check inactivity every 5 seconds
	// 	timerRef.current = setInterval(() => {
	// 		const now = Date.now();

	// 		// ✅ Only check for inactivity using ref value
	// 		if (now - lastActivityRef.current > INACTIVITY_LIMIT) {
	// 			logout();
	// 		}
	// 	}, 5000); // Check every 5 seconds for 30-second timeout

	// 	// ✅ Cleanup 
	// 	return () => {
	// 		events.forEach((event) =>
	// 			window.removeEventListener(event, handleActivity)
	// 		);
	// 		if (timerRef.current) {
	// 			clearInterval(timerRef.current);
	// 		}
	// 	};
	// }, []); // ✅ Empty dependency array - effect runs only once

	// // ✅ Update activity when user data changes (login/logout)
	// useEffect(() => {
	// 	if (user) {
	// 		lastActivityRef.current = Date.now();
	// 	}
	// }, [user]);

	return (
		<div style={{
			// backgroundColor: color ? color : "#f5f5fB", 
			// minHeight: !props.auth && "91.5vh" 
		}}>
			<Suspense fallback={<Loading loading={true} />}>
				<AllRoutes {...props} />
			</Suspense>
		</div>
	)
}
export default Views
