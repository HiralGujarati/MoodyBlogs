import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.3,
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 800, px: 2 }}>
          <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
            Moody Musings
          </Typography>
          <Typography
            variant="h5"
            sx={{ fontStyle: "italic", color: "#282020ff", mb: 4 }}
          >
            thoughts, fragments, and midnight ramblings
          </Typography>

          <Button
            component={RouterLink}
            variant="outlined"
            size="large"
            to="/blog"
            sx={{
              borderColor: "#9fa8da",
              color: "#9fa8da",
              "&:hover": {
                bgcolor: "#9fa8da",
                color: "#121212",
              },
            }}
          >
            Explore Blogs
          </Button>
        </Box>
      </Box>
    </div>
  );
};

export default Home;
