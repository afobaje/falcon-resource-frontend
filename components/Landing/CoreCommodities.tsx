import Link from 'next/link';



const commodities = [
    {label:'Coffee',path:'/assets/pariwat-pannium-S8daAB_nJSg-unsplash.jpg'},
    {label:'Cocoa',path:'/assets/ly-le-minh-jF3zJ1EFuNM-unsplash.jpg'},
    {label:'Soybeans',path:'/assets/thomas-kinto-y-hLxayf194-unsplash.jpg'},
    {label:'Grains & Oilseeds',path:'/assets/melissa-askew-y4xZxzN754M-unsplash.jpg'},
    ];
export default function CoreCommodities() {
  return (
   <section className='bg-[#113b2c] min-h-[80vh]  w-full'>
    <div className="flex flex-col h-full justify-center py-10 gap-5 px-3 md:px-10">
        <h2 className='font-bold text-2xl text-white'>Core Commodities</h2>
        <div className="flex justify-between">
            <span className='text-white'>Our deep domain expertise in these key markets allows us to offer competitive <br /> pricing and unmatched quality consistency.</span>
            <Link href='/'  className='text-[#11d473]'><span>Explore all commodities</span><span></span></Link>
        </div>
        <div className="flex">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5 w-full">
                {commodities.map((commodity,index)=>(
                    <CommodityItem key={index} label={typeof commodity==='string'?commodity:commodity.label} path={typeof commodity==='string'?'':commodity.path} />
                ))}
            </div>
        </div>
    </div>
   </section>
  )
}


export function CommodityItem({label,path}:Readonly<{label:string,path:string}>) {
    return (
        <div className="flex flex-col rounded-md overflow-hidden  cursor-pointer  hover:scale-105 transition-all duration-300 ease-in-out">
            <div className="flex w-full h-48 overflow-hidden">
                <img src={path} alt={label} className='w-full h-full object-cover hover:scale-110 transition-all duration-300 ease-in-out' />
            </div>
            <div className="flex  bg-white  px-3 py-2 justify-center items-center">
                <h3 className="font-medium text-gray-800">{label}</h3>
            </div>
        </div>
    )
}