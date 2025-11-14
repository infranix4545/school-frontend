import ApiService from "./ApiService";

export async function register_school(data) {
  return ApiService.fetchData({
    url: "/school-registration",
    method: "post",
    data,
  });
}

export async function update_school(data) {
  return ApiService.fetchData({
    url: "/update-school-data",
    method: "post",
    data,
  });
}
export async function get_all_fines_api(data) {
  return ApiService.fetchData({
    url: "/get-all-fines",
    method: "post",
    data,
  });
}
export async function get_school_master(data) {
  return ApiService.fetchData({
    url: "/get-m-schools",
    method: "post",
    data,
  });
}


export async function update_academic_details(data) {
  return ApiService.fetchData({
    url: "/update-academic-details",
    method: "post",
    data,
  });
}


export async function cancel_prospectus(data) {
  return ApiService.fetchData({
    url: "/cancel-prospectus",
    method: "post",
    data,
  });
}

export async function delete_event_media(data) {
  return ApiService.fetchData({
    url: "/delete-event-image",
    method: "post",
    data,
  });
}

export async function action_school(data) {
  return ApiService.fetchData({
    url: "/change-school-status",
    method: "post",
    data,
  });
}
export async function add_fee_settings(data) {
  return ApiService.fetchData({
    url: "/add-fee-settings",
    method: "post",
    data,
  });
}

export async function get_fee_settings(data) {
  return ApiService.fetchData({
    url: "/get-fee-settings",
    method: "post",
    data,
  });
}
export async function update_fee_header_prospectus(data) {
  return ApiService.fetchData({
    url: "/update-fee-header-prospectus",
    method: "post",
    data,
  });
}
export async function get_fee_header_prospectus(data) {
  return ApiService.fetchData({
    url: "/get-fee-header-prospectus",
    method: "post",
    data,
  });
}

export async function delete_school(data) {
  return ApiService.fetchData({
    url: "/delete-school",
    method: "post",
    data,
  });
}

export async function ledger_update_image(data) {
  return ApiService.fetchData({
    url: "/ledger-update-image",
    method: "post",
    data,
  });
}


export async function get_school_data(data) {
  return ApiService.fetchData({
    url: "/get-school-data",
    method: "post",
    data,
  });
}

export async function register_student(data) {
  return ApiService.fetchData({
    url: "/register-student",
    method: "post",
    data,
  });
}

export async function update_student(data) {
  return ApiService.fetchData({
    url: "/update-student",
    method: "post",
    data,
  });
}

export async function get_pos_cutomers(data) {
  return ApiService.fetchData({
    url: "/get-pos-customers",
    method: "post",
    data,
  });
}

export async function get_student_list(data) {
  return ApiService.fetchData({
    url: "/get-student-list",
    method: "post",
    data,
  });
}


export async function get_student_table_list(data) {
  return ApiService.fetchData({
    url: "/get-student-table-list",
    method: "post",
    data,
  });
}


export async function get_classes(data) {
  return ApiService.fetchData({
    url: "/get-classes",
    method: "post",
    data,
  });
}

export async function create_class(data) {
  return ApiService.fetchData({
    url: "/create-class",
    method: "post",
    data,
  });
}

export async function update_class(data) {
  return ApiService.fetchData({
    url: "/update-class",
    method: "post",
    data,
  });
}

export async function delete_class(data) {
  return ApiService.fetchData({
    url: "/delete-class",
    method: "post",
    data,
  });
}

export async function create_feeprofile(data) {
  return ApiService.fetchData({
    url: "/create-fee-profile",
    method: "post",
    data,
  });
}

export async function create_fee_header_api(data) {
  return ApiService.fetchData({
    url: "/create-fee-header",
    method: "post",
    data,
  });
}

export async function insert_fee_installments(data) {
  return ApiService.fetchData({
    url: "/insert-fee-installments",
    method: "post",
    data,
  });
}

export async function create_subject_api(data) {
  return ApiService.fetchData({
    url: "/create-subject",
    method: "post",
    data,
  });
}

export async function create_chapter_api(data) {
  return ApiService.fetchData({
    url: "/create-chapter",
    method: "post",
    data,
  });
}

export async function create_topics_api(data) {
  return ApiService.fetchData({
    url: "/create-topic",
    method: "post",
    data,
  });
}

export async function get_subjects_api(data) {
  return ApiService.fetchData({
    url: "/get-subjects",
    method: "post",
    data,
  });
}

export async function delete_subject_api(data) {
  return ApiService.fetchData({
    url: "/delete-subject",
    method: "post",
    data,
  });
}

export async function update_subject_api(data) {
  return ApiService.fetchData({
    url: "/update-subject",
    method: "post",
    data,
  });
}

export async function delete_chapter_api(data) {
  return ApiService.fetchData({
    url: "/delete-chapter",
    method: "post",
    data,
  });
}

export async function update_chapter_api(data) {
  return ApiService.fetchData({
    url: "/update-chapter",
    method: "post",
    data,
  });
}

export async function delete_topic_api(data) {
  return ApiService.fetchData({
    url: "/delete-topic",
    method: "post",
    data,
  });
}

export async function update_topic_api(data) {
  return ApiService.fetchData({
    url: "/update-topic",
    method: "post",
    data,
  });
}

export async function student_settings_api(data) {
  return ApiService.fetchData({
    url: "/student-settings",
    method: "post",
    data,
  });
}

export async function get_student_details_api(data) {
  return ApiService.fetchData({
    url: "/get-student-details",
    method: "post",
    data,
  });
}

export async function create_pickups_api(data) {
  return ApiService.fetchData({
    url: "/create-pickups",
    method: "post",
    data,
  });
}

export async function get_pickups_api(data) {
  return ApiService.fetchData({
    url: "/get-pickups",
    method: "post",
    data,
  });
}

export async function create_transports_api(data) {
  return ApiService.fetchData({
    url: "/create-transports",
    method: "post",
    data,
  });
}

export async function get_transports_api(data) {
  return ApiService.fetchData({
    url: "/get-transports",
    method: "post",
    data,
  });
}

export async function create_routes_api(data) {
  return ApiService.fetchData({
    url: "/create-routes",
    method: "post",
    data,
  });
}

export async function get_routes_api(data) {
  return ApiService.fetchData({
    url: "/get-routes",
    method: "post",
    data,
  });
}
export async function get_studentselected_data(data) {
  return ApiService.fetchData({
    url: "/get-studentselected-data",
    method: "post",
    data,
  });
}

