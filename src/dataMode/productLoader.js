import { fetchProducts } from "../api/productApi";
import { queryClient } from "../lib/queryClient";

export const productLoader = async ({ params, request }) => {
  const urlObj = new URL(request.url);
  const searchParams = urlObj.searchParams;
  
  // ১. প্যারামিটারগুলো নিয়ে ডিফল্ট ভ্যালু সেট করা
  const sortBy = searchParams.get("sortBy") || "";
  const order = searchParams.get("order") || "";
  const search = searchParams.get("q") ||""
  const skip = searchParams.get("skip") || "0";
  const limit = "30"; // আপনার রিকোয়েস্ট অনুযায়ী ফিক্সড লিমিট
  const catname = params.catName; 

  // ২. Query Key আপডেট করা (এখানে skip এবং limit যোগ করা জরুরি)
  const queryKey = ["products", catname, sortBy, order, skip, limit,search];

  // ৩. নিরাপদভাবে API Endpoint তৈরি করা (URLSearchParams ব্যবহার করে)
  const apiParams = new URLSearchParams();
  
  if (sortBy) apiParams.set("sortBy", sortBy);
  if (order) apiParams.set("order", order);
  if(search){
    apiParams.set("q",search)
  }else{
  apiParams.set("skip", skip);
    apiParams.set("limit", limit);
  }
  

  // ডাইনামিক বেস পাথ ঠিক করা
let basePath

if (search) {
  basePath =
    `products/search`;

} else if (catname) {
  basePath =
    `products/category/${catname}`;

} else {
  basePath = "products";
}
  
  // ফাইনাল নিরাপদ URL
  const safeEndpoint = `${basePath}?${apiParams.toString()}`;
  // ৪. TanStack Query ensureQueryData
  return await queryClient.ensureQueryData({
    queryKey,
    queryFn: () => fetchProducts(safeEndpoint),
    staleTime: 1000 * 60 * 5, 
  });
};