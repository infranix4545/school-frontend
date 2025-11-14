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
import Daily_fee_collection from 'views/PDF/Components/Daily_fee_collection'
import DDL from 'utilities/DDL'

const FeeTableSearch = ({ classes, setclasses,setdate_changed, setdate_range, settext, setclass_id, date_range, text, class_id }) => {
	const matches = useMediaQuery('(min-width:1023px)');
	const data = useSelector((state) => state.feeReport.data.feeReport);

	// const dispatch = useDispatch()

	const searchInput = useRef()




	const onEdit = (e) => {
		// debounceFn(e.target.value)
	}

	const [dialogIsOpen, setIsOpen] = useState(true)

	const openDialog = () => {
		if (dialogIsOpen) {
			setIsOpen(false);
		}
		else {
			settext('');
			setdate_range([new Date(), new Date()]);
			setclass_id('');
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
		<div className='flex items-center'>
			{
				matches && <motion.div className='w-full mr-2 flex items-center justify-end'
					animate={{
						width: dialogIsOpen ? windowWidth - 700 : "0px",
						visibility: dialogIsOpen ? "visible" : 'hidden'
					}}
				>
					{
						<DatePickerRange
							className="w-[230px]" size="sm"
							placeholder="Select dates range"
							value={date_range.length > 0 ? date_range : []}
							onChange={(e) => {
								setdate_range(e);
								setdate_changed(true);
							}}
							clearable={false}
						/>
					}
					<DDL
						className={'mx-2 w-[200px]'}
						selected_arr={classes}
						defaultTitle={'Select Class'}
						options={class_options}
						title={class_options.filter((li) => { return classes.includes(li.value) }).map((li) => { return li.label }).toString()}
						title_maxLength={30}
						checkall={(el) => {
						  setclasses(el);
						}}
						select_item={(el, status) => {
							setclasses([...classes, el.value]);
						}}
						remove_item={(el, status) => {
							// setclasses([...classes, el.value]);
							setclasses(classes.filter((li) => {
								return li != el.value
							}))
						}}
						prefix={'fee_class'}
					/>
					{/*<Select size="sm" placeholder="Select Class.." className="mx-3 w-44"
						options={class_options}
						value={class_options.filter((el) => { return el.value == class_id })[0]}
						onChange={(e) => {
							setclass_id(e.value)
						}}
					/>*/}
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

export default FeeTableSearch