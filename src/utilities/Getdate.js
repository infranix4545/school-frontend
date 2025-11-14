export function getCovertedDate(date, reverse) {
    const d_month = (new Date(date).getMonth() + 1);
    const month = d_month > 9 ? d_month : "0" + d_month;
    const year = new Date(date).getFullYear();
    const d_day = new Date(date).getDate();
    const day = d_day > 9 ? d_day : "0" + d_day;
    const converted_date = reverse ? year + "-" + month + "-" + day : day + "-" + month + "-" + year;
    return converted_date;
}

export function get_date_ist(date) {
    const d_month = (new Date(date).getMonth() + 1);
    const month = d_month > 9 ? d_month : "0" + d_month;
    const year = new Date(date).getFullYear();
    const d_day = new Date(date).getDate();
    const day = d_day > 9 ? d_day : "0" + d_day;
    const converted_date = year + "-" + month + "-" + day;
    // console.log(new Date(converted_date + "T05:30:00"));
    return new Date(converted_date + "T05:30:00");
}