export async function get_student_docs_api(data) {
  return ApiService.fetchData({
    url: "/get-student-docs",
    method: "post",
    data,
  });
}

export async function delete_students(data) {
  return ApiService.fetchData({
    url: "/delete-students",
    method: "post",
    data,
  });
}

export async function get_desgination_data(data) {
  return ApiService.fetchData({
    url: "/get-designation-data",
    method: "post",
    data,
  });
}

export async function reset_student_pass(data) {
  return ApiService.fetchData({
    url: "/student-reset-password",
    method: "post",
    data,
  });
}

export async function get_fee_headers_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-header",
    method: "post",
    data,
  });
}

export async function get_fee_profile_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-profile",
    method: "post",
    data,
  });
}

export async function update_fee_profile_api(data) {
  return ApiService.fetchData({
    url: "/update-fee-profile",
    method: "post",
    data,
  });
}

export async function delete_fee_profile_api(data) {
  return ApiService.fetchData({
    url: "/delete-fee-profile",
    method: "post",
    data,
  });
}

export async function get_fee_installments_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-installments",
    method: "post",
    data,
  });
}

export async function update_fee_installments_api(data) {
  return ApiService.fetchData({
    url: "/update-fee-installments",
    method: "post",
    data,
  });
}

export async function get_fee_installments_count_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-installments-count",
    method: "post",
    data,
  });
}

export async function delete_fee_installments_api(data) {
  return ApiService.fetchData({
    url: "/delete-fee-installments",
    method: "post",
    data,
  });
}

export async function update_fee_header_api(data) {
  return ApiService.fetchData({
    url: "/update-fee-header",
    method: "post",
    data,
  });
}

export async function get_login_history_api(data) {
  return ApiService.fetchData({
    url: "/get-login-history",
    method: "post",
    data,
  });
}


export async function delete_fee_header_api(data) {
  return ApiService.fetchData({
    url: "/delete-fee-header",
    method: "post",
    data,
  });
}

export async function get_student_fee_profile_api(data) {
  return ApiService.fetchData({
    url: "/get-student-fee-profile",
    method: "post",
    data,
  });
}

export async function get_student_fee_details_api(data) {
  return ApiService.fetchData({
    url: "/get-student-fee-details",
    method: "post",
    data,
  });
}


export async function get_student_fee_bill_api(data) {
  return ApiService.fetchData({
    url: "/get-class-student-fee-details",
    method: "post",
    data,
  });
}
export async function delete_mng_msg_api(data) {
  return ApiService.fetchData({
    url: "/delete-management-message",
    method: "post",
    data,
    withCredentials: true,
  });
}

export async function create_transaction_api(data) {
  return ApiService.fetchData({
    url: "/create-transaction",
    method: "post",
    data,
  });
}
export async function cancel_latest_transaction_api(data) {
  return ApiService.fetchData({
    url: "/cancel-latest-transaction",
    method: "post",
    data,
  });
}
export async function apisendPassword(data) {
  return ApiService.fetchData({
    url: "/send-admin-password",
    method: "post",
    data,
  });
}


export async function insert_school_contacts(data) {
  return ApiService.fetchData({
    url: "/insert-school-contacts",
    method: "post",
    data,
  });
}
export async function update_facilitiesstatus_api(data) {
  return ApiService.fetchData({
    url: "/update-facilites-status",
    method: "post",
    data,
  });
}
export async function update_socialstatus_api(data) {
  return ApiService.fetchData({
    url: "/update-sociallink-status",
    method: "post",
    data,
  });
}
export async function update_academicstatus_api(data) {
  return ApiService.fetchData({
    url: "/update-academic-status",
    method: "post",
    data,
  });
}
export async function update_newsstatus_api(data) {
  return ApiService.fetchData({
    url: "/update-news-status",
    method: "post",
    data,
  });
}

export async function latest_transaction_rct(data) {
  return ApiService.fetchData({
    url: "/fee-collection-stundet",
    method: "post",
    data,
  });
}

export async function get_extra_fee_api(data) {
  return ApiService.fetchData({
    url: "/get-extra-fee",
    method: "post",
    data,
  });
}

export async function get_st_tranport_data(data) {
  return ApiService.fetchData({
    url: "/get-st-transport-data",
    method: "post",
    data,
  });
}

export async function get_st_pickups_api(data) {
  return ApiService.fetchData({
    url: "/get-st-pickups",
    method: "post",
    data,
  });
}

export async function get_st_vehicles_api(data) {
  return ApiService.fetchData({
    url: "/get-st-transports",
    method: "post",
    data,
  });
}

export async function create_st_transport_api(data) {
  return ApiService.fetchData({
    url: "/create-student-transport",
    method: "post",
    data,
  });
}

export async function get_st_transport_details_api(data) {
  return ApiService.fetchData({
    url: "/get-student-transport-details",
    method: "post",
    data,
  });
}

export async function get_student_subjects_api(data) {
  return ApiService.fetchData({
    url: "/get-student-subjects",
    method: "post",
    data,
  });
}

export async function create_st_paid_subjects(data) {
  return ApiService.fetchData({
    url: "/create-st-paid-subjects",
    method: "post",
    data,
  });
}

export async function remove_st_paid_subjects(data) {
  return ApiService.fetchData({
    url: "/remove-st-paid-subjects",
    method: "post",
    data,
  });
}

export async function get_student_report_card(data) {
  return ApiService.fetchData({
    url: "/get-student-report-card",
    method: "post",
    data,
  });
}



export async function get_st_paid_subjects(data) {
  return ApiService.fetchData({
    url: "/get-st-paid-subjects",
    method: "post",
    data,
  });
}

export async function get_paid_exemptions_api(data) {
  return ApiService.fetchData({
    url: "/get-st-paid-exemptions",
    method: "post",
    data,
  });
}

export async function insert_st_exemptions_api(data) {
  return ApiService.fetchData({
    url: "/insert-st-fee-exemptions",
    method: "post",
    data,
  });
}
export async function update_exemption_status(data) {
  return ApiService.fetchData({
    url: "/update-exemption-status",
    method: "post",
    data,
  });
}
export async function delete_exemption_option(data) {
  return ApiService.fetchData({
    url: "/delete-exemptoption",
    method: "post",
    data,
  });
}

