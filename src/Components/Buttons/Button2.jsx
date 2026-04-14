import React from 'react'

export default function Button2(props) {
    const {title}=props
  return (
    <div>
      <button className='py-2 px-5 mt-[30px] bg-[#F16214] text-[white] rounded-[120px] flex gap-3 items-center justify-center '>{title} <span className='w-[40px] h-[40px] bg-white text-[#F16214] rounded-full flex justify-center items-center' ><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg></span></button>
    </div>
  )
}
