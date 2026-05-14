
import Navbar from '../components/Navbar'
import { Outlet, useNavigation} from 'react-router'
import Footer from '../components/Footer'
import ProductPageSkeleton from '../pages/Product/components/ProductPageSkeleton'

const MainLayout = () => {
  const navigation = useNavigation()
  const isLoading = navigation.state === "loading"
  
  return (
    <div>
        <Navbar/>
        <div className='min-h-full bg-(--bg)'>
         {
          isLoading ? <ProductPageSkeleton/> :  <Outlet/>
         }
        </div>
        <Footer/>
    </div>
  )
}

export default MainLayout