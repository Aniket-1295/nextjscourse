
import { Camera, MessageCircle, Settings } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div
      className="flex min-h-screen 
    flex-col gap-2.5
    py-12 px-4  bg-zinc-50 font-sans dark:bg-black"
    >
      <h1 className="text-3xl font-bold"> pw Schools</h1>

      <p className="text-lg font-serif leading-relaxed text-gray-200 dark:text-gray-50 tracking-wide">
        <span className="block mb-2">
          PW Schools offers a wide range of courses for students of all ages and skill levels.
        </span>
        <span className="block mb-2">
          From introductory courses in programming languages like Python and JavaScript, to more advanced topics like machine learning and data science, we have something for everyone.
        </span>
        <span className="block">
          Our courses are designed to be engaging, interactive, and most importantly, fun! Whether you're a complete beginner or an experienced programmer, we're confident that you'll find a course that suits your needs and interests.
        </span>
        PW Schools offers a wide range of courses for students of all ages and skill levels. From introductory courses in programming languages like Python and JavaScript, to more advanced topics like machine learning and data science, we have something for everyone. Our courses are designed to be engaging, interactive, and most importantly, fun! Whether you're a complete beginner or an experienced programmer, we're confident that you'll find a course that suits your needs and interests.
      </p>

      <h2>Explor our Products here</h2>

      <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
       <Link href={"/prducts/1"}>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg cursor-pointer">
          <Camera size={48}  width={256} height={256} className="rounded-lg"/>
        </div>
        </Link>

      <Link href={"/prducts/2"}>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg cursor-pointer">
        <MessageCircle size={48}  width={256} height={256} className="rounded-lg"/>
        </div>
        </Link>

       <Link href={'/prducts/3'}>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg cursor-pointer">
        <Settings size={48}  width={256} height={256} className="rounded-lg"/>
        </div>
        </Link>

      </div>

      </div>

      
    </div>
  );
}
