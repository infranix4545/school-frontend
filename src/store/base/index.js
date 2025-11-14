import { combineReducers } from '@reduxjs/toolkit'
import common from './commonSlice'
import class_data from "./classSlice"
import subject_data from "./subjectSlice"
import session_list from "./session_years"

const reducer = combineReducers({
    common,
    class_data,
    subject_data,
    session_list
})

export default reducer