'use client'
import {useEffect} from 'react'
import { useAppSelector, useAppDispatch } from '@/hooks/hooks'
import { fetchUsers } from '@/services/features/user/userSlice'

const UsersView = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  useEffect(() => {
    dispatch(fetchUsers());
  }, [])

  return (
    <>
      <h2>List of Users</h2>
      {user.loading && <h2>Loading....</h2>}
      {!user.loading && user.error ? <h2>{user.error}</h2> : null}
      {!user.loading && user.users.length ? (
        <ul>
          {user.users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      ): null}
    </>
  )
}

export default UsersView