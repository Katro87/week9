"use client";
import React, { useState } from 'react'

function HomePage() {
    const [value, setvalue] = useState(0)
    function add() {
        if (value >= 10) {
            window.alert("Cant be grater the 10 ")
        }
        else
            setvalue(value + 1)

    }
    const subtract = () => {
        if (value <= 0) {
            window.alert("Cant be a negative value")
        }
        else
            setvalue(value - 1)
    }

    return (
        <div className='bg-blue-300 min-h-screen flex-col flex justify-center items-center'>
            <div className=' font-bold text-4xl'>Counter Program</div>
            <div className='font-bold text-4xl'>{value}</div>
            <div className='space-x-5'>
                <button onClick={add} className='text-white bg-green-300 py-2 px-4 rounded-md text-2xl'>Add</button>
                <button onClick={subtract} className=' text-white bg-red-500 py-2 px-4 rounded-md text-2xl'>Subtract</button>
            </div>

        </div>
    )
}

export { HomePage } 