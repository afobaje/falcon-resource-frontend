import React from 'react'

export default function Optimize() {
  return (
    <section className="flex my-20 px-3 items-center justify-center md:px-10 w-full " >
        <div className="flex w-full flex-col bg-[#11d473] px-20 py-10 gap-5  rounded-xl items-center text-center">
            <h2 className=' font-bold text-3xl md:text-5xl mb-5'>Ready to optimize Your <br /> Supply Chain?</h2>
            <p className='text-lg'>Get a custom quote for your procurement needs within 24 <br /> hours. Our specialists are ready to help.</p>
        <div className="flex gap-3 ">
            <button className='text-white bg-[#113b2c] rounded-md px-4 py-2 cursor-pointer'>Request a Quote</button>
             <button className='bg-[#59e19d] rounded-md px-4 py-2 cursor-pointer'>Contact Sales</button></div>
        </div>
    </section>
  )
}
