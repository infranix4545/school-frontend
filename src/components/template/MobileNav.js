import React, { useState, Suspense, lazy, useEffect } from 'react'
import classNames from 'classnames'
import { Drawer } from 'components/ui'
import {
	NAV_MODE_THEMED,
	NAV_MODE_TRANSPARENT,
	DIR_RTL,
} from 'constants/theme.constant'
import withHeaderItem from 'utils/hoc/withHeaderItem'
import { NavToggle } from 'components/shared'
// import navigationConfig from 'configs/navigation.config'
import useResponsive from 'utils/hooks/useResponsive'
import { useSelector } from 'react-redux'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { decryptData } from 'utilities/Store_data'
import { school_navigationConfig, admin_navigationConfig } from 'configs/navigation.config';


const VerticalMenuContent = lazy(() => import('components/template/VerticalMenuContent'))

const MobileNavToggle = withHeaderItem(NavToggle)

const MobileNav = () => {

	const [isOpen, setIsOpen] = useState(false)

	const openDrawer = () => {
		setIsOpen(true)
	}

	const onDrawerClose = e => {
		setIsOpen(false)
	}

	const themeColor = useSelector(state => state.theme.themeColor)
	const primaryColorLevel = useSelector(state => state.theme.primaryColorLevel)
	const navMode = useSelector(state => state.theme.navMode)
	const mode = useSelector(state => state.theme.mode)
	const direction = useSelector(state => state.theme.direction)
	const currentRouteKey = useSelector(state => state.base.common.currentRouteKey)
	const sideNavCollapse = useSelector(state => state.theme.layout.sideNavCollapse)
	const user_enc_data = useSelector((state) => state.auth.user);
	const [user_data, setuser_data] = useState({});
	const userAuthority = user_data?.authority;
	useEffect(() => {
		decryptData(user_enc_data, SCHOOL_DATA_ENCRYPTION_KEY).then((res) => {
			setuser_data(res);
			// console.log({ res, navigationConfig: res?.authority[0] == 'School' ? school_navigationConfig : admin_navigationConfig });
			// setnavigationConfig(res?.authority == ['School'] ? school_navigationConfig : admin_navigationConfig)
		}).catch((err) => {
			console.log(err);
		});

	}, [])
	// const user_navigation = JSON.parse(localStorage.getItem("user_menus"))
	// const NAV_ITEM_TYPE_ITEM = "NAV_ITEM_TYPE_ITEM";
	// const NAV_ITEM_TYPE_COLLAPSE = "NAV_ITEM_TYPE_COLLAPSE";

	// Retrieve from localStorage and parse it
	let storedData = [];

	try {
		// Ensure `userAuthority` is an array before accessing index 0
		if (Array.isArray(userAuthority) && userAuthority.length > 0 && userAuthority[0] === 'School') {
			const rawData = localStorage.getItem("user_menus");
			storedData = rawData ? JSON.parse(rawData) : [];
		}
	} catch (error) {
		console.error("Error parsing JSON from localStorage:", error);
		storedData = [];
	}
	
	// Convert string type back to actual enum reference
	// const formattedData = storedData.map((menu) => ({
	//   ...menu,
	//   type: menu.type == "NAV_ITEM_TYPE_ITEM" ? NAV_ITEM_TYPE_ITEM : NAV_ITEM_TYPE_COLLAPSE,
	//   subMenu: menu.subMenu.map((sub) => ({
	// 	...sub,
	// 	type: sub.type == "NAV_ITEM_TYPE_ITEM" ? NAV_ITEM_TYPE_ITEM : NAV_ITEM_TYPE_COLLAPSE,
	//   })),
	// }));

	const navigationConfig = userAuthority && userAuthority.length > 0 && userAuthority[0] == 'School' ? storedData : admin_navigationConfig;
// console.log("navigationConfig",navigationConfig);

	// const navigationConfig = userAuthority && userAuthority.length > 0 && userAuthority[0] == 'School' ? school_navigationConfig : admin_navigationConfig;
	// console.log({ userAuthority, navigationConfig, school_navigationConfig, admin_navigationConfig, user_data });

	const { smaller } = useResponsive()

	const navColor = () => {
		if (navMode === NAV_MODE_THEMED) {
			return `bg-${themeColor}-${primaryColorLevel} side-nav-${navMode}`
		}

		if (navMode === NAV_MODE_TRANSPARENT) {
			return `side-nav-${mode}`
		}

		return `side-nav-${navMode}`
	}

	return (
		<>
			{smaller.lg && (
				<>
					<div className="text-2xl" onClick={openDrawer}>
						<MobileNavToggle toggled={isOpen} />
					</div>
					<Drawer
						// title=<div className='flex items-center gap-2'><img style={{ height: "25px" }} src={school_banner} alt='' /><span style={{ color: "#000", fontSize: "22px" }}>School App</span></div>
						isOpen={isOpen}
						onClose={onDrawerClose}
						onRequestClose={onDrawerClose}
						bodyClass={classNames(navColor(), 'p-0')}
						width={330}
						placement={direction === DIR_RTL ? 'right' : 'left'}
					>
						<Suspense fallback={<></>}>
							{isOpen && (
								<VerticalMenuContent
									navMode={navMode}
									collapsed={sideNavCollapse}
									navigationTree={navigationConfig}
									routeKey={currentRouteKey}
									userAuthority={userAuthority}
									onMenuItemClick={onDrawerClose}
									direction={direction}
								/>
							)}
						</Suspense>
					</Drawer>
				</>
			)}
		</>
	)
}

export default MobileNav