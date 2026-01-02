import React from 'react';
import Link from 'next/link';

const DashboardPage = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold">Dashboard</h1>

     <Link href="/profile"> <button>Go to Profile</button></Link>
    </div>
  );
};

export default DashboardPage;

