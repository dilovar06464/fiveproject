import React from 'react'

export default function Button1(props) {
    const {icon}=props
  return (
    <div>
      <button className='w-[40px] h-[40px] rounded-full bg-[#F1621426] flex items-center justify-center'>{icon}</button>
    </div>
  )
}
