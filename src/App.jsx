import "./App.css";

import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Blog from "./components/Blog";
import Addblog from "./components/Addblog";
import BlogDetails from "./components/BlogDetails";
import AddIdea from "./components/AddIdea";
import Userideas from "./components/Userideas";
import Footer from "./components/Footer";
import Home from "./components/Home";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/addblog" element={<Addblog />} />
            <Route path="/addidea" element={<AddIdea />} />
            <Route path="/userideas" element={<Userideas />} />
            <Route path="/blogdetails/:id" element={<BlogDetails />} />
            <Route path="/login" element={<Login />} />
          </Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
