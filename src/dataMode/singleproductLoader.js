import { fetchProducts } from "../api/productApi";
import { queryClient } from "../lib/queryClient";

export const singleProductLoader = async ({params}) =>{
 const id = params.pid
 return await queryClient.ensureQueryData({
     queryKey:["product",id],
     queryFn: () => fetchProducts(`products/${id}`),
     staleTime: 1000 * 60 * 5, 
   });
}