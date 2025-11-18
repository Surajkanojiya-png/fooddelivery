import React from 'react'
import Navbar from './Navbar'
import useCheck from '../hooks/useCheck'

const Userdashboard = () => {

  const {user , isLoading , isError} = useCheck()
  return (
    <div>
      <Navbar role={user.user} />
    
      Welcome to  the user dashboard
    </div>
  )
}

export default Userdashboard
