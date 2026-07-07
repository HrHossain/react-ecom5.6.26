import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Homepage from "../pages/Home/Homepage";
import ProductPage from "../pages/Product/ProductPage";
import CategoryPage from "../pages/Categories/CategoryPage";
import { productLoader } from "../dataMode/productLoader";
import SingleProductPage from "../pages/Product/singleProduct/SingleProductPage";
import { singleProductLoader } from "../dataMode/singleproductLoader";
import AllCartsPage from "../pages/cart/AllCartsPage";
import InvoicePage from "../pages/invoice/InvoicePage";
import { categoryLoader } from "../dataMode/categoryLoader";

const pageRouter = createBrowserRouter([
    {
        path:"/",
        element:<MainLayout/>,
        children:[
            {
                index: true,
                element:<Homepage/>
            },
            {
                path:"home",
                element:<Homepage/>
            },
            {
                path:"products/category?/:catName?",
                loader:productLoader,
                Component: ProductPage,
            },
            
            {
                path:"single-product/:pid",
                loader:singleProductLoader,
                Component:SingleProductPage
            },
            {
                path:"categories",
                loader:categoryLoader,
                Component:CategoryPage
            },
            {
                path:"cart",
                Component:AllCartsPage
            },
            {
                path:"invoice",
                Component:InvoicePage
            }
        ]
    }
])

export default pageRouter
