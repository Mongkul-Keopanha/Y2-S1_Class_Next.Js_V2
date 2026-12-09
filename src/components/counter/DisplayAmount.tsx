'use client'

import { useAppSelector } from '@/redux/features/hooks'
import React from 'react'

export default function DisplayAmount() {

    const count = useAppSelector((state)=> state.counter.amount);

  return (
    <h1 className='text-8xl'>
        {count}
    </h1>
  )
}
