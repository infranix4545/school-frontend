import React from 'react'
import withHeaderItem from 'utils/hoc/withHeaderItem'
import { useSelector, useDispatch } from 'react-redux'
import { setSideNavCollapse } from 'store/theme/themeSlice'
import useResponsive from 'utils/hooks/useResponsive'
import { NavToggle } from 'components/shared'
import { useMediaQuery } from '@mui/material'

export const SideNavToggle = ({ className }) => {

	const sideNavCollapse = useSelector((state) => state.theme.layout.sideNavCollapse)
	const dispatch = useDispatch()

	const { larger } = useResponsive()

	const onCollapse = () => {
		dispatch(setSideNavCollapse(!sideNavCollapse))
	}
	const matches_1320 = useMediaQuery('(max-width:1280px)');
	// nav fixed !(matches_1320) && 

	return (
		<>
			{larger.lg && (
				<div
					className={className}
					onClick={onCollapse}
				>
					<NavToggle className="text-2xl" toggled={sideNavCollapse} />
				</div>
			)}
		</>
	)
}

export default withHeaderItem(SideNavToggle)
