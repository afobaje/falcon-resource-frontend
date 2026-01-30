const strategies=[{
    title:'Strategic Sourcing',
    description:'Ethical procurement of high-grade raw materials directly from global producers. We manage the risk so you do not have to',
},{
    title:'Integrated Logistics',
    description:'Global freight maangement and last-mile delivery tailored for soft commodities. Seamless movement across borders.'
},{
    title:'Quality Control',
    description:'Rigorous tesing and international certifications ensuring food safety standards. Every batch is verified.'
}]
export default function SellingPoint() {
  return (
    <section className="flex px-3 md:px-10">

    <div className="flex flex-col gap-5 my-10">
        <div className="flex gap-4 flex-col">
<h3 className="text-green-500 text-sm font-semibold">OUR CORE EXPERTISE</h3>
<h2 className="font-bold text-4xl">Reliable Procurement <br /> Solutions for Global <br /> Enterprises</h2>
        <p className="text-lg font-light ">We bridge the gap between farm-gate production and industrial consumption, <br /> ensuring a steady, ethical and high-quality flow of raw materials</p>
        </div>
        <div className="flex gap-4 justify-between">
            {strategies.map((strategy,index)=>(
                <StratItem key={index} title={strategy.title} description={strategy.description} />
            ))}
        </div>
    </div>
    </section>
  )
}



export function StratItem({title,description}:Readonly<{title:string,description:string}>) {
    return (
        <div className="text-start border rounded-md py-10 gap-2 basis-1/3 border-gray-300 bg-white px-5 ">
          <h3 className=" font-semibold text-lg">{title}</h3>
          <p className="text-gray-500">{description}</p>
        </div>
    )
}