export async function delete_st_exemptions_api(data) {
  return ApiService.fetchData({
    url: "/delete-st-fee-exemptions",
    method: "post",
    data,
  });
}
export async function get_exemptions_option(data) {
  return ApiService.fetchData({
    url: "/get-exemptoption",
    method: "post",
    data,
  });
}
export async function add_exemptions_option(data) {
  return ApiService.fetchData({
    url: "/add-exemptoption",
    method: "post",
    data,
  });
}

export async function upd_st_transport_api(data) {
  return ApiService.fetchData({
    url: "/update-st-transport",
    method: "post",
    data,
  });
}

export async function delete_st_transport_api(data) {
  return ApiService.fetchData({
    url: "/delete-st-transport",
    method: "post",
    data,
  });
}

export async function get_count_installment_no_api(data) {
  return ApiService.fetchData({
    url: "/get-count-installment-no",
    method: "post",
    data,
  });
}

export async function get_student_fee_history_api(data) {
  return ApiService.fetchData({
    url: "/get-student-fee_history",
    method: "post",
    data,
  });
}

export async function get_student_profile_api(data) {
  return ApiService.fetchData({
    url: "/get-student-profile",
    method: "post",
    data,
  });
}

export async function add_fine_api(data) {
  return ApiService.fetchData({
    url: "/add-fine",
    method: "post",
    data,
  });
}

export async function update_fine_api(data) {
  return ApiService.fetchData({
    url: "/update-fine",
    method: "post",
    data,
  });
}

export async function get_fee_structure_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-structure",
    method: "post",
    data,
  });
}

export async function add_late_fee_fine_api(data) {
  return ApiService.fetchData({
    url: "/add-late-fine",
    method: "post",
    data,
  });
}

export async function update_late_fee_fine_api(data) {
  return ApiService.fetchData({
    url: "/update-late-fine",
    method: "post",
    data,
  });
}
export async function get_late_fee_fine_api(data) {
  return ApiService.fetchData({
    url: "/get-late-fine",
    method: "post",
    data,
  });
}
export async function add_other_fine_api(data) {
  return ApiService.fetchData({
    url: "/add-other-fine",
    method: "post",
    data,
  });
}
export async function update_other_fine_api(data) {
  return ApiService.fetchData({
    url: "/update-other-fine",
    method: "post",
    data,
  });
}
export async function get_other_fine_api(data) {
  return ApiService.fetchData({
    url: "/get-other-fine",
    method: "post",
    data,
  });
}

export async function get_st_exemptions_api(data) {
  return ApiService.fetchData({
    url: "/get-st-exemptions",
    method: "post",
    data,
  });
}

export async function save_fee_profile_api(data) {
  return ApiService.fetchData({
    url: "/save-fee-profile",
    method: "post",
    data,
  });
}

export async function get_first_installment_month_api(data) {
  return ApiService.fetchData({
    url: "/get-first-installment-month",
    method: "post",
    data,
  });
}

export async function add_new_session_api(data) {
  return ApiService.fetchData({
    url: "/add-new-session",
    method: "post",
    data,
  });
}
export async function add_pay_head_api(data) {
  return ApiService.fetchData({
    url: "/add-payhead",
    method: "post",
    data,
  });
}
export async function edit_pay_head_api(data) {
  return ApiService.fetchData({
    url: "/edit-payhead",
    method: "post",
    data,
  });
}
export async function delete_pay_head_api(data) {
  return ApiService.fetchData({
    url: "/delete-payhead",
    method: "post",
    data,
  });
}



export async function ledger_create_api(data) {
  return ApiService.fetchData({
    url: "/ledger-create",
    method: "post",
    data,
  });
}


export async function profit_loss_api(data) {
  return ApiService.fetchData({
    url: "/profit-loss-data",
    method: "post",
    data,
  });
}

export async function delete_ledger_api(data) {
  return ApiService.fetchData({
    url: "/delete-ledger-entry",
    method: "post",
    data,
  });
}

export async function get_all_ledger_api(data) {
  return ApiService.fetchData({
    url: "/get-all-ledger",
    method: "post",
    data,
  });
}


export async function get_all_pay_head_api(data) {
  return ApiService.fetchData({
    url: "/get-all-payhead",
    method: "post",
    data,
  });
}


export async function staff_search_api(data) {
  return ApiService.fetchData({
    url: "/staff-search",
    method: "post",
    data,
  });
}
export async function get_menus_api(data) {
  return ApiService.fetchData({
    url: "/get-menus",
    method: "post",
    data,
  });
}
export async function get_system_roles_api(data) {
  return ApiService.fetchData({
    url: "/get-system-roles",
    method: "post",
    data,
  });
}

export async function create_system_role_menu_api(data) {
  return ApiService.fetchData({
    url: "/create-system-role",
    method: "post",
    data,
  });
}
export async function get_system_role_menu_api(data) {
  return ApiService.fetchData({
    url: "/get-system-user-menu",
    method: "post",
    data,
  });
}
export async function update_prospectus_admission_api(data) {
  return ApiService.fetchData({
    url: "/update-prospectus-admission",
    method: "post",
    data,
  });
}


export async function insert_prospectus_follow_up_api(data) {
  return ApiService.fetchData({
    url: "/insert-prospectus-follow-up",
    method: "post",
    data,
  });
}

export async function get_prospectus_follow_up_api(data) {
  return ApiService.fetchData({
    url: "/get-prospectus-follow-up",
    method: "post",
    data,
  });
}


export async function create_user_role_menu_api(data) {
  return ApiService.fetchData({
    url: "/create-user-role",
    method: "post",
    data,
  });
}

export async function get_staff_list_roles(data) {
  return ApiService.fetchData({
    url: "/get-staff-list-roles",
    method: "post",
    data,
  });
}
export async function delete_assigned_users_api(data) {
  return ApiService.fetchData({
    url: "/delete-assigned-users",
    method: "post",
    data,
  });
}


export async function get_user_role_api(data) {
  return ApiService.fetchData({
    url: "/get-user-role",
    method: "post",
    data,
  });
}
export async function get_assigned_user_role_api(data) {
  return ApiService.fetchData({
    url: "/get-assigned-users",
    method: "post",
    data,
  });
}


export async function copy_fee_data_api(data) {
  return ApiService.fetchData({
    url: "/copy-fee-data",
    method: "post",
    data,
  });
}


