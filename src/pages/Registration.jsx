import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import app from "../Firebase/firebase.config";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { Bars } from "react-loader-spinner";

const Registration = () => {
  const auth = getAuth(app);
  const [userName, setUserName] = useState("");

  //Email and Password Regular Expression
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  // const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

    const lowercaseRegex = /^(?=.*[a-z])/;
    const upperCaseRegex = /(?=.*[A-Z])/;
    const digitRegex = /(?=.*\d)/;
    const specialCharacterRegex = /(?=.*[@$!%*?&])/;
    const minmaxRegex = /[A-Za-z\d@$!%*?&]{8,15}$/;


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [usernameerror, setUserNameError] = useState("");
  const [emailerror, setEmailError] = useState("");
  const [passworderror, setPasswordError] = useState("");
  const [confirmpassworderror, setConfirmPasswordError] = useState("");

  const handleSignUp = () => {
    if (!userName) {
      setUserNameError("Enter Your User Name");
    }


    //Email Validation
    if (!email) {
      setEmailError("Ener Your Email");
    }
    else if(!emailRegex.test(email)){
        // setEmailError("Enter Valid Email Address");
          toast.error('Invalid Email Address');
    }

    if (!password) {
      setPasswordError("Enter Your Password");
    }
    else if(!lowercaseRegex.test(password)){
      toast.error('Lowercase Required');
    }
    else if(!upperCaseRegex.test(password)){
      toast.error('Uppercase Required');
    }
    else if(!specialCharacterRegex.test(password)){
      toast.error('Special Character Required');
    }
    else if(!minmaxRegex.test(password)){
      toast.error('Password Length Credential Violated');
      // setPasswordError('Minimum Eight Character Password Required')
    }

    // else if(!passwordRegex.test(password)){
    //   toast.error("Strong Password Required");
    //   setPasswordError('Enter Valid Password');
    // }


    if (!confirmPassword) {
      setConfirmPasswordError("Enter Your Confirm Password");
    }



    if (userName && email && password && confirmPassword) {
      setLoading(true);
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          toast.success("Registration Successfull");
          setTimeout(() => {
            navigate("/login");
          }, 1000);
        })
        .catch((error) => {
          const errorCode = error.code;
          console.log(errorCode);
          console.log(error.message);
          if (errorCode.includes("already")) {
            toast.error("Email Already Exist");
          }
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };




  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col gap-y-5 w-125 bg-blue-300 px-8 py-10 rounded-lg">
        <TextField
          onChange={(e) => {
            setUserName(e.target.value);
            setUserNameError("");
          }}
          id="outlined-basic"
          label="Enter Your User Name"
          variant="outlined"
        />
        {usernameerror && (
          <p className="bg-red-400 py-1 px-3 rounded-md text-white">
            {usernameerror}
          </p>
        )}
        <TextField
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
          }}
          id="outlined-basic"
          label="Enter Your Email"
          variant="outlined"
        />
        {emailerror && (
          <p className="bg-red-400 py-1 px-3 rounded-md text-white">
            {emailerror}
          </p>
        )}
        <TextField
          onChange={(e) => {
            setPassword(e.target.value);
            setPasswordError("");
          }}
          type="password"
          id="outlined-basic"
          label="Enter Password"
          variant="outlined"
        />
        {passworderror && (
          <p className="bg-red-400 py-1 px-3 rounded-md text-white">
            {passworderror}
          </p>
        )}
        <TextField
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setConfirmPasswordError("");
          }}
          type="password"
          id="outlined-basic"
          label="Confirm Password"
          variant="outlined"
        />
        {confirmpassworderror && (
          <p className="bg-red-400 py-1 px-3 rounded-md text-white">
            Enter Confirm Password
          </p>
        )}
        <Button onClick={handleSignUp} variant="contained" disabled={loading}>
          {loading ? (
            <Bars
              height="80"
              width="80"
              color="#4fa94d"
              ariaLabel="bars-loading"
              wrapperStyle={{}}
              wrapperClass=""
              visible={true}
            />
          ) : (
            "Sign Up"
          )}
        </Button>
        <p className="text-center">
          Already Have an Account?
          <Link to="/login">
            <span className="text-blue-500 font-medium">Log In</span>
          </Link>
        </p>
        <Toaster />
      </div>
    </div>
  );
};

export default Registration;
