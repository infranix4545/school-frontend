import { createSlice, current } from '@reduxjs/toolkit'

const stateSlice = createSlice({
	name: 'student_settings/state',
	initialState: {
		selectedRows: [],
		selectedRow: [],
		fee_exempt_option: [],
		deleteMode: '',
		status: '-'
	},
	reducers: {
		setSelectedRows: (state, action) => {
			state.selectedRows = action.payload
		},
		set_fee_exempt_option: (state, action) => {
			state.fee_exempt_option = action.payload
		},
		setSelectedRow: (state, action) => {
			state.selectedRow = action.payload
		},
		addRowItem: (state, { payload }) => {
			const currentState = current(state)
			if (!currentState.selectedRows.includes(payload)) {
				return {
					selectedRows: [...currentState.selectedRows, ...payload]
				}
			}
		},
		removeRowItem: (state, { payload }) => {
			const currentState = current(state)
			if (currentState.selectedRows.includes(payload)) {
				return {
					selectedRows: currentState.selectedRows.filter(id => id !== payload)
				}
			}
		},
		setstatus: (state, action) => {
			state.status = action.payload
		},
		setDeleteMode: (state, action) => {
			state.deleteMode = action.payload
		},
	},
})

export const {
	setSelectedRows,
	setSelectedRow,
	addRowItem,
	removeRowItem,
	toggleDeleteConfirmation,
	setDeleteMode,
	setstatus,
	set_fee_exempt_option
} = stateSlice.actions

export default stateSlice.reducer
