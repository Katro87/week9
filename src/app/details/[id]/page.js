import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { CiCalendar } from "react-icons/ci";
import info from '@/data/data';

async function Details({params}) {
    params = await params;
    // console.log(params);
    let event = info.find((event) => event.id == params.id);
    return (
        <div className='bg-gray-400 min-h-screen '>
            <div className='relative w-[100%] h-[300px] bg-blue-500 flex-col flex justify-center items-center'>
                <h1 className='font-bold text-4xl'>{event.title}</h1>
            </div>
            <div className='bg-black w-[40%] h-[330px] rounded-[10px] m-auto -mt-[100px] relative z-20 flex items-center  justify-center gap-20 '>
                <div className=' w-[50%]  h-[240px]  flex items-center justify-center '>
                    <img src={event.image} alt="image" className='w-[200px] h-[200px] rounded-full border-2 ' />
                </div>
                <div className='w-[50%]  space-y-5 text-blue-400'>
                    <CiCalendar className='text-2xl' />
                    <h1 className='text-3xl'>{event.date}</h1>
                    <CiLocationOn className='text-2xl' />
                    <h1 className='text-3xl'>{event.address}</h1>
                </div>
            </div>
            <div className='flex items-center justify-center w-[70%] m-auto'>
                <p className='text-2xl'> Runs the function you give it for each item
                    Returns a new array made of whatever that function returns 
                    Runs the function you give it for each item
                    Returns a new array made of whatever that function returns</p>
            </div>
        </div>
    )
}

export default Details