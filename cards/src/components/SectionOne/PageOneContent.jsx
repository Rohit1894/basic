import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

export default function PageOneContent(props) {
  return (
    <div className=' h-[90vh] w-full gap-10 flex items-center  py-10 px-10'>
      <LeftContent />
      <RightContent  users={props.users}/>
    </div>
  )
}
