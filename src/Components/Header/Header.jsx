import React from 'react'
import logo from '../../assets/Images/logo.png'

export default function Header() {
  return (
    <div>
      <div className='flex mt-[30px] ml-[120px]'>
        <div>
            <img src={logo} alt="" />
        </div>
        <div className='hidden relative z-10 lg:flex items-center gap-7 ml-[200px]'>
            <p className='text-[#F16214]'>Home</p>
             <p>How to work</p>
             <p>Services</p>
             <p>Product</p>
             <p>Contact</p>  
             <button className=' w-[80px] h-[30px] rounded-[120px] bg-[#F16214] text-white '>Register</button> 
        </div>
      </div>
    </div>
  )
}