export async function get_all_subjects(data) {
  return ApiService.fetchData({
    url: "/get-all-subjects",
    method: "post",
    data,
  });
}
export async function add_new_master_subjects(data) {
  return ApiService.fetchData({
    url: "/add-new-subjects",
    method: "post",
    data,
  });
}
export async function get_all_master_subjects(data) {
  return ApiService.fetchData({
    url: "/get-all-master-subjects",
    method: "post",
    data,
  });
}
export async function edit_master_subjects(data) {
  return ApiService.fetchData({
    url: "/edit-subjects",
    method: "post",
    data,
  });
}
export async function add_master_subjects(data) {
  return ApiService.fetchData({
    url: "/add-new-subjects",
    method: "post",
    data,
  });
}
export async function delete_master_subjects(data) {
  return ApiService.fetchData({
    url: "/delete-subjects",
    method: "post",
    data,
  });
}



export async function get_promotion_list_api(data) {
  return ApiService.fetchData({
    url: "/get-promotion-list",
    method: "post",
    data,
  });
}

export async function get_demotion_list_api(data) {
  return ApiService.fetchData({
    url: "/get-demotion-list",
    method: "post",
    data,
  });
}

export async function promote_student_api(data) {
  return ApiService.fetchData({
    url: "/promote-student",
    method: "post",
    data,
  });
}
export async function add_system_role_type_api(data) {
  return ApiService.fetchData({
    url: "/add-system-role-type",
    method: "post",
    data,
  });
}

export async function demote_student_api(data) {
  return ApiService.fetchData({
    url: "/demote-student",
    method: "post",
    data,
  });
}

export async function create_event_gallery_api(data) {
  return ApiService.fetchData({
    url: "/create-event-gallery",
    method: "post",
    data,
  });
}

export async function create_assignments_api(data) {
  return ApiService.fetchData({
    url: "/create-assignments",
    method: "post",
    data,
  });
}

export async function upload_assignment_documents_api(data) {
  return ApiService.fetchData({
    url: "/upload-assignment-documents",
    method: "post",
    data,
  });
}

export async function get_assigments_api(data) {
  return ApiService.fetchData({
    url: "/get-assigments",
    method: "post",
    data,
  });
}

export async function update_assigments_api(data) {
  return ApiService.fetchData({
    url: "/update-assignments",
    method: "post",
    data,
  });
}

export async function delete_assignments_api(data) {
  return ApiService.fetchData({
    url: "/delete-assignments",
    method: "post",
    data,
  });
}

export async function get_event_gallery_api(data) {
  return ApiService.fetchData({
    url: "/get-event-gallery",
    method: "post",
    data,
  });
}

export async function update_event_gallery_api(data) {
  return ApiService.fetchData({
    url: "/update-event-gallery",
    method: "post",
    data,
  });
}
export async function update_facility_media_api(data) {
  return ApiService.fetchData({
    url: "/update-facility-media",
    method: "post",
    data,
  });
}
export async function add_designation_api(data) {
  return ApiService.fetchData({
    url: "/add-designation",
    method: "post",
    data,
  });
}
export async function update_designation_api(data) {
  return ApiService.fetchData({
    url: "/update-designation",
    method: "post",
    data,
  });
}

export async function delete_event_gallery_api(data) {
  return ApiService.fetchData({
    url: "/delete-event-gallery",
    method: "post",
    data,
  });
}
export async function update_gallery_event_status(data) {
  return ApiService.fetchData({
    url: "/update-event-status",
    method: "post",
    data,
  });
}

export async function update_school_activity_api(data) {
  return ApiService.fetchData({
    url: "/update-school-activity",
    method: "post",
    data,
  });
}

export async function create_school_activity_api(data) {
  return ApiService.fetchData({
    url: "/create-school-activity",
    method: "post",
    data,
  });
}
export async function create_master_school_activity_api(data) {
  return ApiService.fetchData({
    url: "/create-master-school-activity",
    method: "post",
    data,
  });
}

export async function get_master_school_activity_api(data) {
  return ApiService.fetchData({
    url: "/get-master-school-activity",
    method: "post",
    data,
  });
}
export async function get_school_activity_api(data) {
  return ApiService.fetchData({
    url: "/get-school-activity",
    method: "post",
    data,
  });
}

export async function delete_school_activity_api(data) {
  return ApiService.fetchData({
    url: "/delete-school-activity",
    method: "post",
    data,
  });
}

export async function staff_registration_api(data) {
  return ApiService.fetchData({
    url: "/staff-registration",
    method: "post",
    data,
  });
}

export async function staff_contacts_api(data) {
  return ApiService.fetchData({
    url: "/staff-contacts-update",
    method: "post",
    data,
  });
}

export async function staff_info_update_api(data) {
  return ApiService.fetchData({
    url: "/staff-info-update",
    method: "post",
    data,
  });
}

export async function staff_documents_api(data) {
  return ApiService.fetchData({
    url: "/staff_documents",
    method: "post",
    data,
  });
}

export async function get_staff_list_api(data) {
  return ApiService.fetchData({
    url: "/get-staff-list",
    method: "post",
    data,
  });
}

export async function get_staff_documents_api(data) {
  return ApiService.fetchData({
    url: "/get-staff-documents",
    method: "post",
    data,
  });
}

export async function delete_staff_api(data) {
  return ApiService.fetchData({
    url: "/delete-staff",
    method: "post",
    data,
  });
}

export async function get_leave_reqs_api(data) {
  return ApiService.fetchData({
    url: "/get-leave-reqs",
    method: "post",
    data,
  });
}

export async function get_visitors_list_api(data) {
  return ApiService.fetchData({
    url: "/get-visitors",
    method: "post",
    data,
  });
}
export async function create_payment_api(data) {
  return ApiService.fetchData({
    url: "/create-payment",
    method: "post",
    data,
  });
}
export async function get_class_student_fee_profile(data) {
  return ApiService.fetchData({
    url: "/get-class-student-fee-profile",
    method: "post",
    data,
  });
}


export async function leave_action_api(data) {
  return ApiService.fetchData({
    url: "/leave-action",
    method: "post",
    data,
  });
}

export async function get_bus_report_api(data) {
  return ApiService.fetchData({
    url: "/get-bus-report-data",
    method: "post",
    data,
  });
}



