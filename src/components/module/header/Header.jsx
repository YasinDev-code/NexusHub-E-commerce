import Image from 'next/image'
import React from 'react'

export default function header() {
  return (
    <div className='pt-8'>
        {/* logo */}
        <Image src='/img/NexusHub.jpg' width={190} height={50} alt='NexusHub' />
        {/* input search */}
        {/* basket & profile / register or login */}
    </div>
  )
}
