import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
} from "@mui/material";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";
import { NavLink } from "react-router-dom";

function Addblog() {
  const [formdata, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
    date: null,
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDateChange = (newValue) => {
    setFormData((prev) => ({
      ...prev,
      date: newValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "blogs"), {
        ...formdata,
        date: formdata.date ? formdata.date.format("YYYY-MM-DD") : "",
      });
      setFormData({ title: "", description: "", tags: "", date: null });
    
    } catch (error) {
      console.log("Error storing data", error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: "90%",
          width: "100%",
          padding: 4,
          borderRadius: 3,
          boxShadow: 6,
        }}
      >
        <Typography variant="h5" mb={3}>
          Create Blog Post
        </Typography>
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "flex",
              gap: 4,
              flexDirection: "row",
              flexWrap: "nowrap",
              alignItems: "flex-start",
              justifyContent: "space-between",
            }}
          >
          
            <Box sx={{ flex: 1 }}>
              <TextField
                label="Title"
                name="title"
                fullWidth
                variant="outlined"
                margin="normal"
                value={formdata.title}
                onChange={handleInputChange}
              />

              <TextField
                label="Tags"
                name="tags"
                fullWidth
                variant="outlined"
                margin="normal"
                value={formdata.tags}
                onChange={handleInputChange}
              />

              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Select Blog Date"
                  value={formdata.date}
                  onChange={handleDateChange}
                  sx={{ width: "100%", marginTop: 2 }}
                />
              </LocalizationProvider>
            </Box>

          
            <Box sx={{ flex: 1 }}>
              <Typography variant="body1" mb={1}>
                Description
              </Typography>
              <Box
                sx={{
                  border: "1px solid #ccc",
                  borderRadius: 2,
                  padding: 1,
                  minHeight: "230px",
                  backgroundColor: "#fff",
                }}
              >
                <CKEditor
                  editor={ClassicEditor}
                  data={formdata.description || ""}
                  onChange={(event, editor) => {
                    const data = editor.getData();
                    handleInputChange({
                      target: {
                        name: "description",
                        value: data,
                      },
                    });
                  }}
                />
              </Box>
            </Box>
          </Box>

         
          <Box
            sx={{
              display: "flex",
              gap: 2,
              mt: 4,
              flexDirection: "row",
            }}
          >
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                background: "linear-gradient(to right, #667eea, #764ba2)",
                ":hover": {
                  background: "linear-gradient(to right, #5a67d8, #6b46c1)",
                },
              }}
            >
              Publish
            </Button>
            <NavLink to="/userideas" style={{ width: "100%" }}>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  background: "linear-gradient(to right, #667eea, #764ba2)",
                  ":hover": {
                    background: "linear-gradient(to right, #5a67d8, #6b46c1)",
                  },
                }}
              >
                Show Idea
              </Button>
            </NavLink>
          </Box>
        </form>
      </Card>
    </Box>
  );
}

export default Addblog;
