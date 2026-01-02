import React from 'react';
import Link from 'next/link'

 const Courses = () => {
  return (
    <div className='flex flex-col gap-2.5'>

      <h1>Explore our Courses and Subjects here</h1>

      <p className="text-lg font-serif leading-relaxed text-gray-700 dark:text-gray-300">
        At PW Schools, we offer a wide range of courses for students of all ages and skill levels.
        From introductory courses in programming languages like Python and JavaScript, to more advanced topics like machine learning and data science,
        we have something for everyone. Our courses are designed to be engaging, interactive, and most importantly, fun! Whether you're a complete
        beginner or an experienced programmer, we're confident that you'll find a course that suits your needs and interests.
      </p>

     <Link href="/courses/subjects"> <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-1/2 cursor-pointer'>Explore Subjects We offer</button> </Link>

    </div>
  )
}

export default Courses
