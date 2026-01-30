import React from 'react'



const actions=[
    {label:'TONS SHIPPED ANNUALLY',value:'500K+'},
    {label:'COUNTRIES SERVED',value:'30+'},
    {label:'COMMODITIES SOURCED',value:'50+'},
    {label:'YEARS OF EXPERIENCE',value:'15+'},
]
export default function PageStat() {
  return (
    <section className=" px-3 md:px-10">

    <div className="flex flex-col py-5 md:flex-row gap-10 items-center justify-center">
      {/* {actions.map((action, index) => (
        <div key={index} className="text-center">
          <h3 className="text-2xl font-bold text-green-500">{action.value}</h3>
          <p className="text-white">{action.label}</p>
        </div>
      ))} */}
        {actions.map((action, index) => (
            <StatItem key={index} label={action.label} value={action.value} />
        ))}
    </div>
    </section>
  )
}



export function StatItem({label,value}:Readonly<{label:string,value:string}>) {
    return (
        <div className="text-start border rounded-md py-10  md:basis-1/4 border-gray-300 bg-white px-5 ">
          <h3 className=" font-medium text-gray-400 text-xs">{label}</h3>
          <p className="text-black font-bold text-xl">{value}</p>
        </div>
    )
}