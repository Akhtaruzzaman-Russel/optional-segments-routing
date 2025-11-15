import React from 'react'
import { Route, Routes } from 'react-router'
import Categories from './components/Categories'
import User from './components/User'

const App = () => {
  return (
    <div className='min-h-screen bg-gray-100 text-gray-900 flex flex-col items-center p-5 '>
          <h1 className='text-3xl font-bold my-8'> Option Route Segments </h1>

          <div className='space-x-4 font-medium'>
            <a href="/categories" className='text-blue-500 underline'>Categories (No Language)</a>
            <a href="/en/categories" className='text-blue-500 underline'>Categories (With Language)</a>
            <a href="/users/123" className='text-blue-500 underline'>User Profile</a>
            <a href="/users/123/edit" className='text-blue-500 underline'>Edit User Profile</a>
          </div>

            <div className='mt-8 w-full max-w-3xl'>
                        {/* Routing here */}

              <Routes>
                  <Route path=":lang?/categories" element={<Categories />} />
                  <Route path="users/:userId/edit?" element={<User />} />

              </Routes>
            </div>
    </div>
  )
}

export default App 