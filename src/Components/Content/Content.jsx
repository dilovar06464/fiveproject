import React from 'react'
import img1 from '../../assets/Images/Product image.png'
import Button2 from '../Buttons/Button2'
import Button1 from '../Buttons/Button1'
import icon from '../../assets/Images/icon.png'
import image1 from '../../assets/Images/image (1).png'
import icon3 from '../../assets/Images/icon (3).png'
import icon4 from '../../assets/Images/icon (4).png'
import icon5 from '../../assets/Images/icon (5).png'
import image2 from '../../assets/Images/image (2).png'
import image3 from '../../assets/Images/image (3).png'
import image4 from '../../assets/Images/image (4).png'
import image5 from '../../assets/Images/image (5).png'
import image6 from '../../assets/Images/image (6).png'
import image7 from '../../assets/Images/image (7).png'
import gp from '../../assets/Images/google play.png'
import as from '../../assets/Images/apple store.png'
import rect1 from '../../assets/Images/Mine Page.png'
import rect2 from '../../assets/Images/Food Details.png'
import png from '../../assets/Images/image (8).png'
import png2 from '../../assets/Images/lebanese-cuisine-pita-tzatziki-falafel-shawarma-mediterranean-bdbe7ab511e36f378d7bcbee34ff1608.png'
import bger from '../../assets/Images/hamburger-veggie-burger-take-out-fast-food-kebab-delicious-beef-burger-695bdb4c987243b9c11340e4fd3cec41.png'
import feat from '../../assets/Images/FEATURE.png'
import sco from '../../assets/Images/social icon.png'
import logo from '../../assets/Images/logo.png'


