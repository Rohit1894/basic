import React from 'react'
import RightCard from './RightCard'

export default function RightContent(props) {
  return (
    <div id="right" className=' p-5 h-full flex flex-nowrap overflow-x-auto gap-10  w-2/3 rounded-2xl'>
      {
        props.users.map((user, index) => (
          <RightCard key={index} id={index} img={user.img} tag={user.tag} />
        ))
      }
    </div>
  )
}
