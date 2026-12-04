import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import {
  getAuth,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
} from "firebase/auth";
import app from "../Firebase/firebase.config";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { DNA } from "react-loader-spinner";
import { FcGoogle } from "react-icons/fc";
import { IoLogoFacebook } from "react-icons/io5";

//For Modal
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";

const Login = () => {
  const auth = getAuth(app);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [resetemail, setResetEmail] = useState("");

  // Regular Expression
  const lowercaseRegex = /^(?=.*[a-z])/;
  const upperCaseRegex = /(?=.*[A-Z])/;
  const digitRegex = /(?=.*\d)/;
  const specialCharacterRegex = /(?=.*[@$!%*?&])/;
  const minmaxRegex = /^[A-Za-z\d@$!%*?&]{8,15}$/;

  //Email Regex
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  //Modal Opening & Closing Variables
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 500,
    bgcolor: "#EDDDDA",
    border: "2px solid yellow",
    boxShadow: 24,
    p: 4,
  };

  const handleSignIn = () => {
    //Email Validation
    if (!email) {
      toast.error("Enter Email Address");
    } else if (!emailRegex.test(email)) {
      toast.error("Enter Valid Email Address");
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
          if (userCredential.user.emailVerified) {
            toast.success("LogIn Successful");
            setTimeout(() => {
              navigate("/home");
            }, 2000);
          } else {
            toast.error("Verify Your Email First");
          }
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

  //Signin With Google
  const signInWithGoogleFnc = () => {
    const googleProvider = new GoogleAuthProvider();
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        toast.success("Sign In Successfull");
        setTimeout(() => {
          navigate("/home");
        }, 1000);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  //Signin With Facebook
  const signInWithFacebookFnc = () => {
    // console.log("Sign In With Facebook");
    toast.error("Functionality Will be Addd Later");
  };

  //Password Reset Link Sent Via Email
  const handleSent = () => {
    console.log(resetemail);
    sendPasswordResetEmail(auth, resetemail)
      .then((result) => {
        toast.success("Check Your Email for Reset Password");
        setOpen(false);
      })
      .catch((error) => {
        
      });
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col gap-y-5 w-125 bg-amber-100 px-8 py-10 rounded-md">
        <div className="flex justify-center gap-x-5">
          <div
            onClick={signInWithGoogleFnc}
            className="flex items-center cursor-pointer py-2 border border-black/50 gap-x-3 w-35 rounded-md justify-center hover:bg-blue-300 transition-all"
          >
            <FcGoogle />
            <p>Google</p>
          </div>
          <div
            onClick={signInWithFacebookFnc}
            className="flex items-center cursor-pointer py-2 border border-black/50 gap-x-3 w-35 rounded-md justify-center hover:bg-blue-300 transition-all"
          >
            <IoLogoFacebook />
            <p>Facebook</p>
          </div>
        </div>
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
        <p
          onClick={handleOpen}
          className="text-center cursor-pointer text-black font-bold"
        >
          Forget Password
        </p>
        {/* Modal Code Start */}
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              <span className="text-2xl font-bold">
                Do You Want to Reset Password?
              </span>
            </Typography>
            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
              <span className="text-sm font-bold mb-3">Enter Your Email Address</span>
            </Typography>

            <TextField
              onChange={(e) => setResetEmail(e.target.value)}
              id="outlined-basic"
              label="Enter Your Email"
              variant="outlined"
              fullWidth
            />

            <div className="mt-4 flex gap-x-4 justify-center">
              <Button onClick={handleSent} variant="contained">
                Sent
              </Button>
              <Button onClick={handleClose} variant="contained">Cancel</Button>
            </div>
          </Box>
        </Modal>
        {/* Modal Code End */}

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