export async function create_m_boards_api(data) {
  return ApiService.fetchData({
    url: "/create-m-boards",
    method: "post",
    data,
  });
}

export async function delete_m_boards_api(data) {
  return ApiService.fetchData({
    url: "/delete-m-boards",
    method: "post",
    data,
  });
}
export async function update_m_boards_api(data) {
  return ApiService.fetchData({
    url: "/update-m-boards",
    method: "post",
    data,
  });
}
export async function get_m_boards_api(data) {
  return ApiService.fetchData({
    url: "/get-m-boards",
    method: "post",
    data,
  });
}
export async function get_desgination_prefix_api(data) {
  return ApiService.fetchData({
    url: "/get-designation-prefix",
    method: "post",
    data,
  });
}
export async function create_m_classes_api(data) {
  return ApiService.fetchData({
    url: "/create-m-classes",
    method: "post",
    data,
  });
}
export async function delete_m_classes_api(data) {
  return ApiService.fetchData({
    url: "/delete-m-classes",
    method: "post",
    data,
  });
}
export async function update_m_classes_api(data) {
  return ApiService.fetchData({
    url: "/update-m-classes",
    method: "post",
    data,
  });
}
export async function get_m_classes_api(data) {
  return ApiService.fetchData({
    url: "/get-m-classes",
    method: "post",
    data,
  });
}

export async function create_m_subjects_api(data) {
  return ApiService.fetchData({
    url: "/create-m-subjects",
    method: "post",
    data,
  });
}

export async function get_m_subjects_api(data) {
  return ApiService.fetchData({
    url: "/get-m-subjects",
    method: "post",
    data,
  });
}

export async function update_m_subjects_api(data) {
  return ApiService.fetchData({
    url: "/update-m-subjects",
    method: "post",
    data,
  });
}

export async function delete_m_subjects_api(data) {
  return ApiService.fetchData({
    url: "/delete-m-subjects",
    method: "post",
    data,
  });
}

export async function create_m_chapters_api(data) {
  return ApiService.fetchData({
    url: "/create-m-chapters",
    method: "post",
    data,
  });
}

export async function get_m_chapters_api(data) {
  return ApiService.fetchData({
    url: "/get-m-chapters",
    method: "post",
    data,
  });
}

export async function update_m_chapters_api(data) {
  return ApiService.fetchData({
    url: "/update-m-chapters",
    method: "post",
    data,
  });
}

export async function delete_m_chapters_api(data) {
  return ApiService.fetchData({
    url: "/delete-m-chapters",
    method: "post",
    data,
  });
}

export async function create_m_topics_api(data) {
  return ApiService.fetchData({
    url: "/create-m-topics",
    method: "post",
    data,
  });
}

export async function get_m_topics_api(data) {
  return ApiService.fetchData({
    url: "/get-m-topics",
    method: "post",
    data,
  });
}

export async function update_m_topics_api(data) {
  return ApiService.fetchData({
    url: "/update-m-topics",
    method: "post",
    data,
  });
}

export async function delete_m_topics_api(data) {
  return ApiService.fetchData({
    url: "/delete-m-topics",
    method: "post",
    data,
  });
}


export async function get_class_subjects_table_api(data) {
  return ApiService.fetchData({
    url: "/get-class-subjects-table",
    method: "post",
    data,
  });
}

export async function get_classwise_attendence_api(data) {
  return ApiService.fetchData({
    url: "/get-classwise-attendence",
    method: "post",
    data,
  });
}
export async function get_student_wise_attendence_api(data) {
  return ApiService.fetchData({
    url: "/get-studentwise-attendence",
    method: "post",
    data,
  });
}
export async function get_monthly_class_wise_attendence_api(data) {
  return ApiService.fetchData({
    url: "/get-monthly-class-attendance",
    method: "post",
    data,
  });
}


export async function upload_st_marks(data) {
  return ApiService.fetchData({
    url: "/upload-st-marks",
    method: "post",
    data,
  });
}



export async function create_exam_api(data) {
  return ApiService.fetchData({
    url: "/create-exam",
    method: "post",
    data,
  });
}

export async function get_exam_api(data) {
  return ApiService.fetchData({
    url: "/get-exam",
    method: "post",
    data,
  });
}
export async function delete_MexamById_api(data) {
  return ApiService.fetchData({
    url: "/delete-exam-ById",
    method: "post",
    data,
  });
}

export async function update_exam_api(data) {
  return ApiService.fetchData({
    url: "/update-exam",
    method: "post",
    data,
  });
}

export async function delete_exam_api(data) {
  return ApiService.fetchData({
    url: "/delete-exam",
    method: "post",
    data,
  });
}

export async function save_all_m_classes_api(data) {
  return ApiService.fetchData({
    url: "/save-all-m-classes",
    method: "post",
    data,
  });
}

export async function get_school_schedule_api(data) {
  return ApiService.fetchData({
    url: "/get-school-schedule",
    method: "post",
    data,
  });
}

export async function create_time_table_api(data) {
  return ApiService.fetchData({
    url: "/create-time-table",
    method: "post",
    data,
  });
}

export async function update_time_table_api(data) {
  return ApiService.fetchData({
    url: "/update-time-table",
    method: "post",
    data,
  });
}

export async function get_time_table_api(data) {
  return ApiService.fetchData({
    url: "/get-time-table",
    method: "post",
    data,
  });
}

export async function delete_time_table_api(data) {
  return ApiService.fetchData({
    url: "/delete-time-table",
    method: "post",
    data,
  });
}

export async function create_teacher_subject_api(data) {
  return ApiService.fetchData({
    url: "/create-teacher-subject",
    method: "post",
    data,
  });
}

export async function update_teacher_subject_api(data) {
  return ApiService.fetchData({
    url: "/update-teacher-subject",
    method: "post",
    data,
  });
}

export async function get_teacher_subject_api(data) {
  return ApiService.fetchData({
    url: "/get-teacher-subject",
    method: "post",
    data,
  });
}

export async function delete_teacher_subject_api(data) {
  return ApiService.fetchData({
    url: "/delete-teacher-subject",
    method: "post",
    data,
  });
}

export async function submit_teacher_subject_values_api(data) {
  return ApiService.fetchData({
    url: "/submit-teacher-subject-values",
    method: "post",
    data,
  });
}

