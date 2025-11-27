'use client'

import { useState } from 'react'
import { ordered, restocked } from '@/services/features/ice-cream/iceCreamSlice';
import { useForm } from 'react-hook-form';
import { useAppSelector, useAppDispatch } from '@/hooks/hooks'

const IceCreamView = () => {

  const [value, setValue] = useState(1);
  const numOfIceCreams = useAppSelector((state) => state.iceCream.numOfIceCream);
  const dispatch = useAppDispatch();

  return (
    <>
      <h2>Ice Cream View</h2>
      <input type="number" value={value} onChange={(e) => setValue(parseInt(e.target.value))} />
      <div>
        <h3>Number of Ice Creams: {numOfIceCreams}</h3>
        <button onClick={() => dispatch(ordered())}>Order Ice Cream</button>
        <button onClick={() => dispatch(restocked(value))}>Restock Ice Cream</button>
      </div>
    </>
  )
}

export default IceCreamView