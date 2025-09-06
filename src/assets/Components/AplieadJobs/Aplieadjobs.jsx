import React, { useContext, useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { getdata } from '../Utility/getsetdata';
import Feature from '../Features/Feature';
import { GoArrowDown } from "react-icons/go";
import { Setapi } from '../../../routes/Root';
const Aplieadjobs = () => {
   const loadappliedadat=useLoaderData();
   const [newdata,setdata]=useState([]);
   const [showall,setall]=useState(false);
   const getbydb=getdata();
   console.log(getbydb)
   console.log(loadappliedadat);
   const {bgchange,setbg}=useContext(Setapi)
   useEffect(()=>{

setdata(getbydb.map(id=>loadappliedadat.find(data=>data.id==id)))

   },[])
// let newdata=getbydb.map(id=>loadappliedadat.find(data=>data.id==id))
const shortappliead=(type)=>{
    let sortbydata=[...newdata]
if(type =="Job" )
    {
    
    sortbydata =sortbydata.sort((a,b)=>{
if(a.jobType==b.jobType)
{return 0}
return a.jobType=="Full-Time" ? -1 :1
   })
  setdata(sortbydata) ;

}

type=="salary" && (

sortbydata=sortbydata.sort((a,b)=>{

if(a.salary.max==b.salary.max)
{
    return 0;
}
return a.salary.max >b.salary.max ? -1 :1


})


)
setdata(sortbydata)





}

    return (
        <div className='pb-10'>

           <div onPointerEnter={()=>{setbg(true)}} className="grid grid-cols-3 ">

 <div>
                <div><img src="/src/images/bgred-1.png" alt="" className='opacity-65 mt-0' /></div>
            </div>
            <div className='text-5xl font-extrabold text-center flex justify-center pt-30 w-full'>Applied Jobs</div>
            <div>
                  <div><img src="/src/images/bgred-2.png" alt="" className='opacity-45' /></div>
            </div>

           </div>
           <div>
     <div className='flex justify-end-safe my-5'>
              <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="btn  outline-red-500 rounded-lg m-1 flex justify-center">
    <div className='font-medium text-lg capitalize'>Filter By</div> 
    <div className=''><img src="/src/images/aroowdown.png" alt="" className=' w-[20px] object-cover' /></div> </div>
  <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=>{shortappliead("salary")}}><a>Salary</a></li>
    <li onClick={()=>{shortappliead("Job")}}><a>Job Type</a></li>
  </ul>
</div>
     </div>
           </div>
            <div className='w-11/12 mx-auto flex flex-col gap-y-5 mt-10 md:mt-30'>
               {
                 
                 showall? newdata.map((apliedjobdata,idx)=> <Feature key={idx} job={apliedjobdata} value={true}></Feature>)
                   : newdata.slice(0,3).map((apliedjobdata,idx)=> <Feature key={idx} job={apliedjobdata} value={true}></Feature>)
              
               }
            </div>

            <div className='w-full flex justify-end pt-5'>
     <div onClick={()=>{setall(true)}} className={`btn ${showall &&' hidden'} bg-red-500 text-white px-5 py-5 text-xl rounded-lg ${newdata.length>5 && 'none' }`}>Show All</div>
        </div>
        </div>
    );
};

export default Aplieadjobs;