import React from 'react'
import { BsCalendarDateFill } from 'react-icons/bs'
import { FaBookOpen, FaClipboardList, FaSchool, FaUserEdit, FaUserTie } from 'react-icons/fa'
import {
    HiOutlineColorSwatch,
    HiOutlineDesktopComputer,
    HiOutlineTemplate,
    HiOutlineViewGridAdd,
    HiOutlineHome,
    HiMenu,
    HiDocumentReport
} from 'react-icons/hi'
import { MdAssignmentInd, MdLabelImportant, MdMeetingRoom, MdMenuBook, MdSchool, MdSpaceDashboard } from 'react-icons/md'
import { RiGalleryFill, RiHome4Fill, RiNotification2Fill } from 'react-icons/ri'
import { BiSolidUser } from 'react-icons/bi'
import student_menu_icon from "assets/images/student_menu_icon.png"
import { GiMoneyStack, GiNotebook } from 'react-icons/gi'
import { IoSchool } from 'react-icons/io5'
import { AiFillNotification, AiOutlineAppstoreAdd } from 'react-icons/ai'
import { IoBriefcaseSharp } from "react-icons/io5";
import { MdManageAccounts } from "react-icons/md";
import { HiAcademicCap } from "react-icons/hi";
import { PiExam } from "react-icons/pi";
import { MdAccountBalance } from "react-icons/md";
const icon_size = 20;

const navigationIcon = {
    home: <RiHome4Fill size={icon_size} />,
    singleMenu: <HiOutlineViewGridAdd size={icon_size} />,
    collapseMenu: <HiOutlineTemplate size={icon_size} />,
    groupSingleMenu: <HiOutlineDesktopComputer size={icon_size} />,
    groupCollapseMenu: <HiOutlineColorSwatch size={icon_size} />,
    time_table: <BsCalendarDateFill size={icon_size} />,
    classes: <FaBookOpen size={icon_size} />,
    chaptermaster: <MdSchool size={icon_size} />,
    assignments: <MdMenuBook size={icon_size} />,
    gallery: <RiGalleryFill size={icon_size} />,
    students: <IoSchool size={icon_size} />,
    fees: <GiMoneyStack size={icon_size} />,
    exams: <MdAssignmentInd size={icon_size} />,
    staffMenu: <FaUserTie size={icon_size} />,
    masterMenu: <MdLabelImportant size={icon_size} />,
    otherMenu: <HiMenu size={icon_size} />,
    reportMenu: <HiDocumentReport size={icon_size} />,
    schools: <FaSchool size={icon_size} />,
    noticeMenu: <AiFillNotification size={icon_size} />,
    syllabus: <FaClipboardList size={icon_size} />,
    master_classes: <MdMeetingRoom size={icon_size} />,
    school_promotion: <AiOutlineAppstoreAdd size={icon_size} />,
    attendance: <FaUserEdit size={icon_size} />,
    notifications: <RiNotification2Fill size={icon_size} />,
    reports: <GiNotebook size={icon_size} />,
    prospectus: <GiNotebook size={icon_size} />,
    post: <IoBriefcaseSharp size={icon_size} />,
    academic: <HiAcademicCap size={icon_size} />,
    role: <MdManageAccounts size={icon_size} />,
    exam: <PiExam size={icon_size} />,
    account: <MdAccountBalance size={icon_size} />,
    dash: <MdSpaceDashboard size={icon_size} />
    // 's_activity'
    // 'staffMenu'
    // 'promotionMenu'
    // 'studentMenu'
    // 'schoolMenu':<TfiMenuAltsize={icon_size} />
    // 'feeMenu'
    // 'examMenu'
    // 'transportMenu'
    // 'subjectMenu'
    // 'eventMenu'
}

export default navigationIcon