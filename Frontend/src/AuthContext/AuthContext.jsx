import React, { useContext } from 'react'
import { useState } from 'react'
import {api} from '../../axios/api'
import { useEffect } from 'react'
import { createContext } from 'react'
import { useFetchUser } from '../Auth/hooks/hook'
 export const Authorized = createContext(null)

const AuthContext = ({children}) => {
  const [user ,setUser] = useState(null)
  const {data}=useFetchUser()
useEffect(()=>{
    setUser(data?.existingUser??null)
},[data])
  return (
<Authorized.Provider value={{user,setUser}} >
    {children}
</Authorized.Provider>  )
}

export default AuthContext