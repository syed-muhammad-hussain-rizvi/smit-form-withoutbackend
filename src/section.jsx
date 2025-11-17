import React, { useState } from 'react'

export default function Section() {
  const [activetab, setactivetab] = useState('registration');

  return (
    <section>

      {/* Tabs */}
      <div className='switching-tabs flex justify-center items-center pt-[12px] absolute left-1/2 -translate-x-1/2'>
        <button 
          onClick={() => setactivetab("registration")} 
          className={`btn h-[37px] w-[150px] border-2 border-gray-500 text-blue-500 hover:text-green-500 ${activetab === 'registration' ? 'bg-gray-900' : ''}`}
        >
          Registration
        </button>
        <button 
          onClick={() => setactivetab("download")} 
          className={`btn h-[37px] w-[160px] border-2 border-gray-500 text-blue-500 hover:text-green-500 ${activetab === 'download' ? 'bg-gray-900' : ''}`}
        >
          Download ID card
        </button>
        <button 
          onClick={() => setactivetab("result")} 
          className={`btn h-[37px] w-[160px] border-2 border-gray-500 text-blue-500 hover:text-green-500 ${activetab === 'result' ? 'bg-gray-900' : ''}`}
        >
          Result
        </button>
      </div>

      {/* Tab Content */}
      {activetab === 'registration' && (
        <div className='grid grid-cols-2 gap-4 pt-[90px] px-100'>
          <div className='col-span-2 h-[1px] w-[1082px] bg-gray-700 mt-[-41px]'></div>
          <div className="country">
            <label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="sc">Select Country</label>
            <select required className='sc w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-gray-500 focus:outline-none'>
              <option value="">Select a country</option>
              <option value="pakistan">pakistan</option>
              <option value="">siraikistan</option>
            </select>
          </div>
          
          <div className="classprefer">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="sc">Select class preference</label>
<select type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-black focus:outline-none' placeholder=' 0101' >
<option value="">Select class preference</option>
<option value="">online</option>
<option value="">offline</option>
</select>
</div>

<div className="gender">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="sc">Select gender</label>
<select type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-purple-500 focus:outline-none' placeholder=' 0101' >
<option value="">select gender</option>
<option value="">Male</option>
<option value="">Female</option>
</select>
</div>

<div className="city">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="sc">Select city</label>
<select type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-blue-500 focus:outline-none' placeholder=' 0101' >
<option value="">Select city</option>
<option value="">Karachi</option>
<option value="">Multan</option>
<option value="">Quetta</option>
<option value="">Lahore</option>
</select>
</div>

<div className="course">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="sc">Select course or event</label>
<select type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-yellow-500 focus:outline-none' placeholder=' 0101' >
<option value="">Select course or event</option>
<option value="">Modern web and mobile app development</option>
<option value="">AI and Data science</option>
<option value="">CCNA</option>
</select>
</div>

<div className="name">
<label htmlFor='nameinp' className='text-[13px] text-blue-500 pl-[7px]' >Full name</label>
<input id='nameinp' type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-blue-500 focus:outline-none' placeholder=' Enter your name' />
</div>

<div className="fathername">
<label htmlFor='fathern' className='text-[13px] text-blue-500 pl-[7px]'>Father name</label>
<input id='fathern' type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-blue-500 focus:outline-none' placeholder=' Enter your father name' />
</div>

<div className="email">
<label htmlFor='em' className='text-[13px] text-blue-500 pl-[7px]'>Email</label>
<input id='em' type="email" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-red-500 focus:outline-none' placeholder=' Enter your email' />
</div>

<div className="phone">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="pho">Phone</label>
<input id='pho' type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-violet-500 focus:outline-none' placeholder=' Enter your phone number' />
</div>

<div className="cnic">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="cni">CNIC</label>
<input id='cni' type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-blue-500 focus:outline-none' placeholder=' ENter your CNIC' />
</div>

<div className="fathercnic">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="fcn">Father CNIC (optional)</label>
<input id='fcn' type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-purple-500 focus:outline-none' placeholder=' Enter your father CNIC' />
</div>

<div className="dob">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="date">Date of birth</label>
<input id='date' type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-pink-500 focus:outline-none' placeholder=' 0101' />
</div>

<div className="cp">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="sc">Select your computer proficiency</label>
<select type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-yellow-500 focus:outline-none' >
<option value="">Select your computer proficiency</option>
<option value="">none</option>
<option value="">beginner</option>
<option value="">intermediate</option>
<option value="">advanced</option>
</select>
</div>

<div className="laptop">
<label className=' laptop text-[13px] text-blue-500 pl-[7px]' htmlFor="sc">Do you have a laptop?</label>
<select id='laptop' type="text" required className='w-[520px] h-[55px] rounded-[5px] border border-green-500 focus:border-orange-500 focus:outline-none' placeholder=' 0101' >
<option value="">Do you have a laptop?</option>
<option value="">YES</option>
<option value="">NO</option>
</select>
</div>

<div className="lastq col-span-2">
<label className='text-[13px] text-blue-500 pl-[7px]'>Last qualification</label>
<select required className='w-[1082px] h-[55px] rounded-[5px] border border-green-500 focus:border-yellow-500 focus:outline-none' >
<option value="">Last qualification</option>
<option value="">Matric</option>
<option value="">intermediate</option>
<option value="">undergraduate</option>
<option value="">graduate</option>
<option value="">Masters</option>
<option value="">PHD</option>
<option value="">others</option>
</select>
</div>

<div className="address col-span-2">
<label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="date">Address</label>
<input id='date' type="text" required className='w-[1082px] h-[55px] rounded-[5px] border border-green-500 focus:border-pink-500 focus:outline-none' placeholder=' Enter your full address' />
</div>

{/* upload-picture */}

<div className='grid grid-cols-2 '>
<div className='col-span-2'>
<label className='text-[13px] text-blue-500 pl-[7px]'>Picture</label>
</div>
<div className='flex justify-center items-center h-[100px] w-[150px] bg-gray-800 transition-all duration-400 border-transparent border-dashed hover:border-[1px] hover:border-blue-300 '>
<label className=' font-semibold' htmlFor='upload' > + Upload</label>
<input type="file" accept='image/*' id='upload' className='hidden' />
</div>
<div>
<p className='text-[11px]'>With white or blue background<br/>File size must be less than 1MB<br/>File type: jpg, jpeg, png<br/>Upload your recent passport size picture<br/>Your Face should be clearly visible without any Glasses
</p>
</div>
</div>

<div className='col-span-2 h-[1px] w-[1082px] bg-gray-700 mt-[13px]'></div>

<div className="instructions col-span-2 pt-6">
<ol className='list-decimal font-thin text-[14px]'>
<li>I hereby, solemnly declare that the data and facts mentioned herein are true and correct to the best of my knowledge. Further, I will abide by all the established and future regulations and policies of SMIT</li>
<li>I hereby accept the responsibilities of good conduct and guarantee that I will not be involved in any other activity, political or ethical, but learning during my stay in the program.
Defiance will render my admission canceled at any point in time.</li>
<li>Defiance will render my admission canceled at any point in time.</li>
<li>Upon completion, of the course, I will complete the required project by SMIT.</li>
<li>It's mandatory for female students to wear abaya/hijab in the class</li>
</ol>
</div>

{/*
<div class="g-recaptcha mb-4"
data-sitekey="6LcWCw8sAAAAAALTV_rE6RdCFG0a-0qpRz4Z2vuu"
data-callback="recaptchaCallback"></div> */}

          <button className='mt-5 col-span-2 bg-blue-600 hover:bg-blue-900 w-[1082px] h-[55px] rounded-[5px]'>SUBMIT</button>
        </div>
      )}

      {activetab === 'download' && (
        <div className='grid grid-cols-2 gap-4 pt-[90px] px-100'>
          <label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="CNICDOW">Address</label>
         <input id='date' type="text" required className='col-span-2 w-[1082px] h-[55px] rounded-[5px] border border-green-500 focus:border-gray-500 focus:outline-none' placeholder=' Enter your CNIC' />
          <button className='mt-2 col-span-2 bg-blue-600 hover:bg-blue-900 w-[1082px] h-[55px] rounded-[5px]'>SUBMIT</button>
        </div>
      )}

      {activetab === 'result' && (
      <div className='grid grid-cols-2 gap-4 pt-[90px] px-100'>
          <label className='text-[13px] text-blue-500 pl-[7px]' htmlFor="CNICDOW">Roll number</label>
         <input id='date' type="text" required className='col-span-2 w-[1082px] h-[55px] rounded-[5px] border border-green-500 focus:border-gray-500 focus:outline-none' placeholder=' Enter your roll number' />
          <button className='mt-2 col-span-2 bg-blue-600 hover:bg-blue-900 w-[1082px] h-[55px] rounded-[5px]'>SUBMIT</button>
        </div>
      )}

    </section>
  )
}
