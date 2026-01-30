import Link from 'next/link'
import React from 'react'



const hrefLinks=[{path:'/services',label:'Services'},{path:'/commodities',label:'Commodities'},{path:'/global-reach',label:'Global Reach'},{path:'/about',label:'About'}]
export default function Header() {
  return (
    <header className='flex w-full items-center px-8 py-4 bg-white dark:bg-black border-b border-black/8 dark:border-white/[.145] mb-5'>
        <div className="flex items-center w-full justify-between">

        <Link href='/'>Falcon Resources</Link>
        <nav className="flex justify-between items-center basis-2/3">
        <ol className='flex justify-between flex-1'>
            <li>Services</li>
        <li>Commodities</li>
        <li>Global Reach</li>
        <li>About</li>
        <button className="bg-green-500 rounded-sm px-2 py-1  ">Request a Quote</button>
        </ol>
        </nav>
        </div>

    </header>
  )
}
