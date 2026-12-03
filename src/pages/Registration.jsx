import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import app from "../Firebase/firebase.config";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { Bars } from "react-loader-spinner";
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
import styled from "styled-components";

const MyCustomButton = styled(Button)({
  width: "150px",
  fontSize: "20px",
  fontWeight: "bold",
  background: "red",
  "&:hover": {
    backgroundColor: "red",
    borderColor: "#0062cc",
    boxShadow: "none",
  },
});

const MyCustomInput = styled(TextField)({
  width: "100%",
});

const Registration = () => {
  const auth = getAuth(app);
  const [userName, setUserName] = useState("");

  //Email and Password Regular Expression
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  // const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

  //Password Regex Breakdown
  const lowercaseRegex = /^(?=.*[a-z])/;
  const upperCaseRegex = /(?=.*[A-Z])/;
  const digitRegex = /(?=.*\d)/;
  const specialCharacterRegex = /(?=.*[@$!%*?&])/;
  const minmaxRegex = /^[A-Za-z\d@$!%*?&]{8,15}$/;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [usernameerror, setUserNameError] = useState("");
  const [emailerror, setEmailError] = useState("");
  const [passworderror, setPasswordError] = useState("");
  const [confirmpassworderror, setConfirmPasswordError] = useState("");

  const [showpassword, setShowPassword] = useState(false);

  const handleSignUp = () => {
    //UserName Validation
    if (!userName) {
      setUserNameError("Enter Your User Name");
    }

    //Email Validation
    if (!email) {
      setEmailError("Ener Your Email");
    } else if (!emailRegex.test(email)) {
      // setEmailError("Enter Valid Email Address");
      toast.error("Invalid Email Address");
    }

    if (!password) {
      setPasswordError("Enter Your Password");
    } else if (!lowercaseRegex.test(password)) {
      toast.error("Lowercase Required");
    } else if (!upperCaseRegex.test(password)) {
      toast.error("Uppercase Required");
    } else if (!specialCharacterRegex.test(password)) {
      toast.error("Special Character Required");
    } else if (!digitRegex.test(password)) {
      toast.error("Digit Required");
    } else if (!minmaxRegex.test(password)) {
      toast.error("Password Length Credential Violated");
      // setPasswordError('Minimum Eight Character Password Required')
    }

    // else if(!passwordRegex.test(password)){
    //   toast.error("Strong Password Required");
    //   setPasswordError('Enter Valid Password');
    // }

    if (!confirmPassword) {
      setConfirmPasswordError("Enter Your Confirm Password");
    } else if (!lowercaseRegex.test(confirmPassword)) {
      toast.error("Lowercase Required");
    } else if (!upperCaseRegex.test(confirmPassword)) {
      toast.error("Uppercase Required");
    } else if (!specialCharacterRegex.test(confirmPassword)) {
      toast.error("Special Character Required");
    } else if (!minmaxRegex.test(confirmPassword)) {
      toast.error("Password Length Credential Violated");
      // setPasswordError('Minimum Eight Character Password Required')
    } else if (!digitRegex.test(confirmPassword)) {
      toast.error("Digit Required");
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("Password Doesn't Match");
    }

    // else if(!passwordRegex.test(password)){
    //   toast.error("Strong Password Required");
    //   setPasswordError('Enter Valid Password');
    // }
    else if (userName && email && password && confirmPassword) {
      setLoading(true);
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          console.log(userCredential);
          sendEmailVerification(auth.currentUser);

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
      <div className="flex flex-col gap-y-5 w-125 bg-amber-100 px-8 py-10 rounded-lg">
        <MyCustomInput
          onChange={(e) => {
            setUserName(e.target.value);
            setUserNameError("");
          }}
          id="outlined-basic"
          label="Enter Your User Name"
          variant="outlined"
        />
        {usernameerror && (
          <p className="bg-blue-400 py-1 px-3 rounded-md text-white">
            {usernameerror}
          </p>
        )}
        <MyCustomInput
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
          }}
          id="outlined-basic"
          label="Enter Your Email"
          variant="outlined"
        />
        {emailerror && (
          <p className="bg-blue-400 py-1 px-3 rounded-md text-white">
            {emailerror}
          </p>
        )}

        <div className="relative">
          <MyCustomInput
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
            }}
            type={showpassword ? "text" : "password"}
            id="outlined-basic"
            label="Enter Password"
            variant="outlined"
          />

          {showpassword ? (
            <FaRegEyeSlash
              onClick={() => {
                setShowPassword(!showpassword);
              }}
              className="absolute top-1/2 right-3 -translate-y-1/2"
            />
          ) : (
            <FaRegEye
              onClick={() => {
                setShowPassword(!showpassword);
              }}
              className="absolute top-1/2 right-3 -translate-y-1/2"
            />
          )}
        </div>

        {passworderror && (
          <p className="bg-blue-400 py-1 px-3 rounded-md text-white">
            {passworderror}
          </p>
        )}

        <div className="relative">
          <MyCustomInput
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setConfirmPasswordError("");
            }}
            type={showpassword ? "text" : "password"}
            id="outlined-basic"
            label="Confirm Password"
            variant="outlined"
          />
          {confirmpassworderror && (
            <p className="bg-blue-400 py-1 px-3 rounded-md text-white mt-5">
              {confirmpassworderror}
            </p>
          )}
        </div>

        {/* Sign Up Button Design */}
        <div className="text-center">
          <MyCustomButton
            onClick={handleSignUp}
            variant="contained"
            disabled={loading}
          >
            {loading ? (
              <Bars
                height="50"
                width="50"
                color="#4fa94d"
                ariaLabel="bars-loading"
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
              />
            ) : (
              "Sign Up"
            )}
          </MyCustomButton>
        </div>

        <p className="text-center ">
          <span className="hover:underline">Already Have an Account?</span>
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
