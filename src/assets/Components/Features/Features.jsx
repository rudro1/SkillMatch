import React, { useContext } from 'react';
import  { useEffect, useState } from 'react';
import Feature from './Feature';
import { Setapi } from '../../../routes/Root';
const Features = () => {


    const [jobs,setjobs]=useState([]);
    const [showall,setthat]=useState(false);
   
    useEffect(()=>{

fetch('/public/Jobs.json')
.then(res=>res.json())
.then(data=>setjobs(data))    },[])

 






    return (
        <div id="features" className=' py-15 space-y-5 bg-white flex flex-col'>
               <h1 className='text-center text-[#152d52] text-5xl font-extrabold'>Featured Jobs  {jobs.length}</h1>
            <div className="text-lg text-[#152d52]/50 font-light text-center pt-3">Explore thousands of job opportunities with all the information you need. Its your future</div>

<div className='flex-1  py-5'>
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 px-5 pt-5'>

    {
showall ?jobs.map((job,idx)=> <Feature key={job.id} idx={idx} job={job}></Feature>)
     :jobs.slice(0,3).map(job=> <Feature key={job.id} job={job}></Feature>)


    }

</div>
</div>
   <div className='w-full flex justify-end pt-5'>
     <div onClick={()=>{setthat(true)}} className={`btn ${showall &&' hidden'} bg-red-500 text-white px-5 py-5 text-xl rounded-lg ${jobs.length>5 && 'none' }`}>Show All</div>
        </div>
   </div>
    );
};

export default Features;