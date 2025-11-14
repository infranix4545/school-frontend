const elem = (val, float) => {
    return (val > 0) ? (float ? parseFloat(val) : parseInt(val)) : 0
}
export const get_arr_sum = (arr, key, float) => {
    return arr.reduce((x, el) => x + (key ? elem(el[key], float) : elem(el, float)), 0)
}

export const get_multi_arr_sum = (arr, float) => {
    console.log({ arr });
    return arr.reduce((x, el) => x + elem(el[el.length - 1], float), 0)
}

export const get_1d_arr_sum = (arr, float, index) => {
    console.log({ arr });
    return arr.reduce((x, el) => x + elem(el[el.length - (index || 1)], float), 0)
}

export const get_to_fixed = (num, val) => {
    return parseFloat(num).toFixed(val || 2);
}

export const get_unique_arr_of_obj = (arr, key) => {
    const uniqueAges = [];
    const result = arr.filter(item => {
        if (!uniqueAges.includes(item[key])) {
            uniqueAges.push(item[key]);
            return true;
        }
        return false;
    });
    return result;
}

