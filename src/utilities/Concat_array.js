const concat_array =(arr)=>{
    return [].concat(...arr.map((el) => {
        return el;
      }));
}

export default concat_array;