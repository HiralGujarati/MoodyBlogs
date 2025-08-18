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
          p: { xs: 2, sm: 4, md: 8 },
        }}
      >
        <Skeleton variant="text" height={40} width="70%" />
        <Skeleton variant="rectangular" height={200} sx={{ my: 2 }} />
        <Skeleton variant="text" height={20} width="40%" />
      </Box>
    );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: { xs: 2, sm: 4, md: 8 },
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
          p: { xs: 2, sm: 4, md: 6 },
          borderRadius: 2,
          mt: 2,
        }}
      >
        <Typography
          variant="h5"
          gutterBottom
          color="secondary"
          sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }} // responsive font size
        >
          {blog.title}
        </Typography>

        <Typography
          variant="body1"
          gutterBottom
          sx={{
            fontSize: { xs: "0.9rem", sm: "1rem" },
            lineHeight: 1.6,
          }}
        >
          {parse(blog.description)}
        </Typography>

        <Typography
          variant="body2"
          display="block"
          sx={{
            mt: 2,
            fontSize: { xs: "0.85rem", sm: "1rem" },
            color: "black",
          }}
        >
          <b>Tags:</b> {blog.tags}
        </Typography>

        <Typography
          variant="body2"
          display="block"
          sx={{
            fontSize: { xs: "0.85rem", sm: "1rem" },
            color: "black",
          }}
        >
          <b>Date:</b> {blog.date}
        </Typography>

        <Button
          onClick={handleNavigate}
          color="secondary"
          size="medium"
          sx={{
            mt: 3,
            fontSize: { xs: "0.8rem", sm: "1rem" },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />
        </Button>
      </Box>
    </Box>
  );
}

export default BlogDetails;