export default function Content() {
  return (
    <div>
      <div className='lg:ml-[120px] lg:mt-[100px]'>
        <div className='block lg:flex '>
 <div>
<h1 className='lg:w-[520px]  lg:text-[75px] font-bold'>You Can Eat
Any Tasty
Food You Like.</h1>
<p className=' lg:w-[570px] text-[#888888]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
     <Button2 title="Get Started"/>
<img className='mt-[30px]' src={sco} alt="" />
     {/* <div className='hidden  lg:flex gap-7 mt-[30px] '>
        <Button1 icon=""/>
         <Button1 icon=""/>
 <Button1 icon=""/>
 <Button1 icon=""/>
        
        </div> */}
     </div>
     <div>
        <img className='lg:w-[948px] lg:h-[948px] absolute lg:mt-[-200px]  lg:ml-[-150px]'  src={img1} alt="" />
     </div>
      </div>
      <div className='mt-[50px]'>
        <img src={feat} alt="" />
      </div>
        {/* <div className='w-[1170px] h-[217px] rounded-tl-4xl rounded-br-4xl shadow-lg mt-[100px] '>
            <div className='flex-col justify-center items-center border-r-2 border-gray-300 pr-8'>
                <img src={icon} alt="" />
                <h1>Today 10:00am - 09:00pm</h1>
                <p className='text-[#888888]'>Working Time</p>
                
            </div>
        </div> */}
        <div className='flex mt-[100px]'>
        <div className='ml-[-100px]'>
            <img className=' h-[500px]' src={image1} alt="" />
        </div>
            <div className='mt-[80px] ml-[100px]'>
                <p className='text-[14px] text-[#F16214]'>How to work</p>
                <h1 className='w-[460px] text-[40px] font-semibold'>Food Is An Important Part Of
A Balanced Diet.</h1>
<p className='w-[570px] mt-[30px] text-[16px] text-[#888888]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
           <Button2 title="Learn More"/>
            </div>
        </div>
            <div className=' text-center mt-[100px]' >
                <p className='text-[14px] text-[#F16214]'>Services</p>
                <h1 className='text-[40px] font-semibold'>Why Choose Our Favorite Food</h1>
           <div className='flex gap-10 justify-center' >
            <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center '>
                <div  className='flex justify-center items-center mt-[80px]'>

                <img src={icon3} alt="" />
                </div>
                <h1 className='font-semibold mt-[30px] text-[26px]'>Qualityfull Food</h1>
                <p className='w-[330px] mt-[20px] text-[18px] ml-[20px]'>But I must explain to you how all this
mistaken idea of denouncing pleasure and praising pain was born.</p>
            </div>
            <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center shadow-xl/20'>
                <div  className='flex justify-center items-center mt-[80px]'>

                <img src={icon4} alt="" />
                </div>
                <h1 className='font-semibold mt-[30px] text-[26px]'>Healthy Food</h1>
                <p className='w-[330px] mt-[20px] text-[18px] ml-[20px]'>But I must explain to you how all this
mistaken idea of denouncing pleasure and praising pain was born.</p>
            </div>
            <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center '>
                <div  className='flex justify-center items-center mt-[80px]'>

                <img src={icon5} alt="" />
                </div>
                <h1 className='font-semibold mt-[30px] text-[26px]'>Fast Delivery</h1>
                <p className='w-[330px] mt-[20px] text-[18px] ml-[20px]'>But I must explain to you how all this
mistaken idea of denouncing pleasure and praising pain was born.</p>
            </div>
           </div>
            </div>
                 <div className=' text-center mt-[150px]' >
                <p className='text-[14px] text-[#F16214]'>Product</p>
                <h1 className='text-[40px] font-semibold'>Most Popular Items</h1>
         </div>
         <div className='flex justify-center gap-10'>
            <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center shadow-lg '> 
                <img src={image2} alt="" />
                <div className='p-5 flex justify-between'>
                    <div >
                        <h1 className='text-[20px] font-semibold'>Gyro Sandwhich</h1>
                        <button className='py-2 px-5 mt-[10px] bg-[#F16214] text-[white] rounded-[120px] flex gap-3 items-center justify-center '>Add To Card</button>
                    </div>
                    <div className='mt-[20px]' >
                        <p >⭐ <span>4.7</span></p>
                        <h1 className='text-[20px] font-semibold'>$390</h1>
                    </div>
                </div>
            </div>
             <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center shadow-lg '> 
                <img src={image3} alt="" />
                <div className='p-5 flex justify-between'>
                    <div >
                        <h1 className='text-[20px] font-semibold'>Enchilada</h1>
                        <button className='py-2 px-5 mt-[10px] bg-[#F16214] text-[white] rounded-[120px] flex gap-3 items-center justify-center '>Add To Card</button>
                    </div>
                    <div className='mt-[20px]' >
                        <p >⭐ <span>4.7</span></p>
                        <h1 className='text-[20px] font-semibold'>$390</h1>
                    </div>
                </div>
            </div>
             <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center shadow-lg '> 
                <img src={image4} alt="" />
                <div className='p-5 flex justify-between'>
                    <div >
                        <h1 className='text-[20px] font-semibold'>Green Beans</h1>
                        <button className='py-2 px-5 mt-[10px] bg-[#F16214] text-[white] rounded-[120px] flex gap-3 items-center justify-center '>Add To Card</button>
                    </div>
                    <div className='mt-[20px]' >
                        <p >⭐ <span>4.9</span></p>
                        <h1 className='text-[20px] font-semibold'>$230</h1>
                    </div>
                </div>
            </div>

         </div>
         <div className='flex justify-center gap-10'>
            <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center shadow-lg '> 
                <img src={image5} alt="" />
                <div className='p-5 flex justify-between'>
                    <div >
                        <h1 className='text-[20px] font-semibold'>Pizza</h1>
                        <button className='py-2 px-5 mt-[10px] bg-[#F16214] text-[white] rounded-[120px] flex gap-3 items-center justify-center '>Add To Card</button>
                    </div>
                    <div className='mt-[20px]' >
                        <p >⭐ <span>4.7</span></p>
                        <h1 className='text-[20px] font-semibold'>$150</h1>
                    </div>
                </div>
            </div>
             <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center shadow-lg '> 
                <img src={image6} alt="" />
                <div className='p-5 flex justify-between'>
                    <div >
                        <h1 className='text-[20px] font-semibold'>Chicken Pot Pie</h1>
                        <button className='py-2 px-5 mt-[10px] bg-[#F16214] text-[white] rounded-[120px] flex gap-3 items-center justify-center '>Add To Card</button>
                    </div>
                    <div className='mt-[20px]' >
                        <p >⭐ <span>4.7</span></p>
                        <h1 className='text-[20px] font-semibold'>$260</h1>
                    </div>
                </div>
            </div>
             <div className='w-[370px] h-[395px] rounded-tl-4xl rounded-br-4xl border-[2px] border-solid border-[#EEEEEE] mt-[30px] text-center shadow-lg '> 
                <img src={image7} alt="" />
                <div className='p-5 flex justify-between'>
                    <div >
                        <h1 className='text-[20px] font-semibold'>Green Salad</h1>
                        <button className='py-2 px-5 mt-[10px] bg-[#F16214] text-[white] rounded-[120px] flex gap-3 items-center justify-center '>Add To Card</button>
                    </div>
                    <div className='mt-[20px]' >
                        <p >⭐ <span>4.9</span></p>
                        <h1 className='text-[20px] font-semibold'>$100</h1>
                    </div>
                </div>
            </div>

         </div>
         <div className='flex justify-center items-center mt-[30px]'>

         <Button2 title="See More Product"/>
         </div>

         <div className='w-[1300px] h-[400px] bg-black text-white rounded-tl-[80px] rounded-br-[80px] mt-[200px]'>
            <div>
                <div className='pt-[80px] pl-[50px] flex '>
                    <div>

                    <h1 className='w-[321px] text-[40px] font-semibold'>Simple Way To
Order Your Foods</h1>
                    <div className='flex mt-[30px] gap-5'>
                    <img src={gp} alt="" />
                    <img src={as} alt="" />
                    </div>
                    </div>
                    <img className='mt-[-280px] ml-[70px]' src={rect1} alt="" />
                    <img className='mt-[-220px] ml-[-100px]' src={rect2} alt="" />
                </div>
            </div>
         </div>
            <div className=' text-center mt-[250px]' >
                <p className='text-[14px] text-[#F16214]'>Testimonials</p>
                <h1 className='text-[40px] font-semibold'>Our Happy Client Says</h1>
         </div>
         <div className='flex items-center gap-10 mt-[50px]'>
            <div className='w-[600px] '>
                <div className=' flex gap-3 justify-center items-center'>
                    <img src={png} alt="" />
                    <div>
                        <h1 className='font-semibold'>Williams Johon</h1>
                        <p className='text-[13px] text-[#888888] mt-[5px]'>CEO & Co-Founder</p>
                    </div>
                </div>
                <p className='w-[570px] text-center text-[16px] mt-[30px]' >"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
 nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
 consequat. Duis aute irure dolor."</p>
                    <div className='flex gap-7 justify-center items-center mt-[20px]'>
                        <button className='w-[50px] h-[50px] rounded-2xl text-[#F16214]  bg-white border-[1.5px] border-solid border-[#EEEEEE] flex justify-center items-center'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right-icon lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
                        <button  className='w-[50px] h-[50px] rounded-2xl bg-[#F16214]  text-white flex justify-center items-center'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left-icon lucide-arrow-left"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg></button>
                    </div>
            </div>
            <div>
                <img src={png2} alt="" />
            </div>
         </div>

         <div className='w-[1300px] h-[300px] bg-black text-white rounded-tl-[80px] rounded-br-[80px] mt-[150px]'>
            <div className='flex justify-evenly'>
                <div>
                    <img className='mt-[-100px]' src={bger} alt="" />
                </div>
                <div>
                    <h1 className='text-[40px] font-semibold pt-[40px]'>Subcribe To Our Newsletter</h1>
                    <p className=' w-[500px] text-[16px] text-[#888888] mt-[10px]'>Email subsription is an opportunity to recevie an interting newsletter
from a website. once a user fills in the subscription from on a website.</p>
                    <div className='w-[500px] h-[60px] rounded-xl bg-white mt-[30px] flex items-center justify-between'>
                        <input className='text-[#CCCCCC] pl-[10px]' type="text"  placeholder='Type your email...'/>
                        <button className='w-[120px] h-[50px] bg-[#F16214] rounded-xl mr-[10px]'>SUBSRIBE</button>
                    </div>
                </div>
            </div>
         </div>
      </div>
      <div className='w-full bg-[#F5F5F5] py-20 px-10 mt-[100px]'>
        <div className='flex justify-evenly'>
            <div>
                <img src={logo} alt="" />
                <p className='w-[270px] text-[#888888] mt-[10px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
                <img className='mt-[30px]' src={sco} alt="" />
            </div>
            <div>
                <h1 className='text-[22px] font-bold'>Opening Restaurant</h1>
                <p className= 'w-[270px] text-[16px] text-[#888888] mt-[20px]'>Sa - We: 09:00am - 10:00pm
Thursday: 09:00am - 05:00pm
Friday: Closed</p>
            </div>
            <div>
                <h1 className='text-[22px] font-bold'>User Link</h1>
                <p className='text-[16px] text-[#888888] mt-[20px]'>About Us</p>
                <p className='text-[16px] text-[#888888] '>Contact Us</p>
                <p className='text-[16px] text-[#888888] '>Order Delivery</p>
                <p className='text-[16px] text-[#888888] '>Payment & Tax</p>
                <p className='text-[16px] text-[#888888] '>Terms of Services</p>

        </div>

      </div>
    </div>
    </div>
  )
}
