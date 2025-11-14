export const get_late_fee_fine = (student_profile) => {

    const fine_data = student_profile[0].fine_data.split('~');

    const next_installment_month = student_profile[0].next_due_month - 1;
    const max_deposit_date = new Date(new Date().getFullYear(), next_installment_month, fine_data[1]).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);
    const difference = today - max_deposit_date;
    const day_milliseconds = 86400000;
    const day_difference = difference / day_milliseconds;
    const total_late_fine = day_difference * fine_data[0];
    const fine_amount = ((fine_data[3] == 't') && (parseInt(fine_data[2]) >= total_late_fine)) ? total_late_fine : parseInt(fine_data[2]);
    console.log(fine_amount);
    const late_fine_object = {
        amount: fine_amount,
        exemption: 0,
        fee_head: -2,
        fee_head_name: "Late Fine",
        fee_type: 2
    }

    return late_fine_object;

}