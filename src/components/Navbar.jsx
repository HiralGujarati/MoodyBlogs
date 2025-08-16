import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Fab from "@mui/material/Fab";
import AddReactionIcon from "@mui/icons-material/AddReaction";
import { Link } from "react-router-dom";
import { IconButton } from "@mui/material";

function Navbar() {
  return (
    <AppBar position="fixed" sx={{ backgroundColor: "black" }}>
      <Toolbar>
        <IconButton size="large" edge="start">
          <Link to="/" style={{ textDecoration: "none", color: "aliceblue" }}>
            <AddReactionIcon />
          </Link>
        </IconButton>
        <Link
          to="/"
          style={{
            flexGrow: "unset",
            textDecoration: "none",
            color: "white",
          }}
        >
          Home
        </Link>
        <Link
          to="/blog"
          style={{
            marginLeft: "10px",
            flexGrow: "unset",
            textDecoration: "none",
            color: "white",
          }}
        >
          Blog
        </Link>
        <Link
          style={{
            marginLeft: "10px",
            textDecoration: "none",
            color: "white",
          }}
          to="/login"
        >
          ADD BLOG
        </Link>
        <Link
          style={{
            marginLeft: "10px",
            textDecoration: "none",
            color: "white",
          }}
          to="/addidea"
        >
          ADD IDEA
        </Link>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
