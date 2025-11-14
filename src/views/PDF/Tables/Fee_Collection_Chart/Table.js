import React, { useEffect, useCallback, useMemo, useState } from 'react'
import { Changed_DataTable, DataTable } from 'components/shared'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import cloneDeep from 'lodash/cloneDeep'
import { getFees, setTableData } from './store/dataSlice'
import { add_days } from 'utilities/Inc_dec_days'
import Fee_reciept from 'views/PDF/Components/Fee_reciept'

const Fee_collection_chart = ({ date_changed, date_range, text, class_id, classes }) => {
	const data = useSelector((state) => state.feeReport.data.feeReport);
	const { pageIndex, pageSize, sort, query, total } = useSelector((state) => state.feeReport.data.tableData);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [row_data, setrow_data] = useState([])
	const [fee_data, setfee_data] = useState([]);

	const start_date = date_range?.length > 1 ? (date_changed ? add_days(date_range[0], 1) : date_range[0]) : "";
	const end_date = date_range?.length > 1 ? (date_changed ? add_days(date_range[1], 2) : add_days(date_range[1], 1)) : "";


	const fetch_student_list = () => {
		dispatch(getFees({
			pageIndex, pageSize, sort,
			date_range,
			start_date: start_date.toISOString().slice(0, 10),
			end_date: end_date.toISOString().slice(0, 10),
			query: text.toLowerCase(), class_text: class_id ? JSON.stringify(class_id) : '',
			classes,
			page_component: true
		}));
	}
	// console.log(data);

	const tableData = useMemo(() =>
		({ pageIndex, pageSize, sort, query, total }),
		[pageIndex, pageSize, sort, query, total]);

	useEffect(() => {
		fetch_student_list();
	}, [dispatch, pageIndex, pageSize, sort, text, date_range, class_id, classes]);

	const Fee_reciept_comp = (props) => {
		const { row } = props;
		return (
			<div>
				{
					props.children
				}
			</div>
		)
	}

	const columns = React.useMemo(() => [
		{
			Header: <div style={{ minWidth: "70px" }}>RCT No.</div>,
			accessor: 'id',
			sortable: false,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className='flex items-center justify-center w-full'
							onClick={() => {
								// navigate("/student-profile", {
								// 	state: row
								// })
							}}
						>
							<span>{row.rct_id}</span>
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: "Reg No",
			accessor: "reg_no",
			// sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className='flex items-center justify-start pl-3'>
							<span>{row.promotion_table.student.st_id}</span>
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: 'Name',
			accessor: 'name',
			// sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className='flex items-center justify-start pl-3'>
							{row.promotion_table.student.name}
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: 'Father Name',
			accessor: 'class',
			// sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className='flex items-center justify-start pl-3'>
							<span>{
								row.promotion_table.student.father_name
							}</span>
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: 'Class',
			accessor: 'section',
			sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className="flex items-center justify-center" >
							<span>
								{row.promotion_table.class_name + " / " + row.promotion_table.section_name}
							</span>
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: "Date",
			accessor: "createdAt",
			// sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div
							className='flex items-center justify-center '
							onClick={() => {
								// navigate("/student-profile", {
								// 	state: row
								// })
							}}
						>
							<span style={{ fontWeight: row.student_type == 1 ? "bold" : "" }}>
								{row.createdAt.slice(0, 10)}
							</span>
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: 'Amount',
			accessor: 'category',
			// sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className="flex items-center justify-center">
							{row.paid_amt}
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: 'Txn No.',
			accessor: 'paid_amt',
			// sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className="flex items-center justify-center">
							{row.txn_no}
						</div>
					</Fee_reciept_comp>
				)
			},
		},
		{
			Header: 'Mode',
			accessor: 'mode',
			// sortable: true,
			Cell: props => {
				const row = props.row.original
				return (
					<Fee_reciept_comp row={row}>
						<div className="flex items-center justify-center">
							{row.pay_mode}
						</div>
					</Fee_reciept_comp>
				)
			},
		},
	], [fee_data, row_data]);

	const onPaginationChange = page => {
		// alert(page);
		const newTableData = cloneDeep(tableData);
		newTableData.pageIndex = page;
		dispatch(setTableData(newTableData));
	}

	return (
		data?.length > 0 &&
		<>
			<Changed_DataTable
				columns={columns}
				data={data}
				pagingData={tableData}
				onPaginationChange={onPaginationChange}
			/>
		</>
	)
}

export default Fee_collection_chart