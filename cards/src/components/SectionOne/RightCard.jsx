import React from 'react'
import RightCardContent from './RightCardContent'

export default function RightCard(props) {
  return (
    <div className=' h-full overflow-hidden relative shrink-0 w-80 rounded-4xl'>
      <img className='h-full w-full object-cover ' src={props.img} alt="" />
      <RightCardContent tag={props.tag} id={props.id} />

    </div>
  )
}
