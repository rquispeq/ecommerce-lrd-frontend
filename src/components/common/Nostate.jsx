import React from 'react'

function Nostate({title = 'Record no found' }) {
  return (
    <div className='text-center py-5'>{title}</div>
  )
}

export default Nostate