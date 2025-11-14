import React from 'react'
import classNames from 'classnames'
import HorizontalMenuContent from 'components/template/HorizontalMenuContent'
import { NAV_MODE_THEMED } from 'constants/theme.constant'
import useResponsive from 'utils/hooks/useResponsive'
import { useSelector } from 'react-redux'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { decryptData } from 'utilities/Store_data'

const SecondaryHeader = props => {

	const { className, contained } = props

	const navMode = useSelector(state => state.theme.navMode)
	const themeColor = useSelector(state => state.theme.themeColor)
	const primaryColorLevel = useSelector(state => state.theme.primaryColorLevel)
	const user_data = decryptData(useSelector((state) => state.auth.user), SCHOOL_DATA_ENCRYPTION_KEY);
	const userAuthority = user_data.authority;

	const { larger } = useResponsive()

	const headerColor = () => {
		if(navMode === NAV_MODE_THEMED) {
			return `bg-${themeColor}-${primaryColorLevel} secondary-header-${navMode}`
		}
		return `secondary-header-${navMode}`
	}

	return (
		<>
			{
				larger.md && (
					<div
						className={
							classNames(
								'h-16 flex items-center',
								headerColor(),
								className,
							)
						}
					>
						<div className={
							classNames(
								'flex items-center px-4',
								contained && 'container mx-auto',
								headerColor
							)
						} >
							<HorizontalMenuContent
								manuVariant={navMode}
								userAuthority={userAuthority}
							/>
						</div>
					</div>
				)
			}
		</>
	)
}

export default SecondaryHeader