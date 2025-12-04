import Link from 'next/link'
import React from 'react'

function Section3_card({ image, title, date, address, id }) {
    return (
        <div className='bg-white  h-[350px] w-[90%] flex  justify-center items-center  gap-5 m-auto  rounded-2xl text-black '>
            <div className='w-[35%] h-full object-cover'>
                <img src={image} alt="logo" className=' h-full w-full rounded-md' />
            </div>
            <div className='w-[65%] flex  px-5 gap-5 flex-col'>
                <h1 className='text-3xl'>{title}</h1>
                <p className='text-2xl'>{date}</p>
                <h2 className='text-3xl'>{address}</h2>
            </div>
            <div className='flex justify-end items-end '>
                <Link href={"/details/"+ id } className="mt-[200px] mr-5 bg-blue-400 rounded-md py-5 px-5 text-white" >Explore</Link>
            </div>
        </div>
    )
}

export default Section3_card