export async function submit_exam_values_api(data) {
  return ApiService.fetchData({
    url: "/submit-exam-values",
    method: "post",
    data,
  });
}
export async function update_exam_status_api(data) {
  return ApiService.fetchData({
    url: "/update-exam-status",
    method: "post",
    data,
  });
}

export async function get_exam_schedule_api(data) {
  return ApiService.fetchData({
    url: "/get-exam-schedule",
    method: "post",
    data,
  });
}

export async function submit_exam_schedule_api(data) {
  return ApiService.fetchData({
    url: "/submit-exam-schedule-values",
    method: "post",
    data,
  });
}

export async function get_st_marks_api(data) {
  return ApiService.fetchData({
    url: "/get-st-marks",
    method: "post",
    data,
  });
}

export async function submit_st_marks_api(data) {
  return ApiService.fetchData({
    url: "/submit-st-marks",
    method: "post",
    data,
  });
}

export async function get_exams_and_schedule_api(data) {
  return ApiService.fetchData({
    url: "/get-exams-and-schedule",
    method: "post",
    data,
  });
}

export async function get_exams_subjects_api(data) {
  return ApiService.fetchData({
    url: "/get-exams-subjects",
    method: "post",
    data,
  });
}

export async function import_subject_from_board_api(data) {
  return ApiService.fetchData({
    url: "/import-subject-from-board",
    method: "post",
    data,
  });
}

export async function import_classes_from_board_api(data) {
  return ApiService.fetchData({
    url: "/import-classes-from-board",
    method: "post",
    data,
  });
}

export async function staff_bank_details_api(data) {
  return ApiService.fetchData({
    url: "/staff-bank-details",
    method: "post",
    data,
  });
}

export async function get_drivers_and_conductors_api(data) {
  return ApiService.fetchData({
    url: "/get-drivers-and-conductors",
    method: "post",
    data,
  });
}

export async function update_pickups_api(data) {
  return ApiService.fetchData({
    url: "/update-pickups",
    method: "post",
    data,
  });
}

export async function delete_pickups_api(data) {
  return ApiService.fetchData({
    url: "/delete-pickups",
    method: "post",
    data,
  });
}

export async function update_transports_api(data) {
  return ApiService.fetchData({
    url: "/update-transports",
    method: "post",
    data,
  });
}

export async function delete_transports_api(data) {
  return ApiService.fetchData({
    url: "/delete-transports",
    method: "post",
    data,
  });
}

export async function update_routes_api(data) {
  return ApiService.fetchData({
    url: "/update-routes",
    method: "post",
    data,
  });
}

export async function delete_routes_api(data) {
  return ApiService.fetchData({
    url: "/delete-routes",
    method: "post",
    data,
  });
}

export async function get_school_contacts_api(data) {
  return ApiService.fetchData({
    url: "/get-school-contacts",
    method: "post",
    data,
  });
}

export async function update_school_schedule_api(data) {
  return ApiService.fetchData({
    url: "/update-school-schedule",
    method: "post",
    data,
  });
}

export async function get_school_json_api(db_name) {
  return ApiService.fetchData({
    url: "/files/Schools/" + db_name + "/" + db_name + ".json",
    method: "get",
  });
}

export async function get_school_db_api(data) {
  return ApiService.fetchData({
    url: "/get-school-details",
    method: "post",
    data,
  });
}
export async function get_m_school_desg_api() {
  return ApiService.fetchData({
    url: "/get-m-designation",
    method: "post",
  });
}
export async function insert_school_prefix(data) {
  return ApiService.fetchData({
    url: "/insert-school-prefix",
    method: "post",
    data,
  });
}
export async function get_school_prefix(data) {
  return ApiService.fetchData({
    url: "/get-school-prefix",
    method: "post",
    data,
  });
}
export async function get_class_students_api(data) {
  return ApiService.fetchData({
    url: "/get-class-students",
    method: "post",
    data,
  });
}

export async function submit_attendance_values_api(data) {
  return ApiService.fetchData({
    url: "/submit-attendance-values",
    method: "post",
    data,
  });
}

export async function create_notification_template_api(data) {
  return ApiService.fetchData({
    url: "/create-notification-template",
    method: "post",
    data,
  });
}

export async function update_notification_template_api(data) {
  return ApiService.fetchData({
    url: "/update-notification-template",
    method: "post",
    data,
  });
}

export async function get_notification_template_api(data) {
  return ApiService.fetchData({
    url: "/get-notification-template",
    method: "post",
    data,
  });
}

export async function delete_notification_template_api(data) {
  return ApiService.fetchData({
    url: "/delete-notification-template",
    method: "post",
    data,
  });
}

export async function get_st_list_api(data) {
  return ApiService.fetchData({
    url: "/get-st-list",
    method: "post",
    data,
  });
}

export async function send_admin_notifications_api(data) {
  return ApiService.fetchData({
    url: "/send-admin-notifications",
    method: "post",
    data,
  });
}

export async function get_staff_options_api(data) {
  return ApiService.fetchData({
    url: "/get-staff-options",
    method: "post",
    data,
  });
}

export async function get_sent_notifications_api(data) {
  return ApiService.fetchData({
    url: "/get-sent-notifications",
    method: "post",
    data,
  });
}

export async function get_subject_teacher_api(data) {
  return ApiService.fetchData({
    url: "/get-subject-teacher",
    method: "post",
    data,
  });
}

export async function get_class_wise_fees_api(data) {
  return ApiService.fetchData({
    url: "/get-class-wise-fees",
    method: "post",
    data,
  });
}

export async function get_daily_fee_collection_api(data) {
  return ApiService.fetchData({
    url: "/daily-fee-collection",
    method: "post",
    data,
  });
}

export async function get_balance_fee_api(data) {
  return ApiService.fetchData({
    url: "/get-balance-fee",
    method: "post",
    data,
  });
}
export async function get_feeExemption_StudentList(data) {
  return ApiService.fetchData({
    url: "/get-feeExemption-StudentList",
    method: "post",
    data,
  });
}
export async function get_TransportOp_StudentList(data) {
  return ApiService.fetchData({
    url: "/get-TransportOp-StudentList",
    method: "post",
    data,
  });
}
export async function get_RebateReport(data) {
  return ApiService.fetchData({
    url: "/get-RebateReport",
    method: "post",
    data,
  });
}
export async function get_TransportFeeCollectionReport(data) {
  return ApiService.fetchData({
    url: "/get-TransportFeeCollectionReport",
    method: "post",
    data,
  });
}
export async function get_FeeCancellationReport(data) {
  return ApiService.fetchData({
    url: "/get-cancel-transaction",
    method: "post",
    data,
  });
}
export async function get_ExemptionReportList(data) {
  return ApiService.fetchData({
    url: "/get-ExemptionReportList",
    method: "post",
    data,
  });
}
export async function get_feeBalanceReport(data) {
  return ApiService.fetchData({
    url: "/get-FeeBalanceReoprt",
    method: "post",
    data,
  });
}

