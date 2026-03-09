import React from 'react'

const Newsletter = () => {
    const submitHandler = (event) =>{
     event.preventDefault()
    }
  return (
    <div className='text-center'>
        <p className='text-2x1 font-medium text-gray-800'>Subscribe now and get 20% off</p>
        <p> Subscribe now and enjoy a 20% discount on your first order. Don’t miss out
            on the latest trends—sign up today!</p>
        <form className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' onSubmit={submitHandler}>
            <input type="email" placeholder='Enter Your Email' className='w-full sm:flex-1 outline-none' required/>
            <button type='submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default Newsletter