import { BASE_URL, IMG_PREFIX, STAFF_DOC_IMG_PREFIX, STU_IMG_PREFIX } from "constants/api.constant";

export const get_st_img_name = (profile_pic, db_name) => {
    const img_suffix = profile_pic ? db_name + "/" + "Students/" + profile_pic : 'default_student.png';
    return (BASE_URL + IMG_PREFIX + img_suffix);
}

export const get_visitors_img_name = (profile_pic, db_name) => {
    const img_suffix = profile_pic ? db_name + "/" + "Visitor/" + profile_pic : 'default_student.png';
    return (BASE_URL + IMG_PREFIX + img_suffix);
}

export const get_staff_img_name = (profile_pic, db_name, id) => {
    const img_suffix = profile_pic ? db_name + "/" + STAFF_DOC_IMG_PREFIX + "St" + id + "/" + profile_pic : STAFF_DOC_IMG_PREFIX + 'default_staff.png';
    return (BASE_URL + IMG_PREFIX + img_suffix);
}
export const log_file_name = (db_name) => {
    const img_suffix = "files/Schools/" + db_name + "/error_logs/error.log"
    return (BASE_URL + img_suffix);
}
export const ledger_file_name = (db_name, pic) => {
    const img_suffix = "files/Schools/" + db_name + "/accounts/" + pic
    return (BASE_URL + img_suffix);
}