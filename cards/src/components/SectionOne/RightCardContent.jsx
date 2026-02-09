import React from 'react'

export default function RightCardContent(props) {
  return (
    
      <div className='h-full w-full left-0 top-0 absolute  flex flex-col justify-between p-6'>
        <h1 className='bg-white h-10 w-10 rounded-full flex items-center justify-center font-bold'>{props.id+1}</h1>
        <div>
            <p className='text-lg font-2xl mb-10 text-white'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, officia animi. Beatae, dignissimos magnam, nemo et architecto consequatur earum in rem, aperiam sint culpa deserunt! 
            </p>
            <div className='flex items-center justify-between'>
                <button className='bg-blue-400 rounded-full py-3 px-6'>{props.tag}</button>
                <button className='bg-blue-400 h-10 w-10 rounded-full '><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>

      </div>
    
  )
}
