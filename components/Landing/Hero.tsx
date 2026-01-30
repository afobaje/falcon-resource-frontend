import Image from 'next/image'
import React from 'react'

export default function Hero() {
  return (
    <section className="flex px-3 md:px-10">


    <div className='flex rounded-xl w-full pb-10 md:h-[80vh]  hero flex-col'>
        <div className="flex gap-2 items-start px-10 flex-col">
<h2 className='font-bold text-2xl md:text-5xl  pt-30 text-balance'>
    <span className='text-white'>Global Sourcing. </span>
    <span className='text-white'>Local <br /> Expertise. </span>
    <span className='text-green-500'>Seamless Supply <br /> Chains. </span>
</h2>
<p className='text-white'>Specializing in ethical procurement and end-to-end logistics for <br /> the food processing industry. Delivering quality at scale</p>

<div className="flex gap-2 items-center mt-5">
    <button className='bg-green-500 px-4 py-2 cursor-pointer  rounded-md'>Get Started</button>
    <button className=' rounded-md bg-[#575f55] text-white  px-4 py-2 cursor-pointer   '>View Commodities</button>
</div>
        </div>
{/* <div className="flex w-11/12 h-[80vh] rounded-xl overflow-hidden mx-auto  ">
    <img  src="/assets/pablo-merchan-montes-SCbq6uKCyMY-unsplash.jpg" className='w-full object-cover'  alt="soft commodities" />
</div> */}
    </div>
    </section>
  )
}








