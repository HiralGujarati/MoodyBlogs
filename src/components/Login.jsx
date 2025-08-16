import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { app } from "../firebase";
import {
  getAuth,
  signInWithEmailAndPassword,
  // createUserWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const auth = getAuth(app);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signInUser = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/addblog");
    } catch (error) {
      console.log(error, "error in login");
    }
  };

  // const signUpUser = async () => {
  //   try {
  //     await createUserWithEmailAndPassword(auth, email, password);
  //   } catch (error) {
  //     console.log(error, "error in signup");
  //   }
  // };
  return (
    <>
      <Box
        sx={{
          height: "90vh",
          background: "linear-gradient(to right, #e0eafc, #cfdef3)",
          display: "flex",
          justifyContent: "center",
          padding: 0,
          margin: 0,
          alignItems: "center",
        }}
      >
        <Card
          sx={{
            width: 400,
            p: 5,
            borderRadius: 4,
            boxShadow: 10,
          }}
        >
          <CardContent>
            <Typography variant="h4" textAlign="center" mb={3}>
              Welcome Back
            </Typography>

            <Box component="form" noValidate autoComplete="off">
              <TextField
                label="Email"
                variant="outlined"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
              />
              <TextField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                variant="outlined"
                fullWidth
                margin="normal"
              />
              {/* <Button
              variant="contained"
              fullWidth
              onClick={signUpUser}
              size="large"
              sx={{
                mt: 2,
                background: "linear-gradient(to right, #667eea, #764ba2)",
                ":hover": {
                  background: "linear-gradient(to right, #5a67d8, #6b46c1)",
                },
              }}
            >
              SignUp
            </Button> */}
              <Button
                variant="contained"
                fullWidth
                onClick={signInUser}
                size="large"
                sx={{
                  mt: 2,
                  background: "linear-gradient(to right, #667eea, #764ba2)",
                  ":hover": {
                    background: "linear-gradient(to right, #5a67d8, #6b46c1)",
                  },
                }}
              >
                Login
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
