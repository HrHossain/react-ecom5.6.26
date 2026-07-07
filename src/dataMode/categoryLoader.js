import { fetchProducts } from "../api/productApi";
import { queryClient } from "../lib/queryClient";

export const categoryLoader = async () =>{

 return await queryClient.ensureQueryData({
     queryKey:["categories"],
     queryFn: () => fetchProducts(`products/categories`),
     staleTime: 1000 * 60 * 5, 
   });
}