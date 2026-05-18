
export const priceCalculate = (product) => {
     return (product?.price / (1 - product?.discountPercentage / 100)).toFixed(2);
  
}
