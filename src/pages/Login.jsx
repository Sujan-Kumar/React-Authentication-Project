import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from "../Firebase/firebase.config";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { DNA } from "react-loader-spinner";

const Login = () => {
  const auth = getAuth(app);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Regular Expression
  const lowercaseRegex = /^(?=.*[a-z])/;
  const upperCaseRegex = /(?=.*[A-Z])/;
  const digitRegex = /(?=.*\d)/;
  const specialCharacterRegex = /(?=.*[@$!%*?&])/;
  const minmaxRegex = /^[A-Za-z\d@$!%*?&]{8,15}$/;

  //Email Regex
  const emailRegex =  /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  const handleSignIn = () => {

    //Email Validation
    if(!email){
        toast.error("Enter Email Address");
    }else if(!emailRegex.test(email)){
        toast.error('Enter Valid Email Address');
    }

    if (!password) {
      toast.error("Enter Your Confirm Password");
    } else if (!lowercaseRegex.test(password)) {
      toast.error("Lowercase Required");
    } else if (!upperCaseRegex.test(password)) {
      toast.error("Uppercase Required");
    } else if (!specialCharacterRegex.test(password)) {
      toast.error("Special Character Required");
    } else if (!minmaxRegex.test(password)) {
      toast.error("Password Length Credential Violated");
    } else if (!digitRegex.test(password)) {
      toast.error("Digit Required");
    } else if (password) {
      setLoading(true);
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          console.log(userCredential.user.email);
          toast.success("LogIn Successful");
          setTimeout(() => {
            navigate("/home");
          }, 2000);
        })
        .catch((error) => {
          const errorCode = error.code;
          if (errorCode.includes("auth/invalid-credential")) {
            toast.error("Invalid Credential");
          }
        })
        .finally(() => {
          setLoading(false);
        });
    }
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
          type="password"
        />
        <Button onClick={handleSignIn} variant="contained" disabled={loading}>
          {loading ? (
            <DNA
              visible={true}
              height="50"
              width="50"
              ariaLabel="dna-loading"
              wrapperStyle={{}}
              wrapperClass="dna-wrapper"
            />
          ) : (
            "Log In"
          )}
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
