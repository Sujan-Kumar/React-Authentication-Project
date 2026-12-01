import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from "../Firebase/firebase.config";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { DNA } from 'react-loader-spinner'

const Login = () => {
  const auth = getAuth(app);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignIn = () => {
    setLoading(true);
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log(userCredential.user.email);
        toast.success('LogIn Successful');
        setTimeout(()=>{
          navigate('/home');
        },2000);
        
      })
      .catch((error) => {
        const errorCode = error.code;
        if(errorCode.includes('auth/invalid-credential')){
           toast.error('Invalid Credential');
        }
      })
      .finally(()=>{setLoading(false)});
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col gap-y-5 w-125 bg-blue-300 px-8 py-10 rounded-md">
        <TextField
          onChange={(e) => setEmail(e.target.value)}
          id="outlined-basic"
          label="Enter Your Email"
          variant="outlined"
        />

        <TextField
          onChange={(e) => setPassword(e.target.value)}
          id="outlined-basic"
          label="Enter Password"
          variant="outlined"
        />
        <Button onClick={handleSignIn} variant="contained" disabled={loading}>
         {loading?(
          <DNA
            visible={true}
            height="50"
            width="50"
            ariaLabel="dna-loading"
            wrapperStyle={{}}
            wrapperClass="dna-wrapper"
          />
         )
         :
         ('Log In')}
        </Button>

        <p className="text-center">
          Don't You have Account?{" "}
          <Link to="/">
            <span className="text-blue-500 font-medium">Sign Up</span>
          </Link>
        </p>
        <Toaster />
      </div>
    </div>
  );
};

export default Login;
