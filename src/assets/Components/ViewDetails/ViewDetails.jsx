import React, { useContext, useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';

import { getdata, setdata } from '../Utility/getsetdata';
import { Setapi } from '../../../routes/Root';

  import { ToastContainer, toast } from 'react-toastify';

const ViewDetails = () => {
const {bgchange,setbg}= useContext(Setapi);

    let getdatas = useLoaderData();
    const { id } = useParams();
    let singledata = getdatas.find(data => data.id == id);
    const { title, id: newid, description, requirements,experience ,salary,phone,email,location} = singledata;

 useEffect(() => {
    const feature = document.getElementById("job-description");
     const category = document.getElementById("jobdetails");

    if (!feature ) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // console.log(entry.target.id, entry.isIntersecting);
        
//  if(entry.target.id==="jobdetails")
// {
//        console.log("dhorchilam")
//     setbg(true)
// }
  if (entry.target.id === "job-description") {
             console.log("dhorchi")
            setbg(false) // feature visible → fixed
          }
 
         
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(feature);
    observer.observe(category);
   

    return () => observer.disconnect();
  }, [setbg]);

 const notify = (newid) => {


// const get=JSON.parse(localStorage.getItem("applieditem"));
const get=getdata();
console.log(get.includes(newid))
get.includes(newid) && toast("already You applied");
setdata(newid)


    };
   
    return (
        <div >
            <div className=' mb-50 '>

                <div id="jobdetails" className=' min-h-fit   grid grid-cols-3 bg-red-50 '>

                    <div className='w-[1/2]'>
                        <img src="/src/images/bg1.png" alt="" className='w-75% justify-self-start' />
                    </div>

                    <div className="text-4xl text-center font-extrabold  text-black bg-transparent pt-30  w-full">Job Details</div>



                    <div className=''>
                        <img src="/src/images/bg2.png" alt="" className='w-75% justify-self-end' />
                    </div>
                </div>




            </div>
            <div id="job-description" className=' md:w-10/12 mx-auto grid grid-cols-1 md:grid-cols-3 mt-2 py-5 px-5 gap-x-5 gap-y-5'>
                <div className='md:col-span-2 space-y-5'>
                    <div className="text-lg font-extrabold">Job Description:<span className='font-light'>{description}</span> </div>
                    <div className="text-lg font-extrabold">Job Responsibility:<span className='font-light'>Collaborating with cross-functional teams: UI/UX designers often work closely with other teams, including product management, engineering, and marketing, to ensure that the user interface is aligned with business and technical requirements. You will need to be able to effectively communicate your design ideas and gather feedback from other team members.</span> </div>
                    <div className="text-lg font-extrabold">Educational Requirements: <div className='flex gap-x-5'> {requirements.map((requirements, idx) => <div key={idx} className='font-light '>{requirements}</div>)}
                    </div>
                    </div>
                                        <div className="text-lg font-extrabold">Experiences: <br /> <span className='font-light'>{experience}</span> </div>
                </div>
                <div className=' shadow-2xl rounded-lg px-5 py-5 space-y-5 flex flex-col'>
                   <div className='space-y-2 text-[#26667F]'>
                     <div className="text-xl font-extrabold pb-3 border-b-1 border-[#124170] border-dashed"> Job Details </div>
                    <div className="text-xl font-extrabold">Salary : <span className='font-light'>{salary.min.toString().split('').slice(0,2)}k - {salary.max.toString().split('').slice(0,2)}K (Per Month)</span> </div>
                    <div className="text-xl font-extrabold">Job Title :  <span className='font-light'>{title}</span> </div>

                   </div>

                    <div className='space-y-2 flex-grow text-[#26667F]'>
                     <div className="text-xl font-extrabold border-b-1 pb-3 border-[#124170] border-dashed"> Contact Information </div>
                    <div className="text-xl font-extrabold">Phone :  <span className='font-light'>{parseInt(phone)}</span> </div>
                    <div className="text-xl font-extrabold">Email :  <span className='font-light'>{email}</span> </div>
                    <div className="text-xl font-extrabold">Address :  <span className='font-light'>{location}</span> </div>

                   </div>
                <div className="btn rounded-xl w-full py-3 px-3 bg-[#124170] text-white font-bold text-lg" onClick={() => {  notify(newid) }}>Apply Now</div>
                </div>

            </div>

  <ToastContainer />
        </div>
    );
};

export default ViewDetails;