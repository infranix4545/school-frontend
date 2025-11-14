export const add_days = (date, num) => {
    return new Date(new Date(date).getTime() + (num * (24 * 60 * 60 * 1000)))
}

export const subtract_days = (date, num) => {
    return new Date(new Date(date).getTime() - (num * (24 * 60 * 60 * 1000)))
}

export const set_time_0=(date)=>{
    return new Date(new Date(date).setHours(0,0,0,0))
}