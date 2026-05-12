
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import Footer from '../components/Footer'

const MainLayout = () => {
  return (
    <div>
        <Navbar/>
        <div className='min-h-full'>
          <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}

export default MainLayout