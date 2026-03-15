"use client"
import React from 'react'
import { useRouter } from 'next/navigation'



const Articleadd = () => {
    const router = useRouter();
  return (
    <>
    <h1>Add Article</h1>
    <button onClick={()=>router.push('/admin')}>back</button>
    </>
  )
}

export default Articleadd