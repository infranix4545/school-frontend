export const get_table_index = (pageSize, pageIndex, index) => {
    return ((pageSize * pageIndex) - pageSize) + index + 1;
}