
// import Header from './Header'

import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <div className='flex bg-[#f0f2f5]   w-full flex-col '>
            <Header />
            <main className='min-h-screen '>
                {/* <div className="flex gap-2 flex-col max-w-[95%] my-3 mx-auto"> */}
                    {children}
                {/* </div> */}
            </main>
            <Footer/>
        </div>
    )
}
