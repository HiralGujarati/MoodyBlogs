import React from "react";
import { Box, Typography, Link as MuiLink } from "@mui/material";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#000000ff",
        color: "white",
        py: 2,
        px: 3,
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <Typography variant="h6" color="secondary">
            Moody Blog
          </Typography>
        </Link>

        <Box sx={{ display: "flex", gap: 3 }}>
          <MuiLink href="/" color="inherit" underline="hover">
            Home
          </MuiLink>
          <MuiLink
            component={Link}
            to="/addidea"
            color="inherit"
            underline="hover"
          >
            Contact
          </MuiLink>
        </Box>
      </Box>

      <Typography variant="body2" color="gray" align="center" sx={{ mt: 1 }}>
        © {new Date().getFullYear()} Moody Blog — All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
