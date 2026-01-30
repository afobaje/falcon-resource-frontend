import Link from 'next/link'
import React from 'react'



const footerLinks=[{section:'Services',links:['Stategic Sourcing','Logistics Management','Quality Control']},
{section:'Company',links:['About Us','Global Reach','Contact Us']},]
export default function Footer() {
  return (
    <footer className="bg-[#113b2c] text-white py-10 px-3 md:px-10">
        <div className="flex flex-col">
            <div className="flex border-b border-white/20 pb-5 justify-between flex-col md:flex-row gap-5">


<div className="flex flex-col">
    <Link href='/' className="font-bold text-lg mb-3">Falcon Resources</Link>
    <span className='text-sm'>World-class procurement and logistics partner for <br /> the global food processing industry. Ethical <br /> sourcing, reliably delivered.</span>
<div className="flex gap-3">

    <span className="rounded-full"></span>
    <span className="rounded-full"></span>
    <span className="rounded-full"></span>
</div>
</div>
<div className="flex flex-1 justify-evenly">
    {footerLinks.map((footerLink,index)=>(
        <div key={index} className="flex flex-col gap-2">
            <h3 className="font-semibold text-lg">{footerLink.section}</h3>
            <div className="flex flex-col gap-3">
                {footerLink.links.map((link,linkIndex)=>(
                    <Link key={linkIndex} href='/' className="text-sm hover:underline">{link}</Link>
                ))}
            </div>
        </div>
    ))}
</div>

            </div>
        </div>
    </footer>
  )
}
