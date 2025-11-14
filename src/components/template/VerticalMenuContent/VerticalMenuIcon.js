import React from 'react'
import navigationIcon from 'configs/navigation-icon.config'

export const Icon = ({ component: Component }) => {
	return <><Component /></>
}

const VerticalMenuIcon = ({ icon, gutter, activated_flag}) => {

	if (typeof icon !== 'string' && !icon) {
		return <></>
	}



	return (
		<span style={{ color: activated_flag && "#5046E3" }}
		className={`text-2xl ${gutter ? 'ltr:mr-2 rtl:ml-2' : ''}`}>
			{navigationIcon[icon]}
		</span>
	)
}

VerticalMenuIcon.defaultProps = {
	gutter: true
}

export default VerticalMenuIcon