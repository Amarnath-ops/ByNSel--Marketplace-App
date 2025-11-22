import React from 'react'
import {signOut} from "firebase/auth"
import { useDispatch } from 'react-redux'
import { loginFailure, logOut } from '../redux/UserSlice'
import { auth } from '../../firebase.config'
import { Link } from 'react-router-dom'
const ProfileModal = ({setProfileModal}) => {
  const dispatch = useDispatch()
  const HandleLogout = async()=>{
    try{
      await signOut(auth)
      console.log("User signout Success")
      dispatch(logOut())
      setProfileModal(false)
    }catch(err){
      console.log("error while sign out",err)
      dispatch(loginFailure(err))
    }
  }
  return (
    <div className='w-screen justify-end flex absolute z-1'>
      <div className='flex flex-col gap-2 bg-white text-black mt-2 me-15 px-1 py-2 rounded-xl'>
        <button
          className='bg-slate-100 py-2 px-5 font-bold text-slate-900'
          onClick={HandleLogout}
        >Sign out</button>
      </div>
    </div>
  )
}

export default ProfileModal