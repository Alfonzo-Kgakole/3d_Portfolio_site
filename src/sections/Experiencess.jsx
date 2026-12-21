import { Timeline } from '@/components/TimeLine'
import React from 'react'
import { experiences } from '@/constants'

function Experiencess() {
  return (
    <div className='w-full'>
      <Timeline data={experiences}/>
    </div>
  )
}

export default Experiencess
