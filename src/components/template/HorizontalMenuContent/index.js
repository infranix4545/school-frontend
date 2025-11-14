import React, { useEffect, useState } from 'react'
import { admin_navigationConfig, school_navigationConfig } from 'configs/navigation.config'
import { Dropdown } from 'components/ui'
import { AuthorityCheck } from 'components/shared'
import HorizontalMenuItem from './HorizontalMenuItem'
import HorizontalMenuDropdownItem from './HorizontalMenuDropdownItem'
import { NAV_ITEM_TYPE_TITLE, NAV_ITEM_TYPE_COLLAPSE, NAV_ITEM_TYPE_ITEM } from 'constants/navigation.constant'
import { useTranslation } from 'react-i18next'
import { decryptData } from 'utilities/Store_data'
import { useSelector } from 'react-redux'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'

const HorizontalMenuContent = ({ manuVariant }) => {

	const { t } = useTranslation();
	const user_enc_data = useSelector((state) => state.auth.user);
	const [user_data, setuser_data] = useState({});
	const userAuthority = user_data?.authority;
	useEffect(() => {
		decryptData(user_enc_data, SCHOOL_DATA_ENCRYPTION_KEY).then((res) => {
			setuser_data(res);
			console.log({ res, navigationConfig: res?.authority[0] == 'School' ? school_navigationConfig : admin_navigationConfig });
			// setnavigationConfig(res?.authority == ['School'] ? school_navigationConfig : admin_navigationConfig)
		}).catch((err) => {
			console.log(err);
		});

	}, [])
	const user_navigation = JSON.parse(localStorage.getItem("user_menus"))
	const navigationConfig = userAuthority && userAuthority.length > 0 && userAuthority[0] == 'School' ? user_navigation : admin_navigationConfig;

	// const navigationConfig = userAuthority && userAuthority.length > 0 && userAuthority[0] == 'School' ? school_navigationConfig : admin_navigationConfig;
	// console.log({ userAuthority, navigationConfig, school_navigationConfig, admin_navigationConfig, user_data });


	return (
		<span className="flex items-center">
			{navigationConfig?.map(nav => {
				if (nav.type === NAV_ITEM_TYPE_TITLE || nav.type === NAV_ITEM_TYPE_COLLAPSE) {
					return (
						<AuthorityCheck
							authority={nav.authority}
							userAuthority={userAuthority}
							key={nav.key}
						>
							<Dropdown
								trigger="hover"
								renderTitle={
									<HorizontalMenuItem
										manuVariant={manuVariant}
										nav={nav}
									/>
								}
							>
								{
									nav.subMenu.map(secondarySubNav => (
										<AuthorityCheck
											authority={secondarySubNav.authority}
											userAuthority={userAuthority}
											key={secondarySubNav.key}
										>
											{
												secondarySubNav.subMenu.length > 0 ? (
													<Dropdown.Menu title={t(secondarySubNav.translateKey, secondarySubNav.title)}>
														{
															secondarySubNav.subMenu.map(tertiarySubNav => (
																<AuthorityCheck
																	authority={tertiarySubNav.authority}
																	userAuthority={userAuthority}
																	key={tertiarySubNav.key}
																>
																	<HorizontalMenuDropdownItem
																		nav={tertiarySubNav}
																	/>
																</AuthorityCheck>
															))
														}
													</Dropdown.Menu>
												)
													:
													(
														<HorizontalMenuDropdownItem
															nav={secondarySubNav}
															key={secondarySubNav.key}
														/>
													)
											}
										</AuthorityCheck>
									))
								}
							</Dropdown>
						</AuthorityCheck>
					)
				}
				if (nav.type === NAV_ITEM_TYPE_ITEM) {
					return (
						<AuthorityCheck
							authority={nav.authority}
							userAuthority={userAuthority}
							key={nav.key}
						>
							<HorizontalMenuItem
								isLink
								nav={nav}
								manuVariant={manuVariant}
							/>
						</AuthorityCheck>
					)
				}
				return <></>
			})}
		</span>
	)
}

export default HorizontalMenuContent