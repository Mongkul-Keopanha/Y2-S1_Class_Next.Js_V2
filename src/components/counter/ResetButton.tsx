'use client'

import { increment, resetAmount } from '@/redux/features/counter/CounterSlice';
import { useAppDispatch } from '@/redux/features/hooks'
import React from 'react'

export default function ResetButton() {

    // add dispatch action for reset
    const dispatch = useAppDispatch();

  return (
    <button
       className="border-black border-2 p-8 rounded-3xl text-4xl bg-purple-500"
       onClick={()=> dispatch(resetAmount())}
    >
        Reset
    </button>
  )
}
