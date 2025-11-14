import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM
} from 'constants/navigation.constant'

export const school_navigationConfig = [
    // {
    //     key: 'dashboard',
    //     path: '/home',
    //     title: 'Dashboard',
    //     translateKey: 'nav.dashboard',
    //     icon: 'home',
    //     type: NAV_ITEM_TYPE_ITEM,
    //     authority: [],
    //     subMenu: []
    // },
    {
        key: 'schoolMenu',
        path: '',
        title: 'School menu',
        translateKey: 'nav.schools',
        icon: 'schools',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'schoolMenu.item3',
                path: '/school-profile',
                title: 'My School',
                translateKey: 'nav.schoolMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'schoolMenu.item4',
                path: '/school-settings',
                title: 'School Settings',
                translateKey: 'nav.schoolMenu.item4',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'studentMenu',
        path: '',
        title: 'Students',
        translateKey: 'nav.students',
        icon: 'students',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'studentMenu.item2',
                path: '/student-registration',
                title: 'New',
                translateKey: 'nav.studentMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'studentMenu.item3',
                path: '/student-list',
                title: 'Student List',
                translateKey: 'nav.studentMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'studentMenu.item4',
                path: '/student-promotion',
                title: 'Student Promotion',
                translateKey: 'nav.studentMenu.item4',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'studentMenu.item5',
                path: '/student-settings',
                title: 'Settings',
                translateKey: 'nav.studentMenu.item5',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'feeMenu',
        path: '',
        title: 'Fees',
        translateKey: 'nav.fees',
        icon: 'fees',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'feeMenu.item1',
                path: '/student-fees',
                title: 'New',
                translateKey: 'nav.feeMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'feeMenu.item2',
                path: '/fee-report',
                title: 'Collection',
                translateKey: 'nav.feeMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'feeMenu.item3',
                path: '/fee-settings',
                title: 'Fee Settings',
                translateKey: 'nav.feeMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'assignmentMenu',
        path: '/assignments',
        title: 'Assignments',
        translateKey: 'nav.fees',
        icon: 'assignments',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
    },
    {
        key: 'prospectus',
        path: '/prospectus',
        title: 'Prospectus',
        translateKey: 'nav.prospectus',
        icon: 'prospectus',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
    },
    {
        key: 'attendanceMenu',
        path: '/attendance',
        title: 'Attendance',
        translateKey: 'nav.fees',
        icon: 'attendance',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
    },
    {
        key: 'notificationMenu',
        path: '',
        title: 'Notifications',
        translateKey: 'nav.notifications',
        icon: 'notifications',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'notificationMenu.item1',
                path: '/notification-templates',
                title: 'Notification Templates',
                translateKey: 'nav.notificationMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'notificationMenu.item2',
                path: '/send-notifications',
                title: 'Send Notifications',
                translateKey: 'nav.notificationMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'school-promotion',
        path: '/school-promotion',
        title: 'Add New Session',
        translateKey: 'nav.fees',
        icon: 'school_promotion',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
    },
    {
        key: 'examMenu',
        path: '',
        title: 'Exams',
        translateKey: 'nav.fees',
        icon: 'exams',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'examMenu.item1',
                path: '/create-exam',
                title: 'New',
                translateKey: 'nav.examMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'examMenu.item2',
                path: '/exam-schedule',
                title: 'Schedule',
                translateKey: 'nav.examMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'examMenu.item3',
                path: '/marks-entry',
                title: 'Marks Entry',
                translateKey: 'nav.examMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'staffMenu',
        path: '',
        title: 'Staff',
        translateKey: 'nav.staffMenu.staffMenu',
        icon: 'staffMenu',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'staffMenu.item1',
                path: '/staff-reg',
                title: 'New',
                translateKey: 'nav.staffMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'staffMenu.item2',
                path: '/staff-list',
                title: 'Staff List',
                translateKey: 'nav.staffMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'staffMenu.item3',
                path: '/staff-settings',
                title: 'Settings',
                translateKey: 'nav.staffMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'masterMenu',
        path: '',
        title: 'Master',
        translateKey: 'nav.masterMenu.masterMenu',
        icon: 'masterMenu',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'masterMenu.item1',
                path: '/classes',
                title: 'Classes',
                translateKey: 'nav.masterMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'masterMenu.item2',
                path: '/chapter-master',
                title: 'Subjects',
                translateKey: 'nav.masterMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'masterMenu.item3',
                path: '/transport-settings',
                title: 'Transport',
                translateKey: 'nav.masterMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'masterMenu.item4',
                path: '/time-table',
                title: 'Time Table',
                translateKey: 'nav.masterMenu.item4',
                icon: 'time_table',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'otherMenu',
        path: '',
        title: 'Others',
        translateKey: 'nav.otherMenu.otherMenu',
        icon: 'otherMenu',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'otherMenu.item1',
                path: '/school-activity',
                title: 'Academic Calender',
                translateKey: 'nav.otherMenu.item1',
                icon: 's_activity',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'otherMenu.item2',
                path: '/gallery',
                title: 'Event Gallery',
                translateKey: 'nav.otherMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            },
            {
                key: 'otherMenu.item3',
                path: '/leave-reqs',
                title: 'Leave Applications',
                translateKey: 'nav.otherMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'reportMenu',
        path: '',
        title: 'Reports',
        translateKey: 'nav.reports',
        icon: 'reports',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'reportMenu.item1',
                path: '/',
                title: 'Class-wise fees',
                translateKey: 'nav.reportMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'class-wise-fees'
            },
            {
                key: 'reportMenu.item2',
                path: '/',
                title: 'Daily fee collection',
                translateKey: 'nav.reportMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'daily-fee-collection'
            },
            {
                key: 'reportMenu.item3',
                path: '/',
                title: 'Fee collection chart',
                translateKey: 'nav.reportMenu.item3',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'fee-collection-chart'
            },
            {
                key: 'reportMenu.item4',
                path: '/',
                title: 'Student marks summary',
                translateKey: 'nav.reportMenu.item4',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'no',
                id: 'studnet-marks-summary'
            },
            // {
            //     key: 'reportMenu.item5',
            //     path: '/',
            //     title: 'Class test report',
            //     translateKey: 'nav.reportMenu.item5',
            //     icon: '',
            //     type: NAV_ITEM_TYPE_ITEM,
            //     authority: [],
            //     subMenu: [],
            //     link_type: 'report',
            //     filter_modal: 'yes',
            //     id: 'class-test-report'
            // },
            // {
            //     key: 'reportMenu.item6',
            //     path: '/',
            //     title: 'Exam report',
            //     translateKey: 'nav.reportMenu.item6',
            //     icon: '',
            //     type: NAV_ITEM_TYPE_ITEM,
            //     authority: [],
            //     subMenu: [],
            //     link_type: 'report',
            //     filter_modal: 'yes',
            //     id: 'exam-marks-report'
            // },
            {
                key: 'reportMenu.item7',
                path: '/',
                title: 'Class wise full exam',
                translateKey: 'nav.reportMenu.item7',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'class-wise-full-exam-report'
            },
            {
                key: 'reportMenu.item8',
                path: '/',
                title: 'Class wise test',
                translateKey: 'nav.reportMenu.item8',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'class-wise-test-report'
            },
            {
                key: 'reportMenu.item9',
                path: '/',
                title: 'Fee defaulters',
                translateKey: 'nav.reportMenu.item9',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'fee-defaulters-report'
            },
            {
                key: 'reportMenu.item10',
                path: '/',
                title: 'Fee transaction reciept',
                translateKey: 'nav.reportMenu.item10',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'fee-transaction-rct'
            },
            {
                key: 'reportMenu.item11',
                path: '/',
                title: 'St transport report',
                translateKey: 'nav.reportMenu.item11',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'st-transport-report'
            },
            {
                key: 'reportMenu.item12',
                path: '/',
                title: 'St subject report',
                translateKey: 'nav.reportMenu.item12',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'st-subject-report'
            }
            ,
            {
                key: 'reportMenu.item13',
                path: '/st-FeeExemptionStudentList-report',
                title: 'FeeExemptionStudentList',
                translateKey: '',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                link_type: 'report',
                filter_modal: 'yes',
                id: 'st-subject-report'
            }
        ]
    }
];

