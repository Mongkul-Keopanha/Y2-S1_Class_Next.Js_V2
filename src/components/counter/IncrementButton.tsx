'use client'

import { increment } from '@/redux/features/counter/CounterSlice';
import { useAppDispatch } from '@/redux/features/hooks'
import React from 'react'

export default function IncrementButton() {

    // add dispatch action for increment
    const dispatch = useAppDispatch();

  return (
    <button className="border-black border-2 p-8 rounded-3xl text-4xl bg-blue-300"
        onClick={()=> dispatch(increment())}
    >
        +
    </button>
  )
}
