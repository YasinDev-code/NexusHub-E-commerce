import React from 'react'

export default function Button({ onClick ,title, type, icon }) {
    return (
        type === 'Primary' ? (
            <button onClick={onClick} className='py-3.5 px-8 bg-primary-500 text-white rounded-md cursor-pointer'>{title}</button>
        ) : (
            <button className='text-primary-500 border border-primary-500 rounded-md py-5 px-[14px] hover:text-white hover:bg-primary-500 hover:cursor-pointer transition-colors'>{title}  {icon}</button>
        )
    )
}
