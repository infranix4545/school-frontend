import React, { useEffect, useState } from 'react'
import classNames from 'classnames'
import { Input, ScrollBar } from 'components/ui'
import PropTypes from 'prop-types'
import {
	SIDE_NAV_WIDTH,
	SIDE_NAV_COLLAPSED_WIDTH,
	NAV_MODE_DARK,
	NAV_MODE_THEMED,
	NAV_MODE_TRANSPARENT,
	SIDE_NAV_CONTENT_GUTTER,
	LOGO_X_GUTTER,
} from 'constants/theme.constant'
import Logo from 'components/template/Logo'
import { admin_navigationConfig, school_navigationConfig } from 'configs/navigation.config'
import VerticalMenuContent from 'components/template/VerticalMenuContent'
import useResponsive from 'utils/hooks/useResponsive'
import { useSelector } from 'react-redux'
import school_banner from "assets/images/school_hat.png"
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { decryptData } from 'utilities/Store_data'
import { useMediaQuery } from '@mui/material'
import { HiOutlineSearch } from 'react-icons/hi'
import logo_sm from "../../assets/images/logo_SMP.png"
const sideNavStyle = {
	width: SIDE_NAV_WIDTH,
	minWidth: SIDE_NAV_WIDTH,
	backgroundColor: "#fff",
	borderRight: "1px solid rgb(216, 216, 216)"
}

const sideNavCollapseStyle = {
	width: SIDE_NAV_COLLAPSED_WIDTH,
	minWidth: SIDE_NAV_COLLAPSED_WIDTH,
	backgroundColor: "#fff",
	borderRight: "1px solid rgb(216, 216, 216)"
}

