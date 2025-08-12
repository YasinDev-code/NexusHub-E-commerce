import React from 'react'

export default function Input(types, value, onChange, className, placeholder) {
  return (
    <input type={types} value={value} onChange={onChange} className='py-3.5 px-5 rounded-md'/>
  )
}
