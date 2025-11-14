import React from 'react'
import HorizontalMenuContent from './HorizontalMenuContent'
import useResponsive from 'utils/hooks/useResponsive'
import { useSelector } from 'react-redux'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import { decryptData } from 'utilities/Store_data'

const HorizontalNav = () => {

	const mode = useSelector(state => state.theme.mode)
	const user_data = decryptData(useSelector((state) => state.auth.user), SCHOOL_DATA_ENCRYPTION_KEY);
	const userAuthority = user_data.authority;

	const { larger } = useResponsive()

	return (
		<>
			{
				larger.md && (
					<HorizontalMenuContent
						manuVariant={mode}
						userAuthority={userAuthority}
					/>
				)
			}
		</>
	)
}

export default HorizontalNav