const SideNav = () => {
	const [nav_search, setnav_search] = useState('');
	// const [navigationConfig, setnavigationConfig] = useState([]);
	const themeColor = useSelector(state => state.theme.themeColor)
	const primaryColorLevel = useSelector(state => state.theme.primaryColorLevel)
	const navMode = useSelector(state => state.theme.navMode)
	const mode = useSelector(state => state.theme.mode)
	const direction = useSelector(state => state.theme.direction)
	const currentRouteKey = useSelector(state => state.base.common.currentRouteKey)
	const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse);
	const user_enc_data = useSelector((state) => state.auth.user);
	const [user_data, setuser_data] = useState({});
	const userAuthority = user_data?.authority;
	useEffect(() => {
		decryptData(user_enc_data, SCHOOL_DATA_ENCRYPTION_KEY).then((res) => {
			setuser_data(res);
			// setnavigationConfig(res?.authority == ['School'] ? school_navigationConfig : admin_navigationConfig)
		}).catch((err) => {
			console.log(err);
		});

	}, [])
	// Retrieve from localStorage and parse it
	let storedData = [];

	try {
		// Ensure `userAuthority` is an array before accessing index 0
		if (Array.isArray(userAuthority) && userAuthority.length > 0 && userAuthority[0] == 'School') {
			const rawData = localStorage.getItem("user_menus");
			storedData = rawData ? JSON.parse(rawData) : [];
		}
	} catch (error) {
		console.error("Error parsing JSON from localStorage:", error);
		storedData = [];
	}



	// const navigationConfig = userAuthority && userAuthority.length > 0 && userAuthority[0] == 'School' ? school_navigationConfig : admin_navigationConfig;
	const navigationConfig = userAuthority && userAuthority.length > 0 && userAuthority[0] == 'School' ? storedData : admin_navigationConfig;
	// console.log("navigationConfig",navigationConfig);

	// console.log({ userAuthority, navigationConfig, school_navigationConfig, admin_navigationConfig, user_data });

	const { larger } = useResponsive()

	const sideNavColor = () => {
		if (navMode === NAV_MODE_THEMED) {
			return `bg-${themeColor}-${primaryColorLevel} side-nav-${navMode}`
		}
		return `side-nav-${navMode}`
	}

	const logoMode = () => {
		if (navMode === NAV_MODE_THEMED) {
			return NAV_MODE_DARK
		}

		if (navMode === NAV_MODE_TRANSPARENT) {
			return mode
		}

		return navMode
	}

	const [search_text, setsearch_text] = useState('');

	const matches_1320 = useMediaQuery('(max-width:1320px)');

	const navigation_tree = navigationConfig?.length > 0 && navigationConfig?.filter((el) => {
		return nav_search ? (el?.title.toLowerCase().includes(nav_search?.toLowerCase())) : true
	});
	// const menuContent = (
	// 	<VerticalMenuContent
	// 		navMode={navMode}
	// 		collapsed={(matches_1320 || sideNavCollapse)}
	// 		navigationTree={navigation_tree}
	// 		routeKey={currentRouteKey}
	// 		userAuthority={userAuthority}
	// 		direction={direction}
	// 		search_text={search_text}
	// 	/>
	// )
	const menuContent = (
		<VerticalMenuContent
			navMode={navMode}
			collapsed={(sideNavCollapse)}
			navigationTree={navigation_tree}
			routeKey={currentRouteKey}
			userAuthority={userAuthority}
			direction={direction}
			search_text={search_text}
		/>
	)


	return (
		<>
			{/* {larger.lg && (
				<div
					style={
						(sideNavCollapse || matches_1320) ? sideNavCollapseStyle : sideNavStyle
					}
					className={
						classNames(
							'side-nav',
							sideNavColor(),
							!(sideNavCollapse || matches_1320) && 'side-nav-expand'
						)
					}
				>
					<div className="side-nav-header mb-2">				
						{(sideNavCollapse || matches_1320) ? <div className='flex justify-center items-center gap-3' style={{ height: '65px', width: '100%' }}>
							<img style={{ height: "30px" }} src={school_banner} alt='' />


						</div> : <div className='flex justify-center items-center gap-3' style={{ height: '65px', width: '100%' }}>
							<img style={{ height: "30px" }} src={school_banner} alt='' />
							<h4>School App</h4>
						</div>}
						{
							!sideNavCollapse && !matches_1320 &&
							<Input size="sm"
								placeholder="Search here.."
								value={nav_search}
								onChange={(e) => {
									setnav_search(e.target.value);
								}}
								suffix={<HiOutlineSearch size={18} style={{ marginTop: "-5px" }} />}
								className="w-[89%]" style={{ marginLeft: "27px", marginTop: "-5px" }} />
						}
					</div>
					{
						(sideNavCollapse || matches_1320) ?
							menuContent
							:
							<div className="side-nav-content" style={{ marginTop: "-1px" }}>
								<ScrollBar autoHide direction={direction}>
									{menuContent}
								</ScrollBar>
							</div>
					}
				</div>
			)} */}


			{larger.lg && (
				<div
					style={
						(sideNavCollapse) ? sideNavCollapseStyle : sideNavStyle
					}
					className={
						classNames(
							'side-nav',
							sideNavColor(),
							!(sideNavCollapse) && 'side-nav-expand'
						)
					}
				>
					<div className="side-nav-header mb-2">
						{/* {(sideNavCollapse) ? <div className='flex justify-center items-center gap-3' style={{ height: '65px', width: '100%' }}>
							<img style={{ height: "30px" }} src={school_banner} alt='' />


						</div> : <div className='flex justify-center items-center gap-3' style={{ height: '65px', width: '100%' }}>
							<img style={{ height: "30px" }} src={school_banner} alt='' />
							<h4>School App</h4>
						</div>} */}
						{(sideNavCollapse) ? <div className='flex justify-center items-center gap-3' style={{ height: '65px', width: '100%' }}>
                            <img style={{ height: "30px" }} src={logo_sm} alt='' />
                        </div> : <div className='flex justify-center items-center gap-3' style={{ height: '65px', width: '100%' }}>
                            {/* <img style={{ height: "30px" }} src={school_banner} alt='' /> */}
                            <img style={{ height: "30px" }} src={logo_sm} alt='' />
                            <h4 className='font-normal text-[22px]'>SCHOOL MANTRA</h4>
                        </div>}
						{
							!sideNavCollapse && !matches_1320 &&
							<Input size="sm"
								placeholder="Search here.."
								value={nav_search}
								onChange={(e) => {
									setnav_search(e.target.value);
								}}
								suffix={<HiOutlineSearch size={18} style={{ marginTop: "-5px" }} />}
								className="w-[89%]" style={{ marginLeft: "27px", marginTop: "-5px" }} />
						}
					</div>
					{
						(sideNavCollapse) ?
							menuContent
							:
							<div className="side-nav-content" style={{ marginTop: "-1px" }}>
								<ScrollBar autoHide direction={direction}>
									{menuContent}
								</ScrollBar>
							</div>
					}
				</div>
			)}
		</>
	)
}

SideNav.propTypes = {
	themed: PropTypes.bool,
	darkMode: PropTypes.bool,
	themeColor: PropTypes.string
}

SideNav.defaultProps = {
	themed: false,
	darkMode: false,
	themeColor: ''
}

export default SideNav
