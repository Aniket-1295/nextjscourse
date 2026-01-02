import React from 'react';
import Link from 'next/link'

const Navbar = () => {
  return (
    <>

<div className='flex justify-between p-3 shadow-2xl bg-white-50'>
    <div className='text-2xl font-bold py-3'>Logo</div>

    <div>

        <ul className='flex gap-7 py-3 px-3'>
           <Link href="/"><li>Home</li></Link> 
           <Link href="/about"><li>About</li></Link> 
           <Link href="/contact"><li>Contact</li></Link> 
           <Link href="/courses"> <li>Courses</li></Link>
        </ul>

    </div>

   



</div>




    </>
  )
}

export default Navbar