export async function get_fee_collection_chart_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-chart-report",
    method: "post",
    data,
  });
}

export async function get_st_marks_report_api(data) {
  return ApiService.fetchData({
    url: "/get-st-marks-report",
    method: "post",
    data,
  });
}

export async function get_st_class_test_report_api(data) {
  return ApiService.fetchData({
    url: "/get-st-class-test-report",
    method: "post",
    data,
  });
}

export async function get_subject_names_api(data) {
  return ApiService.fetchData({
    url: "/get-subject-names",
    method: "post",
    data,
  });
}

export async function get_exam_marks_report_api(data) {
  return ApiService.fetchData({
    url: "/get-exam-marks-report",
    method: "post",
    data,
  });
}

export async function get_class_exams_api(data) {
  return ApiService.fetchData({
    url: "/get-class-exams",
    method: "post",
    data,
  });
}

export async function add_event_participants_api(data) {
  return ApiService.fetchData({
    url: "/add-event-participants",
    method: "post",
    data,
  });
}
export async function remove_event_participants_api(data) {
  return ApiService.fetchData({
    url: "/remove-event-participants",
    method: "post",
    data,
  });
}
export async function get_event_details_api(data) {
  return ApiService.fetchData({
    url: "/get-event-details",
    method: "post",
    data,
  });
}

export async function upd_School_status_api(data) {
  return ApiService.fetchData({
    url: "/upd-school-status",
    method: "post",
    data,
  });
}

export async function create_event_gallery_data_api(data) {
  return ApiService.fetchData({
    url: "/create-event-gallery-data",
    method: "post",
    data,
  });
}

export async function reset_driver_password_api(data) {
  return ApiService.fetchData({
    url: "/reset-driver-password",
    method: "post",
    data,
  });
}

export async function get_class_count_api(data) {
  return ApiService.fetchData({
    url: "/get-class-count",
    method: "post",
    data,
  });
}

export async function import_school_students_api(data) {
  return ApiService.fetchData({
    url: "/import-school-students",
    method: "post",
    data,
  });
}

export async function get_school_installment_count_api(data) {
  return ApiService.fetchData({
    url: "/get-school-installment-count",
    method: "post",
    data,
  });
}
export async function update_staff_website_visibility(data) {
  return ApiService.fetchData({
    url: "/staff-website-visibility",
    method: "post",
    data,
  });
}


export async function create_houses_api(data) {
  return ApiService.fetchData({
    url: "/create-houses",
    method: "post",
    data,
  });
}

export async function update_houses_api(data) {
  return ApiService.fetchData({
    url: "/update-houses",
    method: "post",
    data,
  });
}

export async function delete_houses_api(data) {
  return ApiService.fetchData({
    url: "/delete-houses",
    method: "post",
    data,
  });
}

export async function get_houses_api(data) {
  return ApiService.fetchData({
    url: "/get-houses",
    method: "post",
    data,
  });
}

export async function get_student_table_details_api(data) {
  return ApiService.fetchData({
    url: "/get-student-table-details",
    method: "post",
    data,
  });
}

export async function get_st_school_form_data_api(data) {
  return ApiService.fetchData({
    url: "/get-st-school-form-data",
    method: "post",
    data,
  });
}

export async function get_staff_details_api(data) {
  return ApiService.fetchData({
    url: "/get-staff-details",
    method: "post",
    data,
  });
}

export async function get_staff_school_form_data_api(data) {
  return ApiService.fetchData({
    url: "/get-staff-school-form-data",
    method: "post",
    data,
  });
}
export async function get_desg_api(data) {
  return ApiService.fetchData({
    url: "/get-designation",
    method: "post",
    data,
  });
}

export async function update_assignment_docs_api(data) {
  return ApiService.fetchData({
    url: "/update-assignment-docs",
    method: "post",
    data,
  });
}

export async function get_recipt_details_api(data) {
  return ApiService.fetchData({
    url: "/get-recipt-details",
    method: "post",
    data,
  });
}

export async function get_multiple_classes_fee_profile_api(data) {
  return ApiService.fetchData({
    url: "/get-multiple-classes-fee-profile",
    method: "post",
    data,
  });
}

export async function create_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/create-prospectus",
    method: "post",
    data,
  });
}

export async function update_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/update-prospectus",
    method: "post",
    data,
  });
}

export async function get_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/get-prospectus",
    method: "post",
    data,
  });
}

export async function delete_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/delete-prospectus",
    method: "post",
    data,
  });
}

export async function get_prospectus_details_api(data) {
  return ApiService.fetchData({
    url: "/get-prospectus-details",
    method: "post",
    data,
  });
}

export async function get_class_header_names_api(data) {
  return ApiService.fetchData({
    url: "/get-class-header-names",
    method: "post",
    data,
  });
}
export async function get_alloted_exams_api(data) {
  return ApiService.fetchData({
    url: "/get-alloted-exams",
    method: "post",
    data,
  });
}

export async function insert_marks_weightage_api(data) {
  return ApiService.fetchData({
    url: "/insert-marks-weightage",
    method: "post",
    data,
  });
}

export async function update_marks_weightage_api(data) {
  return ApiService.fetchData({
    url: "/update-marks-weightage",
    method: "post",
    data,
  });
}

export async function get_marks_weightage_api(data) {
  return ApiService.fetchData({
    url: "/get-marks-weightage",
    method: "post",
    data,
  });
}

export async function delete_marks_weightage_api(data) {
  return ApiService.fetchData({
    url: "/delete-marks-weightage",
    method: "post",
    data,
  });
}

export async function class_wise_full_exam_report_api(data) {
  return ApiService.fetchData({
    url: "/class-wise-full-exam-report",
    method: "post",
    data,
  });
}

export async function class_wise_test_report_api(data) {
  return ApiService.fetchData({
    url: "/class-wise-test-report",
    method: "post",
    data,
  });
}

