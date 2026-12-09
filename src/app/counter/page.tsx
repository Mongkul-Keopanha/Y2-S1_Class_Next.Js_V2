import DecrementButton from '@/components/counter/DecrementButton'
import DisplayAmount from '@/components/counter/DisplayAmount'
import IncrementButton from '@/components/counter/IncrementButton'
import ResetButton from '@/components/counter/ResetButton'
import Link from 'next/link'
import React from 'react'

export default function () {
  return (
    <div className='flex gap-4 items-center mx-auto'>
        <IncrementButton />

        <DisplayAmount />

        <DecrementButton />

        {/* <ResetButton /> */}

        <Link
           className='border-black border-2 p-4 rounded-3xl text-2xl'
           href={'/cart'}
        >
            🛒 Cart
        </Link>
    </div>
  )
}
