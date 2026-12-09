'use client'

import { decrement } from '@/redux/features/counter/CounterSlice';
import { useAppDispatch } from '@/redux/features/hooks';
import React from 'react'

export default function DecrementButton() {

    // add dispatch action for decrement
    const dispatch = useAppDispatch();

  return (
    <button className="border-black border-2 p-8 rounded-3xl text-4xl bg-red-400"
            onClick={()=> dispatch(decrement())}
        >
        -
    </button>
  )
}
