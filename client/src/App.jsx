import React, { useState } from 'react' 
import SideBar from './components/sideBar'
import { Route, Routes, useLocation } from 'react-router-dom'
import ChatBox from './components/chatBox'
import Credits from './pages/credits'
import Community from './pages/community'
import { assets } from './assets/assets';
import './assets/prism.css'
import Loading from './pages/loading'
import { useAppContext } from './context/appContext'
import Login from './pages/login'
import {Toaster} from 'react-hot-toast'

const App = () => {
  const {user, loadingUser} = useAppContext();
  const[isMenuOpen, setIsMenuOpen] = useState(false);
  const {pathname} = useLocation();
  if(pathname === '/loading' || loadingUser) return <Loading />

  return (
    <>
    <Toaster />
    {!isMenuOpen && <img src={assets.menu_icon} className='absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert' alt="Menu" onClick={()=>setIsMenuOpen(true)}/>}
    {user ? (
      <div className='dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white'>
    <div className='flex h-screen w-screen'>
      <SideBar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Routes>
        <Route path='/' element={<ChatBox />} />
        <Route path='/credits' element={<Credits />} />
        <Route path='/community' element={<Community />} />
      </Routes>
    </div>
    </div>
    ) : (
      <div className='flex items-center justify-center h-screen w-screen bg-gradient-to-b from-[#242124] to-[#000000]'>
        <Login />
      </div>
    )} 
    </>
  )
}

export default App
