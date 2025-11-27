import { ordered, restocked } from '@/services/features/cake/cakeSlice'
import { useAppSelector, useAppDispatch } from '@/hooks/hooks'

const CakeView = () => {
  const numOfCakes = useAppSelector((state) => state.cake.numOfCakes) // We access the state depending on the name of our key
  const dispatch = useAppDispatch()
  return (
    <>
      <h2>Cake View</h2>
      <div>
        <h3>Number of Cakes: {numOfCakes}</h3>
        <button onClick={() => dispatch(ordered())}>Order Cake</button>
        <button onClick={() => dispatch(restocked(5))}>Restock Cake</button>
      </div>
    </>
  )
}

export default CakeView