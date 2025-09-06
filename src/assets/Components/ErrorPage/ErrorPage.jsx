import React, { useState } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { useRouteError } from 'react-router-dom';
const ErrorPage = () => {
    const error=useRouteError();
    const [isset,setthat]=useState(false);
    console.log(error.status)
    console.log(error.statusText)
    return (
        <div onPointerEnter={()=>{setthat(true)}}>
             <Navbar></Navbar>
      
        <div className={`min-h-screen flex flex-col items-center justify-center`}>
           
            <div className='  capitalize '>
               <div className={`flex w-full   animate-bounce ${isset ? 'translate-x-0':'translate-x-30'}  duration-1000 justify-center font-stretch-100% items-center gap-10`}>
                 <h1 className='text-transparent bg-gradient-to-r from-35% from-indigo-600 to-30% bg-clip-text to-red-100  font-extrabold text-8xl'>O</h1>
                <h1 className='text-transparent bg-gradient-to-r from-55% from-indigo-600 to-20% bg-clip-text to-red-100 font-extrabold text-6xl'>o</h1>
                <h1 className='text-transparent bg-gradient-to-r from-65% from-indigo-600 to-10% bg-clip-text to-red-100 font-extrabold text-5xl'>p</h1>
                <h1 className='text-transparent bg-gradient-to-r from-75% from-indigo-600 to-5% bg-clip-text to-red-100 font-extrabold text-5xl'>p</h1>
                <h1 className='text-transparent bg-gradient-to-r from-90% from-indigo-600 to-0% bg-clip-text to-red-100 font-extrabold text-5xl'>s</h1>
               </div>

               
            </div>
            <div className='text-center  bg-amber-50 inline-block'>
                {
                    error.statusText && <div className="text-xl font-bold text-blue-500">{error.statusText}</div>
                }
               </div>
           
        </div>
         <Footer></Footer>
          </div>
    );
};

export default ErrorPage;