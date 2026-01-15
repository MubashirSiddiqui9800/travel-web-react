import React from 'react'

const Subscribe = () => {
  return (
    <div className='bg-[#f8f6fd] max-w-[1200px] flex justify-center flex-col text-center mx-auto mt-15 rounded-tl-[150px]'>
        <h2 className='mt-15 text-gray-500 font-bold text-3xl'>Subscribe to get information,latest news and other <br />intresting offers about Jadoo</h2>
        <div className='flex justify-center items-center gap-2 p-6'>
            <input type="text" placeholder='Your email' className='bg-[#fff] p-3'/>
            <button className='bg-[#ff8c6b] rounded-[8px] p-3'>Subscribe</button>
        </div>
    </div>
  )
}

export default Subscribe