import react from 'react'

export default function App() {
  return (
   <nav className='flex justify-between items-center pt-10 pl-80 pr-80' >
    <div className='icons flex gap-4 items-center text-2xl'>
      <a href="https://www.instagram.com/saylani.smit/" target='_blank'>
    <i class="fa-brands fa-instagram"></i>
    </a>
    <a href="https://www.facebook.com/saylani.smit/" target='_blank'>
    <i class="fa-brands fa-facebook"></i>
    </a>
    <a href="https://www.youtube.com/@SaylaniMassITTraining" target='_blank'>
    <i class="fa-brands fa-youtube"></i>
    </a>
    </div>
    <div className='things flex flex-col items-center gap-4'>
      <img className='w-[350px] h-[90px]' src="https://forms.saylanimit.com/static/media/logo.22bf709605809177256c.png" alt="" />
    <h1 className='text-3xl font-bold'>Registration Form - SMIT</h1>
    <h4 className='text-sm text-gray-500'>Student-Education-Registration</h4>
    </div>
    <div className='button'>
      <a href="https://lms.saylanimit.com/" target='_blank'>
      <button className='btn h-[30px] w-[160px] rounded-2xl border-2 cursor-pointer bg-transparent hover:bg-blue-500 backdrop-blur-none hover:backdrop:blur-[10px] border-blue-500 text-blue-500 hover:text-gray-800'><i class="fa-solid fa-user-graduate"></i> Student Portal</button>
      </a>
    </div>
   </nav>
  )
}