export const admin_navigationConfig = [
    // {
    //     key: 'dashboard',
    //     path: '/home',
    //     title: 'Dashboard',
    //     translateKey: 'nav.dashboard',
    //     icon: 'home',
    //     type: NAV_ITEM_TYPE_ITEM,
    //     authority: [],
    //     subMenu: []
    // },
    {
        key: 'schoolMenu',
        path: '',
        title: 'School menu',
        translateKey: 'nav.schools',
        icon: 'schools',
        type: NAV_ITEM_TYPE_COLLAPSE,
        authority: [],
        subMenu: [
            {
                key: 'schoolMenu.item1',
                path: '/school-registration',
                title: 'New',
                translateKey: 'nav.schoolMenu.item1',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
                // link_type:'report'
            },
            {
                key: 'schoolMenu.item2',
                path: '/school-list',
                title: 'School List',
                translateKey: 'nav.schoolMenu.item2',
                icon: '',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: []
            }
        ]
    },
    {
        key: 'syllabus',
        path: '/syllabus',
        title: 'Syllabus',
        translateKey: 'nav.syllabus',
        icon: 'syllabus',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
    },
    {
        key: 'master_classes',
        path: '/master_classes',
        title: 'Master Classes',
        translateKey: 'nav.master_classes',
        icon: 'master_classes',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: []
    }
];

const navigationConfig = school_navigationConfig;
// const navigationConfig = admin_navigationConfig;

// export default navigationConfig
