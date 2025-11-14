import React from 'react'
import authRoute from './authRoute'

export const publicRoutes = [
    ...authRoute
]

export const protectedRoutes = [
    {
        key: 'home',
        path: '/home',
        component: React.lazy(() => import('views/Home')),
        authority: [],
    },
    {
        key: 'schoolMenu.item3',
        path: '/school-profile',
        component: React.lazy(() => import('views/School/School_profile')),
        authority: [],
    },
    {
        key: 'schoolMenu.item1',
        path: '/school-registration',
        component: React.lazy(() => import('views/School/School_registration/index')),
        authority: [],
    },
    {
        key: 'schoolMenu.item2',
        path: '/school-list',
        component: React.lazy(() => import('views/School/SchoolTable')),
        authority: [],
    },
    {
        key: 'schoolMenu.item3',
        path: '/manage-website',
        component: React.lazy(() => import('views/School/Settings/Components/Website_configuration/index')),
        authority: [],
    },

    {
        key: 'schoolMenu.item4',
        path: '/school-settings',
        component: React.lazy(() => import('views/School/Settings')),
        authority: [],
    },
    {
        key: 'form',
        path: '/form',
        component: React.lazy(() => import('views/dummyForm')),
        authority: [],
    },
    {
        key: 'fee',
        path: '/fee-details',
        component: React.lazy(() => import('views/Fees/Student_Fees')),
        authority: [],
    },
    {
        key: 'masterMenu.item4',
        path: '/time-table',
        component: React.lazy(() => import('views/TimeTable')),
        authority: [],
    },
    {
        key: 'table',
        path: '/table',
        component: React.lazy(() => import('views/dummyTable')),
        authority: [],
    },
    // {
    //     key: 'exam',
    //     path: '/exam',
    //     component: React.lazy(() => import('views/Exam')),
    //     authority: [],
    // },

    {
        key: 'masterMenu.item1',
        path: '/classes',
        component: React.lazy(() => import('views/Section_class')),
        authority: [],
    },
    {
        key: 'addsubjects',
        path: '/add-subjects',
        component: React.lazy(() => import('views/Add_Subjects')),
        authority: [],
    },
    {
        key: 'masterMenu.item2',
        path: '/chapter-master',
        component: React.lazy(() => import('views/Chapter_Master')),
        authority: [],
    },
    {
        key: 'school-promotion',
        path: '/school-promotion',
        component: React.lazy(() => import('views/Promotions/School_Promotion')),
        authority: [],
    },

    {
        key: 'studentMenu.item4',
        path: '/student-promotion',
        component: React.lazy(() => import('views/Promotions/Student_promotion')),
        authority: [],
    },
    {
        key: 'studentMenu.item2',
        path: '/student-registration',
        component: React.lazy(() => import('views/student/Student_Reg')),
        authority: [],
    },

    {
        key: 'studentMenu.item3',
        path: '/student-list',
        component: React.lazy(() => import('views/student/StudentTable/index')),
        authority: [],
    },
    {
        key: 'studentMenu.item5',
        path: '/student-settings',
        component: React.lazy(() => import('views/student/Student_Settings')),
        authority: [],
    },
    {
        key: 'examMenu.item1',
        path: '/create-exam',
        component: React.lazy(() => import('views/Exam/Create_exam')),
        authority: [],
    },
    {
        key: "RollNumberGenerated",
        path: '/create-roll-no',
        component: React.lazy(() => import('views/RollNumberGenerated/index')),
        authority: [],
    },

    {
        key: 'examMenu.item2',
        path: '/exam-schedule',
        component: React.lazy(() => import('views/Exam/Schedule')),
        authority: [],
    },

    {
        key: 'examMenu.item3',
        path: '/marks-entry',
        component: React.lazy(() => import('views/Exam/Marks_Entry')),
        authority: [],
    },
    {
        key: 'feeMenu.item1',
        path: '/student-fees',
        component: React.lazy(() => import('views/Fees/Student_Fees')),
        authority: [],
    },
    {
        key: 'account-payhead',
        path: '/account-payhead',
        component: React.lazy(() => import('views/accounts/LedgerPayhead')),
        authority: [],
    },
    {
        key: 'ledger-entry',
        path: '/ledger-entry',
        component: React.lazy(() => import('views/accounts/LedgerEntry')),
        authority: [],
    },


    {
        key: 'master_activity',
        path: '/master-activity',
        component: React.lazy(() => import('views/School_activity_master')),
        authority: []
    },
    {
        key: 'feeMenu.item2',
        path: '/fee-report',
        component: React.lazy(() => import('views/Fees/FeeTable')),
        authority: [],
    },
    {
        key: 'feeMenu.item3',
        path: '/fee-settings',
        component: React.lazy(() => import('views/Fees/Fee_Settings')),
        authority: [],
    },
    {
        key: 'feeMenu.item4',
        path: '/fee-bill',
        component: React.lazy(() => import('views/Fees/FeeBill')),
        authority: [],
    },

    {
        key: 'feeMenu.item5',
        path: '/fee-report',
        component: React.lazy(() => import('views/Fees/Fee_Report')),
        authority: [],
    },
    {
        key: 'masterMenu.item3',
        path: '/transport-settings',
        component: React.lazy(() => import('views/Transport/transporttab')),
        authority: [],
    },

    {
        key: 's_profile',
        path: '/student-profile',
        component: React.lazy(() => import('views/student/Student_Profile')),
        authority: [],
    },
    {
        key: 'visitors',
        path: '/get-visitors',
        component: React.lazy(() => import('views/School/Visitors')),
        authority: [],
    },
    // {
    //     key: 'staff',
    //     path: '/staff-attendance',
    //     component: React.lazy(() => import('views/Staff/Attendence')),
    //     authority: [],
    // },
    // {
    //     key: 'transportMenu.item2',
    //     path: '/transport-reg',
    //     component: React.lazy(() => import('views/Transport/TransportRegistration')),
    //     authority: [],
    // },
    {
        key: 'subjectMenu.item1',
        path: '/subject-master',
        component: React.lazy(() => import('views/Subjects/Subject_Master')),
        authority: [],
    },
    {
        key: 'subjectMenu.item2',
        path: '/home-work',
        component: React.lazy(() => import('views/Subjects/HomeWork')),
        authority: [],
    },

    {
        key: 'assignments',
        path: '/assignments',
        component: React.lazy(() => import('views/Assignments')),
        authority: [],
    },
    {
        key: 'attendance',
        path: '/attendance',
        component: React.lazy(() => import('views/Attendance')),
        authority: [],
    },
    {
        key: 'otherMenu.item2',
        path: '/gallery',
        component: React.lazy(() => import('views/Gallery')),
        authority: [],
    },
    {
        key: 'otherMenu.item3',
        path: '/leave-reqs',
        component: React.lazy(() => import('views/Leave_apllications')),
        authority: [],
    },
    {
        key: 'otherMenu.item1',
        path: '/school-activity',
        component: React.lazy(() => import('views/School_activity')),
        authority: [],
    },
    {
        key: 'staffMenu.item1',
        path: '/staff-reg',
        component: React.lazy(() => import('views/Staff/Staff_Reg')),
        authority: [],
    },
    {
        key: 'staffMenu.item2',
        path: '/staff-list',
        component: React.lazy(() => import('views/Staff/StaffTable')),
        authority: [],
    },
    {
        key: 'staffMenu.item3',
        path: '/staff-settings',
        component: React.lazy(() => import('views/Staff/teacherSetting')),
        authority: [],
    },
    {
        key: 'staff_profile',
        path: '/staff-profile',
        component: React.lazy(() => import('views/Staff/Staff_Profile')),
        authority: [],
    },
    {
        key: 'login_history',
        path: '/login-history',
        component: React.lazy(() => import('views/School/LoginHistory')),
        authority: [],
    },

    {
        key: 'AdmitCardSheet',
        path: '/admit-card',
        component: React.lazy(() => import('views/Exam/AdmitCard')),
        authority: [],
    },


    {
        key: 'ReportCard',
        path: '/report-card',
        component: React.lazy(() => import('views/Exam/ProgressReport')),
        authority: [],
    },




    {
        key: 'assign_roles',
        path: '/assign_roles',
        component: React.lazy(() => import('views/AssignRoles/index')),
        authority: [],
    },
    {
        key: 'reset_password',
        path: '/reset-password',
        component: React.lazy(() => import('views/School/School_profile/ResetPassword')),
        authority: [],
    },
    {
        key: 'school_dashboard',
        path: '/school-dashboard',
        component: React.lazy(() => import('views/School/Dashboard')),
        authority: [],
    },
    {
        key: 'fee_class_wise_fee',
        path: '/fee-collection-class-wise',
        component: React.lazy(() => import('views/PDF/Components/Fee_collection_class_wise_fee')),
        authority: [],
    },
    {
        key: 'monthly_attendance_class_wise',
        path: '/monthly-attendance-class-wise',
        component: React.lazy(() => import('views/PDF/Components/Class_month_wise_attendance')),
        authority: [],
    },
    {
        key: 'attendance_stats',
        path: '/attendance-stats',
        component: React.lazy(() => import('views/AttendanceStats')),
        authority: [],
    },
    {
        key: 'system_assign_roles',
        path: '/system_assign_roles',
        component: React.lazy(() => import('views/SystemAssignRoles/index')),
        authority: [],
    },
    {
        key: 'user_assign_roles',
        path: '/assigned_users',
        component: React.lazy(() => import('views/AssignRoles/AssignUsers')),
        authority: [],
    },
    {
        key: 'syllabus',
        path: '/syllabus',
        component: React.lazy(() => import('views/Syllabus')),
        authority: [],
    },
    {
        key: 'master_classes',
        path: '/master_classes',
        component: React.lazy(() => import('views/Master_classes')),
        authority: [],
    },
    {
        key: 'master_subject_table',
        path: '/master_subject_table',
        component: React.lazy(() => import('views/Chapter_Master/chaptermaster')),
        authority: [],
    },
    {
        key: 'master_designation',
        path: '/master_designation',
        component: React.lazy(() => import('views/Master_designation')),
        authority: [],
    },
    {
        key: 'profit_loss',
        path: '/profit-loss',
        component: React.lazy(() => import('views/accounts/ExpenditurePage')),
        authority: [],
    },
    {
        key: 'prospectus',
        path: '/prospectus',
        component: React.lazy(() => import('views/Prospectus')),
        authority: [],
    },
    {
        key: 'estimated-collection',
        path: '/estimated-collection',
        component: React.lazy(() => import('views/PDF/Components/Estimated_Fee_collection')),
        authority: [],
    },
    // {
    //     key: 'eventMenu.item1',
    //     path: '/event-form',
    //     component: React.lazy(() => import('views/Events/Event_Form')),
    //     authority: [],
    // },
    // {
    //     key: 'eventMenu.item2',
    //     path: '/event-profile',
    //     component: React.lazy(() => import('views/Events/Event_Profile')),
    //     authority: [],
    // },
    {
        key: 'eventMenu.item1',
        path: '/event-form',
        component: React.lazy(() => import('views/Events/Event_Form')),
        authority: [],
    },
    {
        key: 'eventMenu.item2',
        path: '/event-profile',
        component: React.lazy(() => import('views/Events/Event_Profile')),
        authority: [],
    }, {
        key: 'notificationMenu.item1',
        path: '/notification-templates',
        component: React.lazy(() => import('views/Notifications/Add_Notification_template')),
        authority: [],
    },
    {
        key: 'notificationMenu.item2',
        path: '/send-notifications',
        component: React.lazy(() => import('views/Notifications/Send_Notifications')),
        authority: [],
    },
    {
        key: 'reportMenu.item1',
        path: '/class-wise-fees',
        component: React.lazy(() => import('views/PDF/Components/Class_wise_fees')),
        authority: [],
    },
    {
        key: 'reportMenu.item3',
        path: '/fee-collection-chart',
        component: React.lazy(() => import('views/PDF/Components/Fee_collection_chart')),
        authority: [],
    },
    {
        key: 'reportMenu.item4',
        path: '/student-marks-summary',
        component: React.lazy(() => import('views/PDF/Components/Exam_marks_report')),
        authority: [],
    },
    {
        key: 'reportMenu.item7',
        path: '/class-wise-full-exam-report',
        component: React.lazy(() => import('views/PDF/Components/Class_wise_full_exam_report')),
        authority: []
    },
    {
        key: 'reportMenu.item8',
        path: '/class-wise-test-report',
        component: React.lazy(() => import('views/PDF/Components/Class_wise_test_report')),
        authority: []
    },
    {
        key: 'reportMenu.item9',
        path: '/fee-defaulters-report',
        component: React.lazy(() => import('views/PDF/Components/Defaulter_list')),
        authority: []
    },
    {
        key: 'reportMenu.item10',
        path: '/fee-transaction-rct',
        component: React.lazy(() => import('views/PDF/Components/Fee_transaction_rct')),
        authority: []
    },
    {
        key: 'reportMenu.item11',
        path: '/st-transport-report',
        component: React.lazy(() => import('views/PDF/Components/St_transport_report')),
        authority: []
    },
    {
        key: 'reportMenu.item19',
        path: '/st-bus-transport-report',
        component: React.lazy(() => import('views/PDF/Components/Bus_Report')),
        authority: []
    },
    {
        key: 'reportMenu.item20',
        path: '/studentattendence-report',
        component: React.lazy(() => import('views/PDF/Components/StudentWiseAttendanceReport')),
        authority: []
    },
    {
        key: 'reportMenu.item21',
        path: '/classattendence-report',
        component: React.lazy(() => import('views/PDF/Components/ClassWiseAttendanceReport')),
        authority: []
    },
    {
        key: 'reportMenu.item12',
        path: '/st-subject-report',
        component: React.lazy(() => import('views/PDF/Components/St_subject_report')),
        authority: []
    }
    ,
    {
        key: 'reportMenu.item13',
        path: '/st-FeeExemptionStudentList-report',
        component: React.lazy(() => import('views/PDF/Components/FeeExemptionStudentList')),
        authority: []
    }
    ,
    {
        key: 'reportMenu.item14',
        path: '/st-TransportOpStudentList-report',
        component: React.lazy(() => import('views/PDF/Components/Transport_op_List')),
        authority: []
    },
    {
        key: 'reportMenu.item15',
        path: '/st-FeeBalnceStudentList-report',
        component: React.lazy(() => import('views/PDF/Components/Fee_balance_report')),
        authority: []
    }
    ,
    {
        key: 'reportMenu.item16',
        path: '/st-RebateReport',
        component: React.lazy(() => import('views/PDF/Components/Rebate_student_list')),
        authority: []
    }
    ,
    {
        key: 'reportMenu.item17',
        path: '/st-ExemptedReprt',
        component: React.lazy(() => import('views/PDF/Components/Exemption_Report_List')),
        authority: []
    }
    ,
    {
        key: 'reportMenu.item18',
        path: '/st-TransportCollectionReport',
        component: React.lazy(() => import('views/PDF/Components/Transport_Fee_Collection')),
        authority: []
    },
    {
        key: 'reportMenu.item19',
        path: '/st-FeeCancelReport',
        component: React.lazy(() => import('views/PDF/Components/Fee_cancel_report')),
        authority: []
    },

    {
        key: 'substitute',
        path: '/substitute',
        component: React.lazy(() => import('views/substitute/index.js')),
        authority: [],
    },

    {
        key: 'staff',
        path: '/staff-attendance',
        component: React.lazy(() => import('views/Staff/Staff_Attendance/Staff_Stats')),
        authority: [],
        // / Users / infranix / Documents / school_dashboard_18__Sep / src / views / Staff / Staff_Attendance / Staff_Stats.js
    },
    {
        key: 'staffAttendanceTable',
        path: '/staff-table',
        component: React.lazy(() => import('views/Staff/Staff_Attendance/index')),
        authority: [],
        // import StaffAttendance from "views/Staff/StaffAttendance";/Users/infranix/Documents/school_dashboard_18__Sep/src/views/Staff/Staff_Attendance/StaffAttendance.js
    },
]