import React, { useEffect, useState } from 'react';
import JObbycatagory from './JObbycatagory';
import './catagory.css'
const Catagory = () => {
    const [jobs,setjobs]=useState([]);
    // const [jobsbycat,setjobscat]=useState([]);
useEffect(()=>{


fetch('/public/Jobs.json')
.then(res=>res.json())
.then(data=>setjobs(data))


},[])
     

   let catagoryarray=[];
    
   {
  
    
  
for(let i=0 ; i<jobs.length ;i++)
{
// xy=xy++;

let count=0;
 for(let j=0; j<jobs.length; j++)
 {

// console.log(jobs[j+1].category)

{
if(jobs[i].category==jobs[j].category)
{count=count+1;

console.log(jobs[i].category,count)
}
}

 }
 catagoryarray.push(count)


   
   }

   }
let arr=jobs.filter((job,idx)=>
    {
 return(  idx,jobs[idx].category!=jobs[idx+1]?.category)
    }
)



    return (
        <div className='bg-white h-fit py-15   space-y-3'>
            <h1 className='text-center text-[#152d52] text-3xl md:text-5xl font-extrabold'>Job Category List</h1>
            <div className="text-lg  text-[#393E46]/50 font-light text-center pt-3">Explore thousands of job opportunities with all the information you need. Its your future</div>

<div className='w-11/12 catagory mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-5 py-15 '>

      {

    arr.map((jobs,idx)=> <JObbycatagory key={jobs.id} jobs={jobs} catagoryarray={catagoryarray} idx={idx}></JObbycatagory>)

}
  

</div>
      </div>
      
   
    );
};

export default Catagory;