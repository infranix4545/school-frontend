import React from 'react'
import { Menu, Tooltip } from 'components/ui'
import VerticalMenuIcon from './VerticalMenuIcon'
import { Link } from 'react-router-dom'
import { Trans, useTranslation } from 'react-i18next'
import { AuthorityCheck } from 'components/shared'
import { close_confirm_dialog } from 'utilities/Confirm_Dialog'

const { MenuItem } = Menu

const CollapsedItem = ({ title, translateKey, children, direction }) => {
	const { t } = useTranslation()

	return (
		<Tooltip
			title={title || t(translateKey)}
			placement={direction === 'rtl' ? 'left' : 'right'}
		>
			{children}
		</Tooltip>
	)
}

const DefaultItem = (props) => {

	const { nav, onLinkClick, sideCollapsed, userAuthority, activated_flag } = props

	return (
		<AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
			<MenuItem key={nav.key} eventKey={nav.key}
			style={{backgroundColor: activated_flag && "#f3f5ff"}}
			className="mb-2">
				<Link
					to={nav.path}
					onClick={() => {
						onLinkClick?.({
						key: nav.key,
						title: nav.title,
						path: nav.path,
					});
					close_confirm_dialog();

					}}
					className="flex items-center h-full w-full"
				>
					<VerticalMenuIcon icon={nav.icon} activated_flag={activated_flag} />
					{!sideCollapsed && (
						<span style={{color: activated_flag && "#5046E3"}}>
							<Trans i18nKey={nav.translateKey} defaults={nav.title} />
						</span>
					)}
				</Link>
			</MenuItem>
		</AuthorityCheck>
	)
}

const VerticalSingleMenuItem = ({ nav, onLinkClick, sideCollapsed, userAuthority, direction}) => {
	const pathname = window.location.hash;
	const activated_flag = pathname.includes(nav.path);

	return (
		<AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
			{
				sideCollapsed ? (
					<CollapsedItem
						title={nav.title}
						translateKey={nav.translateKey}
						direction={direction}
					>
						<DefaultItem
							nav={nav}
							sideCollapsed={sideCollapsed}
							onLinkClick={onLinkClick}
							userAuthority={userAuthority}
							activated_flag={activated_flag}
						/>
					</CollapsedItem>
				)
					:
					(
						<DefaultItem
							nav={nav}
							sideCollapsed={sideCollapsed}
							onLinkClick={onLinkClick}
							userAuthority={userAuthority}
							activated_flag={activated_flag}
						/>
					)
			}
		</AuthorityCheck>
	)
}

export default VerticalSingleMenuItem
