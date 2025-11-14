export const isArrayIncluded = (arr1, arr2) => {
    return arr2.every(element => arr1.includes(element));
}