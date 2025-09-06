import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
const Banner = () => {
  const nevigate= useNavigate();
    return (
     <div className='border-b-1  border-dashed border-red-200/50   pb-10'>
        <div className="hero md:pt-30 pb-10 w-11/12 mx-auto  ">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src="/src/images/imageman3.png"
      className="max-w-sm rounded-full  shadow-2xl w-1/2 opacity-90  "
    />
 <div className='relative w-fit h-full flex flex-col items-center md:block  overflow-hidden md:overflow-visible'>
 <div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-center md:text-left">One Step Closer To <br />Your <br /><span className='text-red-400'> Dream Job</span> </h1>

      <p className="py-6 text-pretty text-right md:text-left text-lg font-light">
        Explore thousands of job opportunities with all the information you need. Its your future. <br /> Come find it. <br />Manage all your job application from start to finish.
      </p>
     </div>
 <button onClick={()=>nevigate('/Feature')}  className='btn text-lg text-white bg-red-400 px-8 py-7 rounded-2xl '>Get Started</button>
    <div className=' absolute  -z-10 top-2 left-0 bottom-0 h-fit  opacity-20  '>
    <div className=''>
           <img 
        src="/src/images/Banner.gif" 
        alt="Banner" 
        className=" mx-auto  h-fit object-cover w-full flex justify-self-center relative " 
      />
    </div>

  </div>
    </div>
   
    </div>
  </div>

 
</div>
  







    //  <div className="relative w-full h-full   md:overflow-hidden ">
    //   <img 
    //     src="/src/images/Banner.gif" 
    //     alt="Banner" 
    //     className="w-full md:w-10/12 mx-auto   h-full object-cover md:flex  md:justify-self-center" 
    //   />
      
    //   {/* Overlay text */}
    //   <div className="absolute inset-1 flex items-center justify-center  text-4xl font-bold text-black bg-white/50">
 
    //   </div>
    );
};

export default Banner;