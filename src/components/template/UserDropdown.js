import React, { useState } from 'react'
import { Avatar, Button, Dropdown, InputGroup, Select } from 'components/ui'
import withHeaderItem from 'utils/hoc/withHeaderItem'
import useAuth from 'utils/hooks/useAuth'
// import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import classNames from 'classnames'
import { HiOutlineUser, HiOutlineLogout } from 'react-icons/hi'
import { decryptData, encryptData } from 'utilities/Store_data'
import { useDispatch, useSelector } from 'react-redux'
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant'
import CryptoJS from 'crypto-js';
import { setUser } from 'store/auth/userSlice'
import { selectcustomStyles } from 'utilities/Select_customer_style'
import { setClasses } from 'store/base/classSlice'
import { get_classes } from 'services/SchoolService'

const dropdownItemList = [
]

export const UserDropdown = ({ className }) => {

	// bind this
	const { user } = useSelector((state) => state?.auth);
	const parsed_user_data = user ? JSON.parse(CryptoJS.AES.decrypt(user, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : {};
	const current_session = parsed_user_data.session_year;

	const dispatch = useDispatch();

	//    const s_data = localStorage.getItem('admin');
    //   const token = s_data ? JSON.parse(JSON.parse(s_data)?.auth)?.session?.token : '';
      
	const { signOut } = useAuth()

	const UserAvatar = (
		<div className={classNames(className, 'flex items-center gap-2')}>

			<Avatar size={32} shape="circle" icon={<HiOutlineUser />} />
			<div className="hidden md:block">
				<div className="text-xs capitalize">admin</div>
				<div className="font-bold">User01</div>
			</div>
		</div>
	)

	const customStyles = {
		control: base => ({
			...base,
			height: 20,
			minHeight: 20
		})
	};
	const session_options = useSelector((state) => state.base.session_list.session_options)

	const [session_data, setsession_data] = useState(session_options[0]);
// console.log("parsed_user_data",parsed_user_data);

	return (
		<div className='flex items-center gap-3'>
			{parsed_user_data?.authority[0] == "School" && <InputGroup style={{ height: "10px" }}>
				<InputGroup.Addon height={'38px'}>Session</InputGroup.Addon>
				<div style={{ minWidth: 120 }}>
					<Select
						size="sm"
						options={session_options}
						value={{
							label: current_session,
							value: current_session
						}}
						onChange={(e) => {
							if (e.value != current_session) {
								const user_data = encryptData(SCHOOL_DATA_ENCRYPTION_KEY, JSON.stringify(
									{
										...parsed_user_data,
										session_year: e.value
									}));
								dispatch(setUser(user_data));
								get_classes({
									session_y: e.value
								}).then((res) => {
									dispatch(setClasses(res.data.map((li) => {
										return {
											...li,
											class: li.class_name
										}
									})));
									setTimeout(() => {
										window.location.reload();
									}, 200);
								}).catch((err) => {
									console.log(err);
								});
							}
						}}
						style={{ height: "30px", width: "100%" }}
						menuPortalTarget={document.body}
						styles={selectcustomStyles}
					/>
				</div>
			</InputGroup>}
			<Dropdown menuStyle={{ minWidth: 240 }} renderTitle={UserAvatar} placement="bottom-end">
				<Dropdown.Item variant="header">
					<div className="py-2 px-3 flex items-center gap-2">
						<Avatar shape="circle" icon={<HiOutlineUser />} />
						<div>
							<div className="font-bold text-gray-900 dark:text-gray-100">User01</div>
							<div className="text-xs">user01@mail.com</div>
						</div>
					</div>
				</Dropdown.Item>
				<Dropdown.Item variant="divider" />
				{dropdownItemList.map(item => (
					<Dropdown.Item eventKey={item.label} key={item.label} className="mb-1">
						<Link className="flex gap-2 items-center" to={item.path}>
							<span className="text-xl opacity-50">{item.icon}</span>
							<span>{item.label}</span>
						</Link>
					</Dropdown.Item>
				))}
				{/* <Dropdown.Item variant="divider" /> */}
				<Dropdown.Item onClick={() => {
					signOut(parsed_user_data?.db_name,parsed_user_data?.login_session_id)
				}} eventKey="Sign Out" className="gap-2">
					<span className="text-xl opacity-50">
						<HiOutlineLogout />
					</span>
					<span>Sign Out</span>
				</Dropdown.Item>
			</Dropdown>
		</div>
	)
}

export default withHeaderItem(UserDropdown)
