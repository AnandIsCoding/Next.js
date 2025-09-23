import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <div className='w-full text-lg flex justify-between px-4 py-3 bg-white text-black '>
      <Link href='/'>Logo</Link>
      <div className='flex justify-evenly gap-24'>
        <Link href='/about'>Contact</Link>
      <Link href='/contact'>About</Link>
      </div>
    </div>
  )
}

export default Navbar