export async function get_fee_defaulters_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-defaulters",
    method: "post",
    data,
  });
}

export async function get_school_fee_transactions_api(data) {
  return ApiService.fetchData({
    url: "/get-school-fee-transactions",
    method: "post",
    data,
  });
}

export async function get_fee_installment_options_api(data) {
  return ApiService.fetchData({
    url: "/get-fee-installment-options",
    method: "post",
    data,
  });
}
export async function school_logut(data) {
  return ApiService.fetchData({
    url: "/school-logout",
    method: "post",
    data,
  });
}



export async function get_st_transport_report_api(data) {
  return ApiService.fetchData({
    url: "/get-st-transport-report",
    method: "post",
    data,
  });
}

export async function get_st_subject_report_api(data) {
  return ApiService.fetchData({
    url: "/get-st-subject-report",
    method: "post",
    data,
  });
}



export async function get_st_paid_subject_report_api(data) {
  return ApiService.fetchData({
    url: "/get-StudentSubjectPaidReport",
    method: "post",
    data,
  });
}


export async function get_Estimated_Collection_api(data) {
  return ApiService.fetchData({
    url: "/Estimated-Collection",
    method: "post",
    data,
  });
}


// http://192.168.29.46:5500/v1/Estimated-Collection

export async function save_school_json_api(data) {
  return ApiService.fetchData({
    url: "/save-school-json",
    method: "post",
    data,
  });
}

export async function upd_student_status_api(data) {
  return ApiService.fetchData({
    url: "/upd-student-status",
    method: "post",
    data,
  });
}

export async function get_st_annual_marks_api(data) {
  return ApiService.fetchData({
    url: "/get-st-annual-marks",
    method: "post",
    data,
  });
}

export async function create_m_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/create-m-prospectus",
    method: "post",
    data,
  });
}

export async function update_m_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/update-m-prospectus",
    method: "post",
    data,
  });
}

export async function delete_m_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/delete-m-prospectus",
    method: "post",
    data,
  });
}

export async function get_m_prospectus_api(data) {
  return ApiService.fetchData({
    url: "/get-m-prospectus",
    method: "post",
    data,
  });
}

export async function insert_banners_api(data) {
  return ApiService.fetchData({
    url: "/insert-banners",
    method: "post",
    data,
  });
}

export async function get_school_banners_api(data) {
  return ApiService.fetchData({
    url: "/get-school-banners",
    method: "post",
    data,
  });
}
export async function delete_school_banners_api(data) {
  return ApiService.fetchData({
    url: "/delete-banners",
    method: "post",
    data,
  });
}

export async function insert_school_bio_api(data) {
  return ApiService.fetchData({
    url: "/insert-school-bio",
    method: "post",
    data,
  });
}

export async function get_school_bio_api(data) {
  return ApiService.fetchData({
    url: "/get-school-bio",
    method: "post",
    data,
  });
}

export async function get_school_contact_options_api(data) {
  return ApiService.fetchData({
    url: "/get-school-contact-options",
    method: "post",
    data,
  });
}

export async function insert_management_message_api(data) {
  return ApiService.fetchData({
    url: "/insert-management-message",
    method: "post",
    data,
  });
}

export async function insert_news_api(data) {
  return ApiService.fetchData({
    url: "/insert-news",
    method: "post",
    data,
  });
}

export async function update_news_api(data) {
  return ApiService.fetchData({
    url: "/update-news",
    method: "post",
    data,
  });
}

export async function get_news_api(data) {
  return ApiService.fetchData({
    url: "/get-news",
    method: "post",
    data,
  });
}
export async function get_announcement_api(data) {
  return ApiService.fetchData({
    url: "/get-announcement",
    method: "post",
    data,
  });
}
export async function add_announcement_api(data) {
  return ApiService.fetchData({
    url: "/add-announcement",
    method: "post",
    data,
  });
}
export async function delete_announcement_api(data) {
  return ApiService.fetchData({
    url: "/delete-announcement",
    method: "post",
    data,
  });
}
export async function update_announcement_api(data) {
  return ApiService.fetchData({
    url: "/update-announcement",
    method: "post",
    data,
  });
}
export async function update_status_announcement_api(data) {
  return ApiService.fetchData({
    url: "/update-status-announcement",
    method: "post",
    data,
  });
}

export async function delete_news_api(data) {
  return ApiService.fetchData({
    url: "/delete-news",
    method: "post",
    data,
  });
}

export async function insert_facilities_api(data) {
  return ApiService.fetchData({
    url: "/insert-facilities",
    method: "post",
    data,
  });
}

export async function update_facilities_api(data) {
  return ApiService.fetchData({
    url: "/update-facilities",
    method: "post",
    data,
  });
}

export async function get_facilities_api(data) {
  return ApiService.fetchData({
    url: "/get-facilities",
    method: "post",
    data,
  });
}

export async function delete_facilities_api(data) {
  return ApiService.fetchData({
    url: "/delete-facilities",
    method: "post",
    data,
  });
}

export async function submit_social_links_api(data) {
  return ApiService.fetchData({
    url: "/submit-social-links",
    method: "post",
    data,
  });
}

export async function get_social_links_api(data) {
  return ApiService.fetchData({
    url: "/get-social-links",
    method: "post",
    data,
  });
}

export async function submit_locations_api(data) {
  return ApiService.fetchData({
    url: "/submit-locations",
    method: "post",
    data,
  });
}

export async function get_locations_api(data) {
  return ApiService.fetchData({
    url: "/get-locations",
    method: "post",
    data,
  });
}

export async function insert_academics_api(data) {
  return ApiService.fetchData({
    url: "/insert-academics",
    method: "post",
    data,
  });
}

export async function update_academics_api(data) {
  return ApiService.fetchData({
    url: "/update-academics",
    method: "post",
    data,
  });
}

export async function get_academics_api(data) {
  return ApiService.fetchData({
    url: "/get-academics",
    method: "post",
    data,
  });
}

export async function delete_academics_api(data) {
  return ApiService.fetchData({
    url: "/delete-academics",
    method: "post",
    data,
  });
}

export async function web_configuration_api(data) {
  return ApiService.fetchData({
    url: "/web-configuration",
    method: "post",
    data,
  });
}

export async function get_web_configuration_api(data) {
  return ApiService.fetchData({
    url: "/get-web-configuration",
    method: "post",
    data,
  });
}
