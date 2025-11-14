export const get_month = (num) => {
    if (num == 0) return "All";
    if (num == 1) {
        return 'Jan'
    }
    else if (num == 2) {
        return 'Feb'
    }
    else if (num == 3) {
        return 'Mar'
    }
    else if (num == 4) {
        return 'Apr'
    }
    else if (num == 5) {
        return 'May'
    }
    else if (num == 6) {
        return 'Jun'
    }
    else if (num == 7) {
        return 'Jul'
    }
    else if (num == 8) {
        return 'Aug'
    }
    else if (num == 9) {
        return 'Sep'
    }
    else if (num == 10) {
        return 'Oct'
    }
    else if (num == 11) {
        return 'Nov'
    }
    else if (num == 12) {
        return 'Dec'
    }
}

export const month_options = [
    {
        value: 1,
        label: 'Jan'
    },
    {
        value: 2,
        label: 'Feb'
    },
    {
        value: 3,
        label: 'Mar'
    },
    {
        value: 4,
        label: 'Apr'
    },
    {
        value: 5,
        label: 'May'
    },
    {
        value: 6,
        label: 'Jun'
    },
    {
        value: 7,
        label: 'Jul'
    },
    {
        value: 8,
        label: 'Aug'
    },
    {
        value: 9,
        label: 'Sep'
    },
    {
        value: 10,
        label: 'Oct'
    },
    {
        value: 11,
        label: 'Nov'
    },
    {
        value: 12,
        label: 'Dec'
    }
]