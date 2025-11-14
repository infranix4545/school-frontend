import React, { useEffect, useRef, useState } from 'react'
import { Dialog, Input, Select } from 'components/ui'
import { HiOutlineFilter, HiOutlineSearch } from 'react-icons/hi'
import { useDispatch, useSelector } from 'react-redux'
import { getOrders, setTableData } from './store/dataSlice'
import debounce from 'lodash/debounce'
import cloneDeep from 'lodash/cloneDeep'
import useMediaQuery from '@mui/material/useMediaQuery';
import { borderColors } from 'utilities/color'
import { motion } from "framer-motion";
import Filters from './Filters'
import DatePickerRange from 'components/ui/DatePicker/DatePickerRange'

const StudentTableSearch = ({ setdate_range, settext, setclass_id, date_range, text, class_id }) => {
	const matches = useMediaQuery('(min-width:1023px)');

	// const dispatch = useDispatch()

	const searchInput = useRef()




	const onEdit = (e) => {
		// debounceFn(e.target.value)
	}

	const [dialogIsOpen, setIsOpen] = useState(false)

	const openDialog = () => {
		if (dialogIsOpen) {
			setIsOpen(false);
		}
		else {
			// settext('');
			// setdate_range([]);
			// setclass_id('');
			setIsOpen(true)
		}
	}

	const onDialogClose = (e) => {
		console.log('onDialogClose', e)
		setIsOpen(false)
	}

	const onDialogOk = (e) => {
		console.log('onDialogOk', e)
		setIsOpen(false)
	}

	const [windowWidth, setWindowWidth] = useState(window.innerWidth);

	const class_data = useSelector((state) => state.base.class_data.classes)
	// console.log(class_data);

	const class_options = class_data.map((item) => {
		return {
			label: item.class,
			value: item.id
		}
	})

	const status_options = [
		{
			label: 'All',
			value: ''
		}, ,
		{
			label: 'Pending',
			value: '0'
		},
		{
			label: 'Accepted',
			value: '1'
		},
		{
			label: 'Rejected',
			value: '2'
		}
	]

	useEffect(() => {

		function handleResize() {
			setWindowWidth(window.innerWidth);
		}

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
		};
	}, []);


	return (
		<div className='flex items-center' style={{height:"40px"}}>
			{
				matches && <motion.div className='w-full mr-2 flex items-center justify-end'
					animate={{
						width: dialogIsOpen ? windowWidth - 700 : "0px",
						visibility: dialogIsOpen ? "visible" : 'hidden'
					}}
				>
					{
						<DatePickerRange
							className="w-44" size="sm"
							placeholder="Select dates range"
							onChange={(e) => {
								setdate_range(e)
							}}
						/>
					}
					<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
						options={status_options}
						value={status_options.filter((el) => { return el.value == class_id })[0]}
						onChange={(e) => {
							setclass_id(e.value)
						}}
					/>
					<Input size="sm" className="w-1/4" placeholder="Search here..."
						value={text}
						onChange={(e) => {
							settext(e.target.value)
						}}
					/>
				</motion.div>
			}
			<div style={{ padding: "5px", borderRadius: "8px", border: "1px solid " + borderColors.gray, cursor: "pointer" }}
				onClick={openDialog}>
				<HiOutlineFilter size={24} />
			</div>
			{
				!matches &&
				<Dialog
					isOpen={dialogIsOpen}
					onClose={onDialogClose}
					onRequestClose={onDialogClose}
					width={660}>
					<h4 className="mb-4">Filters</h4>
					<Filters />
				</Dialog>
			}
			{/*<Input
			ref={searchInput}
			className="lg:w-52"
			size="sm"
			placeholder="Search"
			prefix={<HiOutlineSearch className="text-lg" />}
			// onChange={onEdit}
		/>
		<div className="flex pl-4">
		<Input
			ref={searchInput}
			type="date"
			className="w-36"
			size="sm"
			placeholder="Search"

			prefix={<HiOutlineSearch className="text-lg" />}
		/>&nbsp;&nbsp;
		<Input
		ref={searchInput}
		type="date"
		className="w-36"
		size="sm"
		placeholder="Search"
		prefix={<HiOutlineSearch className="text-lg" />}
	/>
		</div>*/}
		</div>
	)
}

export default StudentTableSearch