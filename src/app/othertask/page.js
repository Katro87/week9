import React from 'react'
import MYcard from "../../components/Mycard";
import info from '@/data/data';

function Homepage() {
    return (
        <div className='bg-gray-400 min-h-screen flex flex-col gap-5 ' >

            {info.map((i, index) => (
                <MYcard
                    key={index}
                    id={i.id}
                    image={i.image}
                    title={i.title}
                    date={i.date}
                    address={i.address}
                />
            ))}

        </div >
    )
}

export default Homepage