const Get_rounded_num = (num,digit)=>{
    return Math.round(num).toFixed(digit);
}

export const Get_rounded_num_inr = (num) => {
    if (isNaN(num)) return "0.00"; // Handle invalid inputs
    return `${Math.round(num).toLocaleString("en-IN")}.00`; // Format the number and append `.00`
  };

export default Get_rounded_num;