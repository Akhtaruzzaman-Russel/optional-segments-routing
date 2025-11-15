import React from 'react'
import { useParams } from 'react-router'

const User = () => {

    const {userId} =useParams()
    const path = window.location.pathname
    // console.log(path)
  return (
    <div className='p-6 bg-white rounded-lg shadow-md'>
        <h2 className='text-xl font-semibold'>User Page</h2>

        <p className='mt-4 text-gray-700'>User Id: <span className='font-bold'>{userId}</span></p>

        {
            path.endsWith("/edit") ? <p className='mt-4 text-green-600'>You are Editing this Users Profile</p> : <p className='mt-4 text-green-600'>You are viwing Users page</p>
        }
        
       

    </div>
  )
}

export default User