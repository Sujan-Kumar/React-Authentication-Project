import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import app from './Firebase/firebase.config';
import toast, { Toaster } from 'react-hot-toast';


const Registration = () => {
  const auth = getAuth(app);
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');


  const handleSignUp =()=>{
    createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
       toast.success('Registration Successfull');
       console.log(userCredential);
    })
    .catch((error) => {
      const errorCode = error.code;
      if(errorCode.includes('already')){
        toast.error('Email Already Exist');
      }
    });
   

  }
  return (
    <div className='flex justify-center items-center h-screen'>
        <div className='flex flex-col gap-y-5 w-125 bg-blue-300 px-10 py-20 rounded-md'>
          <TextField onChange={(e)=>setUserName(e.target.value)} id="outlined-basic" label="Enter Your User Name" variant="outlined" />
          <p className='bg-red-300'>Enter Your User Name</p>
          <TextField onChange={(e)=>setEmail(e.target.value)} id="outlined-basic" label="Enter Your Email" variant="outlined" />
          <p className='bg-red-300'>Enter Your User Name</p>
          <TextField onChange={(e)=>setPassword(e.target.value)} id="outlined-basic" label="Enter Password" variant="outlined" />
          <p className='bg-red-300'>Enter Your User Name</p>
          <TextField onChange={(e)=>setConfirmPassword(e.target.value)} id="outlined-basic" label="Confirm Password" variant="outlined" />
          <p className='bg-red-300'>Enter Your User Name</p>
          <Button onClick={handleSignUp} variant="contained">Sign Up</Button>
          <Toaster/>
        </div>
    </div>
  )
}

export default Registration
