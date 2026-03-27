"use client";
import React from 'react'
import Image from "next/image";
export const FundsRecover = () => {
  const images = [
    {
      id:1,
      src:"/image-615-2.png",
      width:102,
      height:28
    },
     {
      id:2,
      src:"/wise-619.png",
      width:122,
      height:28
    },
     {
      id:3,
      src:"/shopify-698.png",
      width:89,
      height:28
    },
     {
      id:4,
      src:"/payoneer-698.png",
      width:141,
      height:28
    },
    {
      id:4,
      src:"/stripe-698.png",
      width:77,
      height:28
    },
    {
      id:4,
      src:"/square-698.png",
      width:93,
      height:28
    }
  ]
  return (
    <section className='w-full bg-white py-6'>
         <div className="max-w-[1207px] mx-auto px-4 xl:px-0">
          <div className='w-full flex flex-wrap justify-between'>
             <div className='w-full lg:w-[21%]'>
              <p className="font-normal text-base text-[#00021D]">Funds recover from the following list of platforms, We work with</p>
              </div>
            <div className='flex w-full flex-wrap lg:w-[74.3%] md:justify-between justify-around' >
                {/**/}
                {
                  images.map((value,index) => {
                    return  <Image key={index}
                        src={value.src}
                        alt=""
                         
                        width={value.width}
                  height={value.height}
                  className="object-contain md:p-0 p-2"
                      />
                  })
                }
                 
                      
            </div>
          </div>
           
            <div>
        </div>
        </div>
        </section>
   
  )
}

 