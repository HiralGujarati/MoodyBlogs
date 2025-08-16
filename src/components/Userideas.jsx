import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
function Userideas() {
  const [user, setUser] = useState([]);
  const fetchUser = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    const userlist = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setUser(userlist);
  };

  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <div>
      <h1>hello admin..!!</h1>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>First Name</TableCell>
              <TableCell>last Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>City</TableCell>
              <TableCell>Ideas</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {user.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} sx={{ textAlign: "center" }}>
                  No Users Found
                </TableCell>
              </TableRow>
            ) : (
              user.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.firstname}</TableCell>
                  <TableCell>{user.lastname}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.city}</TableCell>
                  <TableCell>{user.idea}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default Userideas;
