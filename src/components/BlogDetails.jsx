import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import parse from "html-react-parser";
import Skeleton from "@mui/material/Skeleton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchBlog = async () => {
      const docRef = doc(db, "blogs", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setBlog(docSnap.data());
      } else {
        console.log("No such document!");
      }
    };

    fetchBlog();
  }, [id]);

  const handleNavigate = () => {
    navigate("/blog");
  };

  if (!blog)
    return (
      <Box
        sx={{
          padding: 8,
        }}
      >
        <Skeleton variant="text" height={60} width="60%" />
        <Skeleton variant="rectangular" height={300} />
        <Skeleton variant="text" height={20} width="30%" />
      </Box>
    );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        padding: 8,
        backgroundImage:
          "url(https://st2.depositphotos.com/1008971/6542/v/450/depositphotos_65429401-stock-illustration-abstract-blue-background-with-transparent.jpg)",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        color: "white",
      }}
    >
      <Box
        sx={{
          backgroundColor: "rgba(93, 90, 90, 0.6)",
          padding: 8,
          borderRadius: 2,
          marginTop: "3px",
        }}
      >
        <Typography variant="h4" gutterBottom color="secondary">
          {blog.title}
        </Typography>
        <Typography variant="body1" gutterBottom>
          {parse(blog.description)}
        </Typography>
        <Typography variant="h6" display="block" sx={{ color: "black" }}>
          Tags: {blog.tags}
        </Typography>
        <Typography variant="h6" display="block" sx={{ color: "black" }}>
          Date: {blog.date}
        </Typography>
        <Button onClick={handleNavigate} color="secondary" size="large">
          <ArrowBackIcon />
        </Button>
      </Box>
    </Box>
  );
}

export default BlogDetails;
