import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";
import * as React from "react";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Blog() {
  const [blogs, setBlogs] = useState([]);

  const fetchUsers = async () => {
    const querySnapshot = await getDocs(collection(db, "blogs"));
    const bloglist = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setBlogs(bloglist);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Box
        sx={{
          height: "calc(100vh - 64px - 100px)",
          marginTop: "64px",
          marginBottom: "100px",
          overflowY: "auto",
          padding: 3,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1546177823-51a695e3cc56?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2ltcGxlJTIwbmF0dXJlfGVufDB8fDB8fHww)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 2,
          }}
        >
          {blogs.length === 0
            ? Array.from({ length: 8 }).map((_, i) => (
                <Skeleton
                  key={i}
                  variant="rectangular"
                  height={200}
                  sx={{ borderRadius: 2 }}
                />
              ))
            : blogs.map((blog, index) => (
                <Card
                  key={index}
                  sx={{
                    height: "35vh",

                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <CardActionArea sx={{ height: "100%" }}>
                    <CardContent
                      sx={{
                        height: "100%",
                        backgroundImage:
                          "url(https://marketplace.canva.com/EAGQQhazQAs/1/0/1600w/canva-light-green-watercolor-floral-linktree-background-2TYXT88cQG4.jpg)",
                        backgroundSize: "cover",
                        marginTop: "3px",

                        textAlign: "center",
                      }}
                    >
                      <Typography variant="h5" color="secondary">
                        {blog.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {blog.date}
                      </Typography>
                      <Link
                        to={`/blogdetails/${blog.id}`}
                        style={{ textDecoration: "none" }}
                      >
                        <Button
                          color="inherit"
                          variant="contained"
                          sx={{ mt: 2 }}
                        >
                          View More
                        </Button>
                      </Link>
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
        </Box>
      </Box>
    </>
  );
}

export default Blog;
