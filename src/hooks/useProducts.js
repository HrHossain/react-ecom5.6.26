import { useQuery } from "@tanstack/react-query";
import { api } from "../api/axios";
import { useParams } from "react-router";




export const useProducts = (filters) => {
   const {catName} = useParams()
   let url = "products"
   if(catName){
    url = `products/category/${catName}`
   }
  return useQuery({
    queryKey: ["products",catName],
    queryFn:async() => {
        const {data} = await api.get(url)
        return data
    },
    keepPreviousData: true,
  });
};