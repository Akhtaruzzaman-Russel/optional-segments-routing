import React from 'react'
import { useParams } from 'react-router'

const Categories = () => {

    const {lang} = useParams()
  return (
    <div className='p-6 bg-white rounded-lg shadow-md'>
            <h2 className='text-xl font-semibold'>Categories Page</h2>

            {
                lang ? (<p className='mt-4 text-gray-700'>You are viwing the categories in <span className='font-bold'>{lang}</span></p>) : (<p className='mt-4 text-gray-700'> You are viwing the category without a specific language. </p>)
            }
    </div>
  )
}

export default Categories